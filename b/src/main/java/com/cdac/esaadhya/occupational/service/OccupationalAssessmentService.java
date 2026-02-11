// com.cdac.esaadhya.occupational.service.OccupationalAssessmentService.java

package com.cdac.esaadhya.occupational.service;

import com.cdac.esaadhya.occupational.dto.OccupationalAssessmentRequestDTO;
import com.cdac.esaadhya.occupational.model.OccupationalAssessment;
import com.cdac.esaadhya.occupational.repository.OccupationalAssessmentRepository;
import com.cdac.esaadhya.occupational.exception.ResourceNotFoundExceptionOccupational;

import org.bson.types.ObjectId;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class OccupationalAssessmentService {

	@Autowired
	private OccupationalAssessmentRepository occupationalAssessmentRepository;

	/**
	 * Create a new occupational assessment
	 */
	public OccupationalAssessment createAssessment(OccupationalAssessmentRequestDTO requestDTO) {
//		try {
//			OccupationalAssessment assessment = new OccupationalAssessment();
//
//			// Set basic fields
//			assessment.setChildId(new ObjectId(requestDTO.getChildId()));
//			assessment.setChildRegNumber(requestDTO.getChildRegNumber());
//			assessment.setAssessmentDate(
//					requestDTO.getAssessmentDate() != null ? requestDTO.getAssessmentDate() : LocalDateTime.now());
//
//			// Hardcoded values as requested
//			assessment.setAssessorName("Dr. ABCD, OTR/L"); // Updated to match frontend
//			assessment.setAssessorId(new ObjectId("507f1f77bcf86cd799439011")); // Hardcoded assessor ID

		try {
			OccupationalAssessment assessment = new OccupationalAssessment();

			// Set basic fields
			assessment.setChildId(new ObjectId(requestDTO.getChildId()));
			assessment.setChildRegNumber(requestDTO.getChildRegNumber());
			assessment.setAssessmentDate(
					requestDTO.getAssessmentDate() != null ? requestDTO.getAssessmentDate() : LocalDateTime.now());

			// ✅ Use DTO values instead of hardcoded
			assessment.setAssessorName(requestDTO.getAssessorName());
			assessment.setAssessorId(new ObjectId(requestDTO.getAssessorId()));

			// Set medical history
			assessment.setMedicalHistory(requestDTO.getMedicalHistory());

			// Set evaluation data
			assessment.setReflexEvaluation(requestDTO.getReflexEvaluation());
			assessment.setMotorEvaluation(requestDTO.getMotorEvaluation());
			assessment.setSensoryEvaluation(requestDTO.getSensoryEvaluation());
			assessment.setFunctionalEvaluation(requestDTO.getFunctionalEvaluation());
			assessment.setOroMotorEvaluation(requestDTO.getOroMotorEvaluation());
			assessment.setCognitivePerceptualEvaluation(requestDTO.getCognitivePerceptualEvaluation());
			assessment.setAdlEvaluation(requestDTO.getAdlEvaluation());
			assessment.setPlayEvaluation(requestDTO.getPlayEvaluation());

			// Set summary and diagnosis
			assessment.setSummary(requestDTO.getSummary());
			assessment.setProvisionalDiagnosis(requestDTO.getProvisionalDiagnosis());
			assessment.setManagementPlan(requestDTO.getManagementPlan());

			// Set timestamps
			LocalDateTime now = LocalDateTime.now();
			assessment.setCreatedAt(now);
			assessment.setUpdatedAt(now);

			return occupationalAssessmentRepository.save(assessment);

		} catch (Exception e) {
			throw new IllegalArgumentException("Error creating occupational assessment: " + e.getMessage());
		}
	}

	/**
	 * Get assessment by ID
	 */
	public OccupationalAssessment getAssessmentById(String id) {
		try {
			ObjectId objectId = new ObjectId(id);
			return occupationalAssessmentRepository.findById(objectId).orElseThrow(
					() -> new ResourceNotFoundExceptionOccupational("Assessment not found with id: " + id));
		} catch (IllegalArgumentException e) {
			throw new IllegalArgumentException("Invalid assessment ID format: " + id);
		}
	}

	/**
	 * Get all assessments for a child
	 */
	public List<OccupationalAssessment> getAssessmentsByChildId(String childId) {
		try {
			ObjectId objectId = new ObjectId(childId);
			return occupationalAssessmentRepository.findByChildId(objectId);
		} catch (IllegalArgumentException e) {
			throw new IllegalArgumentException("Invalid child ID format: " + childId);
		}
	}

	/**
	 * Get assessments by child registration number
	 */
	public List<OccupationalAssessment> getAssessmentsByChildRegNumber(String childRegNumber) {
		return occupationalAssessmentRepository.findByChildRegNumber(childRegNumber);
	}

	/**
	 * Update assessment
	 */
	public OccupationalAssessment updateAssessment(String id, OccupationalAssessmentRequestDTO requestDTO) {
		try {
			OccupationalAssessment existingAssessment = getAssessmentById(id);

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

			existingAssessment.setMedicalHistory(requestDTO.getMedicalHistory());
			existingAssessment.setReflexEvaluation(requestDTO.getReflexEvaluation());
			existingAssessment.setMotorEvaluation(requestDTO.getMotorEvaluation());
			existingAssessment.setSensoryEvaluation(requestDTO.getSensoryEvaluation());
			existingAssessment.setFunctionalEvaluation(requestDTO.getFunctionalEvaluation());
			existingAssessment.setOroMotorEvaluation(requestDTO.getOroMotorEvaluation());
			existingAssessment.setCognitivePerceptualEvaluation(requestDTO.getCognitivePerceptualEvaluation());
			existingAssessment.setAdlEvaluation(requestDTO.getAdlEvaluation());
			existingAssessment.setPlayEvaluation(requestDTO.getPlayEvaluation());
			existingAssessment.setSummary(requestDTO.getSummary());
			existingAssessment.setProvisionalDiagnosis(requestDTO.getProvisionalDiagnosis());
			existingAssessment.setManagementPlan(requestDTO.getManagementPlan());

			existingAssessment.setUpdatedAt(LocalDateTime.now());

			return occupationalAssessmentRepository.save(existingAssessment);

		} catch (Exception e) {
			throw new IllegalArgumentException("Error updating occupational assessment: " + e.getMessage());
		}
	}

	/**
	 * Get all assessments
	 */
	public List<OccupationalAssessment> getAllAssessments() {
		return occupationalAssessmentRepository.findAll();
	}

	/**
	 * Delete assessment
	 */
	public void deleteAssessment(String id) {
		try {
			OccupationalAssessment assessment = getAssessmentById(id);
			occupationalAssessmentRepository.delete(assessment);
		} catch (Exception e) {
			throw new IllegalArgumentException("Error deleting occupational assessment: " + e.getMessage());
		}
	}

	/**
	 * Get latest assessment for a child
	 */
	public OccupationalAssessment getLatestAssessmentByChildId(String childId) {
		try {
			ObjectId objectId = new ObjectId(childId);
			return occupationalAssessmentRepository.findTopByChildIdOrderByCreatedAtDesc(objectId).orElseThrow(
					() -> new ResourceNotFoundExceptionOccupational("No assessment found for child: " + childId));
		} catch (IllegalArgumentException e) {
			throw new IllegalArgumentException("Invalid child ID format: " + childId);
		}
	}

	/**
	 * Get latest assessment for a child by registration number
	 */
	public OccupationalAssessment getLatestAssessmentByChildRegNumber(String childRegNumber) {
		return occupationalAssessmentRepository.findTopByChildRegNumberOrderByCreatedAtDesc(childRegNumber)
				.orElseThrow(() -> new ResourceNotFoundExceptionOccupational(
						"No assessment found for child with registration number: " + childRegNumber));
	}

	public boolean checkIfAssessmentExists(String childId) {
		try {
			ObjectId objectId = new ObjectId(childId);
			return occupationalAssessmentRepository.existsByChildId(objectId);
		} catch (IllegalArgumentException e) {
			// Invalid ObjectId format
			return false;
		}
	}
}
