package com.xgrace.ecommerce.repository;

import com.xgrace.ecommerce.entity.Order;
import com.xgrace.ecommerce.entity.OrderStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

/**
 * Repository for Order entity operations.
 */
@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

    /**
     * Find all orders for a user.
     */
    List<Order> findByUser_UserId(Long userId);

    /**
     * Find all orders for a user, ordered by date descending.
     */
    List<Order> findByUser_UserIdOrderByOrderDateDesc(Long userId);

    /**
     * Find all orders across all users, ordered by newest first.
     */
    List<Order> findAllByOrderByOrderDateDesc();

    /**
     * Find orders by status.
     */
    List<Order> findByOrderStatus(OrderStatus orderStatus);
}
