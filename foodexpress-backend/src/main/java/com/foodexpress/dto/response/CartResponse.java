package com.foodexpress.dto.response;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data @AllArgsConstructor @NoArgsConstructor @Builder
public class CartResponse {
    private Long cartId;
    private List<CartItemResponse> items;
    private BigDecimal subtotal;
    private LocalDateTime updatedAt;

    @Data @AllArgsConstructor @NoArgsConstructor @Builder
    public static class CartItemResponse {
        private Long id;
        private Long foodId;
        private String foodName;
        private BigDecimal price;
        private Integer quantity;
        private String image;
        private String customInstructions;
        private LocalDateTime addedAt;
    }
}
