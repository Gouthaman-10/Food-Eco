package com.foodexpress.controller;
import com.foodexpress.dto.request.FavoriteRequest;
import com.foodexpress.dto.response.*;
import com.foodexpress.service.impl.FavoriteServiceImpl;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/favorites")
public class FavoriteController {
    @Autowired private FavoriteServiceImpl favService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<FavoriteResponse>>> getAll(@AuthenticationPrincipal UserDetails u) {
        return ResponseEntity.ok(ApiResponse.success(favService.getAll(u.getUsername())));
    }
    @PostMapping
    public ResponseEntity<ApiResponse<FavoriteResponse>> add(@Valid @RequestBody FavoriteRequest req, @AuthenticationPrincipal UserDetails u) {
        return ResponseEntity.ok(ApiResponse.success("Added to favorites", favService.add(u.getUsername(), req)));
    }
    @DeleteMapping("/{foodId}")
    public ResponseEntity<ApiResponse<Void>> remove(@PathVariable Long foodId, @AuthenticationPrincipal UserDetails u) {
        favService.remove(u.getUsername(), foodId); return ResponseEntity.ok(ApiResponse.success("Removed from favorites", null));
    }
    @GetMapping("/check/{foodId}")
    public ResponseEntity<ApiResponse<Map<String,Boolean>>> check(@PathVariable Long foodId, @AuthenticationPrincipal UserDetails u) {
        return ResponseEntity.ok(ApiResponse.success(Map.of("isFavorite", favService.check(u.getUsername(), foodId))));
    }
}
