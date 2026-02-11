// com.cdac.esaadhya.occupational.repository.OccupationalAssessmentRepository.java

package com.cdac.esaadhya.occupational.repository;

import com.cdac.esaadhya.occupational.model.OccupationalAssessment;
import org.bson.types.ObjectId;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OccupationalAssessmentRepository extends MongoRepository<OccupationalAssessment, ObjectId> {

	List<OccupationalAssessment> findByChildId(ObjectId childId);

	List<OccupationalAssessment> findByChildRegNumber(String childRegNumber);

	Optional<OccupationalAssessment> findTopByChildIdOrderByCreatedAtDesc(ObjectId childId);

	Optional<OccupationalAssessment> findTopByChildRegNumberOrderByCreatedAtDesc(String childRegNumber);
	
	boolean existsByChildId(ObjectId childId);
}
