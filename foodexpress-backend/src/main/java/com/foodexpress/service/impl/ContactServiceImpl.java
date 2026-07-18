package com.foodexpress.service.impl;

import com.foodexpress.dto.request.ContactRequest;
import com.foodexpress.entity.ContactMessage;
import com.foodexpress.repository.ContactMessageRepository;
import com.foodexpress.service.EmailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ContactServiceImpl {

    @Autowired private ContactMessageRepository contactRepo;
    @Autowired private EmailService             emailService;

    @Transactional
    public void processContact(ContactRequest req) {
        // 1. Always persist to DB (works even with mail disabled)
        contactRepo.save(ContactMessage.builder()
                .name(req.getName()).email(req.getEmail())
                .subject(req.getSubject()).message(req.getMessage())
                .build());

        // 2. Forward async via EmailService (gracefully skipped if mail disabled)
        emailService.sendContactFormEmail(
                req.getName(), req.getEmail(),
                req.getSubject(), req.getMessage());
    }
}
