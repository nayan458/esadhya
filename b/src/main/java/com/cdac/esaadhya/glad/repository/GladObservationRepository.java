package com.cdac.esaadhya.glad.repository;

import com.cdac.esaadhya.glad.model.GladObservationResponse;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface GladObservationRepository extends MongoRepository<GladObservationResponse, String> {
	GladObservationResponse findByChildId(String childId);
	GladObservationResponse findByChildIdAndSubjectId(String childId, String subjectId);
	List<GladObservationResponse> findAllByChildId(String childId);
}
