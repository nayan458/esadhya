package com.cdac.esaadhya.mdps.controller;

import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.cdac.esaadhya.child_registration.model.ChildRegistration;
import com.cdac.esaadhya.child_registration.repository.ChildRegistrationRepository;
import com.cdac.esaadhya.mdps.model.MdpsAssessmentResponse;
import com.cdac.esaadhya.mdps.model.MdpsSection;
import com.cdac.esaadhya.mdps.repository.ComputerRepository;
import com.cdac.esaadhya.mdps.service.MdpsSectionService;

@RestController
@RequestMapping("/api/mdps")
@CrossOrigin(origins = "http://localhost:3000") // React frontend URL
public class MdpsSectionController {

	private final MdpsSectionService service;

	@Autowired
	private ChildRegistrationRepository childRepository;

	public MdpsSectionController(MdpsSectionService service) {
		this.service = service;
	}

	@PostMapping("/mdps-term-response")
	public ResponseEntity<?> mdpsTermResponse(@RequestParam String childID, String sectionId, Integer term) {
		return service.fetchResponseByChildSectionidTerm(childID, sectionId, term);
	}

	// Endpoint to get sections within a range
	@GetMapping("/sections")
	public ResponseEntity<List<MdpsSection>> getSectionsInRange(@RequestParam String startId,
			@RequestParam String endId) {
		try {
			List<MdpsSection> sections = service.getSectionsInRange(startId, endId);
			if (sections.isEmpty()) {
				return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Collections.emptyList());
			}
			return ResponseEntity.ok(sections);
		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Collections.emptyList());
		}
	}

	// Endpoint to get questions for a specific section
	@GetMapping("/sections/{sectionid}/questions")
	public ResponseEntity<List<String>> getSectionQuestions(@PathVariable String sectionid) {
		try {
			List<String> questions = service.getSectionQuestions(sectionid);
			if (questions.isEmpty()) {
				return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Collections.emptyList());
			}
			return ResponseEntity.ok(questions);
		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Collections.emptyList());
		}
	}

	// Endpoint to save assessment response
	@PostMapping("/assessment-response")
	public ResponseEntity<String> saveAssessmentResponse(@RequestBody MdpsAssessmentResponse response) {
		MdpsAssessmentResponse updatedResponse = service.saveAssessmentResponse(response);
		return ResponseEntity.ok("Response updated successfully.");
	}

	// Endpoint to get response by childId
	@GetMapping("/{childId}")
	public ResponseEntity<?> getResponseByChildId(@PathVariable String childId) {
		try {
			List<MdpsAssessmentResponse> responses = service.getResponsesByChildId(childId);
			if (responses != null && !responses.isEmpty()) {
				return ResponseEntity.ok(responses);
			}
			return ResponseEntity.status(HttpStatus.NOT_FOUND).body("No responses found for the given child ID.");
		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.body("Error fetching response: " + e.getMessage());
		}
	}

//	@GetMapping("/generate-report")
//	public ResponseEntity<?> generateReport(@RequestParam String childId) {
//		try {
//			// Fetch assessment responses for the given child ID
//			List<MdpsAssessmentResponse> responses = service.getResponsesByChildId(childId);
//			if (responses.isEmpty()) {
//				return ResponseEntity.status(HttpStatus.NOT_FOUND).body("No responses found for the given child ID.");
//			}
//
//			// Fetch section names dynamically based on section IDs
//			Map<String, String> sectionNameMap = service
//					.getSectionNames(responses.stream().map(MdpsAssessmentResponse::getSectionid).distinct().toList());
//
//			// Debugging: Print section ID and name mapping
//			sectionNameMap.forEach((sectionId, sectionName) -> System.out
//					.println("Section ID: " + sectionId + ", Name: " + sectionName));
//
//			// Group responses by term and section name
//			Map<Integer, Map<String, List<MdpsAssessmentResponse.QuestionResponse>>> groupedByTerm = responses.stream()
//					.collect(Collectors.groupingBy(MdpsAssessmentResponse::getTerm, // Group by term
//							Collectors.groupingBy(
//									response -> sectionNameMap.getOrDefault(response.getSectionid(), "Unknown Section"), // Group
//																															// by
//																															// section
//																															// name
//																															// within
//																															// each
//																															// term
//									Collectors.flatMapping(r -> r.getResponses().stream(), Collectors.toList()))));
//
//			// Prepare the report data for the frontend
//			List<Map<String, Object>> reportData = groupedByTerm.entrySet().stream().map(termEntry -> {
//				Map<String, Object> termData = new HashMap<>();
//				termData.put("term", termEntry.getKey()); // Term number
//
//				List<Map<String, Object>> sections = termEntry.getValue().entrySet().stream().map(sectionEntry -> {
//					Map<String, Object> sectionData = new HashMap<>();
//					sectionData.put("sectionName", sectionEntry.getKey()); // Section name
//					sectionData.put("questionsAndResponses",
//							sectionEntry.getValue().stream()
//									.map(qr -> Map.of("question", qr.getSubsecname(), "response", qr.getResponse()))
//									.collect(Collectors.toList()));
//					return sectionData;
//				}).toList();
//
//				termData.put("sections", sections);
//				return termData;
//			}).toList();
//
//			return ResponseEntity.ok(reportData);
//		} catch (Exception e) {
//			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
//					.body("Error generating report: " + e.getMessage());
//		}
//	}

	@GetMapping("/generate-report")
	public ResponseEntity<?> generateReport(@RequestParam String childId) {
		try {
			System.out.println("📄 Generating MDPS report for child ID: " + childId);

			// ✅ Fetch child details to get registration number
			ChildRegistration child = childRepository.findById(childId).orElse(null);

			String childName = "Unknown";
			String registrationNo = childId; // Fallback to childId if not found

			if (child != null) {
				childName = child.getFullname();
				registrationNo = child.getRegistrationNo();
				System.out.println("✅ Child Name: " + childName);
				System.out.println("✅ Registration No: " + registrationNo);
			} else {
				System.err.println("⚠️ Child not found with ID: " + childId);
			}

			// Fetch assessment responses for the given child ID
			List<MdpsAssessmentResponse> responses = service.getResponsesByChildId(childId);
			if (responses.isEmpty()) {
				return ResponseEntity.status(HttpStatus.NOT_FOUND).body("No responses found for the given child ID.");
			}

			// Fetch section names dynamically based on section IDs
			Map<String, String> sectionNameMap = service
					.getSectionNames(responses.stream().map(MdpsAssessmentResponse::getSectionid).distinct().toList());

			// Group responses by term and section name
			Map<Integer, Map<String, List<MdpsAssessmentResponse.QuestionResponse>>> groupedByTerm = responses.stream()
					.collect(Collectors.groupingBy(MdpsAssessmentResponse::getTerm,
							Collectors.groupingBy(
									response -> sectionNameMap.getOrDefault(response.getSectionid(), "Unknown Section"),
									Collectors.flatMapping(r -> r.getResponses().stream(), Collectors.toList()))));

			// Prepare the report data for the frontend
			List<Map<String, Object>> reportData = groupedByTerm.entrySet().stream().map(termEntry -> {
				Map<String, Object> termData = new HashMap<>();
				termData.put("term", termEntry.getKey());

				List<Map<String, Object>> sections = termEntry.getValue().entrySet().stream().map(sectionEntry -> {
					Map<String, Object> sectionData = new HashMap<>();
					sectionData.put("sectionName", sectionEntry.getKey());
					sectionData.put("questionsAndResponses",
							sectionEntry.getValue().stream()
									.map(qr -> Map.of("question", qr.getSubsecname(), "response", qr.getResponse()))
									.collect(Collectors.toList()));
					return sectionData;
				}).toList();

				termData.put("sections", sections);
				return termData;
			}).toList();

			// ✅ Create response object with child details
			Map<String, Object> responseData = new HashMap<>();
			responseData.put("childName", childName);
			responseData.put("registrationNo", registrationNo); // ✅ Add registration number
			responseData.put("childId", childId); // Keep childId for reference
			responseData.put("reportData", reportData);

			System.out.println("✅ Report generated successfully with " + reportData.size() + " terms");

			return ResponseEntity.ok(responseData);

		} catch (Exception e) {
			System.err.println("❌ Error generating report: " + e.getMessage());
			e.printStackTrace();
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.body("Error generating report: " + e.getMessage());
		}
	}

	// Detailed completion status check
	@GetMapping("/section-completion-status")
	public ResponseEntity<?> checkSectionCompletionStatus(@RequestParam String childId, @RequestParam String sectionId,
			@RequestParam Integer term) {
		return service.checkSectionCompletionStatus(childId, sectionId, term);
	}

	// Simple status check (just pending or completed)
	@GetMapping("/section-status")
	public ResponseEntity<?> checkSectionStatus(@RequestParam String childId, @RequestParam String sectionId,
			@RequestParam Integer term) {
		return service.checkSectionStatus(childId, sectionId, term);
	}

}
