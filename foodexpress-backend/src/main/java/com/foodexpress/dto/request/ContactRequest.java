package com.foodexpress.dto.request;
import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class ContactRequest {
    @NotBlank @Size(min=2,max=100) private String name;
    @NotBlank @Email private String email;
    @Size(max=200) private String subject;
    @NotBlank @Size(min=5,max=2000) private String message;
}
