package com.cdac.esaadhya.mdps.service;

import com.cdac.esaadhya.mdps.model.AssessmentResponse;
import com.cdac.esaadhya.mdps.model.MdpsAssessmentResponse;
import com.cdac.esaadhya.mdps.model.MdpsSection;
import com.cdac.esaadhya.mdps.model.Subsection;
import com.cdac.esaadhya.mdps.repository.MdpsAssessmentResponseRepository;
import com.cdac.esaadhya.mdps.repository.MdpsSectionRepository;

import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class MdpsSectionService {
	private final MdpsSectionRepository sectionRepository;
	private final MdpsAssessmentResponseRepository repository;

	public MdpsSectionService(MdpsSectionRepository sectionRepository,
			MdpsAssessmentResponseRepository assessmentResponseRepository) {
		this.sectionRepository = sectionRepository;
		this.repository = assessmentResponseRepository;
	}

	// Method to get sections within a specific range
	public List<MdpsSection> getSectionsInRange(String startId, String endId) {

		List<MdpsSection> sections = sectionRepository.findBySectionidBetween(startId, endId);

		return sections;
	}

	// Method to get questions (subsecname) for a specific section
	public List<String> getSectionQuestions(String sectionid) {
		// MdpsSection section = sectionRepository.findById(sectionid).orElse(null);
		MdpsSection section = sectionRepository.findBySectionid(sectionid);
		if (section != null && section.getSubsection_details() != null) {
			return section.getSubsection_details().stream().map(Subsection::getSubsecname).toList();
		}
		return new ArrayList<>(); // Return empty list if no subsections exist
	}

	// Method to save assessment response
	public MdpsAssessmentResponse saveAssessmentResponse(MdpsAssessmentResponse response) {
		MdpsAssessmentResponse existingResponse = repository.findByChildIdAndSectionidAndTerm(response.getChildId(),
				response.getSectionid(), response.getTerm());

		if (existingResponse != null) {
			existingResponse.setResponses(response.getResponses()); // Overwrite responses
			return repository.save(existingResponse); // Update the existing document
		} else {
			return repository.save(response); // Insert new response if none exists
		}
	}

	public List<MdpsAssessmentResponse> getResponsesByChildId(String childId) {
		return repository.findByChildId(childId);
	}

	public Map<String, String> getSectionNames(List<String> sectionIds) {
		// Fetch all sections matching the given section IDs
		List<MdpsSection> sections = sectionRepository.findBySectionidIn(sectionIds);

		// Map section IDs to section names
		return sections.stream().collect(Collectors.toMap(MdpsSection::getSectionid, MdpsSection::getSectionname));
	}

	public ResponseEntity<?> fetchResponseByChildSectionidTerm(String childID, String sectionId, Integer term) {

		MdpsAssessmentResponse resp = repository.findByChildIdAndSectionidAndTerm(childID, sectionId, term);

		return ResponseEntity.ok(resp);

	}

//	public ResponseEntity<?> checkSectionCompletionStatus(String childId, String sectionId, Integer term) {
//		try {
//			// Check if assessment response exists for the given parameters
//			MdpsAssessmentResponse response = repository.findByChildIdAndSectionidAndTerm(childId, sectionId, term);
//
//			Map<String, Object> statusResponse = new HashMap<>();
//			statusResponse.put("childId", childId);
//			statusResponse.put("sectionId", sectionId);
//			statusResponse.put("term", term);
//
//			if (response != null && response.getResponses() != null && !response.getResponses().isEmpty()) {
//				// Assessment is completed
//				statusResponse.put("status", "completed");
//				statusResponse.put("totalQuestions", response.getResponses().size());
//				statusResponse.put("completedOn", response.getToDate());
//
//				// Count responses by type
//				Map<String, Long> responseBreakdown = response.getResponses().stream().collect(Collectors
//						.groupingBy(MdpsAssessmentResponse.QuestionResponse::getResponse, Collectors.counting()));
//				statusResponse.put("responseBreakdown", responseBreakdown);
//
//				// Assessment details
//				statusResponse.put("fromDate", response.getFromDate());
//				statusResponse.put("toDate", response.getToDate());
//
//			} else {
//				// Assessment is pending
//				statusResponse.put("status", "pending");
//				statusResponse.put("totalQuestions", 0);
//				statusResponse.put("completedOn", null);
//				statusResponse.put("responseBreakdown", new HashMap<>());
//			}
//
//			return ResponseEntity.ok(statusResponse);
//
//		} catch (Exception e) {
//			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
//					.body("Error checking section completion status: " + e.getMessage());
//		}
//	}

	public ResponseEntity<?> checkSectionCompletionStatus(String childId, String sectionId, Integer term) {
		try {
			// Check if assessment response exists for the given parameters
			MdpsAssessmentResponse response = repository.findByChildIdAndSectionidAndTerm(childId, sectionId, term);

			Map<String, Object> statusResponse = new HashMap<>();
			statusResponse.put("childId", childId);
			statusResponse.put("sectionId", sectionId);
			statusResponse.put("term", term);

			if (response != null && response.getResponses() != null && !response.getResponses().isEmpty()) {
				// ✅ Get total questions from MdpsSection (not from response)
				MdpsSection section = sectionRepository.findBySectionid(sectionId);
				int totalQuestions = 0;

				// ✅ FIX: Change getSubsectiondetails() to getSubsection_details()
				if (section != null && section.getSubsection_details() != null) {
					totalQuestions = section.getSubsection_details().size();
				}

				// ✅ Count only non-null, non-blank answered questions
				int answeredQuestions = (int) response.getResponses().stream()
						.filter(r -> r.getResponse() != null && !r.getResponse().trim().isEmpty()).count();

				statusResponse.put("totalQuestions", totalQuestions);
				statusResponse.put("answeredQuestions", answeredQuestions);
				statusResponse.put("fromDate", response.getFromDate());
				statusResponse.put("toDate", response.getToDate());
				statusResponse.put("completedOn", response.getToDate());

				// ✅ Determine status based on answered vs total
				String status;
				if (answeredQuestions == 0) {
					status = "pending";
				} else if (totalQuestions > 0 && answeredQuestions < totalQuestions) {
					status = "partial"; // ✅ NEW: partial completion
				} else if (answeredQuestions >= totalQuestions && totalQuestions > 0) {
					status = "completed";
				} else {
					// Fallback if totalQuestions is 0 or invalid
					status = answeredQuestions > 0 ? "partial" : "pending";
				}

				statusResponse.put("status", status);

				// Count responses by type (yes/no breakdown)
				Map<String, Long> responseBreakdown = response.getResponses().stream()
						.filter(r -> r.getResponse() != null && !r.getResponse().trim().isEmpty())
						.collect(Collectors.groupingBy(MdpsAssessmentResponse.QuestionResponse::getResponse,
								Collectors.counting()));
				statusResponse.put("responseBreakdown", responseBreakdown);

			} else {
				// Assessment is pending - no responses yet
				// Still fetch total questions for UI display
				MdpsSection section = sectionRepository.findBySectionid(sectionId);
				int totalQuestions = 0;

				// ✅ FIX: Change getSubsectiondetails() to getSubsection_details()
				if (section != null && section.getSubsection_details() != null) {
					totalQuestions = section.getSubsection_details().size();
				}

				statusResponse.put("status", "pending");
				statusResponse.put("totalQuestions", totalQuestions);
				statusResponse.put("answeredQuestions", 0);
				statusResponse.put("completedOn", null);
				statusResponse.put("responseBreakdown", new HashMap<>());
			}

			return ResponseEntity.ok(statusResponse);

		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.body("Error checking section completion status: " + e.getMessage());
		}
	}
	
	public ResponseEntity<?> checkSectionStatus(String childId, String sectionId, Integer term) {
		try {
			// Check if assessment response exists
			MdpsAssessmentResponse response = repository.findByChildIdAndSectionidAndTerm(childId, sectionId, term);

			String status = (response != null && response.getResponses() != null && !response.getResponses().isEmpty())
					? "completed"
					: "pending";

			Map<String, Object> result = new HashMap<>();
			result.put("childId", childId);
			result.put("sectionId", sectionId);
			result.put("term", term);
			result.put("status", status);

			return ResponseEntity.ok(result);

		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.body("Error checking section status: " + e.getMessage());
		}
	}

}
