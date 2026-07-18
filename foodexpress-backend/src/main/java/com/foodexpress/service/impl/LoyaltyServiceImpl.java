package com.foodexpress.service.impl;

import com.foodexpress.dto.response.*;
import com.foodexpress.entity.*;
import com.foodexpress.exception.ResourceNotFoundException;
import com.foodexpress.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class LoyaltyServiceImpl {

    @Autowired private LoyaltyTransactionRepository loyaltyRepo;
    @Autowired private UserRepository userRepository;

    public List<LoyaltyTransactionResponse> getHistory(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return loyaltyRepo.findByUserIdOrderByCreatedAtDesc(user.getId())
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public Map<String, Object> getLoyaltySummary(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Integer earned = loyaltyRepo.getTotalPointsEarned(user.getId());
        Integer redeemed = loyaltyRepo.getTotalPointsRedeemed(user.getId());

        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("currentPoints", user.getLoyaltyPoints());
        summary.put("totalEarned", earned != null ? earned : 0);
        summary.put("totalRedeemed", redeemed != null ? Math.abs(redeemed) : 0);
        summary.put("pointsValueInDollars", user.getLoyaltyPoints() / 100.0);
        summary.put("nextRewardAt", 100 - (user.getLoyaltyPoints() % 100));
        return summary;
    }

    private LoyaltyTransactionResponse toResponse(LoyaltyTransaction lt) {
        return LoyaltyTransactionResponse.builder()
                .id(lt.getId()).points(lt.getPoints())
                .transactionType(lt.getTransactionType().name())
                .description(lt.getDescription()).orderId(lt.getOrderId())
                .discountApplied(lt.getDiscountApplied()).createdAt(lt.getCreatedAt())
                .build();
    }
}
