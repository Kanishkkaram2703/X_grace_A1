package com.xgrace.ecommerce.service;

import com.xgrace.ecommerce.dto.response.OrderResponse;
import com.xgrace.ecommerce.dto.response.OrderResponse.OrderItemResponse;
import com.xgrace.ecommerce.entity.*;
import com.xgrace.ecommerce.exception.BadRequestException;
import com.xgrace.ecommerce.exception.ResourceNotFoundException;
import com.xgrace.ecommerce.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Locale;
import java.util.Objects;
import java.util.stream.Collectors;

/**
 * Service for Order operations.
 */
@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final CartRepository cartRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public OrderService(
            OrderRepository orderRepository,
            CartRepository cartRepository,
            ProductRepository productRepository,
            UserRepository userRepository) {
        this.orderRepository = orderRepository;
        this.cartRepository = cartRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    /**
     * Get all orders for a user.
     */
    public List<OrderResponse> getUserOrders(Long userId) {
        List<Order> orders = orderRepository.findByUser_UserIdOrderByOrderDateDesc(Objects.requireNonNull(userId));
        return orders.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    /**
     * Get all orders across all users (admin).
     */
    public List<OrderResponse> getAllOrders() {
        return orderRepository.findAllByOrderByOrderDateDesc().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    /**
     * Get a single order by ID.
     */
    public OrderResponse getOrderById(Long userId, Long orderId) {
        Order order = orderRepository.findById(Objects.requireNonNull(orderId))
                .orElseThrow(() -> new ResourceNotFoundException("Order not found"));

        // Verify order belongs to user
        if (!order.getUser().getUserId().equals(userId)) {
            throw new ResourceNotFoundException("Order not found");
        }

        return mapToResponse(order);
    }

    /**
     * Create order from cart (checkout).
     */
    @Transactional
    public OrderResponse checkout(Long userId) {
        User user = userRepository.findById(Objects.requireNonNull(userId))
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Cart cart = cartRepository.findByUser_UserId(userId)
                .orElseThrow(() -> new BadRequestException("Cart is empty"));

        if (cart.getCartItems().isEmpty()) {
            throw new BadRequestException("Cart is empty");
        }

        // Validate stock and calculate total
        BigDecimal totalAmount = BigDecimal.ZERO;
        for (CartItem cartItem : cart.getCartItems()) {
            Product product = cartItem.getProduct();
            if (!product.getIsActive()) {
                throw new BadRequestException("Product '" + product.getName() + "' is no longer available");
            }
            if (product.getStock() < cartItem.getQuantity()) {
                throw new BadRequestException(
                        "Insufficient stock for '" + product.getName() + "'. Available: " + product.getStock());
            }
            totalAmount = totalAmount.add(product.getPrice().multiply(BigDecimal.valueOf(cartItem.getQuantity())));
        }

        // Create order
        Order order = Order.builder()
                .user(user)
                .totalAmount(totalAmount)
                .orderStatus(OrderStatus.PLACED)
                .paymentStatus(PaymentStatus.PENDING)
                .build();

        // Create order items and update stock
        for (CartItem cartItem : cart.getCartItems()) {
            Product product = cartItem.getProduct();

            OrderItem orderItem = OrderItem.builder()
                    .order(order)
                    .product(product)
                    .quantity(cartItem.getQuantity())
                    .price(product.getPrice())
                    .build();

            order.getOrderItems().add(orderItem);

            // Reduce stock
            product.setStock(product.getStock() - cartItem.getQuantity());
            productRepository.save(product);
        }

        // Save order
        @SuppressWarnings("null")
        Order savedOrder = orderRepository.save(order);

        // Clear cart
        cart.getCartItems().clear();
        cartRepository.save(cart);

        return mapToResponse(savedOrder);
    }

    /**
     * Cancel an order (if pending).
     */
    @Transactional
    public OrderResponse cancelOrder(Long userId, Long orderId) {
        Order order = orderRepository.findById(Objects.requireNonNull(orderId))
                .orElseThrow(() -> new ResourceNotFoundException("Order not found"));

        if (!order.getUser().getUserId().equals(userId)) {
            throw new ResourceNotFoundException("Order not found");
        }

        if (order.getOrderStatus() != OrderStatus.PLACED) {
            throw new BadRequestException("Only pending orders can be cancelled");
        }
        markOrderCancelled(order);

        Order updatedOrder = Objects.requireNonNull(orderRepository.save(order));
        return mapToResponse(updatedOrder);
    }

    /**
     * Update status of any order (admin).
     */
    @Transactional
    public OrderResponse updateOrderStatus(Long orderId, String statusValue) {
        Order order = orderRepository.findById(Objects.requireNonNull(orderId))
                .orElseThrow(() -> new ResourceNotFoundException("Order not found"));

        if (statusValue == null || statusValue.isBlank()) {
            throw new BadRequestException("Status is required");
        }

        OrderStatus targetStatus;
        try {
            targetStatus = OrderStatus.valueOf(statusValue.trim().toUpperCase(Locale.ROOT));
        } catch (IllegalArgumentException ex) {
            throw new BadRequestException("Invalid status: " + statusValue);
        }

        OrderStatus currentStatus = order.getOrderStatus();
        if (currentStatus == OrderStatus.CANCELLED && targetStatus != OrderStatus.CANCELLED) {
            throw new BadRequestException("Cancelled orders cannot be reopened");
        }
        if (currentStatus == OrderStatus.DELIVERED && targetStatus != OrderStatus.DELIVERED) {
            throw new BadRequestException("Delivered orders cannot be modified");
        }

        if (targetStatus == OrderStatus.CANCELLED) {
            markOrderCancelled(order);
        } else {
            order.setOrderStatus(targetStatus);
            if (targetStatus == OrderStatus.DELIVERED) {
                order.setPaymentStatus(PaymentStatus.SUCCESS);
            } else if (order.getPaymentStatus() != PaymentStatus.SUCCESS) {
                order.setPaymentStatus(PaymentStatus.PENDING);
            }
        }

        Order savedOrder = Objects.requireNonNull(orderRepository.save(order));
        return mapToResponse(savedOrder);
    }

    private void markOrderCancelled(Order order) {
        if (order.getOrderStatus() != OrderStatus.CANCELLED) {
            // Restore stock only on first transition to CANCELLED.
            for (OrderItem item : order.getOrderItems()) {
                Product product = item.getProduct();
                product.setStock(product.getStock() + item.getQuantity());
                productRepository.save(product);
            }
        }

        order.setOrderStatus(OrderStatus.CANCELLED);
        order.setPaymentStatus(PaymentStatus.FAILED);
    }

    /**
     * Map Order entity to OrderResponse DTO.
     */
    private OrderResponse mapToResponse(Order order) {
        List<OrderItemResponse> items = order.getOrderItems().stream()
                .map(item -> {
                    Product product = item.getProduct();
                    String primaryImage = product.getImages().stream()
                            .filter(img -> Boolean.TRUE.equals(img.getIsPrimary()))
                            .findFirst()
                            .map(img -> img.getImageUrl())
                            .orElse(product.getImages().isEmpty() ? null : product.getImages().get(0).getImageUrl());

                    return OrderItemResponse.builder()
                            .orderItemId(item.getOrderItemId())
                            .productId(product.getProductId())
                            .productName(product.getName())
                            .productImage(primaryImage)
                            .price(item.getPrice())
                            .quantity(item.getQuantity())
                            .itemTotal(item.getPrice().multiply(BigDecimal.valueOf(item.getQuantity())))
                            .build();
                })
                .collect(Collectors.toList());

        return OrderResponse.builder()
                .orderId(order.getOrderId())
                .orderDate(order.getOrderDate())
                .totalAmount(order.getTotalAmount())
                .orderStatus(order.getOrderStatus().name())
                .paymentStatus(order.getPaymentStatus().name())
                .items(items)
                .build();
    }
}
