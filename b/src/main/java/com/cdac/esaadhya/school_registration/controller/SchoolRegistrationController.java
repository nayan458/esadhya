package com.cdac.esaadhya.school_registration.controller;

import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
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
import org.springframework.web.multipart.MultipartFile;

import com.cdac.esaadhya.school_registration.dto.SchoolRegistrationRequest;
import com.cdac.esaadhya.school_registration.model.SchoolRegistration;
import com.cdac.esaadhya.school_registration.service.FileProcessingService;
import com.cdac.esaadhya.school_registration.service.SchoolRegistrationService;
import com.cdac.esaadhya.utility.Response;

@CrossOrigin
@RestController
@RequestMapping("/api/school-registration")
public class SchoolRegistrationController {

	@Autowired
	private SchoolRegistrationService schoolRegistrationService;

	@Autowired
	private FileProcessingService fileProcessingService;

	// EMAIL VALIDATION - Checks both collections
	@GetMapping("/validate/email/{email}")
	public ResponseEntity<Boolean> checkEmailExists(@PathVariable String email) {
		try {
			boolean exists = !schoolRegistrationService.isEmailAvailable(email);
			return ResponseEntity.ok(exists);
		} catch (Exception e) {
			return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	// USERNAME VALIDATION - Checks both collections
	@GetMapping("/validate/username/{username}")
	public ResponseEntity<Boolean> checkUsernameExists(@PathVariable String username) {
		try {
			boolean exists = !schoolRegistrationService.isUsernameAvailable(username);
			return ResponseEntity.ok(exists);
		} catch (Exception e) {
			return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	// CONTACT NUMBER VALIDATION - Checks both collections
	@GetMapping("/validate/contact/{contactNumber}")
	public ResponseEntity<Boolean> checkContactNumberExists(@PathVariable String contactNumber) {
		try {
			boolean exists = !schoolRegistrationService.isContactNumberAvailable(contactNumber);
			return ResponseEntity.ok(exists);
		} catch (Exception e) {
			return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@GetMapping("/validate/school-reg-number/{regNumber}")
	public ResponseEntity<Boolean> checkSchoolRegNumberExists(@PathVariable String regNumber) {
		try {
			boolean exists = !schoolRegistrationService.isSchoolRegNumberAvailable(regNumber);
			return ResponseEntity.ok(exists);
		} catch (Exception e) {
			return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	// CREATE - Register new school with file upload (converts to base64)
	@PostMapping("/register")
	public ResponseEntity<?> createSchoolRegistration(@RequestParam("adminName") String adminName,
			@RequestParam("username") String username, @RequestParam("password") String password,
			@RequestParam("adminEmail") String adminEmail,
			@RequestParam("adminContactNumber") String adminContactNumber,
			@RequestParam("schoolName") String schoolName, @RequestParam("schoolRegNumber") String schoolRegNumber,
			@RequestParam("schoolType") String schoolType, @RequestParam("schoolLandline") String schoolLandline,
			@RequestParam("schoolContactNumber") String schoolContactNumber,
			@RequestParam("schoolBuildingNumber") String schoolBuildingNumber,
			@RequestParam("schoolStreet") String schoolStreet, @RequestParam("schoolPincode") String schoolPincode,
			@RequestParam("schoolCountry") String schoolCountry, @RequestParam("schoolState") String schoolState,
			@RequestParam("schoolDistrict") String schoolDistrict,
			@RequestParam("schoolCityOrMandal") String schoolCityOrMandal,
			@RequestParam(value = "schoolLogo", required = false) MultipartFile schoolLogo,
			@RequestParam(value = "adminProfilePic", required = false) MultipartFile adminProfilePic) {

		try {
			// VALIDATE UNIQUE FIELDS BEFORE REGISTRATION
			if (!schoolRegistrationService.isSchoolRegNumberAvailable(schoolRegNumber)) {
				return ResponseEntity.badRequest()
						.body("School Registration Number already exists. Please use a unique Registration Number.");
			}

			if (!schoolRegistrationService.isEmailAvailable(adminEmail)) {
				return ResponseEntity.badRequest().body("Email already registered. Please use a different email.");
			}

			if (!schoolRegistrationService.isUsernameAvailable(username)) {
				return ResponseEntity.badRequest().body("Username already taken. Please choose a different username.");
			}

			// Create school registration object
			SchoolRegistration schoolRegistration = new SchoolRegistration();
			schoolRegistration.setAdminName(adminName);
			schoolRegistration.setUsername(username);
			schoolRegistration.setPassword(password);
			schoolRegistration.setAdminEmail(adminEmail);
			schoolRegistration.setAdminContactNumber(adminContactNumber);
			schoolRegistration.setSchoolName(schoolName);
			schoolRegistration.setSchoolRegNumber(schoolRegNumber);
			schoolRegistration.setSchoolType(schoolType);
			schoolRegistration.setSchoolLandline(schoolLandline);
			schoolRegistration.setSchoolContactNumber(schoolContactNumber);
			schoolRegistration.setSchoolBuildingNumber(schoolBuildingNumber);
			schoolRegistration.setSchoolStreet(schoolStreet);
			schoolRegistration.setSchoolPincode(schoolPincode);
			schoolRegistration.setSchoolCountry(schoolCountry);
			schoolRegistration.setSchoolState(schoolState);
			schoolRegistration.setSchoolDistrict(schoolDistrict);
			schoolRegistration.setSchoolCityOrMandal(schoolCityOrMandal);

			if (adminProfilePic != null && !adminProfilePic.isEmpty()) {
				try {
					String base64ProfilePic = fileProcessingService.convertToBase64(adminProfilePic);
					FileProcessingService.FileInfo fileInfo = fileProcessingService.getFileInfo(adminProfilePic);

					schoolRegistration.setAdminProfilePicBase64(base64ProfilePic);
					schoolRegistration.setAdminProfilePicOriginalName(fileInfo.getOriginalName());
					schoolRegistration.setAdminProfilePicContentType(fileInfo.getContentType());
					schoolRegistration.setAdminProfilePicSize(fileInfo.getSize());

				} catch (IOException | IllegalArgumentException e) {
					return ResponseEntity.badRequest().body("Error processing profile picture: " + e.getMessage());
				}
			}

			// Handle file upload
			if (schoolLogo != null && !schoolLogo.isEmpty()) {
				try {
					String base64Logo = fileProcessingService.convertToBase64(schoolLogo);
					FileProcessingService.FileInfo fileInfo = fileProcessingService.getFileInfo(schoolLogo);

					schoolRegistration.setSchoolLogoBase64(base64Logo);
					schoolRegistration.setSchoolLogoOriginalName(fileInfo.getOriginalName());
					schoolRegistration.setSchoolLogoContentType(fileInfo.getContentType());
					schoolRegistration.setSchoolLogoSize(fileInfo.getSize());

				} catch (IOException | IllegalArgumentException e) {
					return ResponseEntity.badRequest().body("Error processing logo file: " + e.getMessage());
				}
			}

			SchoolRegistration savedSchool = schoolRegistrationService.createSchoolRegistration(schoolRegistration);
			return new ResponseEntity<>(savedSchool, HttpStatus.CREATED);

		} catch (Exception e) {
			return new ResponseEntity<>("Error creating school registration: " + e.getMessage(),
					HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	// GET - Get admin profile picture as data URL
	@GetMapping("/{id}/admin-profile-pic")
	public ResponseEntity<?> getAdminProfilePic(@PathVariable String id) {
		try {
			Optional<SchoolRegistration> schoolOptional = schoolRegistrationService.getSchoolRegistrationById(id);
			if (schoolOptional.isPresent()) {
				SchoolRegistration school = schoolOptional.get();
				if (school.getAdminProfilePicBase64() != null && !school.getAdminProfilePicBase64().isEmpty()) {
					String dataUrl = fileProcessingService.getDataUrl(school.getAdminProfilePicBase64(),
							school.getAdminProfilePicContentType());
					return ResponseEntity.ok().body(dataUrl);
				} else {
					return ResponseEntity.notFound().build();
				}
			} else {
				return ResponseEntity.notFound().build();
			}
		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.body("Error retrieving profile picture: " + e.getMessage());
		}
	}

	// Alternative CREATE endpoint - Accept base64 directly in JSON
	@PostMapping("/register-json")
	public ResponseEntity<?> createSchoolRegistrationJson(@RequestBody SchoolRegistrationRequest request) {
		try {
			// Create school registration object
			SchoolRegistration schoolRegistration = new SchoolRegistration();
			schoolRegistration.setAdminName(request.getAdminName());
			schoolRegistration.setUsername(request.getUsername());
			schoolRegistration.setPassword(request.getPassword());
			schoolRegistration.setAdminEmail(request.getAdminEmail());
			schoolRegistration.setAdminContactNumber(request.getAdminContactNumber());
			schoolRegistration.setSchoolName(request.getSchoolName());
			schoolRegistration.setSchoolRegNumber(request.getSchoolRegNumber());
			schoolRegistration.setSchoolType(request.getSchoolType());
			schoolRegistration.setSchoolLandline(request.getSchoolLandline());
			schoolRegistration.setSchoolContactNumber(request.getSchoolContactNumber());
			schoolRegistration.setSchoolBuildingNumber(request.getSchoolBuildingNumber());
			schoolRegistration.setSchoolStreet(request.getSchoolStreet());
			schoolRegistration.setSchoolPincode(request.getSchoolPincode());
			schoolRegistration.setSchoolCountry(request.getSchoolCountry());
			schoolRegistration.setSchoolState(request.getSchoolState());
			schoolRegistration.setSchoolDistrict(request.getSchoolDistrict());
			schoolRegistration.setSchoolCityOrMandal(request.getSchoolCityOrMandal());

			// Handle base64 logo if provided
			if (request.getSchoolLogoBase64() != null && !request.getSchoolLogoBase64().isEmpty()) {
				// Validate base64 string (basic validation)
				if (isValidBase64(request.getSchoolLogoBase64())) {
					schoolRegistration.setSchoolLogoBase64(request.getSchoolLogoBase64());
					schoolRegistration.setSchoolLogoOriginalName(request.getSchoolLogoOriginalName());
					schoolRegistration.setSchoolLogoContentType(request.getSchoolLogoContentType());
					schoolRegistration.setSchoolLogoSize(request.getSchoolLogoSize());
				} else {
					return ResponseEntity.badRequest().body("Invalid base64 logo data");
				}
			}

			if (request.getAdminProfilePicBase64() != null && !request.getAdminProfilePicBase64().isEmpty()) {
				if (isValidBase64(request.getAdminProfilePicBase64())) {
					schoolRegistration.setAdminProfilePicBase64(request.getAdminProfilePicBase64());
					schoolRegistration.setAdminProfilePicOriginalName(request.getAdminProfilePicOriginalName());
					schoolRegistration.setAdminProfilePicContentType(request.getAdminProfilePicContentType());
					schoolRegistration.setAdminProfilePicSize(request.getAdminProfilePicSize());
				} else {
					return ResponseEntity.badRequest().body("Invalid base64 profile picture data");
				}
			}

			SchoolRegistration savedSchool = schoolRegistrationService.createSchoolRegistration(schoolRegistration);
			return new ResponseEntity<>(savedSchool, HttpStatus.CREATED);

		} catch (Exception e) {
			return new ResponseEntity<>("Error creating school registration: " + e.getMessage(),
					HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	// READ - Get all school registrations
	@GetMapping("/all")
	public ResponseEntity<List<SchoolRegistration>> getAllSchoolRegistrations() {
		try {
			List<SchoolRegistration> schools = schoolRegistrationService.getAllSchoolRegistrations();
			if (schools.isEmpty()) {
				return new ResponseEntity<>(HttpStatus.NO_CONTENT);
			}
			return new ResponseEntity<>(schools, HttpStatus.OK);
		} catch (Exception e) {
			return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	// GET - Get only active schools
	@GetMapping("/active")
	public ResponseEntity<List<SchoolRegistration>> getAllActiveSchools() {
		try {
			List<SchoolRegistration> activeSchools = schoolRegistrationService.getAllActiveSchools();
			if (activeSchools.isEmpty()) {
				return new ResponseEntity<>(HttpStatus.NO_CONTENT);
			}
			return new ResponseEntity<>(activeSchools, HttpStatus.OK);
		} catch (Exception e) {
			return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	// READ - Get school registration by ID
	@GetMapping("/{id}")
	public ResponseEntity<SchoolRegistration> getSchoolRegistrationById(@PathVariable String id) {
		Optional<SchoolRegistration> school = schoolRegistrationService.getSchoolRegistrationById(id);
		if (school.isPresent()) {
			return new ResponseEntity<>(school.get(), HttpStatus.OK);
		} else {
			return new ResponseEntity<>(HttpStatus.NOT_FOUND);
		}
	}

	// GET - Get school logo as data URL for direct HTML usage
	@GetMapping("/{id}/logo")
	public ResponseEntity<?> getSchoolLogo(@PathVariable String id) {
		try {
			Optional<SchoolRegistration> schoolOptional = schoolRegistrationService.getSchoolRegistrationById(id);
			if (schoolOptional.isPresent()) {
				SchoolRegistration school = schoolOptional.get();
				if (school.getSchoolLogoBase64() != null && !school.getSchoolLogoBase64().isEmpty()) {
					String dataUrl = fileProcessingService.getDataUrl(school.getSchoolLogoBase64(),
							school.getSchoolLogoContentType());
					return ResponseEntity.ok().body(dataUrl);
				} else {
					return ResponseEntity.notFound().build();
				}
			} else {
				return ResponseEntity.notFound().build();
			}
		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.body("Error retrieving logo: " + e.getMessage());
		}
	}

	// UPDATE - Update school registration with optional logo update
	@PutMapping("/{id}")
	public ResponseEntity<?> updateSchoolRegistration(@PathVariable String id,
			@RequestParam("adminName") String adminName, @RequestParam("username") String username,
			@RequestParam(value = "password", required = false) String password,
			@RequestParam("adminEmail") String adminEmail,
			@RequestParam("adminContactNumber") String adminContactNumber,
			@RequestParam("schoolName") String schoolName, @RequestParam("schoolRegNumber") String schoolRegNumber,
			@RequestParam("schoolType") String schoolType, @RequestParam("schoolLandline") String schoolLandline,
			@RequestParam("schoolContactNumber") String schoolContactNumber,
			@RequestParam("schoolBuildingNumber") String schoolBuildingNumber,
			@RequestParam("schoolStreet") String schoolStreet, @RequestParam("schoolPincode") String schoolPincode,
			@RequestParam("schoolCountry") String schoolCountry, @RequestParam("schoolState") String schoolState,
			@RequestParam("schoolDistrict") String schoolDistrict,
			@RequestParam("schoolCityOrMandal") String schoolCityOrMandal,
			@RequestParam(value = "schoolLogo", required = false) MultipartFile schoolLogo) {

		try {
			// Create updated school object
			SchoolRegistration updatedSchool = new SchoolRegistration();
			updatedSchool.setAdminName(adminName);
			updatedSchool.setUsername(username);
			if (password != null && !password.isEmpty()) {
				updatedSchool.setPassword(password);
			}
			updatedSchool.setAdminEmail(adminEmail);
			updatedSchool.setAdminContactNumber(adminContactNumber);
			updatedSchool.setSchoolName(schoolName);
			updatedSchool.setSchoolRegNumber(schoolRegNumber);
			updatedSchool.setSchoolType(schoolType);
			updatedSchool.setSchoolLandline(schoolLandline);
			updatedSchool.setSchoolContactNumber(schoolContactNumber);
			updatedSchool.setSchoolBuildingNumber(schoolBuildingNumber);
			updatedSchool.setSchoolStreet(schoolStreet);
			updatedSchool.setSchoolPincode(schoolPincode);
			updatedSchool.setSchoolCountry(schoolCountry);
			updatedSchool.setSchoolState(schoolState);
			updatedSchool.setSchoolDistrict(schoolDistrict);
			updatedSchool.setSchoolCityOrMandal(schoolCityOrMandal);

			// Handle new logo upload if provided
			if (schoolLogo != null && !schoolLogo.isEmpty()) {
				try {
					String base64Logo = fileProcessingService.convertToBase64(schoolLogo);
					FileProcessingService.FileInfo fileInfo = fileProcessingService.getFileInfo(schoolLogo);

					updatedSchool.setSchoolLogoBase64(base64Logo);
					updatedSchool.setSchoolLogoOriginalName(fileInfo.getOriginalName());
					updatedSchool.setSchoolLogoContentType(fileInfo.getContentType());
					updatedSchool.setSchoolLogoSize(fileInfo.getSize());

				} catch (IOException | IllegalArgumentException e) {
					return ResponseEntity.badRequest().body("Error processing logo file: " + e.getMessage());
				}
			}

			Optional<SchoolRegistration> result = schoolRegistrationService.updateSchoolRegistration(id, updatedSchool);
			if (result.isPresent()) {
				return new ResponseEntity<>(result.get(), HttpStatus.OK);
			} else {
				return new ResponseEntity<>("School not found", HttpStatus.NOT_FOUND);
			}

		} catch (Exception e) {
			return new ResponseEntity<>("Error updating school registration: " + e.getMessage(),
					HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	// UPDATE - Update school registration with JSON (base64) data
	@PutMapping("/{id}/json")
	public ResponseEntity<?> updateSchoolRegistrationJson(@PathVariable String id,
			@RequestBody SchoolRegistrationRequest request) {
		try {
			// Create updated school object
			SchoolRegistration updatedSchool = new SchoolRegistration();
			updatedSchool.setAdminName(request.getAdminName());
			updatedSchool.setUsername(request.getUsername());
			if (request.getPassword() != null && !request.getPassword().isEmpty()) {
				updatedSchool.setPassword(request.getPassword());
			}
			updatedSchool.setAdminEmail(request.getAdminEmail());
			updatedSchool.setAdminContactNumber(request.getAdminContactNumber());
			updatedSchool.setSchoolName(request.getSchoolName());
			updatedSchool.setSchoolRegNumber(request.getSchoolRegNumber());
			updatedSchool.setSchoolType(request.getSchoolType());
			updatedSchool.setSchoolLandline(request.getSchoolLandline());
			updatedSchool.setSchoolContactNumber(request.getSchoolContactNumber());
			updatedSchool.setSchoolBuildingNumber(request.getSchoolBuildingNumber());
			updatedSchool.setSchoolStreet(request.getSchoolStreet());
			updatedSchool.setSchoolPincode(request.getSchoolPincode());
			updatedSchool.setSchoolCountry(request.getSchoolCountry());
			updatedSchool.setSchoolState(request.getSchoolState());
			updatedSchool.setSchoolDistrict(request.getSchoolDistrict());
			updatedSchool.setSchoolCityOrMandal(request.getSchoolCityOrMandal());

			// Handle base64 logo if provided
			if (request.getSchoolLogoBase64() != null && !request.getSchoolLogoBase64().isEmpty()) {
				if (isValidBase64(request.getSchoolLogoBase64())) {
					updatedSchool.setSchoolLogoBase64(request.getSchoolLogoBase64());
					updatedSchool.setSchoolLogoOriginalName(request.getSchoolLogoOriginalName());
					updatedSchool.setSchoolLogoContentType(request.getSchoolLogoContentType());
					updatedSchool.setSchoolLogoSize(request.getSchoolLogoSize());
				} else {
					return ResponseEntity.badRequest().body("Invalid base64 logo data");
				}
			}

			Optional<SchoolRegistration> result = schoolRegistrationService.updateSchoolRegistration(id, updatedSchool);
			if (result.isPresent()) {
				return new ResponseEntity<>(result.get(), HttpStatus.OK);
			} else {
				return new ResponseEntity<>("School not found", HttpStatus.NOT_FOUND);
			}

		} catch (Exception e) {
			return new ResponseEntity<>("Error updating school registration: " + e.getMessage(),
					HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	// DELETE - Delete school registration (hard delete)
	@DeleteMapping("/{id}")
	public ResponseEntity<HttpStatus> deleteSchoolRegistration(@PathVariable String id) {
		try {
			boolean deleted = schoolRegistrationService.deleteSchoolRegistration(id);
			if (deleted) {
				return new ResponseEntity<>(HttpStatus.NO_CONTENT);
			} else {
				return new ResponseEntity<>(HttpStatus.NOT_FOUND);
			}
		} catch (Exception e) {
			return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	// PUT - Deactivate school (soft delete)
	@PutMapping("/deactivate/{id}")
	public ResponseEntity<String> deactivateSchool(@PathVariable String id) {
		try {
			boolean deactivated = schoolRegistrationService.deactivateSchool(id);
			if (deactivated) {
				return new ResponseEntity<>("School deactivated successfully", HttpStatus.OK);
			} else {
				return new ResponseEntity<>("School not found", HttpStatus.NOT_FOUND);
			}
		} catch (Exception e) {
			return new ResponseEntity<>("Error deactivating school", HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	// PUT - Activate school
	@PutMapping("/activate/{id}")
	public ResponseEntity<String> activateSchool(@PathVariable String id) {
		try {
			boolean activated = schoolRegistrationService.activateSchool(id);
			if (activated) {
				return new ResponseEntity<>("School activated successfully", HttpStatus.OK);
			} else {
				return new ResponseEntity<>("School not found", HttpStatus.NOT_FOUND);
			}
		} catch (Exception e) {
			return new ResponseEntity<>("Error activating school", HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	// SEARCH - Find by admin email
	@GetMapping("/search/email/{adminEmail}")
	public ResponseEntity<SchoolRegistration> findByAdminEmail(@PathVariable String adminEmail) {
		Optional<SchoolRegistration> school = schoolRegistrationService.findByAdminEmail(adminEmail);
		if (school.isPresent()) {
			return new ResponseEntity<>(school.get(), HttpStatus.OK);
		} else {
			return new ResponseEntity<>(HttpStatus.NOT_FOUND);
		}
	}

	// SEARCH - Find by username
	@GetMapping("/search/username/{username}")
	public ResponseEntity<SchoolRegistration> findByUsername(@PathVariable String username) {
		Optional<SchoolRegistration> school = schoolRegistrationService.findByUsername(username);
		if (school.isPresent()) {
			return new ResponseEntity<>(school.get(), HttpStatus.OK);
		} else {
			return new ResponseEntity<>(HttpStatus.NOT_FOUND);
		}
	}

	// SEARCH - Find by school name
	@GetMapping("/search/school-name/{schoolName}")
	public ResponseEntity<List<SchoolRegistration>> findBySchoolName(@PathVariable String schoolName) {
		List<SchoolRegistration> schools = schoolRegistrationService.findBySchoolName(schoolName);
		if (schools.isEmpty()) {
			return new ResponseEntity<>(HttpStatus.NO_CONTENT);
		}
		return new ResponseEntity<>(schools, HttpStatus.OK);
	}

	// SEARCH - Find by district
	@GetMapping("/search/district/{district}")
	public ResponseEntity<List<SchoolRegistration>> findByDistrict(@PathVariable String district) {
		List<SchoolRegistration> schools = schoolRegistrationService.findByDistrict(district);
		if (schools.isEmpty()) {
			return new ResponseEntity<>(HttpStatus.NO_CONTENT);
		}
		return new ResponseEntity<>(schools, HttpStatus.OK);
	}

	// SEARCH - Find by state
	@GetMapping("/search/state/{state}")
	public ResponseEntity<List<SchoolRegistration>> findByState(@PathVariable String state) {
		List<SchoolRegistration> schools = schoolRegistrationService.findByState(state);
		if (schools.isEmpty()) {
			return new ResponseEntity<>(HttpStatus.NO_CONTENT);
		}
		return new ResponseEntity<>(schools, HttpStatus.OK);
	}

	// SEARCH - Find active schools by district
	@GetMapping("/search/active/district/{district}")
	public ResponseEntity<List<SchoolRegistration>> findActiveSchoolsByDistrict(@PathVariable String district) {
		List<SchoolRegistration> activeSchools = schoolRegistrationService.findActiveSchoolsByDistrict(district);
		if (activeSchools.isEmpty()) {
			return new ResponseEntity<>(HttpStatus.NO_CONTENT);
		}
		return new ResponseEntity<>(activeSchools, HttpStatus.OK);
	}

	// SEARCH - Find active schools by state
	@GetMapping("/search/active/state/{state}")
	public ResponseEntity<List<SchoolRegistration>> findActiveSchoolsByState(@PathVariable String state) {
		List<SchoolRegistration> activeSchools = schoolRegistrationService.findActiveSchoolsByState(state);
		if (activeSchools.isEmpty()) {
			return new ResponseEntity<>(HttpStatus.NO_CONTENT);
		}
		return new ResponseEntity<>(activeSchools, HttpStatus.OK);
	}

	// AUTHENTICATION - Login endpoint
	@PostMapping("/login")
	public ResponseEntity<SchoolRegistration> authenticateUser(@RequestParam String username,
			@RequestParam String password) {
		Optional<SchoolRegistration> authenticatedSchool = schoolRegistrationService.authenticateUser(username,
				password);
		if (authenticatedSchool.isPresent()) {
			return new ResponseEntity<>(authenticatedSchool.get(), HttpStatus.OK);
		} else {
			return new ResponseEntity<>(HttpStatus.UNAUTHORIZED);
		}
	}

	// Utility method to validate base64 string
	private boolean isValidBase64(String base64String) {
		try {
			java.util.Base64.getDecoder().decode(base64String);
			return true;
		} catch (IllegalArgumentException e) {
			return false;
		}
	}

	// NEW ENDPOINT: Get active schools for user registration dropdown
	@GetMapping("/active-schools-for-registration")
	public ResponseEntity<?> getActiveSchoolsForRegistration() {
		try {
			List<Map<String, String>> schoolList = schoolRegistrationService.getActiveSchoolsForRegistration();

			return Response.responseHandler("Active schools retrieved successfully", HttpStatus.OK, schoolList);
		} catch (Exception e) {
			return Response.responseHandler("Error retrieving active schools: " + e.getMessage(),
					HttpStatus.INTERNAL_SERVER_ERROR, null);
		}
	}
}
