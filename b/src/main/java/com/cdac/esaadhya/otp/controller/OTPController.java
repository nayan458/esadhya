package com.cdac.esaadhya.otp.controller;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.HashMap;
import java.util.Map;

import org.bson.Document;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cdac.esaadhya.otp.model.OTPVerification;
import com.cdac.esaadhya.otp.repository.OTPVerificationRepository;
import com.cdac.esaadhya.otp.service.OTPService;
import com.cdac.esaadhya.utility.Response;

@RestController
@RequestMapping("/api/otp")
@CrossOrigin
public class OTPController {
    
    @Autowired
    private OTPService otpService;

    @Autowired
    private OTPVerificationRepository otpVerificationRepository;

    @Autowired
    private MongoTemplate mongoTemplate;

    @PostMapping("/generate")
    public ResponseEntity<?> generateOTP(@RequestBody Map<String, String> request) {
        try {
            String email = request.get("email");
            if (email == null || email.trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Email is required");
            }

            // Fetch configuration for default values
            Document config = mongoTemplate.getCollection("m_otp_config").find().first();
            if (config == null) {
                config = mongoTemplate.getCollection("m_otp").find().first();
            }
            if (config == null) {
                return ResponseEntity.badRequest().body("OTP configuration not found");
            }

            // Get resend time in SECONDS
            int otpResendSeconds;
            if (config.containsKey("otp_resend_seconds")) {
                otpResendSeconds = config.getInteger("otp_resend_seconds");
            } else {
                Number resendTime = (Number) config.get("otp_resend_time");
                otpResendSeconds = (int) (resendTime.doubleValue() * 60);
            }

            Map<String, Object> responseData = new HashMap<>();

            try {
                // Send OTP
                otpService.generateAndSendOTP(email);

                // Fetch the OTP details to get expiry and resend times
                OTPVerification otpVerification = otpVerificationRepository.findByIdentifier(email).orElse(null);

                if (otpVerification != null) {
                    // Calculate remaining seconds
                    long expirySeconds = ChronoUnit.SECONDS.between(LocalDateTime.now(), 
                        otpVerification.getOtpExpiryTime());
                    long resendSeconds = ChronoUnit.SECONDS.between(LocalDateTime.now(), 
                        otpVerification.getOtpResendAllowedAt());

                    responseData.put("success", true);
                    responseData.put("expirySeconds", Math.max(0, expirySeconds));
                    responseData.put("resendSeconds", Math.max(0, resendSeconds));
                } else {
                    responseData.put("success", true);
                    responseData.put("expirySeconds", 240); // Default 4 minutes
                    responseData.put("resendSeconds", otpResendSeconds);
                }

                return Response.responseHandler("OTP sent successfully", HttpStatus.OK, responseData);

            } catch (RuntimeException e) {
                // Handle "OTP already sent" case
                if (e.getMessage().contains("OTP already sent") || e.getMessage().contains("Resend not allowed")) {

                    // Fetch existing OTP details
                    OTPVerification otpVerification = otpVerificationRepository.findByIdentifier(email).orElse(null);

                    if (otpVerification != null) {
                        long expirySeconds = ChronoUnit.SECONDS.between(LocalDateTime.now(), 
                            otpVerification.getOtpExpiryTime());
                        long resendSeconds = ChronoUnit.SECONDS.between(LocalDateTime.now(), 
                            otpVerification.getOtpResendAllowedAt());

                        Map<String, Object> errorData = new HashMap<>();
                        errorData.put("alreadySent", true);
                        errorData.put("expirySeconds", Math.max(0, expirySeconds));
                        errorData.put("resendSeconds", Math.max(0, resendSeconds));
                        errorData.put("message", e.getMessage());

                        return ResponseEntity.badRequest().body(errorData);
                    }
                }
                throw e;
            }
            
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PostMapping("/validate")
    public ResponseEntity<?> validateOTP(@RequestBody Map<String, String> request) {
        try {
            String email = request.get("email");
            String otp = request.get("otp");
            
            if (email == null || email.trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Email is required");
            }
            if (otp == null || otp.trim().isEmpty()) {
                return ResponseEntity.badRequest().body("OTP is required");
            }
            
            boolean isValid = otpService.validateOTP(email, otp);
            
            Map<String, Object> responseData = new HashMap<>();
            responseData.put("valid", isValid);
            
            return Response.responseHandler("OTP validated successfully", HttpStatus.OK, responseData);
            
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
