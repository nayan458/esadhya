package com.cdac.esaadhya.user_registration.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import com.cdac.esaadhya.user_registration.model.User;
import com.cdac.esaadhya.master.model.Role;
import java.util.Optional;
import java.util.List;

public interface UserRepository extends MongoRepository<User, String> {

	Optional<User> findByUsernameAndPassword(String username, String password);

	Optional<User> findByEmail(String email);

	Optional<User> findByUsername(String username);

	// Find users by specific role
	@Query("{ 'roles': { $in: [?0] } }")
	List<User> findByRole(String role);

	// Find users with multiple roles
	@Query("{ 'roles': { $all: ?0 } }")
	List<User> findByAllRoles(List<String> roles);

	// Find active users
	List<User> findByUserActiveStatusTrue();

	// Find inactive/pending users
	List<User> findByUserActiveStatusFalse();

	// Add this method to your UserRepository
	List<User> findBySchoolRegNumberOrderByRegistrationDateDesc(String schoolRegNumber);

	// Add this method to your existing UserRepository
	Optional<User> findByUsernameAndUserActiveStatusTrue(String username);

	Optional<User> findByEmailAndUserActiveStatusTrue(String email);

	Optional<User> findByContactNumber(String contactNumber);

	// Find users by school EXCLUDING SUPER_ADMIN role
	@Query("{ 'school_reg_number': ?0, 'roles': { $nin: ['SUPER_ADMIN'] } }")
	List<User> findBySchoolRegNumberExcludingSuperAdmin(String schoolRegNumber);

	// Find users by school MongoDB ID EXCLUDING SUPER_ADMIN role
	@Query("{ 'school_id': { '$oid': ?0 }, 'roles': { $nin: ['SUPER_ADMIN'] } }")
	List<User> findBySchoolIdExcludingSuperAdmin(String schoolId);

}
