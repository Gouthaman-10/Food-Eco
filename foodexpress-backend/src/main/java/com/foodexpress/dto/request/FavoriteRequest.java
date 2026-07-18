package com.foodexpress.dto.request;
import jakarta.validation.constraints.*;
import lombok.Data;
import java.math.BigDecimal;

@Data
public class FavoriteRequest {
    @NotNull private Long foodId;
    private String foodName;
    private String image;
    private BigDecimal price;
}
