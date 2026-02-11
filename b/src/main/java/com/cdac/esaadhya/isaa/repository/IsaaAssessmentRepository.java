package com.cdac.esaadhya.isaa.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.cdac.esaadhya.isaa.model.IsaaAssessment;

@Repository
public interface IsaaAssessmentRepository extends MongoRepository<IsaaAssessment,String> {

	List<IsaaAssessment> findByChildId(String childId);
}
