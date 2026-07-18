package com.foodexpress.controller;
import com.foodexpress.dto.request.FoodRequest;
import com.foodexpress.dto.response.*;
import com.foodexpress.service.impl.FoodServiceImpl;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/foods")
public class FoodController {
    @Autowired private FoodServiceImpl foodService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<FoodResponse>>> getAll() {
        return ResponseEntity.ok(ApiResponse.success(foodService.getAllFoods()));
    }
    @GetMapping("/category/{categoryId}")
    public ResponseEntity<ApiResponse<List<FoodResponse>>> byCategory(@PathVariable String categoryId) {
        return ResponseEntity.ok(ApiResponse.success(foodService.getFoodsByCategory(categoryId)));
    }
    @GetMapping("/search")
    public ResponseEntity<ApiResponse<List<FoodResponse>>> search(@RequestParam String q) {
        return ResponseEntity.ok(ApiResponse.success(foodService.searchFoods(q)));
    }
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<FoodResponse>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(foodService.getById(id)));
    }
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<FoodResponse>> add(@Valid @RequestBody FoodRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success("Food added", foodService.add(req)));
    }
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<FoodResponse>> update(@PathVariable Long id, @Valid @RequestBody FoodRequest req) {
        return ResponseEntity.ok(ApiResponse.success("Food updated", foodService.update(id, req)));
    }
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        foodService.delete(id); return ResponseEntity.ok(ApiResponse.success("Food removed", null));
    }
}
