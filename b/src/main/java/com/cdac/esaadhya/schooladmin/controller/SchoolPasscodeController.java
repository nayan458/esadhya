package com.cdac.esaadhya.schooladmin.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.cdac.esaadhya.schooladmin.dto.GeneratePasscodeRequest;
import com.cdac.esaadhya.schooladmin.dto.PasscodeResponse;
import com.cdac.esaadhya.schooladmin.model.SchoolPasscode;
import com.cdac.esaadhya.schooladmin.service.SchoolPasscodeService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/schooladmin/passcode")
@RequiredArgsConstructor
public class SchoolPasscodeController {

	private final SchoolPasscodeService passcodeService;

	/**
	 * Generate a new passcode for school registration
	 * 
	 * @param request Contains email and schoolId
	 * @return Response with generated passcode data
	 */
	@PostMapping("/generate")
	public ResponseEntity<Map<String, Object>> generatePasscode(@RequestBody GeneratePasscodeRequest request) {

		Map<String, Object> response = new HashMap<>();

		try {
			PasscodeResponse passcodeResponse = passcodeService.generatePasscode(request);

			// ✅ Check if it's an error message (email already registered)
			if (passcodeResponse.getMessage() != null && (passcodeResponse.getMessage().contains("already registered")
					|| passcodeResponse.getMessage().contains("already exists"))) {
				response.put("success", false);
				response.put("message", passcodeResponse.getMessage());
				response.put("data", null);
				return ResponseEntity.badRequest().body(response);
			}

			response.put("success", true);
			response.put("message", "Passcode generated and sent successfully");
			response.put("data", passcodeResponse);

			return ResponseEntity.ok(response);

		} catch (Exception e) {
			response.put("success", false);
			response.put("message", "Error generating passcode: " + e.getMessage());
			return ResponseEntity.badRequest().body(response);
		}
	}

	/**
	 * Validate a passcode
	 * 
	 * @param email    User's email
	 * @param passcode The passcode to validate
	 * @param schoolId School identifier
	 * @return Validation result
	 */
	@PostMapping("/validate")
	public ResponseEntity<Map<String, Object>> validatePasscode(@RequestParam String email,
			@RequestParam String passcode, @RequestParam String schoolId) {

		Map<String, Object> response = new HashMap<>();

		try {
			boolean isValid = passcodeService.validatePasscode(email, passcode, schoolId);

			response.put("success", true);
			response.put("valid", isValid);
			response.put("message", isValid ? "Passcode is valid" : "Invalid or expired passcode");

			return ResponseEntity.ok(response);

		} catch (Exception e) {
			response.put("success", false);
			response.put("valid", false);
			response.put("message", "Error validating passcode: " + e.getMessage());
			return ResponseEntity.badRequest().body(response);
		}
	}

	/**
	 * Get all passcodes for a specific school
	 * 
	 * @param schoolId School identifier
	 * @return List of passcodes for the school
	 */
	@GetMapping("/school/{schoolId}")
	public ResponseEntity<Map<String, Object>> getPasscodesBySchool(@PathVariable String schoolId) {

		Map<String, Object> response = new HashMap<>();

		try {
			List<SchoolPasscode> passcodes = passcodeService.getPasscodesBySchool(schoolId);

			response.put("success", true);
			response.put("data", passcodes);
			response.put("count", passcodes.size());

			return ResponseEntity.ok(response);

		} catch (Exception e) {
			response.put("success", false);
			response.put("message", "Error fetching passcodes: " + e.getMessage());
			return ResponseEntity.badRequest().body(response);
		}
	}

	/**
	 * Cleanup all expired passcodes
	 * 
	 * @return Success message
	 */
	@PostMapping("/cleanup-expired")
	public ResponseEntity<Map<String, Object>> cleanupExpiredPasscodes() {

		Map<String, Object> response = new HashMap<>();

		try {
			passcodeService.cleanupExpiredPasscodes();

			response.put("success", true);
			response.put("message", "Expired passcodes cleaned up successfully");

			return ResponseEntity.ok(response);

		} catch (Exception e) {
			response.put("success", false);
			response.put("message", "Error cleaning up passcodes: " + e.getMessage());
			return ResponseEntity.badRequest().body(response);
		}
	}

	/**
	 * Search passcodes by email or passcode value
	 * 
	 * @param email    Optional email filter
	 * @param passcode Optional passcode filter
	 * @param limit    Maximum number of results
	 * @return List of matching passcodes
	 */
	@GetMapping("/search")
	public ResponseEntity<Map<String, Object>> searchPasscodes(@RequestParam(required = false) String email,
			@RequestParam(required = false) String passcode, @RequestParam(defaultValue = "10") int limit) {

		Map<String, Object> response = new HashMap<>();

		try {
			List<SchoolPasscode> passcodes = passcodeService.searchPasscodes(email, passcode, limit);

			response.put("success", true);
			response.put("data", passcodes);
			response.put("count", passcodes.size());
			response.put("message", "Passcodes retrieved successfully");

			return ResponseEntity.ok(response);

		} catch (Exception e) {
			response.put("success", false);
			response.put("message", "Error searching passcodes: " + e.getMessage());
			return ResponseEntity.badRequest().body(response);
		}
	}

	/**
	 * Get most recent passcodes across all schools
	 * 
	 * @param limit Maximum number of results
	 * @return List of recent passcodes
	 */
	@GetMapping("/recent")
	public ResponseEntity<Map<String, Object>> getRecentPasscodes(@RequestParam(defaultValue = "20") int limit) {

		Map<String, Object> response = new HashMap<>();

		try {
			List<SchoolPasscode> recentPasscodes = passcodeService.getRecentPasscodes(limit);

			response.put("success", true);
			response.put("data", recentPasscodes);
			response.put("count", recentPasscodes.size());
			response.put("message", "Recent passcodes retrieved successfully");

			return ResponseEntity.ok(response);

		} catch (Exception e) {
			response.put("success", false);
			response.put("message", "Error fetching recent passcodes: " + e.getMessage());
			return ResponseEntity.badRequest().body(response);
		}
	}

	/**
	 * General search across email, passcode, and schoolId
	 * 
	 * @param searchTerm Search keyword
	 * @param limit      Maximum number of results
	 * @return List of matching passcodes
	 */
	@GetMapping("/search/general")
	public ResponseEntity<Map<String, Object>> generalSearch(@RequestParam String searchTerm,
			@RequestParam(defaultValue = "20") int limit) {

		Map<String, Object> response = new HashMap<>();

		try {
			List<SchoolPasscode> passcodes = passcodeService.generalSearch(searchTerm, limit);

			response.put("success", true);
			response.put("data", passcodes);
			response.put("count", passcodes.size());
			response.put("message", "Search completed successfully");

			return ResponseEntity.ok(response);

		} catch (Exception e) {
			response.put("success", false);
			response.put("message", "Error in general search: " + e.getMessage());
			return ResponseEntity.badRequest().body(response);
		}
	}
}
