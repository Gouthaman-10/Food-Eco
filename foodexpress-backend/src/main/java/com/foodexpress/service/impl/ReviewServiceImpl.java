package com.foodexpress.service.impl;

import com.foodexpress.dto.request.ReviewRequest;
import com.foodexpress.dto.response.ReviewResponse;
import com.foodexpress.entity.*;
import com.foodexpress.exception.*;
import com.foodexpress.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class ReviewServiceImpl {

    @Autowired private ReviewRepository reviewRepository;
    @Autowired private UserRepository userRepository;
    @Autowired private OrderRepository orderRepository;
    @Autowired private NotificationRepository notificationRepo;

    @Transactional
    public ReviewResponse addReview(String userEmail, ReviewRequest req) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        // Prevent duplicate review for same food+order
        if (req.getOrderId() != null &&
            reviewRepository.existsByUserIdAndFoodIdAndOrderId(user.getId(), req.getFoodId(), req.getOrderId())) {
            throw new DuplicateResourceException("You already reviewed this item for this order");
        }

        boolean isVerified = false;
        if (req.getOrderId() != null) {
            isVerified = orderRepository.findById(req.getOrderId())
                    .map(o -> o.getUser().getId().equals(user.getId()))
                    .orElse(false);
        }

        Review review = Review.builder()
                .user(user)
                .foodId(req.getFoodId())
                .foodName(req.getFoodName())
                .orderId(req.getOrderId())
                .rating(req.getRating())
                .reviewText(req.getReviewText())
                .isVerifiedPurchase(isVerified)
                .build();

        Review saved = reviewRepository.save(review);
        return toResponse(saved);
    }

    public List<ReviewResponse> getReviewsByFood(Integer foodId) {
        return reviewRepository.findByFoodIdOrderByCreatedAtDesc(foodId)
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<ReviewResponse> getMyReviews(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return reviewRepository.findByUserIdOrderByCreatedAtDesc(user.getId())
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public Map<String, Object> getFoodRatingSummary(Integer foodId) {
        Double avg = reviewRepository.findAverageRatingByFoodId(foodId);
        Long count = reviewRepository.countByFoodId(foodId);
        Map<String, Object> result = new HashMap<>();
        result.put("averageRating", avg != null ? Math.round(avg * 10.0) / 10.0 : 0.0);
        result.put("totalReviews", count);
        return result;
    }

    @Transactional
    public ReviewResponse markHelpful(Long reviewId, String userEmail) {
        Review review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new ResourceNotFoundException("Review not found"));
        review.setHelpfulCount(review.getHelpfulCount() + 1);
        return toResponse(reviewRepository.save(review));
    }

    @Transactional
    public void deleteReview(Long reviewId, String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Review review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new ResourceNotFoundException("Review not found"));
        if (!review.getUser().getId().equals(user.getId())) {
            throw new BusinessException("You can only delete your own reviews");
        }
        reviewRepository.delete(review);
    }

    private ReviewResponse toResponse(Review r) {
        return ReviewResponse.builder()
                .id(r.getId()).userId(r.getUser().getId()).userName(r.getUser().getName())
                .foodId(r.getFoodId()).foodName(r.getFoodName()).orderId(r.getOrderId())
                .rating(r.getRating()).reviewText(r.getReviewText())
                .isVerifiedPurchase(r.getIsVerifiedPurchase())
                .helpfulCount(r.getHelpfulCount()).createdAt(r.getCreatedAt())
                .build();
    }
}
