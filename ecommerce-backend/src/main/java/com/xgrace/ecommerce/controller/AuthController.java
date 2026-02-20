package com.xgrace.ecommerce.controller;

import com.xgrace.ecommerce.dto.request.LoginRequest;
import com.xgrace.ecommerce.dto.request.RegisterRequest;
import com.xgrace.ecommerce.dto.response.ApiResponse;
import com.xgrace.ecommerce.dto.response.AuthResponse;
import com.xgrace.ecommerce.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * REST Controller for authentication endpoints.
 */
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    /**
     * Register a new user.
     * POST /api/auth/register
     */
    @PostMapping("/register")
    public ResponseEntity<ApiResponse<AuthResponse>> register(
            @Valid @RequestBody RegisterRequest request) {
        AuthResponse authResponse = authService.register(request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Registration successful", authResponse));
    }

    /**
     * Login user and return JWT token.
     * POST /api/auth/login
     */
    @PostMapping("/login")
    public ResponseEntity<ApiResponse<AuthResponse>> login(
            @Valid @RequestBody LoginRequest request) {
        AuthResponse authResponse = authService.login(request);
        return ResponseEntity.ok(ApiResponse.success("Login successful", authResponse));
    }

    /**
     * Request a password reset link (placeholder).
     * POST /api/auth/forgot-password
     * Note: Real implementation requires SMTP configuration.
     */
    @PostMapping("/forgot-password")
    public ResponseEntity<ApiResponse<Void>> forgotPassword(
            @RequestBody java.util.Map<String, String> request) {
        String email = request.get("email");
        // TODO: Implement actual password reset with email service
        // For now, always return success to avoid user enumeration
        System.out.println("Password reset requested for: " + email);
        return ResponseEntity.ok(ApiResponse.success(
                "If an account exists with this email, a password reset link has been sent.", null));
    }
}
