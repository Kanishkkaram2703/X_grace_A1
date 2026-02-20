package com.xgrace.ecommerce.repository;

import com.xgrace.ecommerce.entity.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

/**
 * Repository for CartItem entity operations.
 */
@Repository
public interface CartItemRepository extends JpaRepository<CartItem, Long> {

    /**
     * Find all items in a cart.
     */
    List<CartItem> findByCart_CartId(Long cartId);

    /**
     * Find a specific product in a cart.
     */
    Optional<CartItem> findByCart_CartIdAndProduct_ProductId(Long cartId, Long productId);

    /**
     * Delete all items from a cart.
     */
    void deleteByCart_CartId(Long cartId);
}
