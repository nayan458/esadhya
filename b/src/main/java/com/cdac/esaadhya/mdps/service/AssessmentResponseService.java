package com.cdac.esaadhya.mdps.service;

import com.cdac.esaadhya.mdps.model.AssessmentResponse;
import com.cdac.esaadhya.mdps.repository.AssessmentResponseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Date;
import java.util.List;
import java.util.Optional;

@Service
public class AssessmentResponseService {

    @Autowired
    private AssessmentResponseRepository assessmentResponseRepository;

    /**
     * Save a new assessment response
     */
    public AssessmentResponse saveResponse(AssessmentResponse response) {
        if (response.getAssessmentDate() == null) {
            response.setAssessmentDate(new Date());
        }

        // Validate registration number
        if (response.getRegNo() == null || response.getRegNo().isEmpty()) {
            throw new IllegalArgumentException("Registration number cannot be null or empty.");
        }

        // Save or update the response
        Optional<AssessmentResponse> existingResponse = assessmentResponseRepository.findByRegNo(response.getRegNo());
        if (existingResponse.isPresent()) {
            throw new RuntimeException("Assessment already exists for registration number: " + response.getRegNo());
        }

        return assessmentResponseRepository.save(response);
    }

    /**
     * Get assessment response by registration number
     */
    public AssessmentResponse getResponseByRegistrationNumber(String registrationNumber) {
        return assessmentResponseRepository.findByRegNo(registrationNumber)
                .orElseThrow(() -> new RuntimeException("Assessment not found for registration number: " + registrationNumber));
    }

    /**
     * Update an existing assessment response
     */
    @Transactional
    public AssessmentResponse updateResponse(String registrationNumber, AssessmentResponse updatedResponse) {
        AssessmentResponse responseToUpdate = assessmentResponseRepository.findByRegNo(registrationNumber)
                .orElseThrow(() -> new RuntimeException("Assessment not found for registration number: " + registrationNumber));

        // Update fields
        responseToUpdate.setResponses(updatedResponse.getResponses());
        responseToUpdate.setAssessmentDate(new Date()); // Update assessment date

        return assessmentResponseRepository.save(responseToUpdate);
    }

    /**
     * Check if an assessment exists for a registration number
     */
    public boolean hasExistingAssessment(String registrationNumber) {
        return assessmentResponseRepository.existsByRegNo(registrationNumber);
    }

    /**
     * Delete an assessment if needed
     */
    @Transactional
    public void deleteResponse(String registrationNumber) {
        if (assessmentResponseRepository.existsByRegNo(registrationNumber)) {
            assessmentResponseRepository.deleteByRegNo(registrationNumber);
        } else {
            throw new RuntimeException("Assessment not found for registration number: " + registrationNumber);
        }
    }

    /**
     * Get all responses (useful for reporting or admin purposes)
     */
    public List<AssessmentResponse> getAllResponses() {
        return assessmentResponseRepository.findAll();
    }
}
