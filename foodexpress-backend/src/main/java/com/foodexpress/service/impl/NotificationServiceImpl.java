package com.foodexpress.service.impl;

import com.foodexpress.dto.response.NotificationResponse;
import com.foodexpress.entity.*;
import com.foodexpress.exception.ResourceNotFoundException;
import com.foodexpress.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class NotificationServiceImpl {

    @Autowired private NotificationRepository notificationRepo;
    @Autowired private UserRepository userRepository;

    public List<NotificationResponse> getNotifications(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return notificationRepo.findByUserIdOrderByCreatedAtDesc(user.getId())
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public Map<String, Object> getUnreadCount(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Long count = notificationRepo.countByUserIdAndIsReadFalse(user.getId());
        return Map.of("unreadCount", count);
    }

    @Transactional
    public void markAllAsRead(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        notificationRepo.markAllAsReadByUserId(user.getId());
    }

    @Transactional
    public NotificationResponse markAsRead(Long notificationId, String userEmail) {
        Notification n = notificationRepo.findById(notificationId)
                .orElseThrow(() -> new ResourceNotFoundException("Notification not found"));
        n.setIsRead(true);
        return toResponse(notificationRepo.save(n));
    }

    private NotificationResponse toResponse(Notification n) {
        return NotificationResponse.builder()
                .id(n.getId()).title(n.getTitle()).message(n.getMessage())
                .notificationType(n.getNotificationType().name())
                .isRead(n.getIsRead()).orderId(n.getOrderId())
                .trackingId(n.getTrackingId()).createdAt(n.getCreatedAt())
                .build();
    }
}
