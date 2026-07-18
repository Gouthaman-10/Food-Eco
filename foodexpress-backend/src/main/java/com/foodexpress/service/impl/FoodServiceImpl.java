package com.foodexpress.service.impl;
import com.foodexpress.dto.request.FoodRequest;
import com.foodexpress.dto.response.FoodResponse;
import com.foodexpress.entity.Food;
import com.foodexpress.exception.ResourceNotFoundException;
import com.foodexpress.repository.FoodRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class FoodServiceImpl {
    @Autowired private FoodRepository foodRepo;

    public List<FoodResponse> getAllFoods() {
        return foodRepo.findByIsActiveTrueOrderByIdAsc().stream().map(this::toDto).collect(Collectors.toList());
    }
    public List<FoodResponse> getFoodsByCategory(String cat) {
        return foodRepo.findByCategoryIdAndIsActiveTrueOrderByIdAsc(cat).stream().map(this::toDto).collect(Collectors.toList());
    }
    public List<FoodResponse> searchFoods(String q) {
        return foodRepo.findByNameContainingIgnoreCaseAndIsActiveTrue(q).stream().map(this::toDto).collect(Collectors.toList());
    }
    public FoodResponse getById(Long id) {
        return toDto(foodRepo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Food not found: " + id)));
    }
    @Transactional
    public FoodResponse add(FoodRequest req) {
        return toDto(foodRepo.save(Food.builder()
            .name(req.getName()).description(req.getDescription()).price(req.getPrice())
            .image(req.getImage()).categoryId(req.getCategoryId()).categoryName(req.getCategoryName())
            .prepTime(req.getPrepTime()).isVeg(req.getIsVeg() != null && req.getIsVeg()).build()));
    }
    @Transactional
    public FoodResponse update(Long id, FoodRequest req) {
        Food f = foodRepo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Food not found: " + id));
        if (req.getName()        != null) f.setName(req.getName());
        if (req.getDescription() != null) f.setDescription(req.getDescription());
        if (req.getPrice()       != null) f.setPrice(req.getPrice());
        if (req.getImage()       != null) f.setImage(req.getImage());
        if (req.getCategoryId()  != null) f.setCategoryId(req.getCategoryId());
        if (req.getCategoryName()!= null) f.setCategoryName(req.getCategoryName());
        if (req.getPrepTime()    != null) f.setPrepTime(req.getPrepTime());
        if (req.getIsVeg()       != null) f.setIsVeg(req.getIsVeg());
        return toDto(foodRepo.save(f));
    }
    @Transactional
    public void delete(Long id) {
        Food f = foodRepo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Food not found: " + id));
        f.setIsActive(false); foodRepo.save(f);
    }
    private FoodResponse toDto(Food f) {
        return FoodResponse.builder().id(f.getId()).name(f.getName()).description(f.getDescription())
            .price(f.getPrice()).image(f.getImage()).categoryId(f.getCategoryId())
            .categoryName(f.getCategoryName()).rating(f.getRating()).reviewCount(f.getReviewCount())
            .prepTime(f.getPrepTime()).isVeg(f.getIsVeg()).isActive(f.getIsActive()).createdAt(f.getCreatedAt()).build();
    }
}
