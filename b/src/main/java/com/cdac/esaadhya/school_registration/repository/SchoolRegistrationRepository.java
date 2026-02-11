package com.cdac.esaadhya.school_registration.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.stereotype.Repository;
import com.cdac.esaadhya.school_registration.model.SchoolRegistration;
import java.util.Optional;
import java.util.List;

@Repository
public interface SchoolRegistrationRepository extends MongoRepository<SchoolRegistration, String> {

	// Basic authentication and find methods
	Optional<SchoolRegistration> findByUsernameAndPassword(String username, String password);

	Optional<SchoolRegistration> findByAdminEmail(String adminEmail);

	Optional<SchoolRegistration> findByUsername(String username);

	Optional<SchoolRegistration> findBySchoolRegNumber(String schoolRegNumber);

	// Basic search methods
	List<SchoolRegistration> findBySchoolNameContainingIgnoreCase(String schoolName);

	List<SchoolRegistration> findBySchoolDistrict(String schoolDistrict);

	List<SchoolRegistration> findBySchoolState(String schoolState);

	List<SchoolRegistration> findBySchoolType(String schoolType);

	// Active status methods
	List<SchoolRegistration> findBySchoolActiveStatus(Boolean schoolActiveStatus);

	Optional<SchoolRegistration> findByUsernameAndSchoolActiveStatus(String username, Boolean schoolActiveStatus);

	// Combined search methods with active status
	List<SchoolRegistration> findBySchoolDistrictAndSchoolActiveStatus(String schoolDistrict,
			Boolean schoolActiveStatus);

	List<SchoolRegistration> findBySchoolStateAndSchoolActiveStatus(String schoolState, Boolean schoolActiveStatus);

	List<SchoolRegistration> findBySchoolTypeAndSchoolActiveStatus(String schoolType, Boolean schoolActiveStatus);

	List<SchoolRegistration> findBySchoolNameContainingIgnoreCaseAndSchoolActiveStatus(String schoolName,
			Boolean schoolActiveStatus);

	// Count methods for statistics
	long countBySchoolActiveStatus(Boolean schoolActiveStatus);

	long countBySchoolState(String schoolState);

	long countBySchoolDistrict(String schoolDistrict);

	long countBySchoolType(String schoolType);

	long countBySchoolStateAndSchoolActiveStatus(String schoolState, Boolean schoolActiveStatus);

	long countBySchoolDistrictAndSchoolActiveStatus(String schoolDistrict, Boolean schoolActiveStatus);

	long countBySchoolTypeAndSchoolActiveStatus(String schoolType, Boolean schoolActiveStatus);

	// Additional useful query methods
	List<SchoolRegistration> findByAdminEmailContainingIgnoreCase(String email);

	List<SchoolRegistration> findBySchoolNameAndSchoolDistrict(String schoolName, String district);

	List<SchoolRegistration> findBySchoolStateAndSchoolDistrict(String state, String district);

	List<SchoolRegistration> findBySchoolTypeAndSchoolState(String schoolType, String state);

	// REMOVED THE PROBLEMATIC METHOD COMPLETELY
	// List<Newschoolreg> findBySchoolCityOrMandalContainingIgnoreCase(String
	// cityOrMandal); <-- REMOVED

	// Find schools with logo
	List<SchoolRegistration> findBySchoolLogoBase64IsNotNull();

	List<SchoolRegistration> findBySchoolLogoBase64IsNull();

	List<SchoolRegistration> findBySchoolLogoBase64IsNotNullAndSchoolActiveStatus(Boolean schoolActiveStatus);

	// Date-based queries for reports
	List<SchoolRegistration> findByDateOfCreationBetween(java.time.LocalDateTime start, java.time.LocalDateTime end);

	List<SchoolRegistration> findByDateOfModificationBetween(java.time.LocalDateTime start,
			java.time.LocalDateTime end);

	// Complex search methods (useful for advanced filtering)
	List<SchoolRegistration> findBySchoolStateAndSchoolDistrictAndSchoolActiveStatus(String state, String district,
			Boolean activeStatus);

	List<SchoolRegistration> findBySchoolTypeAndSchoolStateAndSchoolActiveStatus(String schoolType, String state,
			Boolean activeStatus);

	// Exists methods for validation
	boolean existsByUsername(String username);

	boolean existsByAdminEmail(String adminEmail);

	boolean existsBySchoolRegNumber(String schoolRegNumber);

	boolean existsByUsernameAndIdNot(String username, String id);

	boolean existsByAdminEmailAndIdNot(String adminEmail, String id);

	boolean existsBySchoolRegNumberAndIdNot(String schoolRegNumber, String id);

	// Order by methods for sorted results
	List<SchoolRegistration> findBySchoolActiveStatusOrderBySchoolNameAsc(Boolean schoolActiveStatus);

	List<SchoolRegistration> findBySchoolActiveStatusOrderByDateOfCreationDesc(Boolean schoolActiveStatus);

	List<SchoolRegistration> findBySchoolStateOrderBySchoolNameAsc(String state);

	List<SchoolRegistration> findBySchoolDistrictOrderBySchoolNameAsc(String district);

	// Find top schools (useful for dashboards)
	List<SchoolRegistration> findTop10BySchoolActiveStatusOrderByDateOfCreationDesc(Boolean schoolActiveStatus);

	List<SchoolRegistration> findTop5BySchoolStateAndSchoolActiveStatusOrderBySchoolNameAsc(String state,
			Boolean schoolActiveStatus);

	// Contact-based search methods
	List<SchoolRegistration> findByAdminContactNumberContaining(String contactNumber);

	List<SchoolRegistration> findBySchoolContactNumberContaining(String contactNumber);

	// Address-based search methods using ONLY @Query (no method name parsing)
	@Query("{ 'schoolCityOrMandal' : { $regex: ?0, $options: 'i' } }")
	List<SchoolRegistration> findSchoolsByCityOrMandal(String cityOrMandal);

	@Query("{ 'schoolCityOrMandal' : { $regex: ?0, $options: 'i' }, 'schoolActiveStatus' : ?1 }")
	List<SchoolRegistration> findSchoolsByCityOrMandalAndActiveStatus(String cityOrMandal, Boolean schoolActiveStatus);

	List<SchoolRegistration> findBySchoolStreetContainingIgnoreCase(String street);

	List<SchoolRegistration> findBySchoolPincode(String pincode);

	List<SchoolRegistration> findBySchoolCountryIgnoreCase(String country);

	// Combined location search
	List<SchoolRegistration> findBySchoolCountryAndSchoolState(String country, String state);

	List<SchoolRegistration> findBySchoolCountryAndSchoolStateAndSchoolDistrict(String country, String state,
			String district);

	// Pagination support methods (useful with Pageable)
	org.springframework.data.domain.Page<SchoolRegistration> findBySchoolActiveStatus(Boolean schoolActiveStatus,
			org.springframework.data.domain.Pageable pageable);

	org.springframework.data.domain.Page<SchoolRegistration> findBySchoolState(String state,
			org.springframework.data.domain.Pageable pageable);

	org.springframework.data.domain.Page<SchoolRegistration> findBySchoolDistrict(String district,
			org.springframework.data.domain.Pageable pageable);

	org.springframework.data.domain.Page<SchoolRegistration> findBySchoolNameContainingIgnoreCase(String schoolName,
			org.springframework.data.domain.Pageable pageable);

	// Custom query methods for specific use cases
	List<SchoolRegistration> findByAdminNameContainingIgnoreCaseAndSchoolActiveStatus(String adminName,
			Boolean schoolActiveStatus);

	// Distinct methods using @Query annotation
	@Query(value = "{}", fields = "{ 'schoolState' : 1}")
	List<String> findDistinctSchoolStates();

	@Query(value = "{ 'schoolState' : ?0 }", fields = "{ 'schoolDistrict' : 1}")
	List<String> findDistinctSchoolDistrictsByState(String state);

	@Query(value = "{}", fields = "{ 'schoolType' : 1}")
	List<String> findDistinctSchoolTypes();

	// Add this method to your existing NewschoolregRepository
	Optional<SchoolRegistration> findByUsernameAndSchoolActiveStatusTrue(String username);

	Optional<SchoolRegistration> findByAdminEmailAndSchoolActiveStatusTrue(String adminEmail);

	Optional<SchoolRegistration> findByAdminContactNumber(String adminContactNumber);

}
