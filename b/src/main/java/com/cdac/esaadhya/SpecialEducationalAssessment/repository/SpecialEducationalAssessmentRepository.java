package com.cdac.esaadhya.SpecialEducationalAssessment.repository;

import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.cdac.esaadhya.SpecialEducationalAssessment.model.SpecialEducationalAssessment;

@Repository
public interface SpecialEducationalAssessmentRepository extends MongoRepository<SpecialEducationalAssessment,String> {
	
	Optional<SpecialEducationalAssessment> findByChildId(String childId);

    boolean existsByChildId(String childId);
}
