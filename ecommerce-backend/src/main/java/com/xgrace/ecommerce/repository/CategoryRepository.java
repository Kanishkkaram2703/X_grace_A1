package com.xgrace.ecommerce.repository;

import com.xgrace.ecommerce.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

/**
 * Repository for Category entity operations.
 */
@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {

    /**
     * Find all root categories (categories without parent).
     */
    List<Category> findByParentCategoryIsNull();

    /**
     * Find all subcategories of a parent category.
     */
    List<Category> findByParentCategory_CategoryId(Long parentCategoryId);

    /**
     * Check if category name already exists.
     */
    boolean existsByCategoryName(String categoryName);
}
