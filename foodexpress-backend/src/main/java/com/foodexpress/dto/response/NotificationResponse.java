package com.foodexpress.dto.response;

import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class NotificationResponse {
    private Long id;
    private String title;
    private String message;
    private String notificationType;
    private Boolean isRead;
    private Long orderId;
    private String trackingId;
    private LocalDateTime createdAt;
}
