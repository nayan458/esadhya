package com.cdac.esaadhya.modules.repository;

import java.util.List;
import java.util.Optional;

import org.bson.types.ObjectId;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.cdac.esaadhya.modules.model.SchoolModuleAccess;

@Repository
public interface SchoolModuleAccessRepository extends MongoRepository<SchoolModuleAccess, String> {
	List<SchoolModuleAccess> findBySchoolRegNumberAndIsActiveTrue(String schoolRegNumber);

	Optional<SchoolModuleAccess> findBySchoolRegNumberAndModuleCodeAndIsActiveTrue(String schoolRegNumber,
			String moduleCode);

	List<SchoolModuleAccess> findByModuleCodeAndIsActiveTrue(String moduleCode);

	Optional<SchoolModuleAccess> findBySchoolRegNumberAndModuleCode(String schoolRegNumber, String moduleCode);

	List<SchoolModuleAccess> findBySchoolIdAndIsActiveTrue(ObjectId schoolId);

	Optional<SchoolModuleAccess> findBySchoolIdAndModuleCodeAndIsActiveTrue(String schoolId, String moduleCode);

	Optional<SchoolModuleAccess> findBySchoolIdAndModuleCode(String schoolId, String moduleCode);
}
