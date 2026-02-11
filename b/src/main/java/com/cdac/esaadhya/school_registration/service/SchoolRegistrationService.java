package com.cdac.esaadhya.school_registration.service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.cdac.esaadhya.modules.service.ModuleService;
import com.cdac.esaadhya.school_registration.model.SchoolRegistration;
import com.cdac.esaadhya.school_registration.repository.SchoolRegistrationRepository;
import com.cdac.esaadhya.validation.service.ValidationService;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
public class SchoolRegistrationService {

	@Autowired
	private SchoolRegistrationRepository schoolRegistrationRepository;

	@Autowired
	private PasswordEncoder passwordEncoder;

	@Autowired
	private ModuleService moduleService;

	@Autowired
	private ValidationService validationService;

	public SchoolRegistration createSchoolRegistration(SchoolRegistration schoolRegistration) {
		// Hash password
		schoolRegistration.setPassword(passwordEncoder.encode(schoolRegistration.getPassword()));

		schoolRegistration.setDateOfCreation(LocalDateTime.now());
		schoolRegistration.setDateOfModification(null);
		schoolRegistration.setSchoolActiveStatus(false);

		if (schoolRegistration.getRoles() == null || schoolRegistration.getRoles().isEmpty()) {
			schoolRegistration.setRoles(Arrays.asList("SCHOOL_ADMIN"));
		}

		SchoolRegistration savedSchool = schoolRegistrationRepository.save(schoolRegistration);

//		try {
//			moduleService.grantFreeModules(savedSchool.getSchoolRegNumber());
//			log.info("Free modules granted successfully for school: {}", savedSchool.getSchoolRegNumber());
//		} catch (Exception e) {
//			log.error("Error granting free modules: {}", e.getMessage());
//		}

		try {
			moduleService.grantAdminModules(savedSchool.getSchoolRegNumber());
			log.info("Admin modules granted successfully for school: {}", savedSchool.getSchoolRegNumber());
		} catch (Exception e) {
			log.error("Error granting admin modules: {}", e.getMessage());
		}

		return savedSchool;
	}

	// EMAIL VALIDATION - Check across both collections
	public boolean isEmailAvailable(String email) {
		return validationService.isEmailAvailableGlobally(email);
	}

	// USERNAME VALIDATION - Check across both collections
	public boolean isUsernameAvailable(String username) {
		return validationService.isUsernameAvailableGlobally(username);
	}

	// CONTACT NUMBER VALIDATION - Check across both collections
	public boolean isContactNumberAvailable(String contactNumber) {
		return validationService.isContactNumberAvailableGlobally(contactNumber);
	}

	public boolean isSchoolRegNumberAvailable(String schoolRegNumber) {
		return !schoolRegistrationRepository.findBySchoolRegNumber(schoolRegNumber).isPresent();
	}

	// Get all school registrations
	public List<SchoolRegistration> getAllSchoolRegistrations() {
		return schoolRegistrationRepository.findAll();
	}

	// Get only active schools
	public List<SchoolRegistration> getAllActiveSchools() {
		return schoolRegistrationRepository.findBySchoolActiveStatus(true);
	}

	// Get only inactive schools
	public List<SchoolRegistration> getAllInactiveSchools() {
		return schoolRegistrationRepository.findBySchoolActiveStatus(false);
	}

	// Get school registration by ID
	public Optional<SchoolRegistration> getSchoolRegistrationById(String id) {
		return schoolRegistrationRepository.findById(id);
	}

	// Update school registration
	public Optional<SchoolRegistration> updateSchoolRegistration(String id, SchoolRegistration updatedSchool) {
		return schoolRegistrationRepository.findById(id).map(existingSchool -> {
			// Update basic fields
			existingSchool.setAdminName(updatedSchool.getAdminName());
			existingSchool.setUsername(updatedSchool.getUsername());

			// Only update password if provided
			if (updatedSchool.getPassword() != null && !updatedSchool.getPassword().isEmpty()) {
				existingSchool.setPassword(passwordEncoder.encode(updatedSchool.getPassword()));
			}

			existingSchool.setAdminEmail(updatedSchool.getAdminEmail());
			existingSchool.setAdminContactNumber(updatedSchool.getAdminContactNumber());
			existingSchool.setSchoolName(updatedSchool.getSchoolName());
			existingSchool.setSchoolRegNumber(updatedSchool.getSchoolRegNumber());
			existingSchool.setSchoolType(updatedSchool.getSchoolType());
			existingSchool.setSchoolLandline(updatedSchool.getSchoolLandline());
			existingSchool.setSchoolContactNumber(updatedSchool.getSchoolContactNumber());
			existingSchool.setSchoolBuildingNumber(updatedSchool.getSchoolBuildingNumber());
			existingSchool.setSchoolStreet(updatedSchool.getSchoolStreet());
			existingSchool.setSchoolPincode(updatedSchool.getSchoolPincode());
			existingSchool.setSchoolCountry(updatedSchool.getSchoolCountry());
			existingSchool.setSchoolState(updatedSchool.getSchoolState());
			existingSchool.setSchoolDistrict(updatedSchool.getSchoolDistrict());
			existingSchool.setSchoolCityOrMandal(updatedSchool.getSchoolCityOrMandal());

			// UPDATE BASE64 LOGO FIELDS IF PROVIDED
			if (updatedSchool.getSchoolLogoBase64() != null && !updatedSchool.getSchoolLogoBase64().isEmpty()) {
				existingSchool.setSchoolLogoBase64(updatedSchool.getSchoolLogoBase64());
				existingSchool.setSchoolLogoOriginalName(updatedSchool.getSchoolLogoOriginalName());
				existingSchool.setSchoolLogoContentType(updatedSchool.getSchoolLogoContentType());
				existingSchool.setSchoolLogoSize(updatedSchool.getSchoolLogoSize());
			}

			// UPDATE ACTIVE STATUS IF PROVIDED
			if (updatedSchool.getSchoolActiveStatus() != null) {
				existingSchool.setSchoolActiveStatus(updatedSchool.getSchoolActiveStatus());
			}

			existingSchool.setDateOfModification(LocalDateTime.now());

			return schoolRegistrationRepository.save(existingSchool);
		});
	}

	// Update only school logo
	public boolean updateSchoolLogo(String id, String base64Logo, String originalName, String contentType, Long size) {
		Optional<SchoolRegistration> schoolOptional = schoolRegistrationRepository.findById(id);
		if (schoolOptional.isPresent()) {
			SchoolRegistration school = schoolOptional.get();
			school.setSchoolLogoBase64(base64Logo);
			school.setSchoolLogoOriginalName(originalName);
			school.setSchoolLogoContentType(contentType);
			school.setSchoolLogoSize(size);
			school.setDateOfModification(LocalDateTime.now());
			schoolRegistrationRepository.save(school);
			return true;
		}
		return false;
	}

	// Remove school logo
	public boolean removeSchoolLogo(String id) {
		Optional<SchoolRegistration> schoolOptional = schoolRegistrationRepository.findById(id);
		if (schoolOptional.isPresent()) {
			SchoolRegistration school = schoolOptional.get();
			school.setSchoolLogoBase64(null);
			school.setSchoolLogoOriginalName(null);
			school.setSchoolLogoContentType(null);
			school.setSchoolLogoSize(null);
			school.setDateOfModification(LocalDateTime.now());
			schoolRegistrationRepository.save(school);
			return true;
		}
		return false;
	}

	// Check if school has logo
	public boolean hasSchoolLogo(String id) {
		Optional<SchoolRegistration> schoolOptional = schoolRegistrationRepository.findById(id);
		if (schoolOptional.isPresent()) {
			SchoolRegistration school = schoolOptional.get();
			return school.getSchoolLogoBase64() != null && !school.getSchoolLogoBase64().isEmpty();
		}
		return false;
	}

	// Soft delete - deactivate school instead of actual deletion
	public boolean deactivateSchool(String id) {
		Optional<SchoolRegistration> schoolOptional = schoolRegistrationRepository.findById(id);
		if (schoolOptional.isPresent()) {
			SchoolRegistration school = schoolOptional.get();
			school.setSchoolActiveStatus(false);
			school.setDateOfModification(LocalDateTime.now());
			schoolRegistrationRepository.save(school);
			return true;
		}
		return false;
	}

	// Activate school
	public boolean activateSchool(String id) {
		Optional<SchoolRegistration> schoolOptional = schoolRegistrationRepository.findById(id);
		if (schoolOptional.isPresent()) {
			SchoolRegistration school = schoolOptional.get();
			school.setSchoolActiveStatus(true);
			school.setDateOfModification(LocalDateTime.now());
			schoolRegistrationRepository.save(school);
			return true;
		}
		return false;
	}

	// Toggle school active status
	public boolean toggleSchoolActiveStatus(String id) {
		Optional<SchoolRegistration> schoolOptional = schoolRegistrationRepository.findById(id);
		if (schoolOptional.isPresent()) {
			SchoolRegistration school = schoolOptional.get();
			school.setSchoolActiveStatus(!school.getSchoolActiveStatus());
			school.setDateOfModification(LocalDateTime.now());
			schoolRegistrationRepository.save(school);
			return true;
		}
		return false;
	}

	// Hard delete school registration
	public boolean deleteSchoolRegistration(String id) {
		if (schoolRegistrationRepository.existsById(id)) {
			schoolRegistrationRepository.deleteById(id);
			return true;
		}
		return false;
	}

	// Bulk operations
	public long activateMultipleSchools(List<String> ids) {
		long count = 0;
		for (String id : ids) {
			if (activateSchool(id)) {
				count++;
			}
		}
		return count;
	}

	public long deactivateMultipleSchools(List<String> ids) {
		long count = 0;
		for (String id : ids) {
			if (deactivateSchool(id)) {
				count++;
			}
		}
		return count;
	}

	public long deleteMultipleSchools(List<String> ids) {
		long count = 0;
		for (String id : ids) {
			if (deleteSchoolRegistration(id)) {
				count++;
			}
		}
		return count;
	}

	// Search methods
	public Optional<SchoolRegistration> findByAdminEmail(String adminEmail) {
		return schoolRegistrationRepository.findByAdminEmail(adminEmail);
	}

	public Optional<SchoolRegistration> findByUsername(String username) {
		return schoolRegistrationRepository.findByUsername(username);
	}

	public List<SchoolRegistration> findBySchoolName(String schoolName) {
		return schoolRegistrationRepository.findBySchoolNameContainingIgnoreCase(schoolName);
	}

	public List<SchoolRegistration> findByDistrict(String district) {
		return schoolRegistrationRepository.findBySchoolDistrict(district);
	}

	public List<SchoolRegistration> findByState(String state) {
		return schoolRegistrationRepository.findBySchoolState(state);
	}

	public List<SchoolRegistration> findBySchoolType(String schoolType) {
		return schoolRegistrationRepository.findBySchoolType(schoolType);
	}

	public Optional<SchoolRegistration> findBySchoolRegNumber(String regNumber) {
		return schoolRegistrationRepository.findBySchoolRegNumber(regNumber);
	}

	// Active-only search methods
	public List<SchoolRegistration> findActiveSchoolsByDistrict(String district) {
		return schoolRegistrationRepository.findBySchoolDistrictAndSchoolActiveStatus(district, true);
	}

	public List<SchoolRegistration> findActiveSchoolsByState(String state) {
		return schoolRegistrationRepository.findBySchoolStateAndSchoolActiveStatus(state, true);
	}

	public List<SchoolRegistration> findActiveSchoolsByType(String schoolType) {
		return schoolRegistrationRepository.findBySchoolTypeAndSchoolActiveStatus(schoolType, true);
	}

	public List<SchoolRegistration> findActiveSchoolsByName(String schoolName) {
		// This requires a custom method in repository
		return schoolRegistrationRepository.findBySchoolNameContainingIgnoreCaseAndSchoolActiveStatus(schoolName, true);
	}

	// Statistics methods
	public long getTotalSchoolsCount() {
		return schoolRegistrationRepository.count();
	}

	public long getActiveSchoolsCount() {
		return schoolRegistrationRepository.countBySchoolActiveStatus(true);
	}

	public long getInactiveSchoolsCount() {
		return schoolRegistrationRepository.countBySchoolActiveStatus(false);
	}

	public long getSchoolsCountByState(String state) {
		return schoolRegistrationRepository.countBySchoolState(state);
	}

	public long getSchoolsCountByDistrict(String district) {
		return schoolRegistrationRepository.countBySchoolDistrict(district);
	}

	public long getActiveSchoolsCountByState(String state) {
		return schoolRegistrationRepository.countBySchoolStateAndSchoolActiveStatus(state, true);
	}

	public long getActiveSchoolsCountByDistrict(String district) {
		return schoolRegistrationRepository.countBySchoolDistrictAndSchoolActiveStatus(district, true);
	}

	// Authentication methods
	public Optional<SchoolRegistration> authenticateUser(String username, String password) {
		return schoolRegistrationRepository.findByUsername(username)
				.filter(school -> passwordEncoder.matches(password, school.getPassword()));
	}

	public Optional<SchoolRegistration> authenticateActiveUser(String username, String password) {
		return schoolRegistrationRepository.findByUsernameAndSchoolActiveStatus(username, true)
				.filter(school -> passwordEncoder.matches(password, school.getPassword()));
	}

	public boolean isUsernameAvailableForUpdate(String username, String currentId) {
		Optional<SchoolRegistration> school = schoolRegistrationRepository.findByUsername(username);
		return !school.isPresent() || school.get().getId().equals(currentId);
	}

	public boolean isEmailAvailableForUpdate(String email, String currentId) {
		Optional<SchoolRegistration> school = schoolRegistrationRepository.findByAdminEmail(email);
		return !school.isPresent() || school.get().getId().equals(currentId);
	}

	public boolean isSchoolRegNumberAvailableForUpdate(String regNumber, String currentId) {
		Optional<SchoolRegistration> school = schoolRegistrationRepository.findBySchoolRegNumber(regNumber);
		return !school.isPresent() || school.get().getId().equals(currentId);
	}

	// Password management
	public boolean changePassword(String id, String oldPassword, String newPassword) {
		Optional<SchoolRegistration> schoolOptional = schoolRegistrationRepository.findById(id);
		if (schoolOptional.isPresent()) {
			SchoolRegistration school = schoolOptional.get();
			if (passwordEncoder.matches(oldPassword, school.getPassword())) {
				school.setPassword(passwordEncoder.encode(newPassword));
				school.setDateOfModification(LocalDateTime.now());
				schoolRegistrationRepository.save(school);
				return true;
			}
		}
		return false;
	}

	public boolean resetPassword(String id, String newPassword) {
		Optional<SchoolRegistration> schoolOptional = schoolRegistrationRepository.findById(id);
		if (schoolOptional.isPresent()) {
			SchoolRegistration school = schoolOptional.get();
			school.setPassword(passwordEncoder.encode(newPassword));
			school.setDateOfModification(LocalDateTime.now());
			schoolRegistrationRepository.save(school);
			return true;
		}
		return false;
	}

	// CORRECTED METHOD: Get active schools with minimal data for user registration
	// dropdown
	public List<Map<String, String>> getActiveSchoolsForRegistration() {
		List<SchoolRegistration> activeSchools = schoolRegistrationRepository.findBySchoolActiveStatus(true);

		List<Map<String, String>> schoolList = new ArrayList<>();

		for (SchoolRegistration school : activeSchools) {
			Map<String, String> schoolData = new HashMap<>();
			schoolData.put("schoolId", school.getId().toString());
			schoolData.put("schoolName", school.getSchoolName());
			schoolData.put("schoolRegNumber", school.getSchoolRegNumber());
			schoolList.add(schoolData);
		}
		return schoolList;
	}

}
