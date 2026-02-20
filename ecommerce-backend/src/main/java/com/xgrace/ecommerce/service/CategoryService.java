package com.xgrace.ecommerce.service;

import com.xgrace.ecommerce.dto.response.CategoryResponse;
import com.xgrace.ecommerce.entity.Category;
import com.xgrace.ecommerce.exception.BadRequestException;
import com.xgrace.ecommerce.exception.ResourceNotFoundException;
import com.xgrace.ecommerce.repository.CategoryRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

/**
 * Service for Category operations.
 */
@Service
public class CategoryService {

    private final CategoryRepository categoryRepository;

    public CategoryService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    /**
     * Get all top-level categories (no parent).
     */
    public List<CategoryResponse> getAllTopLevelCategories() {
        return categoryRepository.findByParentCategoryIsNull()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    /**
     * Get all categories flat list.
     */
    public List<CategoryResponse> getAllCategories() {
        return categoryRepository.findAll()
                .stream()
                .map(this::mapToResponseFlat)
                .collect(Collectors.toList());
    }

    /**
     * Get a category by ID with its subcategories.
     */
    public CategoryResponse getCategoryById(Long categoryId) {
        Category category = categoryRepository.findById(Objects.requireNonNull(categoryId))
                .orElseThrow(() -> new ResourceNotFoundException("Category not found with ID: " + categoryId));
        return mapToResponse(category);
    }

    /**
     * Create a new category.
     */
    @Transactional
    public CategoryResponse createCategory(String categoryName, Long parentCategoryId) {
        if (categoryName == null || categoryName.isBlank()) {
            throw new BadRequestException("Category name is required");
        }

        Category.CategoryBuilder builder = Category.builder().categoryName(categoryName);

        if (parentCategoryId != null) {
            Category parentCategory = categoryRepository.findById(parentCategoryId)
                    .orElseThrow(
                            () -> new BadRequestException("Parent category not found with ID: " + parentCategoryId));
            builder.parentCategory(parentCategory);
        }

        Category category = builder.build();
        @SuppressWarnings("null")
        Category savedCategory = categoryRepository.save(category);
        return mapToResponseFlat(savedCategory);
    }

    /**
     * Update a category.
     */
    @Transactional
    public CategoryResponse updateCategory(Long categoryId, String categoryName, Long parentCategoryId) {
        Category category = categoryRepository.findById(Objects.requireNonNull(categoryId))
                .orElseThrow(() -> new ResourceNotFoundException("Category not found with ID: " + categoryId));

        if (categoryName != null && !categoryName.isBlank()) {
            category.setCategoryName(categoryName);
        }

        if (parentCategoryId != null) {
            if (parentCategoryId.equals(categoryId)) {
                throw new BadRequestException("Category cannot be its own parent");
            }
            Category parentCategory = categoryRepository.findById(parentCategoryId)
                    .orElseThrow(
                            () -> new BadRequestException("Parent category not found with ID: " + parentCategoryId));
            category.setParentCategory(parentCategory);
        }

        @SuppressWarnings("null")
        Category updatedCategory = categoryRepository.save(category);
        return mapToResponseFlat(updatedCategory);
    }

    /**
     * Delete a category (only if no products).
     */
    @Transactional
    public void deleteCategory(Long categoryId) {
        Category category = categoryRepository.findById(Objects.requireNonNull(categoryId))
                .orElseThrow(() -> new ResourceNotFoundException("Category not found with ID: " + categoryId));

        if (!category.getProducts().isEmpty()) {
            throw new BadRequestException("Cannot delete category with products. Remove products first.");
        }

        if (!category.getSubCategories().isEmpty()) {
            throw new BadRequestException("Cannot delete category with subcategories. Remove subcategories first.");
        }

        categoryRepository.delete(category);
    }

    /**
     * Map Category to response with subcategories.
     */
    private CategoryResponse mapToResponse(Category category) {
        List<CategoryResponse> subCategoryResponses = category.getSubCategories().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());

        return CategoryResponse.builder()
                .categoryId(category.getCategoryId())
                .categoryName(category.getCategoryName())
                .parentCategoryId(
                        category.getParentCategory() != null ? category.getParentCategory().getCategoryId() : null)
                .parentCategoryName(
                        category.getParentCategory() != null ? category.getParentCategory().getCategoryName() : null)
                .subCategories(subCategoryResponses.isEmpty() ? null : subCategoryResponses)
                .productCount(category.getProducts().size())
                .build();
    }

    /**
     * Map Category to flat response (no nested subcategories).
     */
    private CategoryResponse mapToResponseFlat(Category category) {
        return CategoryResponse.builder()
                .categoryId(category.getCategoryId())
                .categoryName(category.getCategoryName())
                .parentCategoryId(
                        category.getParentCategory() != null ? category.getParentCategory().getCategoryId() : null)
                .parentCategoryName(
                        category.getParentCategory() != null ? category.getParentCategory().getCategoryName() : null)
                .productCount(category.getProducts().size())
                .build();
    }
}
