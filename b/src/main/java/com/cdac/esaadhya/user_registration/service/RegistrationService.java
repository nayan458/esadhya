package com.cdac.esaadhya.user_registration.service;

import java.time.LocalDateTime;
import java.util.Base64;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

import org.bson.types.ObjectId;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.cdac.esaadhya.master.model.Role;
import com.cdac.esaadhya.master.repository.RoleRepository;
import com.cdac.esaadhya.schooladmin.service.SchoolPasscodeService;
import com.cdac.esaadhya.user_registration.model.User;
import com.cdac.esaadhya.user_registration.repository.UserRepository;
import com.cdac.esaadhya.validation.service.ValidationService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class RegistrationService {

	private final UserRepository userRepository;
	private final RoleRepository roleRepository;
	private final PasswordEncoder passwordEncoder;
	private final SchoolPasscodeService passcodeService;
	private final JavaMailSender mailSender;
	private final ValidationService validationService;

	// Maximum file size: 10MB
	private static final long MAX_SIGNATURE_SIZE = 10 * 1024 * 1024; // 10MB in bytes

	private static final long MAX_PROFILE_PIC_SIZE = 5 * 1024 * 1024; // 5MB in bytes

//	public User registerUser(User user) {
//
//		validateAllFields(user);
//
//		// Validate schoolId ObjectId
//		if (user.getSchoolId() != null) {
//			validateSchoolId(user.getSchoolId());
//		} else {
//			throw new RuntimeException("School ID is required");
//		}
//
//		// USERNAME VALIDATION - Check across both collections
//		ValidationService.ValidationInfo usernameInfo = validationService.getUsernameValidationInfo(user.getUsername());
//
//		if (usernameInfo.existsAnywhere()) {
//			throw new RuntimeException(usernameInfo.getErrorMessage() + ". Please choose a different username.");
//		}
//
//		// EMAIL VALIDATION - Check across both collections
//		ValidationService.ValidationInfo emailInfo = validationService.getEmailValidationInfo(user.getEmail());
//
//		if (emailInfo.existsAnywhere()) {
//			throw new RuntimeException(emailInfo.getErrorMessage() + ". Please use a different email.");
//		}
//
//		// CONTACT NUMBER VALIDATION - Check across both collections
//		ValidationService.ValidationInfo contactInfo = validationService
//				.getContactNumberValidationInfo(user.getContactNumber());
//
//		if (contactInfo.existsAnywhere()) {
//			throw new RuntimeException(contactInfo.getErrorMessage() + ". Please use a different contact number.");
//		}
//
//		// Validate signature
//		if (user.getSignatureBase64() != null && !user.getSignatureBase64().trim().isEmpty()) {
//			validateSignature(user.getSignatureBase64());
//		}
//
//		// ✅ ADD Validate profile picture (optional)
//		if (user.getProfilePicBase64() != null && !user.getProfilePicBase64().trim().isEmpty()) {
//			validateProfilePicture(user.getProfilePicBase64());
//		}
//
//		validateUserRoles(user.getRoles());
//
//		PasscodeValidationResult validationResult = validateSchoolPasscodeDetailed(user.getEmail(),
//				user.getSchoolPasscode(), user.getSchoolRegNumber());
//
//		if (!validationResult.isValid()) {
//			throw new RuntimeException(validationResult.getErrorMessage());
//		}
//
//		user.setRegistrationDate(LocalDateTime.now());
//		user.setUserActiveStatus(false);
//		user.setPassword(passwordEncoder.encode(user.getPassword()));
//
//		User savedUser = userRepository.save(user);
//
//		markPasscodeAsUsed(user.getEmail(), user.getSchoolPasscode(), user.getSchoolRegNumber(), savedUser.getId());
//
//		return savedUser;
//	}

	public User registerUser(User user) {
		validateAllFields(user);

		// Validate schoolId ObjectId
		if (user.getSchoolId() != null) {
			validateSchoolId(user.getSchoolId());
		} else {
			throw new RuntimeException("School ID is required");
		}

		// USERNAME VALIDATION
		ValidationService.ValidationInfo usernameInfo = validationService.getUsernameValidationInfo(user.getUsername());
		if (usernameInfo.existsAnywhere()) {
			throw new RuntimeException(usernameInfo.getErrorMessage() + " Please choose a different username.");
		}

		// EMAIL VALIDATION
		ValidationService.ValidationInfo emailInfo = validationService.getEmailValidationInfo(user.getEmail());
		if (emailInfo.existsAnywhere()) {
			throw new RuntimeException(emailInfo.getErrorMessage() + " Please use a different email.");
		}

		// CONTACT NUMBER VALIDATION
		ValidationService.ValidationInfo contactInfo = validationService
				.getContactNumberValidationInfo(user.getContactNumber());
		if (contactInfo.existsAnywhere()) {
			throw new RuntimeException(contactInfo.getErrorMessage() + " Please use a different contact number.");
		}

		// Validate signature
		if (user.getSignatureBase64() != null && !user.getSignatureBase64().trim().isEmpty()) {
			validateSignature(user.getSignatureBase64());
		}

		// Validate profile picture (optional)
		if (user.getProfilePicBase64() != null && !user.getProfilePicBase64().trim().isEmpty()) {
			validateProfilePicture(user.getProfilePicBase64());
		}

		validateUserRoles(user.getRoles());

		// ✅ FIXED: Use schoolId instead of schoolRegNumber for passcode validation
		String schoolIdString = user.getSchoolId().toHexString();
		PasscodeValidationResult validationResult = validateSchoolPasscodeDetailed(user.getEmail(),
				user.getSchoolPasscode(), schoolIdString // ✅ Changed from schoolRegNumber to schoolId
		);

		if (!validationResult.isValid()) {
			throw new RuntimeException(validationResult.getErrorMessage());
		}

		user.setRegistrationDate(LocalDateTime.now());
		user.setUserActiveStatus(false);
		user.setPassword(passwordEncoder.encode(user.getPassword()));

		User savedUser = userRepository.save(user);

		// ✅ FIXED: Mark passcode as used with schoolId
		markPasscodeAsUsed(user.getEmail(), user.getSchoolPasscode(), schoolIdString, // ✅ Changed from schoolRegNumber
																						// to schoolId
				savedUser.getId());

		return savedUser;
	}

	// Validation methods - Check across both collections
	public boolean isUsernameExists(String username) {
		return validationService.usernameExistsAnywhere(username);
	}

	public boolean isEmailExists(String email) {
		return validationService.emailExistsAnywhere(email);
	}

	public boolean isContactNumberExists(String contactNumber) {
		return validationService.contactNumberExistsAnywhere(contactNumber);
	}

	// ✅ NEW: Method to check user status
	public Map<String, Object> checkUserStatus(String email) {
		Map<String, Object> result = new HashMap<>();

		Optional<User> existingUser = userRepository.findByEmail(email);
		if (existingUser.isPresent()) {
			User user = existingUser.get();
			result.put("exists", true);
			result.put("username", user.getUsername());
			result.put("fullName", user.getFullName());
			result.put("isActive", user.getUserActiveStatus());
			result.put("registrationDate", user.getRegistrationDate());
			result.put("roles", user.getRoles());
		} else {
			result.put("exists", false);
		}

		return result;
	}

	// Admin can activate user
	public User activateUser(String userId) {
		Optional<User> userOpt = userRepository.findById(userId);
		if (userOpt.isPresent()) {
			User user = userOpt.get();
			user.setUserActiveStatus(true);
			User updatedUser = userRepository.save(user);

			// Send activation email
			sendActivationEmail(user);

			return updatedUser;
		}
		throw new RuntimeException("User not found with ID: " + userId);
	}

	// Admin can deactivate user
	public User deactivateUser(String userId, String deactivationReason) {
		Optional<User> userOpt = userRepository.findById(userId);
		if (userOpt.isPresent()) {
			User user = userOpt.get();
			user.setUserActiveStatus(false);
			User updatedUser = userRepository.save(user);

			// Send deactivation email with reason
			sendDeactivationEmail(user, deactivationReason);

			return updatedUser;
		}
		throw new RuntimeException("User not found with ID: " + userId);
	}

	private void sendActivationEmail(User user) {
		try {
			SimpleMailMessage message = new SimpleMailMessage();
			message.setTo(user.getEmail());
			message.setSubject("Account Activated - " + user.getSchoolSelected());
			message.setText(buildActivationEmailBody(user));

			mailSender.send(message);
			System.out.println("✅ Activation email sent to: " + user.getEmail());

		} catch (Exception e) {
			System.err.println("❌ Failed to send activation email: " + e.getMessage());
			// Don't throw exception - activation should succeed even if email fails
		}
	}

	private void sendDeactivationEmail(User user, String reason) {
		try {
			SimpleMailMessage message = new SimpleMailMessage();
			message.setTo(user.getEmail());
			message.setSubject("⚠️ Account Deactivated - " + user.getSchoolSelected());
			message.setText(buildDeactivationEmailBody(user, reason));

			mailSender.send(message);
			System.out.println("✅ Deactivation email sent to: " + user.getEmail());

		} catch (Exception e) {
			System.err.println("❌ Failed to send deactivation email: " + e.getMessage());
			// Don't throw exception - deactivation should succeed even if email fails
		}
	}

	// ✅ FIXED: Build activation email body with proper spacing and plain text
	private String buildActivationEmailBody(User user) {
		return String.format(
				"Dear %s,\n\n" + "Congratulations! Your e-Saadhya account has been successfully activated.\n\n"
						+ "📋 ACCOUNT DETAILS\n" + "Username       : %s\n" + "Email          : %s\n"
						+ "School         : %s\n" + "School Reg No  : %s\n" + "Role(s)        : %s\n"
						+ "Status         : ✅ ACTIVE\n\n" + "🔐 LOGIN INSTRUCTIONS\n"
						+ "1. Visit the e-Saadhya portal\n" + "2. Enter your username: %s\n"
						+ "3. Enter your registered password\n" + "4. Click 'Login' to access your account\n\n"
						+ "🚀 WHAT'S NEXT?\n" + "✓ Explore available modules and features\n"
						+ "✓ Access granted resources based on your role\n"
						+ "✓ Contact your school administrator for any assistance\n\n" + "🔒 SECURITY TIPS\n"
						+ "⚠ Keep your password secure and confidential\n"
						+ "⚠ Never share your login credentials with anyone\n"
						+ "⚠ Report any suspicious activity immediately\n\n"
						+ "If you did not request this account or have any questions, please contact\n"
						+ "your school administrator immediately.\n\n"
						+ "Welcome aboard! We're excited to have you in the e-Saadhya family.\n\n" + "Best regards,\n"
						+ "e-Saadhya School Management Team\n" + "%s\n\n"
						+ "This is an automated email. Please do not reply to this message.\n"
						+ "For support, contact your school administrator.",
				user.getFullName(), user.getUsername(), user.getEmail(), user.getSchoolSelected(),
				user.getSchoolRegNumber(), String.join(", ", user.getRoles()), user.getUsername(),
				user.getSchoolSelected());
	}

	// ✅ FIXED: Build deactivation email body with proper spacing and plain text
	private String buildDeactivationEmailBody(User user, String reason) {
		return String.format("Dear %s,\n\n"
				+ "⚠️ This is to inform you that your e-Saadhya account has been temporarily deactivated.\n\n"
				+ "📋 ACCOUNT DETAILS\n" + "Username          : %s\n" + "Email             : %s\n"
				+ "School            : %s\n" + "School Reg No     : %s\n" + "Deactivation Date : %s\n"
				+ "Status            : ❌ DEACTIVATED\n\n" + "📝 REASON FOR DEACTIVATION\n" + "%s\n\n"
				+ "⚠️ WHAT THIS MEANS\n" + "✗ You will NOT be able to log in to the e-Saadhya portal\n"
				+ "✗ Access to all modules and features is temporarily restricted\n"
				+ "✗ You cannot perform any activities in the system\n"
				+ "✓ Your data and information remain secure in the system\n"
				+ "✓ No data has been deleted from your account\n"
				+ "✓ Previous records and submissions are preserved\n\n" + "📞 NEXT STEPS\n"
				+ "If you believe this deactivation is a mistake or need clarification:\n\n"
				+ "1. Contact your school administrator directly\n" + "2. Provide your username: %s\n"
				+ "3. Request information about the deactivation reason\n"
				+ "4. Follow the administrator's instructions for reactivation\n\n" + "ℹ️ IMPORTANT INFORMATION\n"
				+ "• Your account can be reactivated by the school administrator\n"
				+ "• All your data remains intact and secure\n"
				+ "• You will receive an activation email once your account is restored\n\n"
				+ "📧 CONTACT INFORMATION\n" + "School: %s\n"
				+ "Please contact your school administrator for further assistance.\n\n"
				+ "If you have any questions or concerns, please reach out to your school\n"
				+ "administration team.\n\n" + "Best regards,\n" + "e-Saadhya School Management Team\n" + "%s\n\n"
				+ "This is an automated email. Please do not reply to this message.\n"
				+ "For support, contact your school administrator.", user.getFullName(), user.getUsername(),
				user.getEmail(), user.getSchoolSelected(), user.getSchoolRegNumber(),
				java.time.LocalDateTime.now()
						.format(java.time.format.DateTimeFormatter.ofPattern("dd-MMM-yyyy hh:mm a")),
				reason != null && !reason.trim().isEmpty() ? reason
						: "No specific reason provided. Please contact your school administrator for details.",
				user.getUsername(), user.getSchoolSelected(), user.getSchoolSelected());
	}

	// Get all pending users (inactive)
	public List<User> getPendingUsers() {
		return userRepository.findByUserActiveStatusFalse();
	}

	private void validateRequiredFields(User user) {
		if (user.getEmail() == null || user.getEmail().trim().isEmpty()) {
			throw new RuntimeException("Email is required");
		}

		if (user.getSchoolPasscode() == null || user.getSchoolPasscode().trim().isEmpty()) {
			throw new RuntimeException("School passcode is required");
		}

		if (user.getSchoolRegNumber() == null || user.getSchoolRegNumber().trim().isEmpty()) {
			throw new RuntimeException("School registration number is required");
		}

		if (user.getFullName() == null || user.getFullName().trim().isEmpty()) {
			throw new RuntimeException("Full name is required");
		}

		if (user.getUsername() == null || user.getUsername().trim().isEmpty()) {
			throw new RuntimeException("Username is required");
		}

		if (user.getPassword() == null || user.getPassword().trim().isEmpty()) {
			throw new RuntimeException("Password is required");
		}
	}

	// ✅ SIMPLIFIED: Much more lenient signature validation
	private void validateSignature(String signatureBase64) {
		try {
			System.out.println("📷 Starting signature validation...");

			// Remove data URL prefix if present
			String base64Data = signatureBase64;
			if (signatureBase64.contains(",")) {
				base64Data = signatureBase64.split(",")[1];
			}

			System.out.println("📷 Base64 data length: " + base64Data.length());

			// Decode to check if valid base64
			byte[] decodedBytes;
			try {
				decodedBytes = Base64.getDecoder().decode(base64Data);
				System.out.println("📷 Successfully decoded. File size: " + decodedBytes.length + " bytes");
			} catch (IllegalArgumentException e) {
				System.err.println("❌ Base64 decoding failed: " + e.getMessage());
				throw new RuntimeException("Invalid signature format. Please upload a valid image file");
			}

			// Check file size (10MB limit)
			if (decodedBytes.length > MAX_SIGNATURE_SIZE) {
				System.err.println(
						"❌ File too large: " + decodedBytes.length + " bytes (max: " + MAX_SIGNATURE_SIZE + ")");
				throw new RuntimeException("Signature file size exceeds 10MB limit");
			}

			// ✅ VERY BASIC validation - just check if it looks like image data
			if (decodedBytes.length < 100) { // Any reasonable image should be at least 100 bytes
				System.err.println("❌ File too small to be a valid image: " + decodedBytes.length + " bytes");
				throw new RuntimeException("File appears to be too small to be a valid image");
			}

			// ✅ Check if it starts with image data URL (most lenient check)
			if (signatureBase64.startsWith("data:image/")) {
				System.out.println("✅ Valid data URL format detected");
				System.out.println("✅ Signature validation passed - accepting any image format");
				return; // Accept any data:image/ format
			}

			// ✅ If no data URL prefix, check basic image signatures (very permissive)
			if (isBasicImageFormat(decodedBytes)) {
				System.out.println("✅ Basic image format detected");
				System.out.println("✅ Signature validation passed");
				return;
			}

			// ✅ FALLBACK: If we can't determine the format, but it's a reasonable size,
			// accept it
			if (decodedBytes.length > 1000) { // If it's bigger than 1KB, likely an image
				System.out.println("⚠️ Unknown format, but file size seems reasonable - accepting");
				System.out.println("✅ Signature validation passed (fallback)");
				return;
			}

			// Only reject if we're really sure it's not an image
			System.err.println("❌ File doesn't appear to be a valid image");
			throw new RuntimeException("Please upload a valid image file");

		} catch (RuntimeException e) {
			// Re-throw runtime exceptions
			throw e;
		} catch (Exception e) {
			System.err.println("❌ Unexpected signature validation error: " + e.getMessage());
			// ✅ PERMISSIVE: Even on unexpected errors, accept the file
			System.out.println("⚠️ Validation error occurred, but accepting file anyway");
		}
	}

	// ✅ ADD Profile Picture Validation (Optional field)
	private void validateProfilePicture(String profilePicBase64) {
		if (profilePicBase64 == null || profilePicBase64.trim().isEmpty()) {
			// Profile picture is optional - no error if not provided
			return;
		}

		try {
			System.out.println("📷 Starting profile picture validation...");

			// Remove data URL prefix if present
			String base64Data = profilePicBase64;
			if (profilePicBase64.contains(",")) {
				base64Data = profilePicBase64.split(",")[1];
			}

			System.out.println("📷 Base64 data length: " + base64Data.length());

			// Decode to check if valid base64
			byte[] decodedBytes;
			try {
				decodedBytes = Base64.getDecoder().decode(base64Data);
				System.out.println("📷 Successfully decoded. File size: " + decodedBytes.length + " bytes");
			} catch (IllegalArgumentException e) {
				System.err.println("❌ Base64 decoding failed: " + e.getMessage());
				throw new RuntimeException("Invalid profile picture format. Please upload a valid image file");
			}

			// Check file size (5MB limit for profile pic)
			if (decodedBytes.length > MAX_PROFILE_PIC_SIZE) {
				System.err.println(
						"❌ File too large: " + decodedBytes.length + " bytes (max: " + MAX_PROFILE_PIC_SIZE + ")");
				throw new RuntimeException("Profile picture size exceeds 5MB limit");
			}

			// Basic validation
			if (decodedBytes.length < 100) {
				System.err.println("❌ File too small to be a valid image: " + decodedBytes.length + " bytes");
				throw new RuntimeException("File appears to be too small to be a valid image");
			}

			System.out.println("✅ Profile picture validation passed");

		} catch (RuntimeException e) {
			throw e;
		} catch (Exception e) {
			System.err.println("❌ Unexpected profile picture validation error: " + e.getMessage());
			System.out.println("⚠️ Validation error occurred, but accepting file anyway");
		}
	}

	// ✅ VERY BASIC image format check - only reject obvious non-images
	private boolean isBasicImageFormat(byte[] bytes) {
		if (bytes == null || bytes.length < 4) {
			return false;
		}

		// Convert bytes to unsigned integers for comparison
		int byte0 = bytes[0] & 0xFF;
		int byte1 = bytes[1] & 0xFF;
		int byte2 = bytes.length > 2 ? (bytes[2] & 0xFF) : 0;
		int byte3 = bytes.length > 3 ? (bytes[3] & 0xFF) : 0;

		System.out.println("🔍 File signature: " + String.format("%02X %02X %02X %02X", byte0, byte1, byte2, byte3));

		// JPEG/JPG (most common)
		if (byte0 == 0xFF && byte1 == 0xD8) {
			System.out.println("✅ JPEG format detected");
			return true;
		}

		// PNG
		if (byte0 == 0x89 && byte1 == 0x50 && byte2 == 0x4E && byte3 == 0x47) {
			System.out.println("✅ PNG format detected");
			return true;
		}

		// GIF
		if (byte0 == 0x47 && byte1 == 0x49 && byte2 == 0x46) {
			System.out.println("✅ GIF format detected");
			return true;
		}

		// BMP
		if (byte0 == 0x42 && byte1 == 0x4D) {
			System.out.println("✅ BMP format detected");
			return true;
		}

		// ✅ FALLBACK: Even if we don't recognize the format, return true
		// This is very permissive - we're accepting anything that's not obviously
		// broken
		System.out.println("⚠️ Unknown format, but accepting anyway");
		return true;
	}

	private void validateUserRoles(List<String> roles) {
		if (roles == null || roles.isEmpty()) {
			throw new RuntimeException("At least one role must be selected");
		}

		// Validate that all role codes exist in m_roles collection
		List<Role> existingRoles = roleRepository.findByRoleCodeIn(roles);
		if (existingRoles.size() != roles.size()) {
			throw new RuntimeException("One or more selected roles are invalid");
		}
	}

	// ADD Validate schoolId ObjectId
	private void validateSchoolId(ObjectId schoolId) {
		if (schoolId == null) {
			throw new RuntimeException("School ID is required");
		}

		// Optional: Additional validation to check if the ObjectId is valid
		// (ObjectId type already ensures format validity)
		String schoolIdString = schoolId.toHexString();
		if (schoolIdString == null || schoolIdString.length() != 24) {
			throw new RuntimeException("Invalid School ID format");
		}
	}

	// Enhanced validation with detailed error messages
//	private PasscodeValidationResult validateSchoolPasscodeDetailed(String email, String passcode,
//			String schoolRegNumber) {
//		try {
//			boolean isValid = passcodeService.validatePasscode(email, passcode, schoolRegNumber);
//
//			if (isValid) {
//				return new PasscodeValidationResult(true, "Valid passcode");
//			} else {
//				// Get more specific error message
//				String errorMessage = getSpecificPasscodeError(email, passcode, schoolRegNumber);
//				return new PasscodeValidationResult(false, errorMessage);
//			}
//
//		} catch (Exception e) {
//			System.err.println("❌ Error validating passcode: " + e.getMessage());
//			return new PasscodeValidationResult(false, "Invalid or expired school passcode");
//		}
//	}

	private PasscodeValidationResult validateSchoolPasscodeDetailed(String email, String passcode, String schoolId) {
		try {
			boolean isValid = passcodeService.validatePasscode(email, passcode, schoolId);

			if (isValid) {
				return new PasscodeValidationResult(true, "Valid passcode");
			} else {
				String errorMessage = getSpecificPasscodeError(email, passcode, schoolId);
				return new PasscodeValidationResult(false, errorMessage);
			}
		} catch (Exception e) {
			System.err.println("Error validating passcode: " + e.getMessage());
			return new PasscodeValidationResult(false, "Invalid or expired school passcode");
		}
	}

//	private String getSpecificPasscodeError(String email, String passcode, String schoolRegNumber) {
//		try {
//			// Check if any passcode exists for this email and school
//			boolean passcodeExistsForEmail = passcodeService.passcodeExistsForEmail(email, schoolRegNumber);
//
//			if (!passcodeExistsForEmail) {
//				return "No passcode found for this email and school. Please contact admin to generate a passcode.";
//			}
//
//			// Check if passcode exists but is used
//			boolean isPasscodeUsed = passcodeService.isPasscodeAlreadyUsed(email, passcode, schoolRegNumber);
//			if (isPasscodeUsed) {
//				return "This passcode has already been used. Please contact admin for a new passcode.";
//			}
//
//			// Check if passcode is expired
//			boolean isExpired = passcodeService.isPasscodeExpired(email, passcode, schoolRegNumber);
//			if (isExpired) {
//				return "This passcode has expired. Please contact admin for a new passcode.";
//			}
//
//			return "Invalid passcode. Please check your passcode and try again.";
//
//		} catch (Exception e) {
//			return "Invalid or expired school passcode";
//		}
//	}

	private String getSpecificPasscodeError(String email, String passcode, String schoolId // ✅ Changed parameter from
																							// schoolRegNumber to
																							// schoolId
	) {
		try {
			// Check if any passcode exists for this email and school
			boolean passcodeExistsForEmail = passcodeService.passcodeExistsForEmail(email, schoolId);

			if (!passcodeExistsForEmail) {
				return "No passcode found for this email and school. Please contact admin to generate a passcode.";
			}

			// Check if passcode exists but is used
			boolean isPasscodeUsed = passcodeService.isPasscodeAlreadyUsed(email, passcode, schoolId);

			if (isPasscodeUsed) {
				return "This passcode has already been used. Please contact admin for a new passcode.";
			}

			// Check if passcode is expired
			boolean isExpired = passcodeService.isPasscodeExpired(email, passcode, schoolId);

			if (isExpired) {
				return "This passcode has expired. Please contact admin for a new passcode.";
			}

			return "Invalid passcode. Please check your passcode and try again.";

		} catch (Exception e) {
			return "Invalid or expired school passcode";
		}
	}

//	private void markPasscodeAsUsed(String email, String passcode, String schoolRegNumber, String userId) {
//		try {
//			passcodeService.markPasscodeAsUsed(email, passcode, schoolRegNumber, userId);
//		} catch (Exception e) {
//			System.err.println("❌ Error marking passcode as used: " + e.getMessage());
//		}
//	}

	private void markPasscodeAsUsed(String email, String passcode, String schoolId, // ✅ Changed parameter from
																					// schoolRegNumber to schoolId
			String userId) {
		try {
			passcodeService.markPasscodeAsUsed(email, passcode, schoolId, userId);
		} catch (Exception e) {
			System.err.println("Error marking passcode as used: " + e.getMessage());
		}
	}

	public Optional<User> getUserById(String id) {
		return userRepository.findById(id);
	}

	public Optional<User> findByUsername(String username) {
		return userRepository.findByUsername(username);
	}

	public Optional<User> findByEmail(String email) {
		return userRepository.findByEmail(email);
	}

	public Optional<User> validateUser(String username, String password) {
		return userRepository.findByUsernameAndPassword(username, password);
	}

	public List<User> getUsersByRole(String role) {
		return userRepository.findByRole(role);
	}

	public List<Role> getAllRoles() {
//		return roleRepository.findAll();
//		return roleRepository.findAllExcludingSuperAdmin();
		return roleRepository.findAllExcludingSuperAndSchoolAdmin();
	}

	public List<User> getUsersBySchoolId(String schoolId) {
		// Spring Data MongoDB handles conversion automatically
		return userRepository.findBySchoolIdExcludingSuperAdmin(schoolId);
	}

	// Helper class for validation results
//	private static class PasscodeValidationResult {
//		private final boolean valid;
//		private final String errorMessage;
//
//		public PasscodeValidationResult(boolean valid, String errorMessage) {
//			this.valid = valid;
//			this.errorMessage = errorMessage;
//		}
//
//		public boolean isValid() {
//			return valid;
//		}
//
//		public String getErrorMessage() {
//			return errorMessage;
//		}
//	}

	// Helper class for validation results
	private static class PasscodeValidationResult {
		private final boolean valid;
		private final String errorMessage;

		public PasscodeValidationResult(boolean valid, String errorMessage) {
			this.valid = valid;
			this.errorMessage = errorMessage;
		}

		public boolean isValid() {
			return valid;
		}

		public String getErrorMessage() {
			return errorMessage;
		}
	}

	public List<User> getUsersBySchool(String schoolRegNumber) {
		// Use the new query method that excludes SUPER_ADMIN
		return userRepository.findBySchoolRegNumberExcludingSuperAdmin(schoolRegNumber);
	}

	public User updateUserRoles(String userId, List<String> roles) {
		// Validate roles first
		validateUserRoles(roles);

		Optional<User> userOpt = userRepository.findById(userId);
		if (userOpt.isPresent()) {
			User user = userOpt.get();
			user.setRoles(roles);
			return userRepository.save(user);
		}
		throw new RuntimeException("User not found with ID: " + userId);
	}

	public void deleteUser(String userId) {
		Optional<User> userOpt = userRepository.findById(userId);
		if (userOpt.isPresent()) {
			userRepository.deleteById(userId);
		} else {
			throw new RuntimeException("User not found with ID: " + userId);
		}
	}

	public Map<String, Object> getUserStatistics(String schoolRegNumber) {
		List<User> allUsers = getUsersBySchool(schoolRegNumber);

		Map<String, Object> stats = new HashMap<>();
		stats.put("totalUsers", allUsers.size());
		stats.put("activeUsers", allUsers.stream().filter(User::getUserActiveStatus).count());
		stats.put("pendingUsers", allUsers.stream().filter(u -> !u.getUserActiveStatus()).count());

		// Role-wise statistics
		Map<String, Long> roleStats = allUsers.stream().flatMap(u -> u.getRoles().stream())
				.collect(Collectors.groupingBy(role -> role, Collectors.counting()));
		stats.put("roleDistribution", roleStats);

		return stats;
	}

	// Enhanced field validation with detailed error messages
	private void validateAllFields(User user) {

		StringBuilder errors = new StringBuilder();

		// Personal Information Validation
		if (user.getFullName() == null || user.getFullName().trim().isEmpty()) {
			errors.append("Full name is required. ");
		} else if (user.getFullName().trim().length() < 3) {
			errors.append("Full name must be at least 3 characters. ");
		} else if (!user.getFullName().matches("^[a-zA-Z\\s.]+$")) {
			errors.append("Full name should contain only letters, spaces, and dots. ");
		}

		if (user.getUsername() == null || user.getUsername().trim().isEmpty()) {
			errors.append("Username is required. ");
		} else if (user.getUsername().trim().length() < 5) {
			errors.append("Username must be at least 5 characters. ");
		} else if (!user.getUsername().matches("^[a-zA-Z0-9_]+$")) {
			errors.append("Username should contain only letters, numbers, and underscores. ");
		}

		if (user.getPassword() == null || user.getPassword().trim().isEmpty()) {
			errors.append("Password is required. ");
		} else {
			if (user.getPassword().length() < 8) {
				errors.append("Password must be at least 8 characters. ");
			}
			if (!user.getPassword().matches(".*[a-z].*")) {
				errors.append("Password must contain at least one lowercase letter. ");
			}
			if (!user.getPassword().matches(".*[A-Z].*")) {
				errors.append("Password must contain at least one uppercase letter. ");
			}
			if (!user.getPassword().matches(".*\\d.*")) {
				errors.append("Password must contain at least one number. ");
			}
			if (!user.getPassword().matches(".*[!@#$%^&*].*")) {
				errors.append("Password must contain at least one special character (!@#$%^&*). ");
			}
		}

		if (user.getGender() == null || user.getGender().trim().isEmpty()) {
			errors.append("Gender is required. ");
		}

		if (user.getDateOfBirth() == null || user.getDateOfBirth().trim().isEmpty()) {
			errors.append("Date of birth is required. ");
		}

		if (user.getEmail() == null || user.getEmail().trim().isEmpty()) {
			errors.append("Email is required. ");
		} else if (!user.getEmail().toLowerCase().matches("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$")) {
			errors.append("Invalid email format. ");
		}

		if (user.getContactNumber() == null || user.getContactNumber().trim().isEmpty()) {
			errors.append("Contact number is required. ");
		} else if (!user.getContactNumber().replaceAll("[^0-9]", "").matches("^\\d{10}$")) {
			errors.append("Contact number must be 10 digits. ");
		}

		// Roles validation
		if (user.getRoles() == null || user.getRoles().isEmpty()) {
			errors.append("At least one role must be selected. ");
		}

		if (user.getOccupation() == null || user.getOccupation().trim().isEmpty()) {
			errors.append("Occupation is required. ");
		}

		// School Information Validation
		if (user.getSchoolSelected() == null || user.getSchoolSelected().trim().isEmpty()) {
			errors.append("School selection is required. ");
		}

		if (user.getSchoolRegNumber() == null || user.getSchoolRegNumber().trim().isEmpty()) {
			errors.append("School registration number is required. ");
		}

		if (user.getSchoolId() == null) {
			errors.append("School ID is required. ");
		}

		if (user.getSchoolPasscode() == null || user.getSchoolPasscode().trim().isEmpty()) {
			errors.append("School passcode is required. ");
		} else if (user.getSchoolPasscode().trim().length() < 6) {
			errors.append("School passcode must be at least 6 characters. ");
		}

		// Address Validation
		if (user.getCountry() == null || user.getCountry().trim().isEmpty()) {
			errors.append("Country is required. ");
		}

		if (user.getState() == null || user.getState().trim().isEmpty()) {
			errors.append("State is required. ");
		}

		if (user.getDistrict() == null || user.getDistrict().trim().isEmpty()) {
			errors.append("District is required. ");
		}

		if (user.getCityOrMandal() == null || user.getCityOrMandal().trim().isEmpty()) {
			errors.append("City or Mandal is required. ");
		}

		if (user.getStreet() == null || user.getStreet().trim().isEmpty()) {
			errors.append("Street is required. ");
		} else if (user.getStreet().trim().length() < 3) {
			errors.append("Street must be at least 3 characters. ");
		}

		if (user.getHouseNumber() == null || user.getHouseNumber().trim().isEmpty()) {
			errors.append("House number is required. ");
		}

		// Signature validation
		if (user.getSignatureBase64() == null || user.getSignatureBase64().trim().isEmpty()) {
			errors.append("Signature is required. ");
		}

		if (errors.length() > 0) {
			throw new RuntimeException(errors.toString().trim());
		}
	}

	public User updateUser(User user) {
		return userRepository.save(user);
	}
}
