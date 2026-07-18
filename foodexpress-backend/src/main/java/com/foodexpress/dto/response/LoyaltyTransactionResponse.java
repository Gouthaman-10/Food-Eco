package com.foodexpress.dto.response;

import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class LoyaltyTransactionResponse {
    private Long id;
    private Integer points;
    private String transactionType;
    private String description;
    private Long orderId;
    private BigDecimal discountApplied;
    private LocalDateTime createdAt;
}
