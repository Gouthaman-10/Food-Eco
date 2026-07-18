package com.foodexpress.repository;
import com.foodexpress.entity.LoyaltyTransaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface LoyaltyTransactionRepository extends JpaRepository<LoyaltyTransaction, Long> {
    List<LoyaltyTransaction> findByUserIdOrderByCreatedAtDesc(Long userId);

    @Query("SELECT COALESCE(SUM(t.points),0) FROM LoyaltyTransaction t WHERE t.user.id=:userId AND t.transactionType='EARNED'")
    Integer getTotalPointsEarned(Long userId);

    @Query("SELECT COALESCE(SUM(t.points),0) FROM LoyaltyTransaction t WHERE t.user.id=:userId AND t.transactionType='REDEEMED'")
    Integer getTotalPointsRedeemed(Long userId);
}
