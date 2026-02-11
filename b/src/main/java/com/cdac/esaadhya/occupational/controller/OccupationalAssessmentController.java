// com.cdac.esaadhya.occupational.controller.OccupationalAssessmentController.java

package com.cdac.esaadhya.occupational.controller;

import com.cdac.esaadhya.occupational.model.ApiResponseOccupational;
import com.cdac.esaadhya.occupational.dto.OccupationalAssessmentRequestDTO;
import com.cdac.esaadhya.occupational.model.OccupationalAssessment;
import com.cdac.esaadhya.occupational.service.OccupationalAssessmentService;

import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/occupational-assessment")
//@CrossOrigin(origins = "*")
public class OccupationalAssessmentController {

	@Autowired
	private OccupationalAssessmentService occupationalAssessmentService;

	/**
	 * Create a new occupational assessment
	 */
	@PostMapping("/create")
	public ResponseEntity<ApiResponseOccupational<OccupationalAssessment>> createAssessment(
			@Valid @RequestBody OccupationalAssessmentRequestDTO requestDTO) {

		OccupationalAssessment createdAssessment = occupationalAssessmentService.createAssessment(requestDTO);
		return ResponseEntity.status(HttpStatus.CREATED).body(
				ApiResponseOccupational.success(createdAssessment, "Occupational assessment created successfully"));
	}

	/**
	 * Get assessment by ID
	 */
	@GetMapping("/{id}")
	public ResponseEntity<ApiResponseOccupational<OccupationalAssessment>> getAssessmentById(@PathVariable String id) {
		OccupationalAssessment assessment = occupationalAssessmentService.getAssessmentById(id);
		return ResponseEntity.ok(ApiResponseOccupational.success(assessment, "Assessment retrieved successfully"));
	}

	/**
	 * Get all assessments for a specific child
	 */
	@GetMapping("/child/{childId}")
	public ResponseEntity<ApiResponseOccupational<List<OccupationalAssessment>>> getAssessmentsByChildId(
			@PathVariable String childId) {
		List<OccupationalAssessment> assessments = occupationalAssessmentService.getAssessmentsByChildId(childId);
		return ResponseEntity
				.ok(ApiResponseOccupational.success(assessments, "Child assessments retrieved successfully"));
	}

	/**
	 * Get latest assessment for a child
	 */
	@GetMapping("/child/{childId}/latest")
	public ResponseEntity<ApiResponseOccupational<OccupationalAssessment>> getLatestAssessmentByChildId(
			@PathVariable String childId) {
		OccupationalAssessment assessment = occupationalAssessmentService.getLatestAssessmentByChildId(childId);
		return ResponseEntity
				.ok(ApiResponseOccupational.success(assessment, "Latest assessment retrieved successfully"));
	}

	/**
	 * Update an existing assessment
	 */
	@PutMapping("/{id}")
	public ResponseEntity<ApiResponseOccupational<OccupationalAssessment>> updateAssessment(@PathVariable String id,
			@Valid @RequestBody OccupationalAssessmentRequestDTO requestDTO) {

		OccupationalAssessment updatedAssessment = occupationalAssessmentService.updateAssessment(id, requestDTO);
		return ResponseEntity.ok(ApiResponseOccupational.success(updatedAssessment, "Assessment updated successfully"));
	}

	/**
	 * Get all assessments
	 */
	@GetMapping("/all")
	public ResponseEntity<ApiResponseOccupational<List<OccupationalAssessment>>> getAllAssessments() {
		List<OccupationalAssessment> assessments = occupationalAssessmentService.getAllAssessments();
		return ResponseEntity
				.ok(ApiResponseOccupational.success(assessments, "All assessments retrieved successfully"));
	}

	/**
	 * Get assessments by child registration number
	 */
	@GetMapping("/reg-number/{regNumber}")
	public ResponseEntity<ApiResponseOccupational<List<OccupationalAssessment>>> getAssessmentsByChildRegNumber(
			@PathVariable String regNumber) {
		List<OccupationalAssessment> assessments = occupationalAssessmentService
				.getAssessmentsByChildRegNumber(regNumber);
		return ResponseEntity.ok(ApiResponseOccupational.success(assessments,
				"Assessments by registration number retrieved successfully"));
	}

	/**
	 * Delete an assessment
	 */
	@DeleteMapping("/{id}")
	public ResponseEntity<ApiResponseOccupational<String>> deleteAssessment(@PathVariable String id) {
		occupationalAssessmentService.deleteAssessment(id);
		return ResponseEntity.ok(
				ApiResponseOccupational.success("Assessment deleted successfully", "Assessment deleted successfully"));
	}

	@GetMapping("/isexist/{childId}")
	public ResponseEntity<Boolean> checkIfAssessmentExists(@PathVariable String childId) {
		boolean exists = occupationalAssessmentService.checkIfAssessmentExists(childId);
		return ResponseEntity.ok(exists);
	}
}
