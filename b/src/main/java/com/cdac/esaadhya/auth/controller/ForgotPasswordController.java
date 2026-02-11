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
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cdac.esaadhya.otp.model.OTPVerification;
import com.cdac.esaadhya.otp.repository.OTPVerificationRepository;
import com.cdac.esaadhya.otp.service.MobileOTPService;
import com.cdac.esaadhya.otp.service.OTPService;
import com.cdac.esaadhya.school_registration.model.SchoolRegistration;
import com.cdac.esaadhya.school_registration.repository.SchoolRegistrationRepository;
import com.cdac.esaadhya.user_registration.model.User;
import com.cdac.esaadhya.user_registration.repository.UserRepository;
import com.cdac.esaadhya.utility.Response;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin
public class ForgotPasswordController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private SchoolRegistrationRepository schoolRepository;

    @Autowired
    private OTPService emailOTPService;

    @Autowired
    private MobileOTPService mobileOTPService;

    @Autowired
    private OTPVerificationRepository otpVerificationRepository; // Updated repository name

    @Autowired
    private MongoTemplate mongoTemplate;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // Step 1: Verify identifier (email or contact number) and send OTP
    @PostMapping("/forgot-password/send-otp")
    public ResponseEntity<?> sendForgotPasswordOTP(@RequestBody Map<String, String> request) {
        String identifier = request.get("identifier"); // Email or phone number

        try {
            if (identifier == null || identifier.trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Email or contact number is required");
            }

            // Check if identifier exists in either User or School registration
            boolean isEmail = identifier.contains("@");
            boolean userExists = false;
            String userType = null;

            if (isEmail) {
                // Check email in both collections
                Optional<User> user = userRepository.findByEmail(identifier);
                Optional<SchoolRegistration> school = schoolRepository.findByAdminEmail(identifier);

                if (user.isPresent() && user.get().getUserActiveStatus()) {
                    userExists = true;
                    userType = "USER";
                } else if (school.isPresent() && school.get().getSchoolActiveStatus()) {
                    userExists = true;
                    userType = "SCHOOL";
                }
            } else {
                // Check contact number in both collections
                Optional<User> user = userRepository.findByContactNumber(identifier);
                Optional<SchoolRegistration> school = schoolRepository.findByAdminContactNumber(identifier);

                if (user.isPresent() && user.get().getUserActiveStatus()) {
                    userExists = true;
                    userType = "USER";
                } else if (school.isPresent() && school.get().getSchoolActiveStatus()) {
                    userExists = true;
                    userType = "SCHOOL";
                }
            }

            if (!userExists) {
                return ResponseEntity.badRequest()
                        .body("No active account found with this " + (isEmail ? "email" : "contact number"));
            }

            // Send OTP
            try {
                if (isEmail) {
                    emailOTPService.generateAndSendOTP(identifier);
                } else {
                    mobileOTPService.generateAndSendMobileOTP(identifier);
                }

                // Get timing data from config collection (renamed to m_otp_config)
                Document config = mongoTemplate.getCollection("m_otp_config").find().first();
                if (config == null) {
                    config = mongoTemplate.getCollection("m_otp").find().first(); // Fallback to old name
                }

                int otpResendSeconds = config.containsKey("otp_resend_seconds")
                        ? config.getInteger("otp_resend_seconds")
                        : (int) (((Number) config.get("otp_resend_time")).doubleValue() * 60);

                // Use new repository method and field names
                OTPVerification otpVerification = otpVerificationRepository.findByIdentifier(identifier).orElse(null);

                Map<String, Object> responseData = new HashMap<>();
                if (otpVerification != null) {
                    // Use new field name: otpExpiryTime
                    long expirySeconds = ChronoUnit.SECONDS.between(LocalDateTime.now(), 
                        otpVerification.getOtpExpiryTime());

                    // Use new field name: otpResendAllowedAt
                    long resendSeconds = ChronoUnit.SECONDS.between(LocalDateTime.now(), 
                        otpVerification.getOtpResendAllowedAt());

                    responseData.put("success", true);
                    responseData.put("userType", userType);
                    responseData.put("expirySeconds", Math.max(0, expirySeconds));
                    responseData.put("resendSeconds", Math.max(0, resendSeconds));
                } else {
                    responseData.put("success", true);
                    responseData.put("userType", userType);
                    responseData.put("expirySeconds", 240);
                    responseData.put("resendSeconds", otpResendSeconds);
                }

                return Response.responseHandler("OTP sent successfully to your " + (isEmail ? "email" : "mobile"),
                        HttpStatus.OK, responseData);

            } catch (RuntimeException e) {
                // Handle "OTP already sent" case
                if (e.getMessage().contains("OTP already sent")) {
                    OTPVerification otpVerification = otpVerificationRepository.findByIdentifier(identifier).orElse(null);

                    if (otpVerification != null) {
                        Document config = mongoTemplate.getCollection("m_otp_config").find().first();
                        if (config == null) {
                            config = mongoTemplate.getCollection("m_otp").find().first(); // Fallback
                        }

                        int otpResendSeconds = config.containsKey("otp_resend_seconds")
                                ? config.getInteger("otp_resend_seconds")
                                : (int) (((Number) config.get("otp_resend_time")).doubleValue() * 60);

                        // Use new field names
                        long expirySeconds = ChronoUnit.SECONDS.between(LocalDateTime.now(),
                                otpVerification.getOtpExpiryTime());

                        long resendSeconds = ChronoUnit.SECONDS.between(LocalDateTime.now(),
                                otpVerification.getOtpResendAllowedAt());

                        Map<String, Object> errorData = new HashMap<>();
                        errorData.put("alreadySent", true);
                        errorData.put("userType", userType);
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

    // Step 2: Verify OTP
    @PostMapping("/forgot-password/verify-otp")
    public ResponseEntity<?> verifyForgotPasswordOTP(@RequestBody Map<String, String> request) {
        String identifier = request.get("identifier");
        String otp = request.get("otp");

        try {
            if (identifier == null || identifier.trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Email or contact number is required");
            }
            if (otp == null || otp.trim().isEmpty()) {
                return ResponseEntity.badRequest().body("OTP is required");
            }

            boolean isEmail = identifier.contains("@");
            boolean isValid = false;

            // Verify OTP
            if (isEmail) {
                isValid = emailOTPService.validateOTP(identifier, otp);
            } else {
                isValid = mobileOTPService.validateMobileOTP(identifier, otp);
            }

            if (isValid) {
                return Response.responseHandler("OTP verified successfully", HttpStatus.OK, true);
            } else {
                return ResponseEntity.badRequest().body("Invalid OTP");
            }

        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // Step 3: Reset password
    @PostMapping("/forgot-password/reset")
    public ResponseEntity<?> resetPassword(@RequestBody Map<String, String> request) {
        String identifier = request.get("identifier");
        String newPassword = request.get("newPassword");

        try {
            if (identifier == null || identifier.trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Email or contact number is required");
            }
            if (newPassword == null || newPassword.trim().isEmpty()) {
                return ResponseEntity.badRequest().body("New password is required");
            }

            // Validate password strength
            if (newPassword.length() < 8) {
                return ResponseEntity.badRequest().body("Password must be at least 8 characters long");
            }

            boolean isEmail = identifier.contains("@");
            boolean passwordUpdated = false;

            // Update password in appropriate collection
            if (isEmail) {
                Optional<User> userOpt = userRepository.findByEmail(identifier);
                if (userOpt.isPresent()) {
                    User user = userOpt.get();
                    user.setPassword(passwordEncoder.encode(newPassword));
                    userRepository.save(user);
                    passwordUpdated = true;
                } else {
                    Optional<SchoolRegistration> schoolOpt = schoolRepository.findByAdminEmail(identifier);
                    if (schoolOpt.isPresent()) {
                        SchoolRegistration school = schoolOpt.get();
                        school.setPassword(passwordEncoder.encode(newPassword));
                        schoolRepository.save(school);
                        passwordUpdated = true;
                    }
                }
            } else {
                Optional<User> userOpt = userRepository.findByContactNumber(identifier);
                if (userOpt.isPresent()) {
                    User user = userOpt.get();
                    user.setPassword(passwordEncoder.encode(newPassword));
                    userRepository.save(user);
                    passwordUpdated = true;
                } else {
                    Optional<SchoolRegistration> schoolOpt = schoolRepository.findByAdminContactNumber(identifier);
                    if (schoolOpt.isPresent()) {
                        SchoolRegistration school = schoolOpt.get();
                        school.setPassword(passwordEncoder.encode(newPassword));
                        schoolRepository.save(school);
                        passwordUpdated = true;
                    }
                }
            }

            if (passwordUpdated) {
                return Response.responseHandler(
                        "Password reset successfully. You can now login with your new password.", HttpStatus.OK, true);
            } else {
                return ResponseEntity.badRequest().body("Account not found");
            }

        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
