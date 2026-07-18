package com.foodexpress.entity;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity @Table(name="cart_items")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class CartItem {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="cart_id",nullable=false) private Cart cart;
    @Column(name="food_id",nullable=false) private Long foodId;
    @Column(name="food_name",nullable=false,length=200) private String foodName;
    @Column(nullable=false,precision=10,scale=2) private BigDecimal price;
    @Builder.Default @Column(nullable=false) private Integer quantity = 1;
    @Column(length=500) private String image;
    @Column(name="custom_instructions",length=500) private String customInstructions;
    @Column(name="added_at") private LocalDateTime addedAt;
    @PrePersist protected void onCreate() { addedAt = LocalDateTime.now(); }
}
