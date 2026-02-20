package com.xgrace.ecommerce.repository;

import com.xgrace.ecommerce.entity.ProductImage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

/**
 * Repository for ProductImage entity operations.
 */
@Repository
public interface ProductImageRepository extends JpaRepository<ProductImage, Long> {

    /**
     * Find all images for a product.
     */
    List<ProductImage> findByProduct_ProductId(Long productId);

    /**
     * Find the primary image for a product.
     */
    Optional<ProductImage> findByProduct_ProductIdAndIsPrimaryTrue(Long productId);
}
