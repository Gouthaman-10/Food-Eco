package com.foodexpress.service.impl;

import com.foodexpress.dto.request.OrderRequest;
import com.foodexpress.dto.response.OrderResponse;
import com.foodexpress.entity.*;
import com.foodexpress.exception.*;
import com.foodexpress.repository.*;
import com.foodexpress.service.EmailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class OrderServiceImpl {

    private static final int POINTS_PER_ORDER  = 10;
    private static final int POINTS_PER_DOLLAR = 100;

    @Autowired private OrderRepository          orderRepository;
    @Autowired private UserRepository           userRepository;
    @Autowired private LoyaltyTransactionRepository loyaltyRepo;
    @Autowired private NotificationRepository   notificationRepo;
    @Autowired private EmailService             emailService;

    // ── Place Order ────────────────────────────────────────
    @Transactional
    public OrderResponse placeOrder(String userEmail, OrderRequest req) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        // Subtotal
        BigDecimal subtotal = req.getItems().stream()
                .map(i -> i.getUnitPrice().multiply(BigDecimal.valueOf(i.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal deliveryFee     = BigDecimal.valueOf(2.99);
        BigDecimal discountApplied = BigDecimal.ZERO;
        int        pointsRedeemed  = 0;

        // Loyalty redemption
        if (req.getPointsToRedeem() != null && req.getPointsToRedeem() > 0) {
            int toUse      = Math.min(req.getPointsToRedeem(), user.getLoyaltyPoints());
            discountApplied = BigDecimal.valueOf(toUse).divide(BigDecimal.valueOf(POINTS_PER_DOLLAR));
            pointsRedeemed  = toUse;
        }

        BigDecimal total = subtotal.add(deliveryFee).subtract(discountApplied).max(BigDecimal.ZERO);
        String trackingId = "FX-" + (100000 + (int)(Math.random() * 900000));

        // Build order
        Order order = Order.builder()
                .trackingId(trackingId)
                .user(user)
                .totalAmount(total)
                .deliveryFee(deliveryFee)
                .deliveryAddress(req.getDeliveryAddress())
                .status(Order.OrderStatus.CONFIRMED)
                .build();

        List<OrderItem> items = req.getItems().stream().map(i ->
                OrderItem.builder()
                        .order(order).foodId(i.getFoodId()).foodName(i.getFoodName())
                        .quantity(i.getQuantity()).unitPrice(i.getUnitPrice())
                        .customInstructions(i.getCustomInstructions()).foodImage(i.getFoodImage())
                        .build()
        ).collect(Collectors.toList());
        order.setItems(items);

        Order saved = orderRepository.save(order);

        // Update user stats
        user.setTotalOrders(user.getTotalOrders() + 1);

        // Deduct redeemed points
        if (pointsRedeemed > 0) {
            user.setLoyaltyPoints(user.getLoyaltyPoints() - pointsRedeemed);
            saveLoyalty(user, -pointsRedeemed, LoyaltyTransaction.TransactionType.REDEEMED,
                    "Redeemed for order " + trackingId, saved.getId(), discountApplied);
        }

        // Award earned points
        user.setLoyaltyPoints(user.getLoyaltyPoints() + POINTS_PER_ORDER);
        userRepository.save(user);
        saveLoyalty(user, POINTS_PER_ORDER, LoyaltyTransaction.TransactionType.EARNED,
                "Earned for order " + trackingId, saved.getId(), null);

        // In-app notifications
        saveNotif(user, "Order Confirmed!", "Your order #" + trackingId +
                " is confirmed. Estimated delivery: 35 minutes.",
                Notification.NotificationType.ORDER_CONFIRMED, saved.getId(), trackingId);
        saveNotif(user, "Loyalty Points Earned!", "You earned " + POINTS_PER_ORDER +
                " points. Total: " + user.getLoyaltyPoints(),
                Notification.NotificationType.LOYALTY_EARNED, saved.getId(), trackingId);

        // Async emails — never blocks the order response
        String eta = saved.getEstimatedDeliveryTime() != null
                ? saved.getEstimatedDeliveryTime().format(DateTimeFormatter.ofPattern("hh:mm a")) : "~35 min";
        emailService.sendOrderConfirmation(
                user.getEmail(), user.getName(),
                trackingId, total.toPlainString(),
                req.getDeliveryAddress(), eta);
        emailService.sendLoyaltyPointsEmail(
                user.getEmail(), user.getName(),
                POINTS_PER_ORDER, user.getLoyaltyPoints());

        return toResponse(saved, POINTS_PER_ORDER, pointsRedeemed, discountApplied);
    }

    // ── Get User Orders ────────────────────────────────────
    public List<OrderResponse> getUserOrders(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return orderRepository.findByUserIdOrderByCreatedAtDesc(user.getId())
                .stream().map(o -> toResponse(o, 0, 0, BigDecimal.ZERO)).collect(Collectors.toList());
    }

    // ── Track Order ────────────────────────────────────────
    public OrderResponse trackOrder(String trackingId) {
        Order order = orderRepository.findByTrackingId(trackingId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found: " + trackingId));
        return toResponse(order, 0, 0, BigDecimal.ZERO);
    }

    // ── Helpers ────────────────────────────────────────────
    private void saveLoyalty(User user, int points, LoyaltyTransaction.TransactionType type,
                              String desc, Long orderId, BigDecimal discount) {
        loyaltyRepo.save(LoyaltyTransaction.builder()
                .user(user).points(points).transactionType(type)
                .description(desc).orderId(orderId).discountApplied(discount).build());
    }

    private void saveNotif(User user, String title, String message,
                            Notification.NotificationType type, Long orderId, String trackingId) {
        notificationRepo.save(Notification.builder()
                .user(user).title(title).message(message)
                .notificationType(type).orderId(orderId).trackingId(trackingId).build());
    }

    private OrderResponse toResponse(Order o, int earned, int redeemed, BigDecimal discount) {
        List<OrderResponse.OrderItemResponse> items = o.getItems() == null ? List.of() :
                o.getItems().stream().map(i -> OrderResponse.OrderItemResponse.builder()
                        .id(i.getId()).foodId(i.getFoodId()).foodName(i.getFoodName())
                        .quantity(i.getQuantity()).unitPrice(i.getUnitPrice())
                        .customInstructions(i.getCustomInstructions()).foodImage(i.getFoodImage())
                        .build()).collect(Collectors.toList());

        return OrderResponse.builder()
                .id(o.getId()).trackingId(o.getTrackingId())
                .totalAmount(o.getTotalAmount()).deliveryFee(o.getDeliveryFee())
                .deliveryAddress(o.getDeliveryAddress()).status(o.getStatus().name())
                .estimatedDeliveryTime(o.getEstimatedDeliveryTime()).createdAt(o.getCreatedAt())
                .items(items).pointsEarned(earned).pointsRedeemed(redeemed).discountApplied(discount)
                .build();
    }
}
