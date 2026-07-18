package com.foodexpress.repository;
import com.foodexpress.entity.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ReviewRepository extends JpaRepository<Review, Long> {
    List<Review> findByFoodIdOrderByCreatedAtDesc(Integer foodId);
    List<Review> findByUserIdOrderByCreatedAtDesc(Long userId);
    boolean existsByUserIdAndFoodIdAndOrderId(Long userId, Integer foodId, Long orderId);

    @Query("SELECT AVG(r.rating) FROM Review r WHERE r.foodId=:foodId")
    Double findAverageRatingByFoodId(Integer foodId);

    @Query("SELECT COUNT(r) FROM Review r WHERE r.foodId=:foodId")
    Long countByFoodId(Integer foodId);
}
