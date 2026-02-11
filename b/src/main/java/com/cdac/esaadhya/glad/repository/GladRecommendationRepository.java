package com.cdac.esaadhya.glad.repository;

import com.cdac.esaadhya.glad.model.GladRecommendation;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface GladRecommendationRepository extends MongoRepository<GladRecommendation, String> {
    GladRecommendation findByChildIdAndInstructorId(String childId, String instructorId);
    List<GladRecommendation> findByChildId(String childId);
    boolean existsByChildId(String childId);
    GladRecommendation findFirstByChildId(String childId);
}
