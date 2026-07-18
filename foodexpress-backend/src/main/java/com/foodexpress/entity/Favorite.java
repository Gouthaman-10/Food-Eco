package com.foodexpress.entity;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name="favorites",
    uniqueConstraints=@UniqueConstraint(columnNames={"user_id","food_id"}),
    indexes=@Index(name="idx_fav_user",columnList="user_id"))
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Favorite {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="user_id",nullable=false) private User user;
    @Column(name="food_id",nullable=false) private Long foodId;
    @Column(name="food_name",length=200) private String foodName;
    @Column(length=500) private String image;
    @Column(precision=10,scale=2) private BigDecimal price;
    @Column(name="added_at") private LocalDateTime addedAt;
    @PrePersist protected void onCreate() { addedAt = LocalDateTime.now(); }
}
