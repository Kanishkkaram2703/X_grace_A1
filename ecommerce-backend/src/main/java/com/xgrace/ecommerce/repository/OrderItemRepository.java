package com.xgrace.ecommerce.repository;

import com.xgrace.ecommerce.entity.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

/**
 * Repository for OrderItem entity operations.
 */
@Repository
public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {

    /**
     * Find all items in an order.
     */
    List<OrderItem> findByOrder_OrderId(Long orderId);
}
