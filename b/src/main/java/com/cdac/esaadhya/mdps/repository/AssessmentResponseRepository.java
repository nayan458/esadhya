package com.cdac.esaadhya.mdps.repository;

import com.cdac.esaadhya.mdps.model.AssessmentResponse;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface AssessmentResponseRepository extends MongoRepository<AssessmentResponse, String> {
    // Find assessment by registration number
    Optional<AssessmentResponse> findByRegNo(String regNo);

    // Check if assessment exists for a registration number
    boolean existsByRegNo(String regNo);

    // Delete assessment by registration number if needed
    void deleteByRegNo(String regNo);
}
