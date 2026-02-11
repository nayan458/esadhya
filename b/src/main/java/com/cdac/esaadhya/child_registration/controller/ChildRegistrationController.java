package com.cdac.esaadhya.child_registration.controller;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.bson.types.ObjectId;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.cdac.esaadhya.child_registration.model.ChildRegistration;
import com.cdac.esaadhya.child_registration.repository.ChildRegistrationRepository;
import com.fasterxml.jackson.databind.ObjectMapper;

//@CrossOrigin
@RestController
public class ChildRegistrationController {

	@Autowired
	private ChildRegistrationRepository childRepository;

	// Maximum file size: 5MB
	private static final long MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB in bytes
	private static final List<String> ALLOWED_CONTENT_TYPES = Arrays.asList("image/png", "image/jpeg", "image/jpg");

	@PostMapping(value = "/api/registerchild", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	public ResponseEntity<?> registerChild(@RequestParam("childData") String childDataJson,
			@RequestParam(value = "childPicture", required = false) MultipartFile pictureFile) {

		try {
			if (childDataJson == null || childDataJson.trim().isEmpty()) {
				return ResponseEntity.badRequest().body(createErrorResponse("Child data is required"));
			}

			ObjectMapper mapper = new ObjectMapper();
			Map<String, Object> childDataMap = mapper.readValue(childDataJson, Map.class);

			// Create ChildRegistration object
			ChildRegistration child = new ChildRegistration();

			// Set basic fields
			child.setFullname((String) childDataMap.get("fullname"));
			child.setUsername((String) childDataMap.get("username"));
			child.setPassword((String) childDataMap.get("password"));
			child.setGender((String) childDataMap.get("gender"));
			child.setDateOfBirth((String) childDataMap.get("dateOfBirth"));
			child.setRegistrationNo((String) childDataMap.get("registrationNo"));
			child.setEmail((String) childDataMap.get("email"));
			child.setContactNo((String) childDataMap.get("contactNo"));
			child.setHouseNo((String) childDataMap.get("houseNo"));
			child.setStreet((String) childDataMap.get("street"));
			child.setCountry((String) childDataMap.get("country"));
			child.setState((String) childDataMap.get("state"));
			child.setDistrict((String) childDataMap.get("district"));
			child.setBelonging((String) childDataMap.get("belonging"));
			child.setCityOrMandal((String) childDataMap.get("cityOrMandal"));
			child.setAddress((String) childDataMap.get("address"));
			// child.setClass_s((String) childDataMap.get("class_s"));

			child.setCurrentClass((String) childDataMap.get("class_s"));
			child.setGroup((String) childDataMap.get("group"));
			child.setSection((String) childDataMap.get("section"));

			child.setAcademicYear((String) childDataMap.get("academicYear"));
			child.setParentId((String) childDataMap.get("parentId"));
			child.setLastmodifiedBy((String) childDataMap.get("lastmodifiedBy"));

			String registeredByStr = (String) childDataMap.get("registeredBy");
			if (registeredByStr != null && !registeredByStr.trim().isEmpty() && ObjectId.isValid(registeredByStr)) {
				child.setRegisteredBy(new ObjectId(registeredByStr));
			}

			String schoolIdStr = (String) childDataMap.get("schoolId");
			if (schoolIdStr != null && !schoolIdStr.trim().isEmpty() && ObjectId.isValid(schoolIdStr)) {
				child.setSchoolId(new ObjectId(schoolIdStr));
			}

			// Validate required fields
			if (child.getRegistrationNo() == null || child.getRegistrationNo().trim().isEmpty()) {
				return ResponseEntity.badRequest().body(createErrorResponse("Registration number is required"));
			}

			if (child.getUsername() == null || child.getUsername().trim().isEmpty()) {
				return ResponseEntity.badRequest().body(createErrorResponse("Username is required"));
			}

			// ✅ CHECK FOR DUPLICATES - Block if exists
			ChildRegistration existingByRegNo = childRepository.findByRegistrationNo(child.getRegistrationNo());
			if (existingByRegNo != null) {
				return ResponseEntity.status(HttpStatus.CONFLICT)
						.body(createErrorResponse("Registration number already exists"));
			}

			ChildRegistration existingByUsername = childRepository.findByUsername(child.getUsername());
			if (existingByUsername != null) {
				return ResponseEntity.status(HttpStatus.CONFLICT).body(createErrorResponse("Username already exists"));
			}

			// Handle picture upload
			if (pictureFile != null && !pictureFile.isEmpty()) {
				ResponseEntity<?> validationResult = validateAndProcessFile(pictureFile, child);
				if (validationResult != null) {
					return validationResult;
				}
			}

			// Set timestamps
			child.setCreatedDate(LocalDateTime.now());
			child.setLastmodifiedDate(LocalDateTime.now());

			// ONLY CREATE NEW RECORD
			ChildRegistration savedChild = childRepository.save(child);

			Map<String, Object> response = new HashMap<>();
			response.put("success", true);
			response.put("message", "Child registered successfully");
			response.put("data", savedChild);

			return ResponseEntity.ok(response);

		} catch (IOException e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.body(createErrorResponse("Error reading file: " + e.getMessage()));
		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.body(createErrorResponse("Error processing request: " + e.getMessage()));
		}
	}

	@GetMapping("api/ischildexist/{registrationNo}")
	public ResponseEntity<ChildRegistration> isChildExist(@PathVariable String registrationNo) {
		if (registrationNo == null || registrationNo.trim().isEmpty()) {
			return ResponseEntity.badRequest().build();
		}

		ChildRegistration child = childRepository.findByRegistrationNo(registrationNo);

		if (child == null) {
			return ResponseEntity.notFound().build();
		}

		return ResponseEntity.ok(child);
	}

//	@GetMapping("api/getallchilddetails")
//	public ResponseEntity<List<ChildRegistration>> getAllChildData() {
//		try {
//			List<ChildRegistration> children = childRepository.findAll();
//			return ResponseEntity.ok(children);
//		} catch (Exception e) {
//			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
//		}
//	}

	@PostMapping("api/getallchilddetails")
	public ResponseEntity<?> getAllChildData(@RequestBody Map<String, String> request) {
		try {
			String schoolId = request.get("schoolId");

			if (schoolId == null || schoolId.trim().isEmpty()) {
				Map<String, Object> errorResponse = new HashMap<>();
				errorResponse.put("success", false);
				errorResponse.put("message", "School ID is required");
				return ResponseEntity.badRequest().body(errorResponse);
			}

			// Validate ObjectId format
			if (!ObjectId.isValid(schoolId)) {
				Map<String, Object> errorResponse = new HashMap<>();
				errorResponse.put("success", false);
				errorResponse.put("message", "Invalid school ID format");
				return ResponseEntity.badRequest().body(errorResponse);
			}

			// Convert String to ObjectId and fetch children
			ObjectId schoolObjectId = new ObjectId(schoolId);
			List<ChildRegistration> children = childRepository.findBySchoolId(schoolObjectId);

			// Create response
			Map<String, Object> response = new HashMap<>();
			response.put("success", true);
			response.put("count", children.size());
			response.put("data", children);
			response.put("message", "Children retrieved successfully");

			return ResponseEntity.ok(response);

		} catch (Exception e) {
			Map<String, Object> errorResponse = new HashMap<>();
			errorResponse.put("success", false);
			errorResponse.put("message", "Error retrieving children: " + e.getMessage());
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
		}
	}

//	@GetMapping("/api/child/{registrationNo}/picture")
//	public ResponseEntity<byte[]> getChildPicture(@PathVariable String registrationNo) {
	@GetMapping("/api/child/picture")
	public ResponseEntity<byte[]> getChildPicture(@RequestParam String registrationNo) {
		if (registrationNo == null || registrationNo.trim().isEmpty()) {
			return ResponseEntity.badRequest().build();
		}

		try {
			ChildRegistration child = childRepository.findByRegistrationNo(registrationNo);

			if (child == null || child.getChildPicture() == null || child.getChildPicture().length == 0) {
				return ResponseEntity.notFound().build();
			}

			// Validate content type before returning
			String contentType = child.getPictureContentType();
			if (contentType == null || contentType.trim().isEmpty()) {
				contentType = "application/octet-stream"; // Default content type
			}

			return ResponseEntity.ok().contentType(MediaType.parseMediaType(contentType))
					.contentLength(child.getChildPicture().length).body(child.getChildPicture());

		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
		}
	}

	// Enhanced content type validation method
	private boolean isValidContentType(String contentType) {
		if (contentType == null || contentType.trim().isEmpty()) {
			return false;
		}
		return ALLOWED_CONTENT_TYPES.contains(contentType.toLowerCase());
	}

	// Enhanced file validation and processing method
	private ResponseEntity<?> validateAndProcessFile(MultipartFile pictureFile, ChildRegistration child) {
		try {
			// Validate file size
			if (pictureFile.getSize() > MAX_FILE_SIZE) {
				return ResponseEntity.badRequest().body(
						"File size exceeds maximum limit of 5MB. Current size: " + pictureFile.getSize() + " bytes");
			}

			// Validate file is not empty
			if (pictureFile.getSize() == 0) {
				return ResponseEntity.badRequest().body("File is empty");
			}

			// Enhanced content type validation
			String contentType = pictureFile.getContentType();
			if (!isValidContentType(contentType)) {
				return ResponseEntity.badRequest()
						.body("Invalid file format. Only PNG, JPG, JPEG are allowed. Received: "
								+ (contentType != null ? contentType : "unknown"));
			}

			// Validate original filename
			String originalFilename = pictureFile.getOriginalFilename();
			if (originalFilename == null || originalFilename.trim().isEmpty()) {
				return ResponseEntity.badRequest().body("File name is required");
			}

			// Additional file extension validation
			String fileExtension = getFileExtension(originalFilename);
			if (!isValidFileExtension(fileExtension)) {
				return ResponseEntity.badRequest()
						.body("Invalid file extension. Only .png, .jpg, .jpeg are allowed. Received: " + fileExtension);
			}

			// Store picture data with null safety
			byte[] fileBytes = pictureFile.getBytes();
			if (fileBytes == null || fileBytes.length == 0) {
				return ResponseEntity.badRequest().body("File content is empty or corrupted");
			}

			child.setChildPicture(fileBytes);
			child.setPictureContentType(contentType);
			child.setPictureFileName(originalFilename);
			child.setPictureSize(pictureFile.getSize());

			return null; // No error, validation passed

		} catch (IOException e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.body("Error reading file: " + e.getMessage());
		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.body("Unexpected error processing file: " + e.getMessage());
		}
	}

	// Helper method to get file extension
	private String getFileExtension(String filename) {
		if (filename == null || filename.trim().isEmpty()) {
			return "";
		}
		int lastDotIndex = filename.lastIndexOf('.');
		if (lastDotIndex == -1 || lastDotIndex == filename.length() - 1) {
			return "";
		}
		return filename.substring(lastDotIndex + 1).toLowerCase();
	}

	// Helper method to validate file extension
	private boolean isValidFileExtension(String extension) {
		if (extension == null || extension.trim().isEmpty()) {
			return false;
		}
		List<String> allowedExtensions = Arrays.asList("png", "jpg", "jpeg");
		return allowedExtensions.contains(extension.toLowerCase());
	}

	private void updateExistingChild(ChildRegistration existingChild, ChildRegistration newData) {
		if (existingChild == null || newData == null) {
			return;
		}

		// Update all existing fields
		if (newData.getFullname() != null) {
			existingChild.setFullname(newData.getFullname());
		}
		if (newData.getUsername() != null) {
			existingChild.setUsername(newData.getUsername());
		}
		if (newData.getPassword() != null) {
			existingChild.setPassword(newData.getPassword());
		}
		if (newData.getGender() != null) {
			existingChild.setGender(newData.getGender());
		}
		if (newData.getDateOfBirth() != null) {
			existingChild.setDateOfBirth(newData.getDateOfBirth());
		}
		if (newData.getEmail() != null) {
			existingChild.setEmail(newData.getEmail());
		}
		if (newData.getContactNo() != null) {
			existingChild.setContactNo(newData.getContactNo());
		}
		if (newData.getHouseNo() != null) {
			existingChild.setHouseNo(newData.getHouseNo());
		}
		if (newData.getStreet() != null) {
			existingChild.setStreet(newData.getStreet());
		}
		if (newData.getCountry() != null) {
			existingChild.setCountry(newData.getCountry());
		}
		if (newData.getState() != null) {
			existingChild.setState(newData.getState());
		}
		if (newData.getDistrict() != null) {
			existingChild.setDistrict(newData.getDistrict());
		}
		if (newData.getBelonging() != null) {
			existingChild.setBelonging(newData.getBelonging());
		}
		if (newData.getCityOrMandal() != null) {
			existingChild.setCityOrMandal(newData.getCityOrMandal());
		}
		if (newData.getAddress() != null) {
			existingChild.setAddress(newData.getAddress());
		}

		// changed here
		if (newData.getCurrentClass() != null) {
			existingChild.setCurrentClass(newData.getCurrentClass());
		}
		if (newData.getGroup() != null) {
			existingChild.setGroup(newData.getGroup());
		}
		if (newData.getSection() != null) {
			existingChild.setSection(newData.getSection());
		}

		if (newData.getAcademicYear() != null) {
			existingChild.setAcademicYear(newData.getAcademicYear());
		}
		if (newData.getParentId() != null) {
			existingChild.setParentId(newData.getParentId());
		}
		if (newData.getLastmodifiedBy() != null) {
			existingChild.setLastmodifiedBy(newData.getLastmodifiedBy());
		}

		// Update new fields
		if (newData.getRegisteredBy() != null) {
			existingChild.setRegisteredBy(newData.getRegisteredBy());
		}
		if (newData.getSchoolId() != null) {
			existingChild.setSchoolId(newData.getSchoolId());
		}

		existingChild.setLastmodifiedDate(LocalDateTime.now());

		// Update picture data if new picture is provided
		if (newData.getChildPicture() != null && newData.getChildPicture().length > 0) {
			existingChild.setChildPicture(newData.getChildPicture());
			existingChild.setPictureContentType(newData.getPictureContentType());
			existingChild.setPictureFileName(newData.getPictureFileName());
			existingChild.setPictureSize(newData.getPictureSize());
		}
	}

	// ✅ Add this endpoint
	@GetMapping("/api/child/check-username/{username}")
	public ResponseEntity<?> checkUsernameAvailability(@PathVariable String username) {
		try {
			// Validate input
			if (username == null || username.trim().isEmpty()) {
				Map<String, Object> response = new HashMap<>();
				response.put("available", false);
				response.put("message", "Username cannot be empty");
				return ResponseEntity.badRequest().body(response);
			}

			// Trim and validate length
			String trimmedUsername = username.trim();
			if (trimmedUsername.length() < 5) {
				Map<String, Object> response = new HashMap<>();
				response.put("available", false);
				response.put("message", "Username must be at least 5 characters");
				return ResponseEntity.badRequest().body(response);
			}

			// Check if username exists
			boolean exists = childRepository.existsByUsername(trimmedUsername);

			Map<String, Object> response = new HashMap<>();
			response.put("available", !exists);
			response.put("username", trimmedUsername);

			if (exists) {
				response.put("message", "Username is already taken");
			} else {
				response.put("message", "Username is available");
			}

			return ResponseEntity.ok(response);

		} catch (Exception e) {
			Map<String, Object> errorResponse = new HashMap<>();
			errorResponse.put("available", false);
			errorResponse.put("message", "Error checking username: " + e.getMessage());
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
		}
	}

	// ✅ Alternative: POST endpoint if you prefer
	@PostMapping("/api/child/check-username")
	public ResponseEntity<?> checkUsernameAvailabilityPost(@RequestBody Map<String, String> request) {
		try {
			String username = request.get("username");

			if (username == null || username.trim().isEmpty()) {
				Map<String, Object> response = new HashMap<>();
				response.put("available", false);
				response.put("message", "Username cannot be empty");
				return ResponseEntity.badRequest().body(response);
			}

			String trimmedUsername = username.trim();
			boolean exists = childRepository.existsByUsername(trimmedUsername);

			Map<String, Object> response = new HashMap<>();
			response.put("available", !exists);
			response.put("username", trimmedUsername);
			response.put("message", exists ? "Username is already taken" : "Username is available");

			return ResponseEntity.ok(response);

		} catch (Exception e) {
			Map<String, Object> errorResponse = new HashMap<>();
			errorResponse.put("available", false);
			errorResponse.put("message", "Error checking username: " + e.getMessage());
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
		}
	}

//	@PutMapping(value = "/api/updatechild", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
//	public ResponseEntity<?> updateChild(@RequestParam("childData") String childDataJson,
//			@RequestParam(value = "childPicture", required = false) MultipartFile pictureFile) {
//
//		try {
//			if (childDataJson == null || childDataJson.trim().isEmpty()) {
//				return ResponseEntity.badRequest().body(createErrorResponse("Child data is required"));
//			}
//
//			ObjectMapper mapper = new ObjectMapper();
//			Map<String, Object> childDataMap = mapper.readValue(childDataJson, Map.class);
//
//			// Get registration number to find existing child
//			String registrationNo = (String) childDataMap.get("registrationNo");
//			
//			if (registrationNo == null || registrationNo.trim().isEmpty()) {
//				return ResponseEntity.badRequest().body(createErrorResponse("Registration number is required"));
//			}
//
//			// Find existing child
//			ChildRegistration existingChild = childRepository.findByRegistrationNo(registrationNo);
//			
//			if (existingChild == null) {
//				return ResponseEntity.status(HttpStatus.NOT_FOUND).body(createErrorResponse("Child not found"));
//			}
//
//			// ✅ Update ONLY the specified fields
//
//			// Student Details
//			if (childDataMap.containsKey("fullname")) {
//				existingChild.setFullname((String) childDataMap.get("fullname"));
//			}
//			if (childDataMap.containsKey("username")) {
//				existingChild.setUsername((String) childDataMap.get("username"));
//			}
//			if (childDataMap.containsKey("password")) {
//				String password = (String) childDataMap.get("password");
//				if (password != null && !password.trim().isEmpty()) {
//					existingChild.setPassword(password);
//				}
//			}
//			if (childDataMap.containsKey("gender")) {
//				existingChild.setGender((String) childDataMap.get("gender"));
//			}
//			if (childDataMap.containsKey("dateOfBirth")) {
//				existingChild.setDateOfBirth((String) childDataMap.get("dateOfBirth"));
//			}
//
//			// Contact Details
//			if (childDataMap.containsKey("email")) {
//				existingChild.setEmail((String) childDataMap.get("email"));
//			}
//			if (childDataMap.containsKey("contactNo")) {
//				existingChild.setContactNo((String) childDataMap.get("contactNo"));
//			}
//
//			// Address Details
//			if (childDataMap.containsKey("country")) {
//				existingChild.setCountry((String) childDataMap.get("country"));
//			}
//			if (childDataMap.containsKey("state")) {
//				existingChild.setState((String) childDataMap.get("state"));
//			}
//			if (childDataMap.containsKey("district")) {
//				existingChild.setDistrict((String) childDataMap.get("district"));
//			}
//			if (childDataMap.containsKey("belonging")) {
//				existingChild.setBelonging((String) childDataMap.get("belonging"));
//			}
//			if (childDataMap.containsKey("cityOrMandal")) {
//				existingChild.setCityOrMandal((String) childDataMap.get("cityOrMandal"));
//			}
//			if (childDataMap.containsKey("houseNo")) {
//				existingChild.setHouseNo((String) childDataMap.get("houseNo"));
//			}
//			if (childDataMap.containsKey("street")) {
//				existingChild.setStreet((String) childDataMap.get("street"));
//			}
//			if (childDataMap.containsKey("address")) {
//				existingChild.setAddress((String) childDataMap.get("address"));
//			}
//
//			// Academic Details
//			if (childDataMap.containsKey("class_s")) {
//				existingChild.setCurrentClass((String) childDataMap.get("class_s"));
//			}
//			if (childDataMap.containsKey("group")) {
//				existingChild.setGroup((String) childDataMap.get("group"));
//			}
//			if (childDataMap.containsKey("section")) {
//				existingChild.setSection((String) childDataMap.get("section"));
//			}
//
//			if (childDataMap.containsKey("academicYear")) {
//				existingChild.setAcademicYear((String) childDataMap.get("academicYear"));
//			}
//
//			// Parent Details
//			if (childDataMap.containsKey("parentId")) {
//				existingChild.setParentId((String) childDataMap.get("parentId"));
//			}
//
//			// Handle picture upload
//			if (pictureFile != null && !pictureFile.isEmpty()) {
//				ResponseEntity<?> validationResult = validateAndProcessFile(pictureFile, existingChild);
//				if (validationResult != null) {
//					return validationResult;
//				}
//			}
//
//			// Update metadata
//			existingChild.setLastmodifiedDate(LocalDateTime.now());
//			if (childDataMap.containsKey("lastmodifiedBy")) {
//				existingChild.setLastmodifiedBy((String) childDataMap.get("lastmodifiedBy"));
//			}
//
//			// Save updated child
//			ChildRegistration updatedChild = childRepository.save(existingChild);
//
//			Map<String, Object> response = new HashMap<>();
//			response.put("success", true);
//			response.put("message", "Child details updated successfully");
//			response.put("data", updatedChild);
//
//			return ResponseEntity.ok(response);
//
//		} catch (IOException e) {
//			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
//					.body(createErrorResponse("Error reading file: " + e.getMessage()));
//		} catch (Exception e) {
//			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
//					.body(createErrorResponse("Error updating child: " + e.getMessage()));
//		}
//	}

	@PutMapping(value = "/api/updatechild", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	public ResponseEntity<?> updateChild(@RequestParam("childData") String childDataJson,
			@RequestParam(value = "childPicture", required = false) MultipartFile pictureFile) {

		try {
			if (childDataJson == null || childDataJson.trim().isEmpty()) {
				return ResponseEntity.badRequest().body(createErrorResponse("Child data is required"));
			}

			ObjectMapper mapper = new ObjectMapper();
			Map<String, Object> childDataMap = mapper.readValue(childDataJson, Map.class);

			// ALWAYS USE ID FOR UPDATE (NOT registrationNo)
			String id = (String) childDataMap.get("id");

			if (id == null || id.trim().isEmpty()) {
				return ResponseEntity.badRequest().body(createErrorResponse("Child ID is required for update"));
			}

			ChildRegistration existingChild = childRepository.findById(id).orElse(null);

			if (existingChild == null) {
				return ResponseEntity.status(HttpStatus.NOT_FOUND).body(createErrorResponse("Child not found"));
			}

			// ============================
			// REGISTRATION NUMBER UPDATE + VALIDATION
			// ============================

			if (childDataMap.containsKey("registrationNo")) {
				String newRegNo = ((String) childDataMap.get("registrationNo")).trim();

				if (newRegNo.isEmpty()) {
					return ResponseEntity.badRequest().body(createErrorResponse("Registration number is required"));
				}

				// Allow letters, numbers, / - |
				if (!newRegNo.matches("^[A-Za-z0-9/\\-|]+$")) {
					return ResponseEntity.badRequest().body(
							createErrorResponse("Registration number can contain only letters, numbers, /, -, |"));
				}

				// Prevent duplicates (exclude same child)
				boolean exists = childRepository.existsByRegistrationNo(newRegNo);

				if (exists && !newRegNo.equals(existingChild.getRegistrationNo())) {
					return ResponseEntity.status(HttpStatus.CONFLICT)
							.body(createErrorResponse("Registration number already exists"));
				}

				existingChild.setRegistrationNo(newRegNo);
			}

			// ============================
			// STUDENT DETAILS
			// ============================

			if (childDataMap.containsKey("fullname"))
				existingChild.setFullname((String) childDataMap.get("fullname"));

			if (childDataMap.containsKey("username"))
				existingChild.setUsername((String) childDataMap.get("username"));

			if (childDataMap.containsKey("password")) {
				String password = (String) childDataMap.get("password");
				if (password != null && !password.trim().isEmpty())
					existingChild.setPassword(password);
			}

			if (childDataMap.containsKey("gender"))
				existingChild.setGender((String) childDataMap.get("gender"));

			if (childDataMap.containsKey("dateOfBirth"))
				existingChild.setDateOfBirth((String) childDataMap.get("dateOfBirth"));

			// ============================
			// CONTACT DETAILS
			// ============================

			if (childDataMap.containsKey("email"))
				existingChild.setEmail((String) childDataMap.get("email"));

			if (childDataMap.containsKey("contactNo"))
				existingChild.setContactNo((String) childDataMap.get("contactNo"));

			// ============================
			// ADDRESS
			// ============================

			if (childDataMap.containsKey("country"))
				existingChild.setCountry((String) childDataMap.get("country"));

			if (childDataMap.containsKey("state"))
				existingChild.setState((String) childDataMap.get("state"));

			if (childDataMap.containsKey("district"))
				existingChild.setDistrict((String) childDataMap.get("district"));

			if (childDataMap.containsKey("belonging"))
				existingChild.setBelonging((String) childDataMap.get("belonging"));

			if (childDataMap.containsKey("cityOrMandal"))
				existingChild.setCityOrMandal((String) childDataMap.get("cityOrMandal"));

			if (childDataMap.containsKey("houseNo"))
				existingChild.setHouseNo((String) childDataMap.get("houseNo"));

			if (childDataMap.containsKey("street"))
				existingChild.setStreet((String) childDataMap.get("street"));

			if (childDataMap.containsKey("address"))
				existingChild.setAddress((String) childDataMap.get("address"));

			// ============================
			// ACADEMIC DETAILS
			// ============================

			if (childDataMap.containsKey("class_s"))
				existingChild.setCurrentClass((String) childDataMap.get("class_s"));

			if (childDataMap.containsKey("group"))
				existingChild.setGroup((String) childDataMap.get("group"));

			if (childDataMap.containsKey("section"))
				existingChild.setSection((String) childDataMap.get("section"));

			if (childDataMap.containsKey("academicYear"))
				existingChild.setAcademicYear((String) childDataMap.get("academicYear"));

			// ============================
			// PARENT
			// ============================

			if (childDataMap.containsKey("parentId"))
				existingChild.setParentId((String) childDataMap.get("parentId"));

			// ============================
			// PICTURE
			// ============================

			if (pictureFile != null && !pictureFile.isEmpty()) {
				ResponseEntity<?> validationResult = validateAndProcessFile(pictureFile, existingChild);

				if (validationResult != null)
					return validationResult;
			}

			// ============================
			// METADATA
			// ============================

			existingChild.setLastmodifiedDate(LocalDateTime.now());

			if (childDataMap.containsKey("lastmodifiedBy"))
				existingChild.setLastmodifiedBy((String) childDataMap.get("lastmodifiedBy"));

			// ============================
			// SAVE
			// ============================

			ChildRegistration updatedChild = childRepository.save(existingChild);

			Map<String, Object> response = new HashMap<>();
			response.put("success", true);
			response.put("message", "Child details updated successfully");
			response.put("data", updatedChild);

			return ResponseEntity.ok(response);

		} catch (IOException e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.body(createErrorResponse("Error reading request: " + e.getMessage()));
		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.body(createErrorResponse("Error updating child: " + e.getMessage()));
		}
	}

	// Helper method
	private Map<String, Object> createErrorResponse(String message) {
		Map<String, Object> response = new HashMap<>();
		response.put("success", false);
		response.put("message", message);
		return response;
	}

	// Updated GET endpoint with schoolId
//	@GetMapping("/api/child/check-regno/{registrationNo}/{schoolId}")
//	public ResponseEntity<?> checkRegNoAvailability(@PathVariable String registrationNo,
//			@PathVariable String schoolId) {
	@GetMapping("/api/child/check-regno")
	public ResponseEntity<?> checkRegNoAvailability(@RequestParam String registrationNo,
			@RequestParam String schoolId) {
		try {
			if (registrationNo == null || registrationNo.trim().isEmpty()) {
				return ResponseEntity.badRequest().body(createErrorResponse("Registration number cannot be empty"));
			}

			if (schoolId == null || schoolId.trim().isEmpty()) {
				return ResponseEntity.badRequest().body(createErrorResponse("School ID is required"));
			}

			if (!ObjectId.isValid(schoolId)) {
				return ResponseEntity.badRequest().body(createErrorResponse("Invalid school ID format"));
			}

			String trimmedRegNo = registrationNo.trim();
			ObjectId schoolObjectId = new ObjectId(schoolId);
			boolean exists = childRepository.existsByRegistrationNoAndSchoolId(trimmedRegNo, schoolObjectId);

			Map<String, Object> response = new HashMap<>();
			response.put("available", !exists);
			response.put("registrationNo", trimmedRegNo);
			response.put("schoolId", schoolId);
			response.put("message",
					exists ? "Registration number already exists in this school" : "Registration number is available");

			return ResponseEntity.ok(response);

		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.body(createErrorResponse("Error checking registration number: " + e.getMessage()));
		}
	}

	// ✅ Check registration number availability
	@GetMapping("/api/child/check-regno/{registrationNo}")
	public ResponseEntity<?> checkRegNoAvailability(@PathVariable String registrationNo) {
		try {
			if (registrationNo == null || registrationNo.trim().isEmpty()) {
				Map<String, Object> response = new HashMap<>();
				response.put("available", false);
				response.put("message", "Registration number cannot be empty");
				return ResponseEntity.badRequest().body(response);
			}

			String trimmedRegNo = registrationNo.trim();
			boolean exists = childRepository.existsByRegistrationNo(trimmedRegNo);

			Map<String, Object> response = new HashMap<>();
			response.put("available", !exists);
			response.put("registrationNo", trimmedRegNo);

			if (exists) {
				response.put("message", "Registration number already exists");
			} else {
				response.put("message", "Registration number is available");
			}

			return ResponseEntity.ok(response);

		} catch (Exception e) {
			Map<String, Object> errorResponse = new HashMap<>();
			errorResponse.put("available", false);
			errorResponse.put("message", "Error checking registration number: " + e.getMessage());
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
		}
	}

	// ✅ POST version
	@PostMapping("/api/child/check-regno")
	public ResponseEntity<?> checkRegNoAvailabilityPost(@RequestBody Map<String, String> request) {
		try {
			String registrationNo = request.get("registrationNo");

			if (registrationNo == null || registrationNo.trim().isEmpty()) {
				Map<String, Object> response = new HashMap<>();
				response.put("available", false);
				response.put("message", "Registration number cannot be empty");
				return ResponseEntity.badRequest().body(response);
			}

			String trimmedRegNo = registrationNo.trim();
			boolean exists = childRepository.existsByRegistrationNo(trimmedRegNo);

			Map<String, Object> response = new HashMap<>();
			response.put("available", !exists);
			response.put("registrationNo", trimmedRegNo);
			response.put("message", exists ? "Registration number already exists" : "Registration number is available");

			return ResponseEntity.ok(response);

		} catch (Exception e) {
			Map<String, Object> errorResponse = new HashMap<>();
			errorResponse.put("available", false);
			errorResponse.put("message", "Error checking registration number: " + e.getMessage());
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
		}
	}

}
