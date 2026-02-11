package com.cdac.esaadhya.otp.service;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.Random;

import org.bson.Document;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import com.cdac.esaadhya.otp.model.IdentifierType;
import com.cdac.esaadhya.otp.model.OTPVerification;
import com.cdac.esaadhya.otp.repository.OTPVerificationRepository;

@Service
public class OTPService {
    
    @Autowired
    private OTPVerificationRepository otpVerificationRepository;

    @Autowired
    private JavaMailSender mailSender;

    @Autowired
    private MongoTemplate mongoTemplate;

    public void generateAndSendOTP(String email) {
        // Fetch configuration from m_otp_config
        Document config = mongoTemplate.getCollection("m_otp_config").find().first();
        if (config == null) {
            config = mongoTemplate.getCollection("m_otp").find().first(); // Fallback
        }
        if (config == null) {
            throw new RuntimeException("OTP configuration not found in the database");
        }

        int otpExpiryMinutes = config.getInteger("otp_expiry_time");

        // Get resend time in SECONDS
        int otpResendSeconds;
        if (config.containsKey("otp_resend_seconds")) {
            otpResendSeconds = config.getInteger("otp_resend_seconds");
        } else {
            Number resendTime = (Number) config.get("otp_resend_time");
            otpResendSeconds = (int) (resendTime.doubleValue() * 60);
        }

        // Find existing OTP verification record BY IDENTIFIER
        OTPVerification otpVerification = otpVerificationRepository.findByIdentifier(email)
            .orElse(null);

        // Check if OTP exists and is still valid
        if (otpVerification != null && otpVerification.getOtpExpiryTime() != null 
            && LocalDateTime.now().isBefore(otpVerification.getOtpExpiryTime())) {

            // OTP exists and is still valid - check if resend is allowed
            LocalDateTime resendAllowedTime = otpVerification.getOtpResendAllowedAt();

            if (LocalDateTime.now().isBefore(resendAllowedTime)) {
                // Resend NOT allowed yet
                long secondsRemaining = ChronoUnit.SECONDS.between(LocalDateTime.now(), resendAllowedTime);
                throw new RuntimeException("OTP already sent and still valid. Please wait " + secondsRemaining 
                    + " seconds before requesting a new OTP, or use the existing OTP.");
            }
        }

        // Generate new OTP
        String otp = String.valueOf(new Random().nextInt(900000) + 100000);
        
        LocalDateTime now = LocalDateTime.now();
        
        // If record exists, update it; otherwise create new
        if (otpVerification != null) {
            // Update existing record (keeps the same auto-generated _id)
            otpVerification.setIdentifier(email);
            otpVerification.setIdentifierType(IdentifierType.EMAIL.name());
            otpVerification.setEmail(email);
            otpVerification.setMobileNumber(null);
            otpVerification.setOtpCode(otp);
            otpVerification.setOtpGeneratedAt(now);
            otpVerification.setOtpExpiryTime(now.plusMinutes(otpExpiryMinutes));
            otpVerification.setOtpResendAllowedAt(now.plusSeconds(otpResendSeconds));
            otpVerification.setAttemptCount(0);
            otpVerification.setLockedUntil(null);
            otpVerification.setIsVerified(false);
            otpVerification.setVerificationPurpose("LOGIN");
        } else {
            // Create new record (MongoDB will auto-generate _id)
            otpVerification = OTPVerification.builder()
                .identifier(email)
                .identifierType(IdentifierType.EMAIL.name())
                .email(email)
                .mobileNumber(null)
                .otpCode(otp)
                .otpGeneratedAt(now)
                .otpExpiryTime(now.plusMinutes(otpExpiryMinutes))
                .otpResendAllowedAt(now.plusSeconds(otpResendSeconds))
                .attemptCount(0)
                .lockedUntil(null)
                .isVerified(false)
                .verificationPurpose("LOGIN")
                .build();
        }
        
        otpVerificationRepository.save(otpVerification);

        // Send email
        try {
            sendEmail(email, otp);
        } catch (MailException e) {
            System.err.println("Error sending email: " + e.getMessage());
            throw new RuntimeException("Failed to send email. The provided email address may not exist or is incorrect: " + email);
        } catch (Exception e) {
            System.err.println("Unexpected error: " + e.getMessage());
            throw new RuntimeException("An unexpected error occurred while sending the email.");
        }
    }

    public boolean validateOTP(String email, String otp) {
        // Fetch configuration
        Document config = mongoTemplate.getCollection("m_otp_config").find().first();
        if (config == null) {
            config = mongoTemplate.getCollection("m_otp").find().first();
        }
        if (config == null) {
            throw new RuntimeException("OTP configuration not found in the database");
        }

        int maxAttempts = config.getInteger("otp_max_attempt");
        int lockDuration = config.getInteger("otp_locking_time");

        // Find OTP verification record BY IDENTIFIER
        OTPVerification otpVerification = otpVerificationRepository.findByIdentifier(email)
            .orElseThrow(() -> new RuntimeException("Invalid email or OTP not generated"));

        // Check lock status
        if (otpVerification.getLockedUntil() != null && LocalDateTime.now().isBefore(otpVerification.getLockedUntil())) {
            long minutesRemaining = ChronoUnit.MINUTES.between(LocalDateTime.now(), otpVerification.getLockedUntil());
            throw new RuntimeException("Account is locked. Please try again after " + minutesRemaining + " minutes.");
        }

        // Check if OTP expired
        if (LocalDateTime.now().isAfter(otpVerification.getOtpExpiryTime())) {
            otpVerificationRepository.delete(otpVerification); // Clean up expired OTP
            throw new RuntimeException("OTP has expired. Please request a new OTP.");
        }

        // Check OTP validity
        if (!otp.equals(otpVerification.getOtpCode())) {
            // Increment attempt counter
            otpVerification.setAttemptCount(otpVerification.getAttemptCount() + 1);

            // Lock the account if attempts exceed max allowed
            if (otpVerification.getAttemptCount() >= maxAttempts) {
                otpVerification.setLockedUntil(LocalDateTime.now().plusMinutes(lockDuration));
                otpVerificationRepository.save(otpVerification);
                throw new RuntimeException("Maximum OTP attempts exceeded. Account locked for " + lockDuration + " minutes.");
            }

            otpVerificationRepository.save(otpVerification);
            int attemptsLeft = maxAttempts - otpVerification.getAttemptCount();
            throw new RuntimeException("Invalid OTP. " + attemptsLeft + " attempts remaining.");
        }

        // OTP is valid - mark as verified and delete
        otpVerification.setIsVerified(true);
        otpVerificationRepository.save(otpVerification);
        
        // Delete the record after successful verification
        otpVerificationRepository.delete(otpVerification);
        
        return true;
    }

    private void sendEmail(String email, String otp) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email);
        message.setSubject("Your OTP Code - MANAS");
        message.setText("Your OTP code is " + otp + ". It is valid for 4 minutes.\n\n"
            + "If you did not request this OTP, please ignore this email.\n\n"
            + "Regards,\nMANAS Team");
        mailSender.send(message);
    }
}
