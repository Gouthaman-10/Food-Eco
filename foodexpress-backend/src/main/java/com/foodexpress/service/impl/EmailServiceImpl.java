package com.foodexpress.service.impl;

import com.foodexpress.service.EmailService;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.time.Year;

/**
 * EmailServiceImpl — Gmail SMTP via Spring Boot JavaMailSender.
 *
 * Key design decisions:
 *  - All methods are @Async("emailTaskExecutor") → never blocks HTTP threads
 *  - mailSender is optional (required=false) → app starts even without SMTP config
 *  - app.mail.enabled flag guards all sends → safe in dev/test environments
 *  - All failures are logged at WARN, never thrown → email never breaks core features
 *  - HTML templates are self-contained (no Thymeleaf dependency)
 */
@Service
public class EmailServiceImpl implements EmailService {

    private static final Logger log = LoggerFactory.getLogger(EmailServiceImpl.class);

    @Autowired(required = false)
    private JavaMailSender mailSender;

    @Value("${spring.mail.username:}")
    private String fromEmail;

    @Value("${app.mail.contact-recipient:}")
    private String contactRecipient;

    @Value("${app.mail.enabled:false}")
    private boolean mailEnabled;

    @Value("${app.frontend.url:http://localhost:3000}")
    private String frontendUrl;

    // ─────────────────────────────────────────────────────────
    //  PUBLIC API IMPLEMENTATIONS
    // ─────────────────────────────────────────────────────────

    @Override
    @Async("emailTaskExecutor")
    public void sendWelcomeEmail(String to, String name) {
        log.info("[EMAIL] Sending welcome email to {}", to);
        send(to, "Welcome to FoodExpress, " + name + "!",
            buildHtml(
                "Welcome to FoodExpress!",
                "Hi <strong>" + esc(name) + "</strong>,",
                "<p style='margin:0 0 12px'>Your account has been created successfully. " +
                "Start exploring hundreds of delicious dishes from top restaurants near you.</p>" +
                infoBox("You're now a <strong>Bronze member</strong>. " +
                        "Order regularly to earn loyalty points and unlock better tiers!"),
                "Explore Food Now", frontendUrl,
                "#f59e0b"
            )
        );
    }

    @Override
    @Async("emailTaskExecutor")
    public void sendOrderConfirmation(String to, String name, String trackingId,
                                      String total, String deliveryAddress,
                                      String estimatedTime) {
        log.info("[EMAIL] Sending order confirmation to {} for order {}", to, trackingId);
        send(to, "Order Confirmed — " + trackingId,
            buildHtml(
                "Order Confirmed!",
                "Hi <strong>" + esc(name) + "</strong>, your order has been placed successfully.",
                table(new String[][]{
                    {"Tracking ID",       "<strong style='color:#f59e0b;font-size:16px'>" + trackingId + "</strong>"},
                    {"Total Amount",      "Rs. " + total},
                    {"Delivery Address",  esc(deliveryAddress)},
                    {"Estimated Arrival", estimatedTime},
                }) + infoBox("You earned <strong>10 loyalty points</strong> for this order!"),
                "Track My Order", frontendUrl,
                "#f59e0b"
            )
        );
    }

    @Override
    @Async("emailTaskExecutor")
    public void sendLoyaltyPointsEmail(String to, String name,
                                       int pointsEarned, int totalPoints) {
        log.info("[EMAIL] Sending loyalty points email to {} (+{}pts)", to, pointsEarned);
        send(to, "You earned " + pointsEarned + " loyalty points!",
            buildHtml(
                "Loyalty Points Earned!",
                "Hi <strong>" + esc(name) + "</strong>,",
                "<p style='margin:0 0 12px'>You just earned " +
                badge(pointsEarned + " pts", "#f59e0b") +
                ". Your total balance is now " +
                badge(totalPoints + " pts", "#16a34a") + ".</p>" +
                infoBox("Every <strong>100 points = Rs.1 discount</strong> on your next order. " +
                        "Refer a friend to earn a 100-point bonus!"),
                "View My Rewards", frontendUrl + "#loyalty",
                "#f59e0b"
            )
        );
    }

    @Override
    @Async("emailTaskExecutor")
    public void sendPasswordResetEmail(String to, String name, String otp) {
        log.info("[EMAIL] Sending password reset OTP to {}", to);
        send(to, "FoodExpress — Password Reset OTP",
            buildHtml(
                "Password Reset Request",
                "Hi <strong>" + esc(name) + "</strong>,",
                "<p style='margin:0 0 12px'>Your one-time password (OTP) is:</p>" +
                "<div style='font-size:36px;font-weight:900;letter-spacing:10px;" +
                "color:#f59e0b;text-align:center;padding:20px 0;background:#fef9c3;" +
                "border-radius:12px;margin:0 0 16px'>" + otp + "</div>" +
                infoBox("This OTP expires in <strong>10 minutes</strong>. " +
                        "Do not share it with anyone. If you did not request this, ignore this email."),
                null, null,
                "#dc2626"
            )
        );
    }

    @Override
    @Async("emailTaskExecutor")
    public void sendContactFormEmail(String senderName, String senderEmail,
                                     String subject, String message) {
        if (!mailEnabled || contactRecipient == null || contactRecipient.isBlank()) {
            log.info("[EMAIL DISABLED/UNCONFIGURED] Contact form from {} not forwarded", senderEmail);
            return;
        }
        log.info("[EMAIL] Forwarding contact form from {} to {}", senderEmail, contactRecipient);
        sendWithReplyTo(
            contactRecipient, senderEmail,
            "[FoodExpress Contact] " + (subject != null ? subject : "No Subject"),
            buildHtml(
                "New Contact Form Message",
                "A visitor submitted the contact form on FoodExpress.",
                table(new String[][]{
                    {"From",    esc(senderName) + " &lt;" + esc(senderEmail) + "&gt;"},
                    {"Subject", subject != null ? esc(subject) : "—"},
                    {"Message", "<span style='white-space:pre-wrap'>" + esc(message) + "</span>"},
                }),
                "Reply to " + esc(senderName), "mailto:" + senderEmail,
                "#2563eb"
            )
        );
    }

    @Override
    @Async("emailTaskExecutor")
    public void sendEmail(String to, String subject, String htmlBody) {
        send(to, subject, htmlBody);
    }

    // ─────────────────────────────────────────────────────────
    //  INTERNAL SEND METHODS
    // ─────────────────────────────────────────────────────────

    private void send(String to, String subject, String html) {
        sendWithReplyTo(to, null, subject, html);
    }

    private void sendWithReplyTo(String to, String replyTo, String subject, String html) {
        if (!mailEnabled) {
            log.info("[EMAIL DISABLED] Would send to={} subject={}", to, subject);
            return;
        }
        if (mailSender == null) {
            log.warn("[EMAIL] JavaMailSender not available — set app.mail.enabled=true and configure SMTP");
            return;
        }
        if (fromEmail == null || fromEmail.isBlank()) {
            log.warn("[EMAIL] spring.mail.username not configured — cannot send email");
            return;
        }
        try {
            MimeMessage mime = mailSender.createMimeMessage();
            MimeMessageHelper h = new MimeMessageHelper(mime, true, "UTF-8");
            h.setFrom("FoodExpress <" + fromEmail + ">");
            h.setTo(to);
            h.setSubject(subject);
            h.setText(html, true); // true = isHtml
            if (replyTo != null && !replyTo.isBlank()) h.setReplyTo(replyTo);
            mailSender.send(mime);
            log.info("[EMAIL] Sent → to={} subject={}", to, subject);
        } catch (MessagingException ex) {
            log.warn("[EMAIL] Failed → to={} | reason={}", to, ex.getMessage());
        }
    }

    // ─────────────────────────────────────────────────────────
    //  HTML TEMPLATE BUILDER
    // ─────────────────────────────────────────────────────────

    private String buildHtml(String heading, String intro, String content,
                              String btnLabel, String btnUrl, String accent) {
        String dark = darken(accent);
        var sb = new StringBuilder();
        sb.append("<!DOCTYPE html><html lang='en'><head>")
          .append("<meta charset='UTF-8'><meta name='viewport' content='width=device-width,initial-scale=1'>")
          .append("<title>FoodExpress</title></head>")
          .append("<body style='margin:0;padding:0;background:#f3f4f6;font-family:\"Segoe UI\",Arial,sans-serif'>")
          .append("<div style='max-width:600px;margin:32px auto;background:#fff;")
          .append("border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.10)'>")

          // Header gradient
          .append("<div style='background:linear-gradient(135deg,").append(accent).append(",").append(dark)
          .append(");padding:36px 32px 28px;text-align:center'>")
          .append("<div style='font-size:28px;margin-bottom:8px'>")
          .append("<span style='font-size:24px'>&#127869;</span></div>")
          .append("<h1 style='color:#fff;margin:0;font-size:26px;font-weight:900;letter-spacing:-0.5px'>FoodExpress</h1>")
          .append("<p style='color:rgba(255,255,255,0.8);margin:4px 0 0;font-size:13px'>")
          .append("Delicious food, delivered fast</p></div>")

          // Body
          .append("<div style='padding:36px 32px'>")
          .append("<h2 style='color:#111827;font-size:22px;font-weight:800;margin:0 0 14px'>")
          .append(heading).append("</h2>")
          .append("<p style='color:#374151;font-size:14px;line-height:1.65;margin:0 0 18px'>")
          .append(intro).append("</p>")
          .append("<div style='color:#374151;font-size:14px;line-height:1.65'>").append(content).append("</div>");

        // CTA Button
        if (btnLabel != null && btnUrl != null) {
            sb.append("<div style='text-align:center;margin:28px 0 8px'>")
              .append("<a href='").append(btnUrl)
              .append("' style='display:inline-block;background:").append(accent)
              .append(";color:#fff;font-weight:700;font-size:14px;padding:14px 36px;")
              .append("border-radius:12px;text-decoration:none;letter-spacing:0.3px'>")
              .append(btnLabel).append("</a></div>");
        }

        // Footer
        sb.append("</div>")
          .append("<div style='background:#f9fafb;padding:22px 32px;border-top:1px solid #e5e7eb'>")
          .append("<p style='color:#6b7280;font-size:12px;margin:0;line-height:1.6'>")
          .append("This email was sent by FoodExpress. Please do not reply to this email.</p>")
          .append("<p style='color:#9ca3af;font-size:11px;margin:10px 0 0'>")
          .append("&copy; ").append(Year.now().getValue())
          .append(" FoodExpress. All rights reserved.</p></div>")
          .append("</div></body></html>");

        return sb.toString();
    }

    // ─────────────────────────────────────────────────────────
    //  HTML COMPONENT HELPERS
    // ─────────────────────────────────────────────────────────

    /** Render a 2-column table from String[][] rows */
    private String table(String[][] rows) {
        var sb = new StringBuilder("<table style='width:100%;border-collapse:collapse;margin:16px 0'>");
        for (String[] row : rows) {
            sb.append("<tr>")
              .append("<td style='padding:10px 14px;background:#f9fafb;font-weight:600;")
              .append("font-size:13px;color:#374151;width:36%;border-radius:6px 0 0 6px;")
              .append("white-space:nowrap'>").append(row[0]).append("</td>")
              .append("<td style='padding:10px 14px;font-size:13px;color:#374151'>").append(row[1]).append("</td>")
              .append("</tr>");
        }
        sb.append("</table>");
        return sb.toString();
    }

    /** Blue info box */
    private String infoBox(String text) {
        return "<div style='background:#eff6ff;border-left:4px solid #3b82f6;padding:12px 16px;" +
               "border-radius:0 8px 8px 0;margin:16px 0;color:#1e40af;font-size:13px'>" +
               text + "</div>";
    }

    /** Inline pill badge */
    private String badge(String text, String color) {
        return "<span style='background:" + color + ";color:#fff;font-weight:700;" +
               "padding:3px 10px;border-radius:20px;font-size:13px'>" + text + "</span>";
    }

    /** Simple HTML escape */
    private String esc(String s) {
        if (s == null) return "";
        return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
                .replace("\"", "&quot;").replace("'", "&#39;");
    }

    /** Get a slightly darker shade for gradient */
    private String darken(String hex) {
        return switch (hex) {
            case "#f59e0b" -> "#d97706";
            case "#16a34a" -> "#15803d";
            case "#2563eb" -> "#1d4ed8";
            case "#dc2626" -> "#b91c1c";
            case "#9333ea" -> "#7e22ce";
            default        -> hex;
        };
    }
}
