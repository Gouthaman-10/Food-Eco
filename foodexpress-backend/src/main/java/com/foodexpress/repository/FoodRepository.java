package com.foodexpress.repository;
import com.foodexpress.entity.Food;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface FoodRepository extends JpaRepository<Food, Long> {
    List<Food> findByIsActiveTrueOrderByIdAsc();
    List<Food> findByCategoryIdAndIsActiveTrueOrderByIdAsc(String categoryId);
    List<Food> findByNameContainingIgnoreCaseAndIsActiveTrue(String name);
}
