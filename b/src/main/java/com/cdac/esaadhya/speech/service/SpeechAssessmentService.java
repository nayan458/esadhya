// com.cdac.esaadhya.speech.service.SpeechAssessmentService.java

package com.cdac.esaadhya.speech.service;

import com.cdac.esaadhya.speech.dto.SpeechAssessmentRequestDTO;
import com.cdac.esaadhya.speech.model.SpeechAssessment;
import com.cdac.esaadhya.speech.repository.SpeechAssessmentRepository;
import com.cdac.esaadhya.speech.exception.ResourceNotFoundExceptionSpeech;

import org.bson.types.ObjectId;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class SpeechAssessmentService {

    @Autowired
    private SpeechAssessmentRepository speechAssessmentRepository;

    /**
     * Create a new speech assessment
     */
    public SpeechAssessment createAssessment(SpeechAssessmentRequestDTO requestDTO) {
        try {
            SpeechAssessment assessment = new SpeechAssessment();

            // Set basic fields
            assessment.setChildId(new ObjectId(requestDTO.getChildId()));
            assessment.setChildRegNumber(requestDTO.getChildRegNumber());
            assessment.setAssessmentDate(
                    requestDTO.getAssessmentDate() != null ? requestDTO.getAssessmentDate() : LocalDateTime.now());

            // Set assessor details
            assessment.setAssessorName(requestDTO.getAssessorName());
            assessment.setAssessorId(new ObjectId(requestDTO.getAssessorId()));

            // Set complaints section
            assessment.setComplaints(requestDTO.getComplaints());
            assessment.setSignificantHistory(requestDTO.getSignificantHistory());
            assessment.setTreatmentHistory(requestDTO.getTreatmentHistory());

            // Set all evaluation sections
            assessment.setLanguageInput(requestDTO.getLanguageInput());
            assessment.setSpeechMechanism(requestDTO.getSpeechMechanism());
            assessment.setHearingAssessment(requestDTO.getHearingAssessment());
            assessment.setDevelopmentalMilestones(requestDTO.getDevelopmentalMilestones());
            assessment.setSpeechCharacteristics(requestDTO.getSpeechCharacteristics());
            assessment.setLanguageAssessment(requestDTO.getLanguageAssessment());
            assessment.setPlayDevelopment(requestDTO.getPlayDevelopment());

            // Set clinical impression and intervention plan
            assessment.setClinicalImpression(requestDTO.getClinicalImpression());
            assessment.setInterventionPlan(requestDTO.getInterventionPlan());

            // Set timestamps
            LocalDateTime now = LocalDateTime.now();
            assessment.setCreatedAt(now);
            assessment.setUpdatedAt(now);

            return speechAssessmentRepository.save(assessment);

        } catch (Exception e) {
            throw new IllegalArgumentException("Error creating speech assessment: " + e.getMessage());
        }
    }

    /**
     * Get assessment by ID
     */
    public SpeechAssessment getAssessmentById(String id) {
        try {
            ObjectId objectId = new ObjectId(id);
            return speechAssessmentRepository.findById(objectId).orElseThrow(
                    () -> new ResourceNotFoundExceptionSpeech("Assessment not found with id: " + id));
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException("Invalid assessment ID format: " + id);
        }
    }

    /**
     * Get all assessments for a child
     */
    public List<SpeechAssessment> getAssessmentsByChildId(String childId) {
        try {
            ObjectId objectId = new ObjectId(childId);
            return speechAssessmentRepository.findByChildId(objectId);
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException("Invalid child ID format: " + childId);
        }
    }

    /**
     * Get assessments by child registration number
     */
    public List<SpeechAssessment> getAssessmentsByChildRegNumber(String childRegNumber) {
        return speechAssessmentRepository.findByChildRegNumber(childRegNumber);
    }

    /**
     * Update assessment
     */
    public SpeechAssessment updateAssessment(String id, SpeechAssessmentRequestDTO requestDTO) {
        try {
            SpeechAssessment existingAssessment = getAssessmentById(id);

            // Update fields
            if (requestDTO.getAssessmentDate() != null) {
                existingAssessment.setAssessmentDate(requestDTO.getAssessmentDate());
            }

            existingAssessment.setChildRegNumber(requestDTO.getChildRegNumber());

            if (requestDTO.getAssessorName() != null) {
                existingAssessment.setAssessorName(requestDTO.getAssessorName());
            }
            if (requestDTO.getAssessorId() != null) {
                existingAssessment.setAssessorId(new ObjectId(requestDTO.getAssessorId()));
            }

            // Update all sections
            existingAssessment.setComplaints(requestDTO.getComplaints());
            existingAssessment.setSignificantHistory(requestDTO.getSignificantHistory());
            existingAssessment.setTreatmentHistory(requestDTO.getTreatmentHistory());
            existingAssessment.setLanguageInput(requestDTO.getLanguageInput());
            existingAssessment.setSpeechMechanism(requestDTO.getSpeechMechanism());
            existingAssessment.setHearingAssessment(requestDTO.getHearingAssessment());
            existingAssessment.setDevelopmentalMilestones(requestDTO.getDevelopmentalMilestones());
            existingAssessment.setSpeechCharacteristics(requestDTO.getSpeechCharacteristics());
            existingAssessment.setLanguageAssessment(requestDTO.getLanguageAssessment());
            existingAssessment.setPlayDevelopment(requestDTO.getPlayDevelopment());
            existingAssessment.setClinicalImpression(requestDTO.getClinicalImpression());
            existingAssessment.setInterventionPlan(requestDTO.getInterventionPlan());

            existingAssessment.setUpdatedAt(LocalDateTime.now());

            return speechAssessmentRepository.save(existingAssessment);

        } catch (Exception e) {
            throw new IllegalArgumentException("Error updating speech assessment: " + e.getMessage());
        }
    }

    /**
     * Get all assessments
     */
    public List<SpeechAssessment> getAllAssessments() {
        return speechAssessmentRepository.findAll();
    }

    /**
     * Delete assessment
     */
    public void deleteAssessment(String id) {
        try {
            SpeechAssessment assessment = getAssessmentById(id);
            speechAssessmentRepository.delete(assessment);
        } catch (Exception e) {
            throw new IllegalArgumentException("Error deleting speech assessment: " + e.getMessage());
        }
    }

    /**
     * Get latest assessment for a child
     */
    public SpeechAssessment getLatestAssessmentByChildId(String childId) {
        try {
            ObjectId objectId = new ObjectId(childId);
            return speechAssessmentRepository.findTopByChildIdOrderByCreatedAtDesc(objectId).orElseThrow(
                    () -> new ResourceNotFoundExceptionSpeech("No assessment found for child: " + childId));
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException("Invalid child ID format: " + childId);
        }
    }

    /**
     * Get latest assessment for a child by registration number
     */
    public SpeechAssessment getLatestAssessmentByChildRegNumber(String childRegNumber) {
        return speechAssessmentRepository.findTopByChildRegNumberOrderByCreatedAtDesc(childRegNumber)
                .orElseThrow(() -> new ResourceNotFoundExceptionSpeech(
                        "No assessment found for child with registration number: " + childRegNumber));
    }

    /**
     * Check if assessment exists for a child
     */
    public boolean checkIfAssessmentExists(String childId) {
        try {
            ObjectId objectId = new ObjectId(childId);
            return speechAssessmentRepository.existsByChildId(objectId);
        } catch (IllegalArgumentException e) {
            return false;
        }
    }
}
