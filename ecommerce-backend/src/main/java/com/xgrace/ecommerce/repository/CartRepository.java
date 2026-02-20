package com.xgrace.ecommerce.repository;

import com.xgrace.ecommerce.entity.Cart;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

/**
 * Repository for Cart entity operations.
 */
@Repository
public interface CartRepository extends JpaRepository<Cart, Long> {

    /**
     * Find cart by user ID.
     */
    Optional<Cart> findByUser_UserId(Long userId);
}
