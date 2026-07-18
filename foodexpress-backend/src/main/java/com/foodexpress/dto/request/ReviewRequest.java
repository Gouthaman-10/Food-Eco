package com.foodexpress.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class ReviewRequest {

    @NotNull(message = "Food ID is required")
    private Integer foodId;

    @NotBlank(message = "Food name is required")
    private String foodName;

    private Long orderId;

    @NotNull(message = "Rating is required")
    @Min(value = 1, message = "Rating must be at least 1")
    @Max(value = 5, message = "Rating must not exceed 5")
    private Integer rating;

    @Size(max = 1000, message = "Review text must not exceed 1000 characters")
    private String reviewText;
}
