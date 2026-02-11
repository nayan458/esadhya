package com.cdac.esaadhya.superadmin.repository;

import com.cdac.esaadhya.superadmin.model.NewSchoolReg;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SchoolRepository extends MongoRepository<NewSchoolReg, String> {

    // Find ALL schools (regardless of active status)
    List<NewSchoolReg> findAll();

    // Find schools with pagination (all schools)
    Page<NewSchoolReg> findAll(Pageable pageable);

    // Find by school type (all schools)
    List<NewSchoolReg> findBySchoolType(String schoolType);

    // Find by state (all schools)
    List<NewSchoolReg> findBySchoolState(String state);

    // Find by district (all schools)
    List<NewSchoolReg> findBySchoolDistrict(String district);

    // Custom query to find schools by multiple criteria (all schools)
    @Query("{ 'schoolState': ?0, 'schoolType': ?1 }")
    List<NewSchoolReg> findSchoolsByStateAndType(String state, String schoolType);

    // ✅ PRIMARY METHOD: Find by school registration number
    Optional<NewSchoolReg> findBySchoolRegNumber(String schoolRegNumber);

    // ✅ Check if school exists by registration number
    boolean existsBySchoolRegNumber(String schoolRegNumber);

    // ✅ REMOVED: findBySchoolId method
}
