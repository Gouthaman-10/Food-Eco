package com.foodexpress.dto.response;

import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class OrderResponse {
    private Long id;
    private String trackingId;
    private BigDecimal totalAmount;
    private BigDecimal deliveryFee;
    private String deliveryAddress;
    private String status;
    private LocalDateTime estimatedDeliveryTime;
    private LocalDateTime createdAt;
    private List<OrderItemResponse> items;
    private Integer pointsEarned;
    private Integer pointsRedeemed;
    private BigDecimal discountApplied;

    @Data
    @AllArgsConstructor
    @NoArgsConstructor
    @Builder
    public static class OrderItemResponse {
        private Long id;
        private Integer foodId;
        private String foodName;
        private Integer quantity;
        private BigDecimal unitPrice;
        private String customInstructions;
        private String foodImage;
    }
}
