package com.foodexpress.controller;
import com.foodexpress.dto.request.CartItemRequest;
import com.foodexpress.dto.response.*;
import com.foodexpress.service.impl.CartServiceImpl;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
public class CartController {
    @Autowired private CartServiceImpl cartService;

    @GetMapping
    public ResponseEntity<ApiResponse<CartResponse>> getCart(@AuthenticationPrincipal UserDetails u) {
        return ResponseEntity.ok(ApiResponse.success(cartService.getCart(u.getUsername())));
    }
    @PostMapping("/add")
    public ResponseEntity<ApiResponse<CartResponse>> add(@Valid @RequestBody CartItemRequest req, @AuthenticationPrincipal UserDetails u) {
        return ResponseEntity.ok(ApiResponse.success("Added to cart", cartService.addOrUpdate(u.getUsername(), req)));
    }
    @PatchMapping("/item/{itemId}")
    public ResponseEntity<ApiResponse<CartResponse>> setQty(@PathVariable Long itemId, @RequestParam int quantity, @AuthenticationPrincipal UserDetails u) {
        return ResponseEntity.ok(ApiResponse.success(cartService.setQuantity(u.getUsername(), itemId, quantity)));
    }
    @DeleteMapping("/clear")
    public ResponseEntity<ApiResponse<Void>> clear(@AuthenticationPrincipal UserDetails u) {
        cartService.clearCart(u.getUsername()); return ResponseEntity.ok(ApiResponse.success("Cart cleared", null));
    }
}
