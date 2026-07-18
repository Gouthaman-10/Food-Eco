package com.foodexpress.service.impl;

import com.foodexpress.dto.request.*;
import com.foodexpress.dto.response.AuthResponse;
import com.foodexpress.entity.User;
import com.foodexpress.exception.*;
import com.foodexpress.repository.UserRepository;
import com.foodexpress.security.JwtUtils;
import com.foodexpress.service.EmailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.*;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthServiceImpl {

    @Autowired private UserRepository     userRepository;
    @Autowired private PasswordEncoder    passwordEncoder;
    @Autowired private JwtUtils           jwtUtils;
    @Autowired private AuthenticationManager authenticationManager;
    @Autowired private EmailService       emailService;

    // ── Signup ─────────────────────────────────────────────
    @Transactional
    public AuthResponse signup(SignupRequest req) {
        if (userRepository.existsByEmail(req.getEmail())) {
            throw new DuplicateResourceException("Email already registered: " + req.getEmail());
        }

        User user = User.builder()
                .name(req.getName())
                .email(req.getEmail())
                .password(passwordEncoder.encode(req.getPassword()))
                .phone(req.getPhone())
                .address(req.getAddress())
                .build();

        user = userRepository.save(user);

        // Async welcome email — never blocks the signup response
        emailService.sendWelcomeEmail(user.getEmail(), user.getName());

        String token = jwtUtils.generateTokenFromEmail(user.getEmail());
        return buildResponse(user, token);
    }

    // ── Login ──────────────────────────────────────────────
    public AuthResponse login(LoginRequest req) {
        Authentication auth = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(req.getEmail(), req.getPassword()));

        String token = jwtUtils.generateToken(auth);
        User user = userRepository.findByEmail(req.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        return buildResponse(user, token);
    }

    // ── Update Profile ─────────────────────────────────────
    @Transactional
    public AuthResponse updateProfile(String email, UpdateProfileRequest req) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (req.getName()        != null) user.setName(req.getName());
        if (req.getPhone()       != null) user.setPhone(req.getPhone());
        if (req.getAddress()     != null) user.setAddress(req.getAddress());
        if (req.getProfileImage()!= null) user.setProfileImage(req.getProfileImage());

        user = userRepository.save(user);
        return buildResponse(user, jwtUtils.generateTokenFromEmail(user.getEmail()));
    }

    // ── Get Profile ────────────────────────────────────────
    public AuthResponse getProfile(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return buildResponse(user, null);
    }

    // ── Helper ─────────────────────────────────────────────
    private AuthResponse buildResponse(User user, String token) {
        return AuthResponse.builder()
                .token(token)
                .type("Bearer")
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .role(user.getRole().name())
                .loyaltyPoints(user.getLoyaltyPoints())
                .totalOrders(user.getTotalOrders())
                .address(user.getAddress())
                .phone(user.getPhone())
                .profileImage(user.getProfileImage())
                .memberSince(user.getCreatedAt() != null
                        ? user.getCreatedAt().toLocalDate().toString() : "N/A")
                .build();
    }
}
