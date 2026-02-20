package com.xgrace.ecommerce.service;

import com.xgrace.ecommerce.dto.request.CreateProductRequest;
import com.xgrace.ecommerce.dto.request.UpdateProductRequest;
import com.xgrace.ecommerce.dto.response.ProductResponse;
import com.xgrace.ecommerce.dto.response.ProductResponse.ProductImageResponse;
import com.xgrace.ecommerce.entity.Category;
import com.xgrace.ecommerce.entity.Product;
import com.xgrace.ecommerce.entity.ProductImage;
import com.xgrace.ecommerce.exception.BadRequestException;
import com.xgrace.ecommerce.exception.ResourceNotFoundException;
import com.xgrace.ecommerce.repository.CategoryRepository;
import com.xgrace.ecommerce.repository.ProductRepository;
import com.xgrace.ecommerce.repository.ProductImageRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.Objects;
import java.util.UUID;
import java.util.stream.Collectors;

/**
 * Service for Product CRUD operations and image management.
 */
@Service
public class ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final ProductImageRepository productImageRepository;

    // Configure upload directory - can be externalized to application.properties
    private static final String UPLOAD_DIR = "uploads/products";

    public ProductService(
            ProductRepository productRepository,
            CategoryRepository categoryRepository,
            ProductImageRepository productImageRepository) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
        this.productImageRepository = productImageRepository;
    }

    /**
     * Get all active products (public).
     */
    public List<ProductResponse> getAllActiveProducts() {
        return productRepository.findByIsActiveTrue()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    /**
     * Get all products including inactive (admin).
     */
    public List<ProductResponse> getAllProducts() {
        return productRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    /**
     * Get products by category.
     */
    public List<ProductResponse> getProductsByCategory(Long categoryId) {
        return productRepository.findByCategory_CategoryIdAndIsActiveTrue(categoryId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    /**
     * Search products by name.
     */
    public List<ProductResponse> searchProducts(String query) {
        return productRepository.findByNameContainingIgnoreCase(query)
                .stream()
                .filter(Product::getIsActive)
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    /**
     * Get single product by ID.
     */
    public ProductResponse getProductById(Long productId) {
        Product product = productRepository.findById(Objects.requireNonNull(productId))
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with ID: " + productId));
        return mapToResponse(product);
    }

    /**
     * Create a new product (admin only).
     */
    @Transactional
    public ProductResponse createProduct(CreateProductRequest request) {
        Category category = categoryRepository.findById(Objects.requireNonNull(request.getCategoryId()))
                .orElseThrow(() -> new BadRequestException("Category not found with ID: " + request.getCategoryId()));

        Product product = Product.builder()
                .name(request.getName())
                .description(request.getDescription())
                .price(request.getPrice())
                .stock(request.getStock())
                .isActive(request.getIsActive() != null ? request.getIsActive() : true)
                .category(category)
                .build();

        @SuppressWarnings("null")
        Product savedProduct = productRepository.save(product);
        return mapToResponse(savedProduct);
    }

    /**
     * Update an existing product (admin only).
     */
    @Transactional
    public ProductResponse updateProduct(Long productId, UpdateProductRequest request) {
        Product product = productRepository.findById(Objects.requireNonNull(productId))
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with ID: " + productId));

        if (request.getName() != null) {
            product.setName(request.getName());
        }
        if (request.getDescription() != null) {
            product.setDescription(request.getDescription());
        }
        if (request.getPrice() != null) {
            product.setPrice(request.getPrice());
        }
        if (request.getStock() != null) {
            product.setStock(request.getStock());
        }
        if (request.getIsActive() != null) {
            product.setIsActive(request.getIsActive());
        }
        if (request.getCategoryId() != null) {
            Category category = categoryRepository.findById(Objects.requireNonNull(request.getCategoryId()))
                    .orElseThrow(
                            () -> new BadRequestException("Category not found with ID: " + request.getCategoryId()));
            product.setCategory(category);
        }

        @SuppressWarnings("null")
        Product updatedProduct = productRepository.save(product);
        return mapToResponse(updatedProduct);
    }

    /**
     * Delete a product (admin only).
     */
    @Transactional
    public void deleteProduct(Long productId) {
        Product product = productRepository.findById(Objects.requireNonNull(productId))
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with ID: " + productId));

        // Delete associated images from filesystem
        for (ProductImage image : product.getImages()) {
            deleteImageFile(image.getImageUrl());
        }

        productRepository.delete(product);
    }

    /**
     * Add image to a product.
     */
    @Transactional
    public ProductResponse addProductImage(Long productId, MultipartFile file, Boolean isPrimary) throws IOException {
        Product product = productRepository.findById(Objects.requireNonNull(productId))
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with ID: " + productId));

        // Validate file
        if (file.isEmpty()) {
            throw new BadRequestException("File is empty");
        }

        String contentType = file.getContentType();
        if (contentType == null || !contentType.startsWith("image/")) {
            throw new BadRequestException("Only image files are allowed");
        }

        // Create upload directory if not exists
        Path uploadPath = Paths.get(UPLOAD_DIR);
        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }

        // Generate unique filename
        String originalFilename = file.getOriginalFilename();
        String extension = originalFilename != null && originalFilename.contains(".")
                ? originalFilename.substring(originalFilename.lastIndexOf("."))
                : ".jpg";
        String uniqueFilename = UUID.randomUUID().toString() + extension;
        Path filePath = uploadPath.resolve(uniqueFilename);

        // Save file
        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

        // If this is primary, unset other primary images
        if (Boolean.TRUE.equals(isPrimary)) {
            product.getImages().forEach(img -> img.setIsPrimary(false));
        }

        // Create image record
        ProductImage productImage = ProductImage.builder()
                .product(product)
                .imageUrl("/uploads/products/" + uniqueFilename)
                .isPrimary(isPrimary != null ? isPrimary : product.getImages().isEmpty())
                .build();

        product.getImages().add(productImage);
        productRepository.save(product);

        return mapToResponse(product);
    }

    /**
     * Remove image from a product.
     */
    @Transactional
    public ProductResponse removeProductImage(Long productId, Long imageId) {
        Product product = productRepository.findById(Objects.requireNonNull(productId))
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with ID: " + productId));

        ProductImage imageToRemove = product.getImages().stream()
                .filter(img -> img.getImageId().equals(imageId))
                .findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Image not found with ID: " + imageId));

        // Delete file from filesystem
        deleteImageFile(imageToRemove.getImageUrl());

        // Remove from product
        product.getImages().remove(imageToRemove);
        productImageRepository.delete(imageToRemove);

        // If removed image was primary, set first remaining as primary
        if (imageToRemove.getIsPrimary() && !product.getImages().isEmpty()) {
            product.getImages().get(0).setIsPrimary(true);
        }

        productRepository.save(product);
        return mapToResponse(product);
    }

    /**
     * Helper to delete image file from filesystem.
     */
    private void deleteImageFile(String imageUrl) {
        try {
            if (imageUrl != null && imageUrl.startsWith("/uploads/")) {
                Path filePath = Paths.get(imageUrl.substring(1)); // Remove leading /
                Files.deleteIfExists(filePath);
            }
        } catch (IOException e) {
            // Log but don't fail - file might already be deleted
        }
    }

    /**
     * Map Product entity to ProductResponse DTO.
     */
    private ProductResponse mapToResponse(Product product) {
        List<ProductImageResponse> imageResponses = product.getImages().stream()
                .map(img -> ProductImageResponse.builder()
                        .imageId(img.getImageId())
                        .imageUrl(img.getImageUrl())
                        .isPrimary(img.getIsPrimary())
                        .build())
                .collect(Collectors.toList());

        return ProductResponse.builder()
                .productId(product.getProductId())
                .name(product.getName())
                .description(product.getDescription())
                .price(product.getPrice())
                .stock(product.getStock())
                .isActive(product.getIsActive())
                .createdAt(product.getCreatedAt())
                .categoryId(product.getCategory().getCategoryId())
                .categoryName(product.getCategory().getCategoryName())
                .images(imageResponses)
                .build();
    }
}
