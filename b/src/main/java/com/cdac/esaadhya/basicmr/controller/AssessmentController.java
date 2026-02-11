// AssessmentController.java
package com.cdac.esaadhya.basicmr.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.cdac.esaadhya.basicmr.dto.ApiResponse;
import com.cdac.esaadhya.basicmr.dto.AssessmentResponse;
import com.cdac.esaadhya.basicmr.dto.AssessmentUpdateRequest;
import com.cdac.esaadhya.basicmr.model.ChildDetails;
import com.cdac.esaadhya.basicmr.model.ProgressSummary;
import com.cdac.esaadhya.basicmr.service.AssessmentService;

import jakarta.validation.Valid;
import lombok.extern.slf4j.Slf4j;

@RestController
@RequestMapping("/api/v1/assessments")
@CrossOrigin(origins = "*", allowedHeaders = "*")
@Validated
@Slf4j
public class AssessmentController {

	@Autowired
	private AssessmentService assessmentService;

	@PostMapping("/child")
	public ResponseEntity<ApiResponse<AssessmentResponse>> createChildAssessment(
			@Valid @RequestBody ChildDetails childDetails) {

		log.info("Creating new assessment for child: {}", childDetails.getRegistrationNo());

		AssessmentResponse response = assessmentService.createNewChildAssessment(childDetails);

		return ResponseEntity.status(HttpStatus.CREATED)
				.body(new ApiResponse<>("Child assessment created successfully", response, true));
	}

	@PutMapping("/update")
	public ResponseEntity<ApiResponse<AssessmentResponse>> updateAssessment(
			@Valid @RequestBody AssessmentUpdateRequest request) {

		log.info("Updating assessment for child: {}, domain: {}", request.getChildId(), request.getDomain());

		AssessmentResponse response = assessmentService.createOrUpdateAssessment(request);

		return ResponseEntity.ok(new ApiResponse<>("Assessment updated successfully", response, true));
	}

	@GetMapping("/child/{childId}")
	public ResponseEntity<ApiResponse<AssessmentResponse>> getChildAssessment(@PathVariable String childId) {

		log.info("Retrieving assessment for child: {}", childId);

		AssessmentResponse response = assessmentService.getChildAssessment(childId);

		return ResponseEntity.ok(new ApiResponse<>("Assessment retrieved successfully", response, true));
	}

	@GetMapping("/all")
	public ResponseEntity<ApiResponse<List<AssessmentResponse>>> getAllAssessments() {

		log.info("Retrieving all assessments");

		List<AssessmentResponse> responses = assessmentService.getAllAssessments();

		return ResponseEntity.ok(new ApiResponse<>("All assessments retrieved successfully", responses, true));
	}

	@GetMapping("/academic-year/{year}")
	public ResponseEntity<ApiResponse<List<AssessmentResponse>>> getAssessmentsByAcademicYear(
			@PathVariable String year) {

		log.info("Retrieving assessments for academic year: {}", year);

		List<AssessmentResponse> responses = assessmentService.getAssessmentsByAcademicYear(year);

		return ResponseEntity.ok(
				new ApiResponse<>("Assessments retrieved successfully for academic year: " + year, responses, true));
	}

	@GetMapping("/class/{classLevel}")
	public ResponseEntity<ApiResponse<List<AssessmentResponse>>> getAssessmentsByClass(
			@PathVariable String classLevel) {

		log.info("Retrieving assessments for class: {}", classLevel);

		List<AssessmentResponse> responses = assessmentService.getAssessmentsByClass(classLevel);

		return ResponseEntity
				.ok(new ApiResponse<>("Assessments retrieved successfully for class: " + classLevel, responses, true));
	}

	@GetMapping("/search")
	public ResponseEntity<ApiResponse<List<AssessmentResponse>>> searchAssessmentsByChildName(
			@RequestParam String name) {

		log.info("Searching assessments by child name: {}", name);

		List<AssessmentResponse> responses = assessmentService.searchAssessmentsByChildName(name);

		return ResponseEntity.ok(new ApiResponse<>("Search completed successfully", responses, true));
	}

	@GetMapping("/child/{childId}/progress")
	public ResponseEntity<ApiResponse<ProgressSummary>> getChildProgress(@PathVariable String childId) {

		log.info("Retrieving progress for child: {}", childId);

		ProgressSummary progress = assessmentService.getChildProgress(childId);

		return ResponseEntity.ok(new ApiResponse<>("Progress retrieved successfully", progress, true));
	}

	@DeleteMapping("/child/{childId}")
	public ResponseEntity<ApiResponse<String>> deleteChildAssessment(@PathVariable String childId) {

		log.info("Deleting assessment for child: {}", childId);

		assessmentService.deleteChildAssessment(childId);

		return ResponseEntity.ok(new ApiResponse<>("Assessment deleted successfully", null, true));
	}
}
