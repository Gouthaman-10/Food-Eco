package com.foodexpress.controller;

import com.foodexpress.dto.request.ReviewRequest;
import com.foodexpress.dto.response.*;
import com.foodexpress.service.impl.ReviewServiceImpl;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {

    @Autowired
    private ReviewServiceImpl reviewService;

    @PostMapping
    public ResponseEntity<ApiResponse<ReviewResponse>> addReview(
            @Valid @RequestBody ReviewRequest req,
            @AuthenticationPrincipal UserDetails userDetails) {
        ReviewResponse resp = reviewService.addReview(userDetails.getUsername(), req);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Review submitted successfully", resp));
    }

    @GetMapping("/food/{foodId}")
    public ResponseEntity<ApiResponse<List<ReviewResponse>>> getReviewsByFood(@PathVariable Integer foodId) {
        return ResponseEntity.ok(ApiResponse.success(reviewService.getReviewsByFood(foodId)));
    }

    @GetMapping("/food/{foodId}/summary")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getRatingSummary(@PathVariable Integer foodId) {
        return ResponseEntity.ok(ApiResponse.success(reviewService.getFoodRatingSummary(foodId)));
    }

    @GetMapping("/my")
    public ResponseEntity<ApiResponse<List<ReviewResponse>>> getMyReviews(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(ApiResponse.success(reviewService.getMyReviews(userDetails.getUsername())));
    }

    @PostMapping("/{reviewId}/helpful")
    public ResponseEntity<ApiResponse<ReviewResponse>> markHelpful(
            @PathVariable Long reviewId,
            @AuthenticationPrincipal UserDetails userDetails) {
        ReviewResponse resp = reviewService.markHelpful(reviewId, userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.success("Marked as helpful", resp));
    }

    @DeleteMapping("/{reviewId}")
    public ResponseEntity<ApiResponse<Void>> deleteReview(
            @PathVariable Long reviewId,
            @AuthenticationPrincipal UserDetails userDetails) {
        reviewService.deleteReview(reviewId, userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.success("Review deleted", null));
    }
}
