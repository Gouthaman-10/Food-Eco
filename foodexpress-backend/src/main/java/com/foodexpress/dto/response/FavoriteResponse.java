package com.foodexpress.dto.response;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data @AllArgsConstructor @NoArgsConstructor @Builder
public class FavoriteResponse {
    private Long id;
    private Long foodId;
    private String foodName;
    private String image;
    private BigDecimal price;
    private LocalDateTime addedAt;
}
