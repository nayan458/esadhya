package com.cdac.esaadhya.glad.controller;

import com.cdac.esaadhya.glad.exception.ResourceNotFoundException;
import com.cdac.esaadhya.glad.model.ApiResponse;
import com.cdac.esaadhya.glad.model.GladObservationResponse;
import com.cdac.esaadhya.glad.service.GladObservationService;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/gladobservation")
public class GladObservationController {

	@Autowired
	private GladObservationService gladObservationService;

	/**
	 * POST endpoint to save new observation response.
	 */
	@PostMapping("/save")
	public ApiResponse<GladObservationResponse> saveObservation(
			@RequestBody GladObservationResponse observationResponse) {
		if (observationResponse.getSubjectId() == null || observationResponse.getSubjectId().isEmpty()) {
			throw new IllegalArgumentException("Subject ID is required.");
		}

		GladObservationResponse savedResponse = gladObservationService.saveObservation(observationResponse);
		return ApiResponse.success(savedResponse, "Observation saved successfully.");
	}

	@PostMapping("/findByChildId")
	public ApiResponse<GladObservationResponse> findByChildId(@RequestBody Map<String, String> requestBody) {
		String childId = requestBody.get("childId");

		// Call service to fetch the observation by childId
		GladObservationResponse observationResponse = gladObservationService.findObservationByChildId(childId);

		// If observation is not found, return an error response with proper HttpStatus
		if (observationResponse == null) {
			return ApiResponse.error("Child not found for the given childId: " + childId, HttpStatus.NOT_FOUND);
		}

		// Return a success response with the observation object
		return ApiResponse.success(observationResponse, "Child found successfully.");
	}

	@PostMapping("/findByChildIdAndSubjectId")
	public ApiResponse<GladObservationResponse> findByChildIdAndSubjectId(
			@RequestBody Map<String, String> requestBody) {
		String childId = requestBody.get("childId");
		String subjectId = requestBody.get("subjectId");

		if (childId == null || subjectId == null) {
			return ApiResponse.error("Both childId and subjectId are required.", HttpStatus.BAD_REQUEST);
		}

		// Call service to fetch the observation by childId and subjectId
		GladObservationResponse observationResponse = gladObservationService
				.findObservationByChildIdAndSubjectId(childId, subjectId);

		// If observation is not found, return an error response
		if (observationResponse == null) {
			return ApiResponse.error("Observation not found for the given childId and subjectId.",
					HttpStatus.NOT_FOUND);
		}

		// Return a success response with the observation object
		return ApiResponse.success(observationResponse, "Observation found successfully.");
	}

	@PutMapping("/update")
	public ApiResponse<GladObservationResponse> updateObservation(
			@RequestBody GladObservationResponse observationResponse) {
		if (observationResponse.getChildId() == null || observationResponse.getSubjectId() == null) {
			return ApiResponse.error("Both childId and subjectId are required for updating an observation.",
					HttpStatus.BAD_REQUEST);
		}

		try {
			GladObservationResponse updatedResponse = gladObservationService.updateObservation(observationResponse);
			return ApiResponse.success(updatedResponse, "Observation updated successfully.");
		} catch (ResourceNotFoundException e) {
			return ApiResponse.error(e.getMessage(), HttpStatus.NOT_FOUND);
		} catch (Exception e) {
			return ApiResponse.error("An error occurred while updating the observation.",
					HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

}
