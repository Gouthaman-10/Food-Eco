package com.foodexpress.service.impl;
import com.foodexpress.dto.request.CartItemRequest;
import com.foodexpress.dto.response.CartResponse;
import com.foodexpress.entity.*;
import com.foodexpress.exception.ResourceNotFoundException;
import com.foodexpress.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CartServiceImpl {
    @Autowired private CartRepository cartRepo;
    @Autowired private CartItemRepository itemRepo;
    @Autowired private UserRepository userRepo;

    public CartResponse getCart(String email) {
        User user = getUser(email);
        return cartRepo.findByUserId(user.getId()).map(this::toDto)
            .orElse(CartResponse.builder().items(List.of()).subtotal(BigDecimal.ZERO).build());
    }

    @Transactional
    public CartResponse addOrUpdate(String email, CartItemRequest req) {
        User user = getUser(email);
        Cart cart = cartRepo.findByUserId(user.getId()).orElseGet(() -> cartRepo.save(Cart.builder().user(user).build()));
        itemRepo.findByCartIdAndFoodId(cart.getId(), req.getFoodId()).ifPresentOrElse(
            item -> { item.setQuantity(item.getQuantity() + req.getQuantity()); itemRepo.save(item); },
            () -> itemRepo.save(CartItem.builder().cart(cart).foodId(req.getFoodId()).foodName(req.getFoodName())
                .price(req.getPrice()).quantity(req.getQuantity()).image(req.getImage())
                .customInstructions(req.getCustomInstructions()).build())
        );
        return toDto(cartRepo.findByUserId(user.getId()).orElse(cart));
    }

    @Transactional
    public CartResponse setQuantity(String email, Long itemId, int qty) {
        User user = getUser(email);
        Cart cart = cartRepo.findByUserId(user.getId()).orElseThrow(() -> new ResourceNotFoundException("Cart not found"));
        CartItem item = itemRepo.findById(itemId).orElseThrow(() -> new ResourceNotFoundException("Item not found"));
        if (!item.getCart().getId().equals(cart.getId())) throw new ResourceNotFoundException("Item not yours");
        if (qty <= 0) itemRepo.delete(item); else { item.setQuantity(qty); itemRepo.save(item); }
        return toDto(cartRepo.findByUserId(user.getId()).orElse(cart));
    }

    @Transactional
    public void clearCart(String email) {
        getUser(email);
        userRepo.findByEmail(email).flatMap(u -> cartRepo.findByUserId(u.getId())).ifPresent(cart -> {
            cart.getItems().clear(); cartRepo.save(cart);
        });
    }

    private User getUser(String email) { return userRepo.findByEmail(email).orElseThrow(() -> new ResourceNotFoundException("User not found")); }
    private CartResponse toDto(Cart cart) {
        List<CartResponse.CartItemResponse> items = cart.getItems().stream().map(i ->
            CartResponse.CartItemResponse.builder().id(i.getId()).foodId(i.getFoodId()).foodName(i.getFoodName())
                .price(i.getPrice()).quantity(i.getQuantity()).image(i.getImage())
                .customInstructions(i.getCustomInstructions()).addedAt(i.getAddedAt()).build()
        ).collect(Collectors.toList());
        BigDecimal sub = items.stream().map(i -> i.getPrice().multiply(BigDecimal.valueOf(i.getQuantity()))).reduce(BigDecimal.ZERO, BigDecimal::add);
        return CartResponse.builder().cartId(cart.getId()).items(items).subtotal(sub).updatedAt(cart.getUpdatedAt()).build();
    }
}
