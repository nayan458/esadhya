package com.cdac.esaadhya.child_registration.repository;

import java.util.List;
import java.util.Optional;

import org.bson.types.ObjectId;
import org.springframework.data.mongodb.repository.MongoRepository;

import com.cdac.esaadhya.child_registration.model.ChildRegistration;
import com.cdac.esaadhya.classcreation.model.SchoolGroupAndClass;

public interface ChildRegistrationRepository extends MongoRepository<ChildRegistration, String> {

	ChildRegistration findByRegistrationNo(String registrationNo);

	List<ChildRegistration> findBySchoolId(ObjectId schoolId);

	// ✅ Add this method for username check
	ChildRegistration findByUsername(String username);

	// ✅ Optional: Check username exists (returns boolean)
	boolean existsByUsername(String username);

	// ✅ Add this for registration number check
	boolean existsByRegistrationNo(String registrationNo);

	Optional<List<SchoolGroupAndClass>> findBySchoolIdAndGroupAndCurrentClass(String schoolId, String groupId,
			String className);

	// ✅ Add school-specific registration number check
	boolean existsByRegistrationNoAndSchoolId(String registrationNo, ObjectId schoolId);

}
