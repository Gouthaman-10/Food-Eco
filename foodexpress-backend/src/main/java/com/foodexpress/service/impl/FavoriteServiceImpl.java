package com.foodexpress.service.impl;
import com.foodexpress.dto.request.FavoriteRequest;
import com.foodexpress.dto.response.FavoriteResponse;
import com.foodexpress.entity.*;
import com.foodexpress.exception.ResourceNotFoundException;
import com.foodexpress.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class FavoriteServiceImpl {
    @Autowired private FavoriteRepository favRepo;
    @Autowired private UserRepository userRepo;

    public List<FavoriteResponse> getAll(String email) {
        User user = getUser(email);
        return favRepo.findByUserIdOrderByAddedAtDesc(user.getId()).stream().map(this::toDto).collect(Collectors.toList());
    }
    @Transactional
    public FavoriteResponse add(String email, FavoriteRequest req) {
        User user = getUser(email);
        if (favRepo.existsByUserIdAndFoodId(user.getId(), req.getFoodId()))
            return toDto(favRepo.findByUserIdAndFoodId(user.getId(), req.getFoodId()).orElseThrow());
        return toDto(favRepo.save(Favorite.builder().user(user).foodId(req.getFoodId())
            .foodName(req.getFoodName()).image(req.getImage()).price(req.getPrice()).build()));
    }
    @Transactional
    public void remove(String email, Long foodId) { favRepo.deleteByUserIdAndFoodId(getUser(email).getId(), foodId); }
    public boolean check(String email, Long foodId) { return favRepo.existsByUserIdAndFoodId(getUser(email).getId(), foodId); }
    private User getUser(String e) { return userRepo.findByEmail(e).orElseThrow(() -> new ResourceNotFoundException("User not found")); }
    private FavoriteResponse toDto(Favorite f) {
        return FavoriteResponse.builder().id(f.getId()).foodId(f.getFoodId()).foodName(f.getFoodName())
            .image(f.getImage()).price(f.getPrice()).addedAt(f.getAddedAt()).build();
    }
}
