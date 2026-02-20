package com.xgrace.ecommerce.controller;

import com.xgrace.ecommerce.dto.request.UpdateProfileRequest;
import com.xgrace.ecommerce.dto.response.ApiResponse;
import com.xgrace.ecommerce.dto.response.ProfileResponse;
import com.xgrace.ecommerce.entity.User;
import com.xgrace.ecommerce.exception.ResourceNotFoundException;
import com.xgrace.ecommerce.repository.CartRepository;
import com.xgrace.ecommerce.repository.OrderRepository;
import com.xgrace.ecommerce.repository.UserRepository;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.Objects;

/**
 * REST Controller for User Profile operations.
 */
@RestController
@RequestMapping("/api/profile")
public class ProfileController {

    private final UserRepository userRepository;
    private final OrderRepository orderRepository;
    private final CartRepository cartRepository;

    public ProfileController(
            UserRepository userRepository,
            OrderRepository orderRepository,
            CartRepository cartRepository) {
        this.userRepository = userRepository;
        this.orderRepository = orderRepository;
        this.cartRepository = cartRepository;
    }

    /**
     * Get current user's profile.
     */
    @GetMapping
    public ResponseEntity<ApiResponse<ProfileResponse>> getProfile() {
        User user = getCurrentUser();
        ProfileResponse profile = mapToProfile(user);
        return ResponseEntity.ok(ApiResponse.success("Profile retrieved", profile));
    }

    /**
     * Update current user's profile.
     */
    @PutMapping
    public ResponseEntity<ApiResponse<ProfileResponse>> updateProfile(
            @Valid @RequestBody UpdateProfileRequest request) {
        User user = getCurrentUser();

        user.setName(request.getName());
        User updatedUser = Objects.requireNonNull(userRepository.save(user));

        ProfileResponse profile = mapToProfile(updatedUser);
        return ResponseEntity.ok(ApiResponse.success("Profile updated", profile));
    }

    /**
     * Get current authenticated user.
     */
    private User getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }

    /**
     * Map User to ProfileResponse.
     */
    private ProfileResponse mapToProfile(User user) {
        int totalOrders = orderRepository.findByUser_UserId(user.getUserId()).size();
        int cartItemCount = cartRepository.findByUser_UserId(user.getUserId())
                .map(cart -> cart.getCartItems().size())
                .orElse(0);

        return ProfileResponse.builder()
                .userId(user.getUserId())
                .name(user.getName())
                .email(user.getEmail())
                .role(user.getRole().name())
                .createdAt(user.getCreatedAt())
                .totalOrders(totalOrders)
                .cartItemCount(cartItemCount)
                .build();
    }
}
