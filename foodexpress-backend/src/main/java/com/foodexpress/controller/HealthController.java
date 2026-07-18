package com.foodexpress.controller;
import com.foodexpress.dto.response.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class HealthController {
    @GetMapping("/health")
    public ResponseEntity<ApiResponse<Map<String,String>>> health() {
        return ResponseEntity.ok(ApiResponse.success(Map.of("status","UP","service","FoodExpress API")));
    }
}
