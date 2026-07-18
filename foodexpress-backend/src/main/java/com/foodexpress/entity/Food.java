package com.foodexpress.entity;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity @Table(name="foods",indexes={@Index(name="idx_food_cat",columnList="category_id"),@Index(name="idx_food_active",columnList="is_active")})
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Food {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false,length=200) private String name;
    @Column(length=1000) private String description;
    @Column(nullable=false,precision=10,scale=2) private BigDecimal price;
    @Column(length=500) private String image;
    @Column(name="category_id",length=50) private String categoryId;
    @Column(name="category_name",length=100) private String categoryName;
    @Builder.Default @Column(precision=3,scale=1) private BigDecimal rating = BigDecimal.valueOf(4.5);
    @Builder.Default @Column(name="review_count") private Integer reviewCount = 0;
    @Column(name="prep_time",length=30) private String prepTime;
    @Builder.Default @Column(name="is_veg") private Boolean isVeg = false;
    @Builder.Default @Column(name="is_active") private Boolean isActive = true;
    @Column(name="created_at") private LocalDateTime createdAt;
    @Column(name="updated_at") private LocalDateTime updatedAt;
    @PrePersist protected void onCreate() { createdAt = updatedAt = LocalDateTime.now(); }
    @PreUpdate  protected void onUpdate() { updatedAt = LocalDateTime.now(); }
}
