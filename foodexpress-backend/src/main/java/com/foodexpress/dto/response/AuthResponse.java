package com.foodexpress.dto.response;

import lombok.*;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class AuthResponse {
    private String token;
    private String type = "Bearer";
    private Long id;
    private String name;
    private String email;
    private String role;
    private Integer loyaltyPoints;
    private Integer totalOrders;
    private String address;
    private String phone;
    private String profileImage;
    private String memberSince;
}
