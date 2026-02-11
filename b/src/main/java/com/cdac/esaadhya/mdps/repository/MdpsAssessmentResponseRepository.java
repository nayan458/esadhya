package com.cdac.esaadhya.mdps.repository;

import com.cdac.esaadhya.mdps.model.AssessmentResponse;
import com.cdac.esaadhya.mdps.model.MdpsAssessmentResponse;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

public interface MdpsAssessmentResponseRepository extends MongoRepository<MdpsAssessmentResponse, String> {
	
	 List<MdpsAssessmentResponse> findByChildId(String childId);

	MdpsAssessmentResponse findByChildIdAndSectionidAndTerm(String childID, String sectionId, Integer term);
	// Check if assessment exists for given parameters
	boolean existsByChildIdAndSectionidAndTerm(String childId, String sectionId, Integer term);

//	List<MdpsAssessmentResponse> findByChildIdAndSectionidTerm(String childID, String sectionId, Integer term);


	
	
}

