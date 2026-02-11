package com.cdac.esaadhya.user_registration.controller;

import java.io.IOException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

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

import com.cdac.esaadhya.master.model.Role;
import com.cdac.esaadhya.user_registration.model.User;
import com.cdac.esaadhya.user_registration.service.RegistrationService;
import com.cdac.esaadhya.utility.Response;

import lombok.RequiredArgsConstructor;
import java.util.Base64;
import java.io.IOException;

@CrossOrigin
@RestController
@RequestMapping("/api/user")
@RequiredArgsConstructor
public class RegistrationController {

	private final RegistrationService registrationService;

	@GetMapping("/hello")
	public String sayHello() {
		return "Hello, World!";
	}

	// endpoint for user profile picture
	@GetMapping("/{id}/profile-pic")
	public ResponseEntity<?> getUserProfilePic(@PathVariable String id) {
		try {
			Optional<User> userOptional = registrationService.getUserById(id);
			if (userOptional.isPresent()) {
				User user = userOptional.get();
				if (user.getProfilePicBase64() != null && !user.getProfilePicBase64().isEmpty()) {
					Map<String, String> response = new HashMap<>();
					response.put("profilePicBase64", user.getProfilePicBase64());
					response.put("profilePicFilename", user.getProfilePicFilename());
					response.put("profilePicContentType", user.getProfilePicContentType());
					return ResponseEntity.ok(response);
				} else {
					return Response.responseHandler("No profile picture found", HttpStatus.NOT_FOUND, null);
				}
			} else {
				return Response.responseHandler("User not found", HttpStatus.NOT_FOUND, null);
			}
		} catch (Exception e) {
			return Response.responseHandler("Error retrieving profile picture: " + e.getMessage(),
					HttpStatus.INTERNAL_SERVER_ERROR, null);
		}
	}

	// USERNAME VALIDATION - Checks both collections
	@GetMapping("/validate/username/{username}")
	public ResponseEntity<?> checkUsernameExists(@PathVariable String username) {
		try {
			boolean exists = registrationService.isUsernameExists(username);
			return Response.responseHandler(exists ? "Username already taken" : "Username available", HttpStatus.OK,
					exists);
		} catch (Exception e) {
			return Response.responseHandler("Error checking username: " + e.getMessage(),
					HttpStatus.INTERNAL_SERVER_ERROR, null);
		}
	}

	// EMAIL VALIDATION - Checks both collections
	@GetMapping("/validate/email/{email}")
	public ResponseEntity<?> checkEmailExists(@PathVariable String email) {
		try {
			boolean exists = registrationService.isEmailExists(email);
			return Response.responseHandler(exists ? "Email already registered" : "Email available", HttpStatus.OK,
					exists);
		} catch (Exception e) {
			return Response.responseHandler("Error checking email: " + e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR,
					null);
		}
	}

	// CONTACT NUMBER VALIDATION - Checks both collections
	@GetMapping("/validate/contact/{contactNumber}")
	public ResponseEntity<?> checkContactNumberExists(@PathVariable String contactNumber) {
		try {
			boolean exists = registrationService.isContactNumberExists(contactNumber);
			return Response.responseHandler(exists ? "Contact number already registered" : "Contact number available",
					HttpStatus.OK, exists);
		} catch (Exception e) {
			return Response.responseHandler("Error checking contact number: " + e.getMessage(),
					HttpStatus.INTERNAL_SERVER_ERROR, null);
		}
	}

	@PostMapping("/register")
	public ResponseEntity<?> registerUser(@RequestBody User user) {
		try {
			User registeredUser = registrationService.registerUser(user);
			return Response.responseHandler("User registered successfully. Awaiting admin approval.",
					HttpStatus.CREATED, registeredUser);

		} catch (RuntimeException e) {
			String errorMessage = e.getMessage();

			// Check for validation errors
			if (errorMessage.contains("required") || errorMessage.contains("must be")
					|| errorMessage.contains("Invalid") || errorMessage.contains("should contain")) {
				return Response.responseHandler(errorMessage, HttpStatus.BAD_REQUEST, null);
			}

			// Check for uniqueness conflicts
			if (errorMessage.contains("already registered") || errorMessage.contains("already taken")
					|| errorMessage.contains("already exists")) {
				return Response.responseHandler(errorMessage, HttpStatus.CONFLICT, null);
			}

			// Passcode errors
			if (errorMessage.contains("Invalid or expired school passcode") || errorMessage.contains("passcode")) {
				return Response.responseHandler(errorMessage, HttpStatus.BAD_REQUEST, null);
			}

			// Generic validation error
			return Response.responseHandler("Registration failed: " + errorMessage, HttpStatus.BAD_REQUEST, null);

		} catch (Exception e) {
			return Response.responseHandler("Registration failed due to server error. Please try again.",
					HttpStatus.INTERNAL_SERVER_ERROR, null);
		}
	}

	@GetMapping("/pending")
	public ResponseEntity<?> getPendingUsers() {
		try {
			List<User> pendingUsers = registrationService.getPendingUsers();
			return Response.responseHandler("Pending users retrieved successfully", HttpStatus.OK, pendingUsers);
		} catch (Exception e) {
			return Response.responseHandler("Error retrieving pending users: " + e.getMessage(), HttpStatus.BAD_REQUEST,
					null);
		}
	}

	// ❌ REMOVED: Old activate endpoint - now using unified update-user-status
	// @PutMapping("/activate/{userId}")
	// public ResponseEntity<?> activateUser(@PathVariable String userId) { ... }

	// ❌ REMOVED: Old deactivate endpoint - now using unified update-user-status
	// @PutMapping("/deactivate/{userId}")
	// public ResponseEntity<?> deactivateUser(@PathVariable String userId) { ... }

	// ✅ UNIFIED ENDPOINT: Handles both activation and deactivation
	@PutMapping("/update-user-status/{userId}")
	public ResponseEntity<?> updateUserStatus(@PathVariable String userId, @RequestParam boolean isActive,
			@RequestParam(required = false) String deactivationReason) {
		try {
			User updatedUser;
			String message;

			if (isActive) {
				// Activation - no reason needed
				updatedUser = registrationService.activateUser(userId);
				message = "User activated successfully. Activation email sent to " + updatedUser.getEmail();
			} else {
				// Deactivation - reason is required
				if (deactivationReason == null || deactivationReason.trim().isEmpty()) {
					return Response.responseHandler("Deactivation reason is required", HttpStatus.BAD_REQUEST, null);
				}
				updatedUser = registrationService.deactivateUser(userId, deactivationReason);
				message = "User deactivated successfully. Deactivation email sent to " + updatedUser.getEmail();
			}

			return Response.responseHandler(message, HttpStatus.OK, updatedUser);
		} catch (Exception e) {
			return Response.responseHandler("Error updating user status: " + e.getMessage(), HttpStatus.BAD_REQUEST,
					null);
		}
	}

	@GetMapping("/{id}")
	public ResponseEntity<?> getUserById(@PathVariable String id) {
		try {
			Optional<User> user = registrationService.getUserById(id);

			if (user.isPresent()) {
				return Response.responseHandler("User retrieved successfully", HttpStatus.OK, user.get());
			} else {
				return Response.responseHandler("User not found", HttpStatus.NOT_FOUND, null);
			}
		} catch (Exception e) {
			return Response.responseHandler("Error retrieving user: " + e.getMessage(), HttpStatus.BAD_REQUEST, null);
		}
	}

	@GetMapping("/roles")
	public ResponseEntity<?> getAllRoles() {
		try {
			List<Role> roles = registrationService.getAllRoles();
			return Response.responseHandler("Roles retrieved successfully", HttpStatus.OK, roles);
		} catch (Exception e) {
			return Response.responseHandler("Error retrieving roles: " + e.getMessage(), HttpStatus.BAD_REQUEST, null);
		}
	}

	@GetMapping("/by-role/{role}")
	public ResponseEntity<?> getUsersByRole(@PathVariable String role) {
		try {
			List<User> users = registrationService.getUsersByRole(role);
			return Response.responseHandler("Users retrieved successfully", HttpStatus.OK, users);
		} catch (Exception e) {
			return Response.responseHandler("Error retrieving users: " + e.getMessage(), HttpStatus.BAD_REQUEST, null);
		}
	}

	@GetMapping("/check-user/{email}")
	public ResponseEntity<?> checkUserStatus(@PathVariable String email) {
		try {
			Map<String, Object> userStatus = registrationService.checkUserStatus(email);
			String message = (Boolean) userStatus.get("exists") ? "User found" : "User not found";

			return Response.responseHandler(message, HttpStatus.OK, userStatus);
		} catch (Exception e) {
			return Response.responseHandler("Error checking user status: " + e.getMessage(), HttpStatus.BAD_REQUEST,
					null);
		}
	}

	@GetMapping("/school/{schoolRegNumber}")
	public ResponseEntity<?> getUsersBySchool(@PathVariable String schoolRegNumber) {
		try {
			List<User> users = registrationService.getUsersBySchool(schoolRegNumber);
			return Response.responseHandler("Users retrieved successfully", HttpStatus.OK, users);
		} catch (Exception e) {
			return Response.responseHandler("Error retrieving users: " + e.getMessage(), HttpStatus.BAD_REQUEST, null);
		}
	}

	@PutMapping("/update-user-roles/{userId}")
	public ResponseEntity<?> updateUserRoles(@PathVariable String userId, @RequestBody List<String> roles) {
		try {
			User updatedUser = registrationService.updateUserRoles(userId, roles);
			return Response.responseHandler("User roles updated successfully", HttpStatus.OK, updatedUser);
		} catch (Exception e) {
			return Response.responseHandler("Error updating user roles: " + e.getMessage(), HttpStatus.BAD_REQUEST,
					null);
		}
	}

	@DeleteMapping("/delete-user/{userId}")
	public ResponseEntity<?> deleteUser(@PathVariable String userId) {
		try {
			registrationService.deleteUser(userId);
			return Response.responseHandler("User deleted successfully", HttpStatus.OK, null);
		} catch (Exception e) {
			return Response.responseHandler("Error deleting user: " + e.getMessage(), HttpStatus.BAD_REQUEST, null);
		}
	}

	// Add this new endpoint to RegistrationController
//	@GetMapping("/username/{username}")
//	public ResponseEntity<?> getUserByUsername(@PathVariable String username) {
//		try {
//			Optional<User> user = registrationService.findByUsername(username);
//
//			if (user.isPresent()) {
//				return Response.responseHandler("User found", HttpStatus.OK, user.get());
//			}
//
//			return Response.responseHandler("User not found", HttpStatus.NOT_FOUND, null);
//		} catch (Exception e) {
//			return Response.responseHandler("Error: " + e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR, null);
//		}
//	}

	@GetMapping("/username/{username}")
	public ResponseEntity<?> getUserByUsername(@PathVariable String username) {
		try {
			Optional<User> user = registrationService.findByUsername(username);

			if (user.isPresent()) {
				Map<String, Object> response = convertUserToResponse(user.get());
				return Response.responseHandler("User found", HttpStatus.OK, response);
			}

			return Response.responseHandler("User not found", HttpStatus.NOT_FOUND, null);

		} catch (Exception e) {
			return Response.responseHandler("Error: " + e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR, null);
		}
	}

	@GetMapping("/school/id/{schoolId}")
	public ResponseEntity<?> getUsersBySchoolId(@PathVariable String schoolId) {
		try {
			List<User> users = registrationService.getUsersBySchoolId(schoolId);
			return Response.responseHandler("Users retrieved successfully", HttpStatus.OK, users);
		} catch (Exception e) {
			return Response.responseHandler("Error retrieving users: " + e.getMessage(), HttpStatus.BAD_REQUEST, null);
		}
	}

	@PutMapping("/update/{username}")
	public ResponseEntity<?> updateUser(@PathVariable String username, @RequestParam(required = false) String fullName,
			@RequestParam(required = false) String gender, @RequestParam(required = false) String dateOfBirth,
			@RequestParam(required = false) String occupation, @RequestParam(required = false) String email,
			@RequestParam(required = false) String contactNumber, @RequestParam(required = false) String houseNumber,
			@RequestParam(required = false) String street, @RequestParam(required = false) String belonging,
			@RequestParam(required = false) String cityOrMandal, @RequestParam(required = false) String district,
			@RequestParam(required = false) String state, @RequestParam(required = false) String country,
			@RequestParam(required = false) String address,
			@RequestParam(value = "profilePic", required = false) MultipartFile profilePic,
			@RequestParam(value = "signature", required = false) MultipartFile signature) {

		try {
			Optional<User> existingUserOpt = registrationService.findByUsername(username);

			if (!existingUserOpt.isPresent()) {
				return Response.responseHandler("User not found", HttpStatus.NOT_FOUND, null);
			}

			User existingUser = existingUserOpt.get();

			// Update fields if provided
			if (fullName != null)
				existingUser.setFullName(fullName);
			if (gender != null)
				existingUser.setGender(gender);
			if (dateOfBirth != null)
				existingUser.setDateOfBirth(dateOfBirth);
			if (occupation != null)
				existingUser.setOccupation(occupation);
			if (email != null)
				existingUser.setEmail(email);
			if (contactNumber != null)
				existingUser.setContactNumber(contactNumber);
			if (houseNumber != null)
				existingUser.setHouseNumber(houseNumber);
			if (street != null)
				existingUser.setStreet(street);
			if (belonging != null)
				existingUser.setBelonging(belonging);
			if (cityOrMandal != null)
				existingUser.setCityOrMandal(cityOrMandal);
			if (district != null)
				existingUser.setDistrict(district);
			if (state != null)
				existingUser.setState(state);
			if (country != null)
				existingUser.setCountry(country);
			if (address != null)
				existingUser.setAddress(address);

			// Handle profile picture upload
			if (profilePic != null && !profilePic.isEmpty()) {
				try {
					String base64ProfilePic = java.util.Base64.getEncoder().encodeToString(profilePic.getBytes());
					existingUser.setProfilePicBase64(base64ProfilePic);
					existingUser.setProfilePicFilename(profilePic.getOriginalFilename());
					existingUser.setProfilePicContentType(profilePic.getContentType());
					existingUser.setProfilePicFileSize(profilePic.getSize()); // ✅ FIXED: Use profilePicFileSize
				} catch (IOException e) {
					return Response.responseHandler("Error processing profile picture: " + e.getMessage(),
							HttpStatus.BAD_REQUEST, null);
				}
			}

			// Handle signature upload
			if (signature != null && !signature.isEmpty()) {
				try {
					String base64Signature = java.util.Base64.getEncoder().encodeToString(signature.getBytes());
					existingUser.setSignatureBase64(base64Signature);
					existingUser.setSignatureFilename(signature.getOriginalFilename());
					// ✅ FIXED: Your User model doesn't have signatureContentType field
					existingUser.setSignatureFileSize(signature.getSize());
				} catch (IOException e) {
					return Response.responseHandler("Error processing signature: " + e.getMessage(),
							HttpStatus.BAD_REQUEST, null);
				}
			}

			// Save updated user
			User updatedUser = registrationService.updateUser(existingUser);

			return Response.responseHandler("User updated successfully", HttpStatus.OK, updatedUser);

		} catch (Exception e) {
			return Response.responseHandler("Error updating user: " + e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR,
					null);
		}
	}

	// Helper method to convert MultipartFile to Base64
	private String convertToBase64(MultipartFile file) throws IOException {
		byte[] fileContent = file.getBytes();
		return Base64.getEncoder().encodeToString(fileContent);
	}

	// ✅ Add this helper method in your RegistrationController
	private Map<String, Object> convertUserToResponse(User user) {
		Map<String, Object> response = new HashMap<>();

		response.put("id", user.getId());
		response.put("fullName", user.getFullName());
		response.put("username", user.getUsername());
		response.put("password", user.getPassword());
		response.put("gender", user.getGender());
		response.put("dateOfBirth", user.getDateOfBirth());
		response.put("roles", user.getRoles());
		response.put("occupation", user.getOccupation());
		response.put("email", user.getEmail());
		response.put("contactNumber", user.getContactNumber());

		// Convert ObjectId to hex string
		response.put("schoolId", user.getSchoolId() != null ? user.getSchoolId().toHexString() : null);

		response.put("schoolSelected", user.getSchoolSelected());
		response.put("schoolRegNumber", user.getSchoolRegNumber());
		response.put("schoolPasscode", user.getSchoolPasscode());
		response.put("country", user.getCountry());
		response.put("state", user.getState());
		response.put("district", user.getDistrict());
		response.put("belonging", user.getBelonging());
		response.put("cityOrMandal", user.getCityOrMandal());
		response.put("street", user.getStreet());
		response.put("houseNumber", user.getHouseNumber());
		response.put("address", user.getAddress());
		response.put("signatureBase64", user.getSignatureBase64());
		response.put("signatureFilename", user.getSignatureFilename());
		response.put("signatureFileSize", user.getSignatureFileSize());
		response.put("profilePicBase64", user.getProfilePicBase64());
		response.put("profilePicFilename", user.getProfilePicFilename());
		response.put("profilePicContentType", user.getProfilePicContentType());
		response.put("profilePicFileSize", user.getProfilePicFileSize());
		response.put("registrationDate", user.getRegistrationDate());
		response.put("userActiveStatus", user.getUserActiveStatus());

		return response;
	}

}
