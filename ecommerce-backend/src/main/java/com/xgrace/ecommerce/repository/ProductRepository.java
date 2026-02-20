package com.xgrace.ecommerce.repository;

import com.xgrace.ecommerce.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

/**
 * Repository for Product entity operations.
 */
@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    /**
     * Find all products in a category.
     */
    List<Product> findByCategory_CategoryId(Long categoryId);

    /**
     * Find all active products.
     */
    List<Product> findByIsActiveTrue();

    /**
     * Find active products in a category.
     */
    List<Product> findByCategory_CategoryIdAndIsActiveTrue(Long categoryId);

    /**
     * Search products by name (case-insensitive).
     */
    List<Product> findByNameContainingIgnoreCase(String name);
}
