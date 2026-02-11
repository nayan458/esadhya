package com.cdac.esaadhya.glad.repository;

import com.cdac.esaadhya.glad.model.AssessDetail;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AssessDetailRepository extends MongoRepository<AssessDetail, String> {
    /**
     * Find by section names and assess type ID.
     */
    List<AssessDetail> findBySectionnameInAndAssesstypeid(List<String> sectionNames, String assesstypeid);
}
