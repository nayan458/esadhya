package com.cdac.esaadhya.master.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;

import com.cdac.esaadhya.master.model.Role;

public interface RoleRepository extends MongoRepository<Role, String> {

	Optional<Role> findByRoleCode(String roleCode);

	List<Role> findByRoleCodeIn(List<String> roleCodes);

	// Find all roles excluding SUPER_ADMIN
	@Query("{ 'roleCode': { $ne: 'SUPER_ADMIN' } }")
	List<Role> findAllExcludingSuperAdmin();

	@Query("{ 'roleCode': { $nin: ['SUPER_ADMIN', 'SCHOOL_ADMIN'] } }")
	List<Role> findAllExcludingSuperAndSchoolAdmin();
}
