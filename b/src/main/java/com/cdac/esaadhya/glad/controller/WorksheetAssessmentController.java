package com.cdac.esaadhya.glad.controller;

import com.cdac.esaadhya.glad.dto.WorksheetAssessmentDTO;
import com.cdac.esaadhya.glad.model.ApiResponse;
import com.cdac.esaadhya.glad.model.WorksheetAssessment;
import com.cdac.esaadhya.glad.service.WorksheetAssessmentService;

import java.util.Map;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/assessments")
public class WorksheetAssessmentController {

	private final WorksheetAssessmentService service;

	public WorksheetAssessmentController(WorksheetAssessmentService service) {
		this.service = service;
	}

	@PostMapping
	public ResponseEntity<ApiResponse<WorksheetAssessment>> createAssessment(
			@RequestBody WorksheetAssessmentDTO request) {
		WorksheetAssessment savedAssessment = service.saveAssessment(request);
		return ResponseEntity.status(HttpStatus.CREATED)
				.body(ApiResponse.success(savedAssessment, "Assessment saved successfully"));
	}

	@PostMapping("/status")
	public ResponseEntity<ApiResponse<WorksheetAssessment>> getAssessmentStatus(
			@RequestBody Map<String, String> requestBody) {
		String childId = requestBody.get("childId");
		String worksheetId = requestBody.get("worksheetId");

		Optional<WorksheetAssessment> assessment = service.getAssessmentByChildAndWorksheet(childId, worksheetId);

		if (assessment.isPresent()) {
			return ResponseEntity.ok(ApiResponse.success(assessment.get(), "Assessment found successfully"));
		} else {
			return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ApiResponse
					.error("No assessment found for the given childId and worksheetId", HttpStatus.NOT_FOUND));
		}
	}

	@PutMapping
	public ResponseEntity<ApiResponse<WorksheetAssessment>> updateAssessment(
			@RequestBody WorksheetAssessmentDTO request) {

		Optional<WorksheetAssessment> existingAssessmentOpt = service
				.getAssessmentByChildAndWorksheet(request.getChildId(), request.getWorksheetId());

		if (existingAssessmentOpt.isPresent()) {
			WorksheetAssessment updatedAssessment = service.updateAssessment(existingAssessmentOpt.get(), request);
			return ResponseEntity.ok(ApiResponse.success(updatedAssessment, "Assessment updated successfully"));
		} else {
			return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ApiResponse
					.error("Assessment not found for the given childId and worksheetId", HttpStatus.NOT_FOUND));
		}
	}

}
