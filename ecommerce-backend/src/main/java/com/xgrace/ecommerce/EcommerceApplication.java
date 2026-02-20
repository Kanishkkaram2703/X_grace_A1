package com.xgrace.ecommerce;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Main entry point for the E-Commerce Backend Application.
 * 
 * @author X_Grace Team
 * @version 1.0.0
 */
@SpringBootApplication
public class EcommerceApplication {

    public static void main(String[] args) {
        SpringApplication.run(EcommerceApplication.class, args);
        System.out.println("🚀 E-Commerce Backend Started Successfully!");
    }
}
