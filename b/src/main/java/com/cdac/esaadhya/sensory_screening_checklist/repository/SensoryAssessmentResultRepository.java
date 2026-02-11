package com.cdac.esaadhya.sensory_screening_checklist.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.cdac.esaadhya.sensory_screening_checklist.model.SensoryAssessmentResult;

public interface SensoryAssessmentResultRepository extends MongoRepository<SensoryAssessmentResult, String> {
    List<SensoryAssessmentResult> findByChildId(String childId);
}
