// ChildAssessmentRepository.java
package com.cdac.esaadhya.basicmr.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.stereotype.Repository;

import com.cdac.esaadhya.basicmr.model.ChildAssessment;

@Repository
public interface ChildAssessmentRepository extends MongoRepository<ChildAssessment, String> {
    
    Optional<ChildAssessment> findByChildId(String childId);
    
    // FIXED: Removed underscore, using camelCase
    List<ChildAssessment> findByChildDetailsAcademicYear(String academicYear);
    
    // FIXED: Using camelCase for class field
    List<ChildAssessment> findByChildDetailsClassS(String classLevel);
    
    @Query("{ 'progressSummary.overallProgress': { $gte: ?0, $lte: ?1 } }")
    List<ChildAssessment> findByProgressRange(Double minProgress, Double maxProgress);
    
    boolean existsByChildId(String childId);
    
    @Query("{ 'childDetails.fullname': { $regex: ?0, $options: 'i' } }")
    List<ChildAssessment> findByChildNameContaining(String name);
    
    void deleteByChildId(String childId);
}
