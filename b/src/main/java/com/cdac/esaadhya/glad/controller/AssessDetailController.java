package com.cdac.esaadhya.glad.controller;

import com.cdac.esaadhya.glad.model.response.SectionSubsectionResponse;
import com.cdac.esaadhya.glad.model.ApiResponse;
import com.cdac.esaadhya.glad.service.AssessDetailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/assessdetails")
public class AssessDetailController {

	@Autowired
	private AssessDetailService assessDetailService;

	// Allowed languages
	private static final List<String> ALLOWED_LANGUAGES = List.of("English", "Maths", "Hindi");

	/**
	 * POST endpoint to fetch sections with their subsections based on language.
	 */
	@PostMapping("/subsections")
	public ApiResponse<List<SectionSubsectionResponse>> getSectionsWithSubsections(
			@RequestBody(required = false) Map<String, String> request) {

		// Validate request
		String errorMessage = validateRequest(request);
		if (errorMessage != null) {
			return ApiResponse.error(errorMessage, HttpStatus.BAD_REQUEST);
		}

		// Extract 'language' and fetch response
		String language = request.get("language");
		List<SectionSubsectionResponse> response = assessDetailService.getSectionsWithSubsections(language);
		return ApiResponse.success(response, "Sections and subsections fetched successfully.");
	}

	/**
	 * Validates the request for 'language' field.
	 * 
	 * @param request The request body.
	 * @return Error message if validation fails, otherwise null.
	 */
	private String validateRequest(Map<String, String> request) {
		if (request == null || !request.containsKey("language")) {
			return "Missing 'language' field in the request body.";
		}

		String language = request.get("language");
		if (language == null || language.isBlank()) {
			return "'language' field cannot be empty. Allowed values are: English, Maths, Hindi.";
		}

		if (!ALLOWED_LANGUAGES.contains(language)) {
			return "Invalid 'language' value. Allowed values are: English, Maths, Hindi.";
		}

		return null; // Validation passed
	}
}
