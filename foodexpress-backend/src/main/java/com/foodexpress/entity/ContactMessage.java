package com.foodexpress.entity;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity @Table(name="contact_messages")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class ContactMessage {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false,length=100) private String name;
    @Column(nullable=false,length=150) private String email;
    @Column(length=200) private String subject;
    @Column(nullable=false,columnDefinition="TEXT") private String message;
    @Builder.Default @Column(name="is_read") private Boolean isRead = false;
    @Column(name="sent_at") private LocalDateTime sentAt;
    @PrePersist protected void onCreate() { sentAt = LocalDateTime.now(); }
}
