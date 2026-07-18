package com.foodexpress.controller;

import com.foodexpress.dto.request.OrderRequest;
import com.foodexpress.dto.response.*;
import com.foodexpress.service.impl.OrderServiceImpl;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private OrderServiceImpl orderService;

    @PostMapping
    public ResponseEntity<ApiResponse<OrderResponse>> placeOrder(
            @Valid @RequestBody OrderRequest req,
            @AuthenticationPrincipal UserDetails userDetails) {
        OrderResponse resp = orderService.placeOrder(userDetails.getUsername(), req);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Order placed successfully", resp));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<OrderResponse>>> getMyOrders(
            @AuthenticationPrincipal UserDetails userDetails) {
        List<OrderResponse> orders = orderService.getUserOrders(userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.success(orders));
    }

    @GetMapping("/track/{trackingId}")
    public ResponseEntity<ApiResponse<OrderResponse>> trackOrder(@PathVariable String trackingId) {
        OrderResponse order = orderService.trackOrder(trackingId);
        return ResponseEntity.ok(ApiResponse.success(order));
    }
}
