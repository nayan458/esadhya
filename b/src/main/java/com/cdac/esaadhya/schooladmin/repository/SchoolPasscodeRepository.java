package com.cdac.esaadhya.schooladmin.repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.stereotype.Repository;

import com.cdac.esaadhya.schooladmin.model.SchoolPasscode;

@Repository
public interface SchoolPasscodeRepository extends MongoRepository<SchoolPasscode, String> {

    // ✅ UPDATED: Changed schoolRegNumber to schoolId
    Optional<SchoolPasscode> findByEmailAndSchoolIdAndIsActiveAndIsUsed(
        String email, 
        String schoolId, 
        Boolean isActive,
        Boolean isUsed
    );

    // ✅ UPDATED: Changed schoolRegNumber to schoolId
    @Query("{ 'email': ?0, 'passcode': ?1, 'schoolId': ?2, 'isActive': true, 'isUsed': false, 'expiryDate': { $gte: ?3 } }")
    Optional<SchoolPasscode> findValidPasscode(
        String email, 
        String passcode, 
        String schoolId,
        LocalDateTime currentTime
    );

    // ✅ UPDATED: Changed schoolRegNumber to schoolId
    List<SchoolPasscode> findBySchoolIdOrderByGeneratedDateDesc(String schoolId);

    // ✅ UPDATED: Changed schoolRegNumber to schoolId
    List<SchoolPasscode> findByEmailAndSchoolIdOrderByGeneratedDateDesc(
        String email, 
        String schoolId
    );

    @Query("{ 'expiryDate': { $lt: ?0 }, 'isActive': true }")
    List<SchoolPasscode> findExpiredPasscodes(LocalDateTime currentTime);

    // ✅ UPDATED: Changed schoolRegNumber to schoolId
    @Query("{ 'email': ?0, 'passcode': ?1, 'schoolId': ?2 }")
    List<SchoolPasscode> findByEmailAndPasscodeAndSchoolId(
        String email, 
        String passcode,
        String schoolId
    );

    List<SchoolPasscode> findByEmailOrderByGeneratedDateDesc(String email);
    List<SchoolPasscode> findByPasscodeOrderByGeneratedDateDesc(String passcode);
    List<SchoolPasscode> findAllByOrderByGeneratedDateDesc();

    // ✅ UPDATED: Changed schoolRegNumber to schoolId
    @Query("{ $or: [ " +
           "{ 'email': { $regex: ?0, $options: 'i' } }, " +
           "{ 'passcode': { $regex: ?0, $options: 'i' } }, " +
           "{ 'schoolId': { $regex: ?0, $options: 'i' } } " +
           "] }")
    List<SchoolPasscode> searchByEmailOrPasscodeOrSchoolId(String searchTerm);
}
