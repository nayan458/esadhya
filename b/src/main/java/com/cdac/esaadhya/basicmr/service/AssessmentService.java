// AssessmentService.java
package com.cdac.esaadhya.basicmr.service;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.cdac.esaadhya.basicmr.dto.AssessmentResponse;
import com.cdac.esaadhya.basicmr.dto.AssessmentUpdateRequest;
import com.cdac.esaadhya.basicmr.exception.DuplicateResourceException;
import com.cdac.esaadhya.basicmr.exception.InvalidAssessmentDataException;
import com.cdac.esaadhya.basicmr.exception.ResourceNotFoundException;
import com.cdac.esaadhya.basicmr.model.AssessmentData;
import com.cdac.esaadhya.basicmr.model.ChildAssessment;
import com.cdac.esaadhya.basicmr.model.ChildDetails;
import com.cdac.esaadhya.basicmr.model.ProgressSummary;
import com.cdac.esaadhya.basicmr.repository.ChildAssessmentRepository;

import lombok.extern.slf4j.Slf4j;

@Service
@Transactional
@Slf4j
public class AssessmentService {

	@Autowired
	private ChildAssessmentRepository repository;

	// Assessment domain constants
	private static final List<String> VALID_ASSESSMENT_TYPES = List.of("baseline", "first", "second", "third");

	private static final List<String> VALID_PART_A_DOMAINS = List.of("motor", "adl", "language", "readingWriting",
			"numbersTime", "domesticSocial", "preVocationalMoney");

	private static final List<String> VALID_PART_B_DOMAINS = List.of("partB_violentDestructive", "partB_temperTantrums",
			"partB_misbehavesWithOthers", "partB_selfInjurious", "partB_repetitive", "partB_odd", "partB_hyperactivity",
			"partB_rebellious", "partB_antisocial", "partB_fears");

	// Total items calculation based on your assessment data
	private static final int TOTAL_PART_A_ITEMS = 340; // Approximate based on your data
	private static final int TOTAL_PART_B_ITEMS = 75; // Based on behavioral domains
	private static final int TOTAL_ITEMS_PER_ASSESSMENT = TOTAL_PART_A_ITEMS + TOTAL_PART_B_ITEMS;

	public AssessmentResponse createOrUpdateAssessment(AssessmentUpdateRequest request) {
		validateAssessmentRequest(request);

		ChildAssessment assessment = repository.findByChildId(request.getChildId()).orElseThrow(
				() -> new ResourceNotFoundException("Child assessment not found for ID: " + request.getChildId()));

		// Update the specific domain scores
		updateDomainScores(assessment, request);

		// Recalculate progress
		updateProgressSummary(assessment);

		// Save to database
		ChildAssessment saved = repository.save(assessment);

		log.info("Assessment updated for child: {}, domain: {}, assessment type: {}", request.getChildId(),
				request.getDomain(), request.getAssessmentType());

		return convertToResponse(saved);
	}

	public AssessmentResponse createNewChildAssessment(ChildDetails childDetails) {
		if (repository.existsByChildId(childDetails.getRegistrationNo())) {
			throw new DuplicateResourceException(
					"Assessment already exists for child: " + childDetails.getRegistrationNo());
		}

		ChildAssessment assessment = new ChildAssessment();
		assessment.setChildId(childDetails.getRegistrationNo());
		assessment.setChildDetails(childDetails);
		assessment.setAssessments(initializeEmptyAssessments());
		assessment.setProgressSummary(new ProgressSummary(0, 0, 0.0, null));
		assessment.setCreatedAt(LocalDateTime.now());
		assessment.setUpdatedAt(LocalDateTime.now());

		ChildAssessment saved = repository.save(assessment);

		log.info("New assessment created for child: {}", childDetails.getRegistrationNo());

		return convertToResponse(saved);
	}

	public AssessmentResponse getChildAssessment(String childId) {
		ChildAssessment assessment = repository.findByChildId(childId)
				.orElseThrow(() -> new ResourceNotFoundException("Assessment not found for child: " + childId));

		return convertToResponse(assessment);
	}

	public List<AssessmentResponse> getAllAssessments() {
		return repository.findAll().stream().map(this::convertToResponse).collect(Collectors.toList());
	}

	// In AssessmentService.java - UPDATE THIS METHOD
	public List<AssessmentResponse> getAssessmentsByAcademicYear(String academicYear) {
		return repository.findByChildDetailsAcademicYear(academicYear).stream() // FIXED: Removed underscore
				.map(this::convertToResponse).collect(Collectors.toList());
	}

	// In AssessmentService.java
	public List<AssessmentResponse> getAssessmentsByClass(String classLevel) {
		return repository.findByChildDetailsClassS(classLevel).stream() // Updated method name
				.map(this::convertToResponse).collect(Collectors.toList());
	}

	public List<AssessmentResponse> searchAssessmentsByChildName(String name) {
		return repository.findByChildNameContaining(name).stream().map(this::convertToResponse)
				.collect(Collectors.toList());
	}

	public void deleteChildAssessment(String childId) {
		if (!repository.existsByChildId(childId)) {
			throw new ResourceNotFoundException("Assessment not found for child: " + childId);
		}

		repository.deleteByChildId(childId);
		log.info("Assessment deleted for child: {}", childId);
	}

	public ProgressSummary getChildProgress(String childId) {
		ChildAssessment assessment = repository.findByChildId(childId)
				.orElseThrow(() -> new ResourceNotFoundException("Assessment not found for child: " + childId));

		return assessment.getProgressSummary();
	}

	// Private helper methods
	private void validateAssessmentRequest(AssessmentUpdateRequest request) {
		if (!VALID_ASSESSMENT_TYPES.contains(request.getAssessmentType())) {
			throw new InvalidAssessmentDataException("Invalid assessment type: " + request.getAssessmentType());
		}

		if (!VALID_PART_A_DOMAINS.contains(request.getDomain())
				&& !VALID_PART_B_DOMAINS.contains(request.getDomain())) {
			throw new InvalidAssessmentDataException("Invalid domain: " + request.getDomain());
		}

		// Validate scores based on domain type
		if (request.getDomain().startsWith("partB_")) {
			validatePartBScores(request.getScores());
		} else {
			validatePartAScores(request.getScores());
		}
	}

	private void validatePartAScores(Map<String, Integer> scores) {
		for (Integer score : scores.values()) {
			if (score < 0 || score > 5) {
				throw new InvalidAssessmentDataException("Part A scores must be between 0 and 5");
			}
		}
	}

	private void validatePartBScores(Map<String, Integer> scores) {
		for (Integer score : scores.values()) {
			if (score < 0 || score > 2) {
				throw new InvalidAssessmentDataException("Part B scores must be between 0 and 2");
			}
		}
	}

	private void updateDomainScores(ChildAssessment assessment, AssessmentUpdateRequest request) {
		assessment.getAssessments().computeIfAbsent(request.getAssessmentType(), k -> new AssessmentData());

		AssessmentData assessmentData = assessment.getAssessments().get(request.getAssessmentType());

		if (request.getDomain().startsWith("partB_")) {
			assessmentData.getPartB().put(request.getDomain(), request.getScores());
		} else {
			assessmentData.getPartA().put(request.getDomain(), request.getScores());
		}

		assessmentData.setLastModified(LocalDateTime.now());
		if (assessmentData.getCreatedAt() == null) {
			assessmentData.setCreatedAt(LocalDateTime.now());
		}

		assessment.setUpdatedAt(LocalDateTime.now());
	}

	private void updateProgressSummary(ChildAssessment assessment) {
		int totalCompleted = 0;
		int totalPossible = VALID_ASSESSMENT_TYPES.size() * TOTAL_ITEMS_PER_ASSESSMENT;
		String lastAssessmentType = null;
		LocalDateTime latestModification = null;

		for (Map.Entry<String, AssessmentData> entry : assessment.getAssessments().entrySet()) {
			AssessmentData data = entry.getValue();

			// Count Part A items
			for (Map<String, Integer> domainScores : data.getPartA().values()) {
				totalCompleted += domainScores.size();
			}

			// Count Part B items
			for (Map<String, Integer> domainScores : data.getPartB().values()) {
				totalCompleted += domainScores.size();
			}

			// Find the latest assessment type
			if (data.getLastModified() != null
					&& (latestModification == null || data.getLastModified().isAfter(latestModification))) {
				latestModification = data.getLastModified();
				lastAssessmentType = entry.getKey();
			}
		}

		double overallProgress = totalPossible > 0 ? (double) totalCompleted / totalPossible * 100 : 0.0;

		assessment.setProgressSummary(new ProgressSummary(totalPossible, totalCompleted,
				Math.round(overallProgress * 100.0) / 100.0, lastAssessmentType));
	}

	private Map<String, AssessmentData> initializeEmptyAssessments() {
		Map<String, AssessmentData> assessments = new HashMap<>();

		for (String assessmentType : VALID_ASSESSMENT_TYPES) {
			AssessmentData data = new AssessmentData();
			data.setCreatedAt(LocalDateTime.now());
			assessments.put(assessmentType, data);
		}

		return assessments;
	}

	private AssessmentResponse convertToResponse(ChildAssessment assessment) {
		return new AssessmentResponse(assessment.getChildId(), assessment.getChildDetails(),
				assessment.getAssessments(), assessment.getProgressSummary(), assessment.getUpdatedAt());
	}
}
