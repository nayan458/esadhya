package com.cdac.esaadhya.modules.repository;

import java.util.List;
import java.util.Optional;

import org.bson.types.ObjectId;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.cdac.esaadhya.modules.model.SchoolModuleAccess;
import com.cdac.esaadhya.modules.model.SchoolModuleRequest;

@Repository
public interface SchoolModuleRequestRepository extends MongoRepository<SchoolModuleRequest, String> {
	List<SchoolModuleRequest> findBySchoolRegNumberAndIsActiveTrue(String schoolRegNumber);

	List<SchoolModuleRequest> findByStatusAndIsActiveTrue(String status);

	Optional<SchoolModuleRequest> findBySchoolRegNumberAndModuleCodeAndStatus(String schoolRegNumber, String moduleCode,
			String status);
	// Add these methods to your SchoolModuleRequestRepository

	List<SchoolModuleRequest> findByIsActiveTrueOrderByRequestedDateDesc();

	List<SchoolModuleRequest> findByStatusAndIsActiveTrueOrderByRequestedDateDesc(String status);

	// Add this method to SchoolModuleAccessRepository
	Optional<SchoolModuleAccess> findBySchoolRegNumberAndModuleCode(String schoolRegNumber, String moduleCode);

	List<SchoolModuleRequest> findBySchoolIdAndIsActiveTrue(ObjectId schoolId);

	Optional<SchoolModuleRequest> findBySchoolIdAndModuleCodeAndStatus(String schoolId, String moduleCode,
			String status);

}
