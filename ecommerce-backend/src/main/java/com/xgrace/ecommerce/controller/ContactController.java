package com.xgrace.ecommerce.controller;

import com.xgrace.ecommerce.dto.request.ContactRequest;
import com.xgrace.ecommerce.dto.response.ApiResponse;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * REST Controller for contact form submissions.
 */
@RestController
@RequestMapping("/api/contact")
public class ContactController {

    /**
     * Submit a contact form message.
     * POST /api/contact
     */
    @PostMapping
    public ResponseEntity<ApiResponse<Void>> submitContact(
            @Valid @RequestBody ContactRequest request) {
        // TODO: Integrate with email service or persist to DB
        // For now, just acknowledge receipt
        System.out.println("Contact form submitted by: " + request.getName()
                + " (" + request.getEmail() + ") - Subject: " + request.getSubject());
        return ResponseEntity.ok(ApiResponse.success("Message received! We'll get back to you shortly.", null));
    }
}
