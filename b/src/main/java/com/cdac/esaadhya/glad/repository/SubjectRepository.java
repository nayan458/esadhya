package com.cdac.esaadhya.glad.repository;

import com.cdac.esaadhya.glad.model.Subject;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SubjectRepository extends MongoRepository<Subject, String> {
    
}
