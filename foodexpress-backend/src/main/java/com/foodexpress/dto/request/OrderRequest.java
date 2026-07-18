package com.foodexpress.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;
import java.math.BigDecimal;
import java.util.List;

@Data
public class OrderRequest {

    @NotBlank(message = "Delivery address is required")
    private String deliveryAddress;

    @NotNull(message = "Order items cannot be empty")
    @Size(min = 1, message = "At least one item required")
    private List<OrderItemRequest> items;

    private Integer pointsToRedeem;

    @Data
    public static class OrderItemRequest {
        @NotNull(message = "Food ID is required")
        private Integer foodId;

        @NotBlank(message = "Food name is required")
        private String foodName;

        @NotNull(message = "Quantity is required")
        @Min(value = 1, message = "Quantity must be at least 1")
        private Integer quantity;

        @NotNull(message = "Unit price is required")
        private BigDecimal unitPrice;

        private String customInstructions;
        private String foodImage;
    }
}
