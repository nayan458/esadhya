package com.cdac.esaadhya.otp.repository;

import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.cdac.esaadhya.otp.model.OTPVerification;

@Repository
public interface OTPVerificationRepository extends MongoRepository<OTPVerification, String> {
    
    // Find by identifier (email or mobile)
    Optional<OTPVerification> findByIdentifier(String identifier);
    
    // Find by email
    Optional<OTPVerification> findByEmail(String email);
    
    // Find by mobile number
    Optional<OTPVerification> findByMobileNumber(String mobileNumber);
    
    // Delete by identifier
    void deleteByIdentifier(String identifier);
    
    // Check if identifier exists
    boolean existsByIdentifier(String identifier);
}
