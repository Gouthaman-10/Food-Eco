package com.foodexpress.dto.response;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data @AllArgsConstructor @NoArgsConstructor @Builder
public class FoodResponse {
    private Long id;
    private String name;
    private String description;
    private BigDecimal price;
    private String image;
    private String categoryId;
    private String categoryName;
    private BigDecimal rating;
    private Integer reviewCount;
    private String prepTime;
    private Boolean isVeg;
    private Boolean isActive;
    private LocalDateTime createdAt;
}
