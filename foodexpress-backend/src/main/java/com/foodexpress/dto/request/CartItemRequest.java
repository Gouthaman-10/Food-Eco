package com.foodexpress.dto.request;
import jakarta.validation.constraints.*;
import lombok.Data;
import java.math.BigDecimal;

@Data
public class CartItemRequest {
    @NotNull private Long foodId;
    @NotBlank private String foodName;
    @NotNull private BigDecimal price;
    @NotNull @Min(1) private Integer quantity;
    private String image;
    private String customInstructions;
}
