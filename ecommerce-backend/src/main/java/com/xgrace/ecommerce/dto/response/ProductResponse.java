package com.xgrace.ecommerce.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

/**
 * Response DTO for Product data.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ProductResponse {

    private Long productId;
    private String name;
    private String description;
    private BigDecimal price;
    private Integer stock;
    private Boolean isActive;
    private LocalDateTime createdAt;

    // Category info
    private Long categoryId;
    private String categoryName;

    // Product images
    private List<ProductImageResponse> images;

    /**
     * Nested DTO for product images.
     */
    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ProductImageResponse {
        private Long imageId;
        private String imageUrl;
        private Boolean isPrimary;
    }
}
