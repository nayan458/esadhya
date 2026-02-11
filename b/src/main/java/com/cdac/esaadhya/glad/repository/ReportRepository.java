package com.cdac.esaadhya.glad.repository;

import com.cdac.esaadhya.glad.model.ReportDocument;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ReportRepository extends MongoRepository<ReportDocument, String> {

    Optional<ReportDocument> findByChildIdAndClassName(String childId, String className);
}
