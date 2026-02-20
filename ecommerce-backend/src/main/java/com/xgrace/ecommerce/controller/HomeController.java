package com.xgrace.ecommerce.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

/**
 * Home Controller - provides a welcome endpoint at the root URL.
 */
@RestController
public class HomeController {

    @GetMapping("/")
    public ResponseEntity<Map<String, Object>> home() {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Welcome to X-Grace E-Commerce API!");
        response.put("version", "1.0.0");
        response.put("timestamp", LocalDateTime.now().toString());

        Map<String, String> endpoints = new HashMap<>();
        endpoints.put("products", "/api/products");
        endpoints.put("categories", "/api/categories");
        endpoints.put("auth_login", "POST /api/auth/login");
        endpoints.put("auth_register", "POST /api/auth/register");
        endpoints.put("cart", "/api/cart (requires auth)");
        endpoints.put("orders", "/api/orders (requires auth)");
        endpoints.put("profile", "/api/profile (requires auth)");

        response.put("availableEndpoints", endpoints);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/api/health")
    public ResponseEntity<Map<String, Object>> health() {
        Map<String, Object> response = new HashMap<>();
        response.put("status", "UP");
        response.put("timestamp", LocalDateTime.now().toString());
        return ResponseEntity.ok(response);
    }

    /**
     * Return empty response for favicon requests to prevent stack traces in logs.
     */
    @GetMapping("/favicon.ico")
    public ResponseEntity<Void> favicon() {
        return ResponseEntity.noContent().build();
    }
}
