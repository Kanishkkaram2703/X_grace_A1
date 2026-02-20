package com.xgrace.ecommerce.repository;

import com.xgrace.ecommerce.entity.Payment;
import com.xgrace.ecommerce.entity.PaymentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

/**
 * Repository for Payment entity operations.
 */
@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {

    /**
     * Find payment by order ID.
     */
    Optional<Payment> findByOrder_OrderId(Long orderId);

    /**
     * Find payments by status.
     */
    List<Payment> findByPaymentStatus(PaymentStatus paymentStatus);

    /**
     * Find payment by transaction ID.
     */
    Optional<Payment> findByTransactionId(String transactionId);
}
