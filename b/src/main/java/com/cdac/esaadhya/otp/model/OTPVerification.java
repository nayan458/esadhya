package com.cdac.esaadhya.otp.model;

import java.time.LocalDateTime;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Document(collection = "t_otp_verification")
public class OTPVerification {
    
    @Id
    private String id; // MongoDB auto-generated ObjectId
    
    @Indexed(unique = true) // Make identifier unique and indexed
    private String identifier; // email or mobile number
    
    @Indexed
    private String identifierType; // "EMAIL" or "MOBILE"
    
    private String email; // Explicit email field (null if mobile)
    
    private String mobileNumber; // Explicit mobile field (null if email)
    
    private String otpCode;
    
    private LocalDateTime otpGeneratedAt;
    
    private LocalDateTime otpExpiryTime;
    
    private LocalDateTime otpResendAllowedAt;
    
    @Builder.Default
    private Integer attemptCount = 0;
    
    private LocalDateTime lockedUntil;
    
    @Builder.Default
    private Boolean isVerified = false;
    
    private String verificationPurpose; // "LOGIN", "REGISTRATION", "PASSWORD_RESET"
    
}
