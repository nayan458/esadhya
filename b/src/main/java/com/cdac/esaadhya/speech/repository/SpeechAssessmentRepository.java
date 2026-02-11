// com.cdac.esaadhya.speech.repository.SpeechAssessmentRepository.java

package com.cdac.esaadhya.speech.repository;

import com.cdac.esaadhya.speech.model.SpeechAssessment;
import org.bson.types.ObjectId;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SpeechAssessmentRepository extends MongoRepository<SpeechAssessment, ObjectId> {

    List<SpeechAssessment> findByChildId(ObjectId childId);

    List<SpeechAssessment> findByChildRegNumber(String childRegNumber);

    Optional<SpeechAssessment> findTopByChildIdOrderByCreatedAtDesc(ObjectId childId);

    Optional<SpeechAssessment> findTopByChildRegNumberOrderByCreatedAtDesc(String childRegNumber);
    
    boolean existsByChildId(ObjectId childId);
}
