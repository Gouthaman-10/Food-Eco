package com.foodexpress.service;

/**
 * EmailService — production-level abstraction over JavaMailSender.
 * All mail is sent asynchronously; failures are logged, never thrown.
 */
public interface EmailService {

    /** Welcome email after successful signup */
    void sendWelcomeEmail(String to, String name);

    /** Order confirmation with summary */
    void sendOrderConfirmation(String to, String name,
                               String trackingId, String total,
                               String deliveryAddress, String estimatedTime);

    /** Loyalty points earned notification */
    void sendLoyaltyPointsEmail(String to, String name,
                                int pointsEarned, int totalPoints);

    /** Password reset OTP (future-ready) */
    void sendPasswordResetEmail(String to, String name, String otp);

    /** Contact form — forward message to admin inbox */
    void sendContactFormEmail(String senderName, String senderEmail,
                              String subject, String message);

    /** Generic transactional email */
    void sendEmail(String to, String subject, String htmlBody);
}
