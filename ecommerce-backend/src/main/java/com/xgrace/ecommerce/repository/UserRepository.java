package com.xgrace.ecommerce.repository;

import com.xgrace.ecommerce.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

/**
 * Repository for User entity operations.
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    /**
     * Find user by email address.
     * Used for authentication and checking existing users.
     */
    Optional<User> findByEmail(String email);

    /**
     * Check if email already exists.
     */
    boolean existsByEmail(String email);
}
