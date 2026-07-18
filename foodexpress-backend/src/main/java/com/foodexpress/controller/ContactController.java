package com.foodexpress.controller;
import com.foodexpress.dto.request.ContactRequest;
import com.foodexpress.dto.response.ApiResponse;
import com.foodexpress.service.impl.ContactServiceImpl;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/contact")
public class ContactController {
    @Autowired private ContactServiceImpl contactService;

    @PostMapping
    public ResponseEntity<ApiResponse<Void>> send(@Valid @RequestBody ContactRequest req) {
        contactService.processContact(req);
        return ResponseEntity.ok(ApiResponse.success("Message sent successfully!", null));
    }
}
