// com.cdac.esaadhya.niti.repository.NitiAssessmentRepository.java
package com.cdac.esaadhya.niti.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.cdac.esaadhya.niti.model.NitiAssessment;
import org.bson.types.ObjectId;
import java.util.Optional;

public interface NitiAssessmentRepository extends MongoRepository<NitiAssessment, ObjectId> {
	Optional<NitiAssessment> findByChildId(ObjectId childId);
}
