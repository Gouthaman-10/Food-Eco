package com.foodexpress.dto.request;
import jakarta.validation.constraints.*;
import lombok.Data;
import java.math.BigDecimal;

@Data
public class FoodRequest {
    @NotBlank private String name;
    private String description;
    @NotNull @DecimalMin("0.01") private BigDecimal price;
    private String image;
    private String categoryId;
    private String categoryName;
    private String prepTime;
    private Boolean isVeg;
}
