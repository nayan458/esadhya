package com.cdac.esaadhya.auth.controller;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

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

import com.cdac.esaadhya.auth.service.OTPAuthService;

import com.cdac.esaadhya.otp.model.OTPVerification;
import com.cdac.esaadhya.otp.repository.OTPVerificationRepository;
import com.cdac.esaadhya.otp.service.MobileOTPService;
import com.cdac.esaadhya.otp.service.OTPService;

import com.cdac.esaadhya.school_registration.model.SchoolRegistration;
import com.cdac.esaadhya.school_registration.repository.SchoolRegistrationRepository;

import com.cdac.esaadhya.user_registration.model.User;
import com.cdac.esaadhya.user_registration.repository.UserRepository;

import com.cdac.esaadhya.utility.Response;
import com.nimbusds.jose.JOSEException;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin
public class OTPLoginController {

    @Autowired
    private OTPService emailOTPService;

    @Autowired
    private MobileOTPService mobileOTPService;

    @Autowired
    private OTPAuthService otpAuthService;

    @Autowired
    private OTPVerificationRepository otpVerificationRepository;

    @Autowired
    private MongoTemplate mongoTemplate;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private SchoolRegistrationRepository schoolRepository;

    @PostMapping("/otp/send")
    public ResponseEntity<?> sendOTP(@RequestBody Map<String, String> request) { 
    	
        String identifier = request.get("identifier");

        try {
            if (identifier == null || identifier.trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Email or phone number is required");
            }

            // Check if user/school exists with this identifier
            boolean userExists = false;
            boolean isEmail = identifier.contains("@");

            if (isEmail) {
                // Check email in both User and School collections
                Optional<User> user = userRepository.findByEmail(identifier);
                Optional<SchoolRegistration> school = schoolRepository.findByAdminEmail(identifier);

                if ((user.isPresent() && user.get().getUserActiveStatus())
                        || (school.isPresent() && school.get().getSchoolActiveStatus())) {
                    userExists = true;
                }
            } else {
                // Check contact number in both User and School collections
                Optional<User> user = userRepository.findByContactNumber(identifier);
                Optional<SchoolRegistration> school = schoolRepository.findByAdminContactNumber(identifier);

                if ((user.isPresent() && user.get().getUserActiveStatus())
                        || (school.isPresent() && school.get().getSchoolActiveStatus())) {
                    userExists = true;
                }
            }

            // If user doesn't exist, return error
            if (!userExists) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body("No registered account found with this "
                        + (isEmail ? "email" : "contact number") + ". Please register first.");
            }

            // Fetch configuration for resend interval
            Document config = mongoTemplate.getCollection("m_otp_config").find().first();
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
                // Send OTP based on identifier type
                if (isEmail) {
                    emailOTPService.generateAndSendOTP(identifier);
                } else {
                    mobileOTPService.generateAndSendMobileOTP(identifier);
                }

                // Fetch the OTP details to get expiry and resend times
                OTPVerification otpVerification = otpVerificationRepository.findByIdentifier(identifier).orElse(null);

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
                    responseData.put("expirySeconds", 240);
                    responseData.put("resendSeconds", otpResendSeconds);
                }

                return Response.responseHandler("OTP sent successfully", HttpStatus.OK, responseData);

            } catch (RuntimeException e) {
                // Handle "OTP already sent" case
                if (e.getMessage().contains("OTP already sent") || e.getMessage().contains("Resend not allowed")) {

                    // Fetch existing OTP details
                    OTPVerification otpVerification = otpVerificationRepository.findByIdentifier(identifier).orElse(null);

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

    @PostMapping("/otp/login")
    public ResponseEntity<?> loginWithOTP(@RequestBody Map<String, String> request) {
        String identifier = request.get("identifier");
        String otp = request.get("otp");

        try {
            if (identifier == null || identifier.trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Email or phone number is required");
            }
            if (otp == null || otp.trim().isEmpty()) {
                return ResponseEntity.badRequest().body("OTP is required");
            }

            return otpAuthService.loginWithOTP(identifier, otp);

        } catch (JOSEException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Failed to generate authentication token");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
