package com.cdac.esaadhya.otp.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.cdac.esaadhya.otp.model.OTPVerification;

@Repository
public interface OTPRepository extends MongoRepository<OTPVerification, String> {
}
