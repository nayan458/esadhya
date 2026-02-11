package com.cdac.esaadhya.schooladmin.service;

import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import com.cdac.esaadhya.schooladmin.dto.GeneratePasscodeRequest;
import com.cdac.esaadhya.schooladmin.dto.PasscodeResponse;
import com.cdac.esaadhya.schooladmin.model.SchoolPasscode;
import com.cdac.esaadhya.schooladmin.repository.SchoolPasscodeRepository;
import com.cdac.esaadhya.user_registration.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class SchoolPasscodeService {

	private final SchoolPasscodeRepository passcodeRepository;
	private final JavaMailSender mailSender;

	private final UserRepository userRepository;

	private static final String CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
	private static final int PASSCODE_LENGTH = 8;

	/**
	 * Generate a new passcode for school registration Checks for existing active
	 * unexpired passcodes before generating new one
	 * 
	 * @param request Contains email and schoolId
	 * @return PasscodeResponse with generated or existing passcode data
	 */
	public PasscodeResponse generatePasscode(GeneratePasscodeRequest request) {
		try {
			// ✅ NEW: Check if user is already registered
			boolean emailExists = userRepository.findByEmail(request.getEmail()).isPresent();

			if (emailExists) {
				return PasscodeResponse.builder().message(
						"This email is already registered in the system. Passcode generation not allowed for existing users.")
						.build();
			}

			// Check if user already has an active UNEXPIRED passcode
			Optional<SchoolPasscode> existingPasscode = passcodeRepository
					.findByEmailAndSchoolIdAndIsActiveAndIsUsed(request.getEmail(), request.getSchoolId(), true, false);

			if (existingPasscode.isPresent()) {
				SchoolPasscode existing = existingPasscode.get();

				// Check if the existing passcode is NOT expired
				if (existing.getExpiryDate().isAfter(LocalDateTime.now())) {
					// Return existing passcode instead of generating new one
					return PasscodeResponse.builder().id(existing.getId()).email(existing.getEmail())
							.passcode(existing.getPasscode()).schoolId(existing.getSchoolId())
							.generatedDate(existing.getGeneratedDate()).expiryDate(existing.getExpiryDate())
							.isActive(existing.getIsActive()).isUsed(existing.getIsUsed())
							.message(
									"An active passcode already exists for this email. Please use the existing passcode or wait for it to expire.")
							.build();
				} else {
					// Passcode is expired, deactivate it
					existing.setIsActive(false);
					passcodeRepository.save(existing);
				}
			}

			// Generate new passcode
			String newPasscode = generateRandomPasscode();

			SchoolPasscode schoolPasscode = SchoolPasscode.builder().email(request.getEmail()).passcode(newPasscode)
					.schoolId(request.getSchoolId()).generatedDate(LocalDateTime.now())
					.expiryDate(LocalDateTime.now().plusDays(7)).isActive(true).isUsed(false).build();

			// Save to database
			SchoolPasscode savedPasscode = passcodeRepository.save(schoolPasscode);

			// Send email (without school ID in email body)
			sendPasscodeEmail(request.getEmail(), newPasscode,
					request.getSchoolName() != null ? request.getSchoolName() : "Your School");

			// Convert to response
			return convertToResponse(savedPasscode, "Passcode generated and sent via email successfully");

		} catch (Exception e) {
			e.printStackTrace();
			return new PasscodeResponse("Error generating passcode: " + e.getMessage());
		}
	}

	/**
	 * Validate a passcode
	 * 
	 * @param email    User's email
	 * @param passcode The passcode to validate
	 * @param schoolId School identifier
	 * @return true if passcode is valid, false otherwise
	 */
	public boolean validatePasscode(String email, String passcode, String schoolId) {
		Optional<SchoolPasscode> validPasscode = passcodeRepository.findValidPasscode(email, passcode, schoolId,
				LocalDateTime.now());

		return validPasscode.isPresent();
	}

	/**
	 * Mark a passcode as used
	 * 
	 * @param email    User's email
	 * @param passcode The passcode to mark as used
	 * @param schoolId School identifier
	 * @param userId   User ID who used the passcode
	 * @return true if successfully marked as used, false otherwise
	 */
	public boolean markPasscodeAsUsed(String email, String passcode, String schoolId, String userId) {
		Optional<SchoolPasscode> passcodeOpt = passcodeRepository.findValidPasscode(email, passcode, schoolId,
				LocalDateTime.now());

		if (passcodeOpt.isPresent()) {
			SchoolPasscode schoolPasscode = passcodeOpt.get();
			schoolPasscode.setIsUsed(true);
			schoolPasscode.setUsedDate(LocalDateTime.now());
			schoolPasscode.setUsedByUserId(userId);
			passcodeRepository.save(schoolPasscode);
			return true;
		}
		return false;
	}

	/**
	 * Get all passcodes for a specific school
	 * 
	 * @param schoolId School identifier
	 * @return List of passcodes for the school
	 */
	public List<SchoolPasscode> getPasscodesBySchool(String schoolId) {
		return passcodeRepository.findBySchoolIdOrderByGeneratedDateDesc(schoolId);
	}

	/**
	 * Check if a passcode exists for given email and school
	 * 
	 * @param email    User's email
	 * @param schoolId School identifier
	 * @return true if passcode exists, false otherwise
	 */
	public boolean passcodeExistsForEmail(String email, String schoolId) {
		try {
			List<SchoolPasscode> passcodes = passcodeRepository.findByEmailAndSchoolIdOrderByGeneratedDateDesc(email,
					schoolId);
			return !passcodes.isEmpty();
		} catch (Exception e) {
			System.err.println("Error checking passcode existence: " + e.getMessage());
			return false;
		}
	}

	/**
	 * Check if a passcode has already been used
	 * 
	 * @param email    User's email
	 * @param passcode The passcode to check
	 * @param schoolId School identifier
	 * @return true if passcode is already used, false otherwise
	 */
	public boolean isPasscodeAlreadyUsed(String email, String passcode, String schoolId) {
		try {
			List<SchoolPasscode> passcodes = passcodeRepository.findByEmailAndPasscodeAndSchoolId(email, passcode,
					schoolId);

			return passcodes.stream().anyMatch(p -> p.getIsUsed() != null && p.getIsUsed());

		} catch (Exception e) {
			System.err.println("Error checking if passcode is used: " + e.getMessage());
			return false;
		}
	}

	/**
	 * Check if a passcode is expired
	 * 
	 * @param email    User's email
	 * @param passcode The passcode to check
	 * @param schoolId School identifier
	 * @return true if passcode is expired, false otherwise
	 */
	public boolean isPasscodeExpired(String email, String passcode, String schoolId) {
		try {
			List<SchoolPasscode> passcodes = passcodeRepository.findByEmailAndPasscodeAndSchoolId(email, passcode,
					schoolId);

			return passcodes.stream().anyMatch(p -> p.getExpiryDate().isBefore(LocalDateTime.now()));

		} catch (Exception e) {
			System.err.println("Error checking if passcode is expired: " + e.getMessage());
			return false;
		}
	}

	/**
	 * Generate a random alphanumeric passcode
	 * 
	 * @return Random passcode string
	 */
	private String generateRandomPasscode() {
		SecureRandom random = new SecureRandom();
		StringBuilder passcode = new StringBuilder();

		for (int i = 0; i < PASSCODE_LENGTH; i++) {
			passcode.append(CHARACTERS.charAt(random.nextInt(CHARACTERS.length())));
		}

		return passcode.toString();
	}

	/**
	 * Send passcode via email
	 * 
	 * @param email      Recipient's email
	 * @param passcode   The generated passcode
	 * @param schoolName School name (user-friendly)
	 */
	private void sendPasscodeEmail(String email, String passcode, String schoolName) {
		try {
			SimpleMailMessage message = new SimpleMailMessage();
			message.setTo(email);
			message.setSubject("School Registration Passcode - " + schoolName);
			message.setText("Dear User,\n\n" + "Your school registration passcode is: " + passcode + "\n\n" + "School: "
					+ schoolName + "\n\n" + "This passcode is valid for 7 days and can be used only once.\n"
					+ "Please use this passcode during your registration process.\n\n"
					+ "If you did not request this passcode, please contact the school administration.\n\n"
					+ "Best regards,\n" + "School Administration Team");

			mailSender.send(message);
		} catch (Exception e) {
			e.printStackTrace();
			throw new RuntimeException("Failed to send email: " + e.getMessage());
		}
	}

	/**
	 * Convert SchoolPasscode entity to PasscodeResponse DTO
	 * 
	 * @param passcode SchoolPasscode entity
	 * @param message  Response message
	 * @return PasscodeResponse DTO
	 */
	private PasscodeResponse convertToResponse(SchoolPasscode passcode, String message) {
		return PasscodeResponse.builder().id(passcode.getId()).email(passcode.getEmail())
				.passcode(passcode.getPasscode()).schoolId(passcode.getSchoolId())
				.generatedDate(passcode.getGeneratedDate()).expiryDate(passcode.getExpiryDate())
				.isActive(passcode.getIsActive()).isUsed(passcode.getIsUsed()).message(message).build();
	}

	/**
	 * Cleanup all expired passcodes by marking them as inactive
	 */
	public void cleanupExpiredPasscodes() {
		List<SchoolPasscode> expiredPasscodes = passcodeRepository.findExpiredPasscodes(LocalDateTime.now());
		expiredPasscodes.forEach(passcode -> {
			passcode.setIsActive(false);
		});
		passcodeRepository.saveAll(expiredPasscodes);
	}

	/**
	 * Search passcodes by email or passcode value
	 * 
	 * @param email    Optional email filter
	 * @param passcode Optional passcode filter
	 * @param limit    Maximum number of results
	 * @return List of matching passcodes
	 */
	public List<SchoolPasscode> searchPasscodes(String email, String passcode, int limit) {
		try {
			List<SchoolPasscode> passcodes;

			if (email != null && !email.trim().isEmpty()) {
				passcodes = passcodeRepository.findByEmailOrderByGeneratedDateDesc(email.trim());
			} else if (passcode != null && !passcode.trim().isEmpty()) {
				passcodes = passcodeRepository.findByPasscodeOrderByGeneratedDateDesc(passcode.trim());
			} else {
				passcodes = passcodeRepository.findAllByOrderByGeneratedDateDesc().stream().limit(limit)
						.collect(java.util.stream.Collectors.toList());
			}

			return passcodes;

		} catch (Exception e) {
			System.err.println("Error searching passcodes: " + e.getMessage());
			return new ArrayList<>();
		}
	}

	/**
	 * Get most recent passcodes
	 * 
	 * @param limit Maximum number of results
	 * @return List of recent passcodes
	 */
	public List<SchoolPasscode> getRecentPasscodes(int limit) {
		try {
			return passcodeRepository.findAllByOrderByGeneratedDateDesc().stream().limit(limit)
					.collect(java.util.stream.Collectors.toList());

		} catch (Exception e) {
			System.err.println("Error fetching recent passcodes: " + e.getMessage());
			return new ArrayList<>();
		}
	}

	/**
	 * General search across email, passcode, and schoolId
	 * 
	 * @param searchTerm Search keyword
	 * @param limit      Maximum number of results
	 * @return List of matching passcodes
	 */
	public List<SchoolPasscode> generalSearch(String searchTerm, int limit) {
		try {
			return passcodeRepository.searchByEmailOrPasscodeOrSchoolId(searchTerm).stream().limit(limit)
					.collect(java.util.stream.Collectors.toList());

		} catch (Exception e) {
			System.err.println("Error in general search: " + e.getMessage());
			return new ArrayList<>();
		}
	}
}
