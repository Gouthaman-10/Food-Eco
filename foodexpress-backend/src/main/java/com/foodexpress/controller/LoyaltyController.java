package com.foodexpress.controller;

import com.foodexpress.dto.response.*;
import com.foodexpress.service.impl.LoyaltyServiceImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/loyalty")
public class LoyaltyController {

    @Autowired
    private LoyaltyServiceImpl loyaltyService;

    @GetMapping("/history")
    public ResponseEntity<ApiResponse<List<LoyaltyTransactionResponse>>> getHistory(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(ApiResponse.success(loyaltyService.getHistory(userDetails.getUsername())));
    }

    @GetMapping("/summary")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getSummary(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(ApiResponse.success(loyaltyService.getLoyaltySummary(userDetails.getUsername())));
    }
}
