package com.xgrace.ecommerce.service;

import com.xgrace.ecommerce.dto.request.AddToCartRequest;
import com.xgrace.ecommerce.dto.response.CartResponse;
import com.xgrace.ecommerce.dto.response.CartResponse.CartItemResponse;
import com.xgrace.ecommerce.entity.Cart;
import com.xgrace.ecommerce.entity.CartItem;
import com.xgrace.ecommerce.entity.Product;
import com.xgrace.ecommerce.entity.User;
import com.xgrace.ecommerce.exception.BadRequestException;
import com.xgrace.ecommerce.exception.ResourceNotFoundException;
import com.xgrace.ecommerce.repository.CartRepository;
import com.xgrace.ecommerce.repository.CartItemRepository;
import com.xgrace.ecommerce.repository.ProductRepository;
import com.xgrace.ecommerce.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import java.util.stream.Collectors;

/**
 * Service for Shopping Cart operations.
 */
@Service
public class CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public CartService(
            CartRepository cartRepository,
            CartItemRepository cartItemRepository,
            ProductRepository productRepository,
            UserRepository userRepository) {
        this.cartRepository = cartRepository;
        this.cartItemRepository = cartItemRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    /**
     * Get the user's cart. Creates one if it doesn't exist.
     */
    @Transactional
    public CartResponse getCart(Long userId) {
        Cart cart = getOrCreateCart(userId);
        return mapToResponse(cart);
    }

    /**
     * Add item to cart or update quantity if already exists.
     */
    @Transactional
    public CartResponse addToCart(Long userId, AddToCartRequest request) {
        Cart cart = getOrCreateCart(userId);

        Product product = productRepository.findById(Objects.requireNonNull(request.getProductId()))
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));

        if (!product.getIsActive()) {
            throw new BadRequestException("Product is not available");
        }

        if (product.getStock() < request.getQuantity()) {
            throw new BadRequestException("Insufficient stock. Available: " + product.getStock());
        }

        // Check if product already in cart
        Optional<CartItem> existingItem = cart.getCartItems().stream()
                .filter(item -> item.getProduct().getProductId().equals(request.getProductId()))
                .findFirst();

        if (existingItem.isPresent()) {
            // Update quantity
            CartItem item = existingItem.get();
            int newQuantity = item.getQuantity() + request.getQuantity();

            if (newQuantity > product.getStock()) {
                throw new BadRequestException(
                        "Cannot add more. Total would exceed available stock: " + product.getStock());
            }

            item.setQuantity(newQuantity);
        } else {
            // Add new item
            CartItem newItem = CartItem.builder()
                    .cart(cart)
                    .product(product)
                    .quantity(request.getQuantity())
                    .build();
            cart.getCartItems().add(newItem);
        }

        Cart savedCart = cartRepository.save(cart);
        return mapToResponse(Objects.requireNonNull(savedCart));
    }

    /**
     * Update item quantity in cart.
     */
    @Transactional
    public CartResponse updateCartItem(Long userId, Long cartItemId, Integer quantity) {
        Cart cart = getOrCreateCart(userId);

        CartItem item = cart.getCartItems().stream()
                .filter(i -> i.getCartItemId().equals(cartItemId))
                .findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found"));

        if (quantity <= 0) {
            // Remove item if quantity is 0 or less
            cart.getCartItems().remove(item);
            cartItemRepository.delete(Objects.requireNonNull(item));
        } else {
            if (quantity > item.getProduct().getStock()) {
                throw new BadRequestException("Insufficient stock. Available: " + item.getProduct().getStock());
            }
            item.setQuantity(quantity);
        }

        Cart savedCart = cartRepository.save(cart);
        return mapToResponse(Objects.requireNonNull(savedCart));
    }

    /**
     * Remove item from cart.
     */
    @Transactional
    public CartResponse removeFromCart(Long userId, Long cartItemId) {
        Cart cart = getOrCreateCart(userId);

        CartItem item = cart.getCartItems().stream()
                .filter(i -> i.getCartItemId().equals(cartItemId))
                .findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found"));

        cart.getCartItems().remove(item);
        cartItemRepository.delete(Objects.requireNonNull(item));

        Cart savedCart = cartRepository.save(cart);
        return mapToResponse(Objects.requireNonNull(savedCart));
    }

    /**
     * Clear all items from cart.
     */
    @Transactional
    public CartResponse clearCart(Long userId) {
        Cart cart = getOrCreateCart(userId);
        cart.getCartItems().clear();

        Cart savedCart = cartRepository.save(cart);
        return mapToResponse(Objects.requireNonNull(savedCart));
    }

    /**
     * Get or create cart for user.
     */
    private Cart getOrCreateCart(Long userId) {
        return cartRepository.findByUser_UserId(Objects.requireNonNull(userId))
                .orElseGet(() -> {
                    User user = userRepository.findById(userId)
                            .orElseThrow(() -> new ResourceNotFoundException("User not found"));

                    Cart newCart = Cart.builder()
                            .user(user)
                            .build();

                    @SuppressWarnings("null")
                    Cart savedCart = cartRepository.save(newCart);
                    return savedCart;
                });
    }

    /**
     * Map Cart entity to CartResponse DTO.
     */
    private CartResponse mapToResponse(Cart cart) {
        List<CartItemResponse> items = cart.getCartItems().stream()
                .map(item -> {
                    Product product = item.getProduct();
                    String primaryImage = product.getImages().stream()
                            .filter(img -> Boolean.TRUE.equals(img.getIsPrimary()))
                            .findFirst()
                            .map(img -> img.getImageUrl())
                            .orElse(product.getImages().isEmpty() ? null : product.getImages().get(0).getImageUrl());

                    return CartItemResponse.builder()
                            .cartItemId(item.getCartItemId())
                            .productId(product.getProductId())
                            .productName(product.getName())
                            .productImage(primaryImage)
                            .price(product.getPrice())
                            .quantity(item.getQuantity())
                            .itemTotal(product.getPrice().multiply(BigDecimal.valueOf(item.getQuantity())))
                            .availableStock(product.getStock())
                            .build();
                })
                .collect(Collectors.toList());

        BigDecimal subtotal = items.stream()
                .map(CartItemResponse::getItemTotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        int totalItems = items.stream()
                .mapToInt(CartItemResponse::getQuantity)
                .sum();

        return CartResponse.builder()
                .cartId(cart.getCartId())
                .items(items)
                .totalItems(totalItems)
                .subtotal(subtotal)
                .build();
    }
}
