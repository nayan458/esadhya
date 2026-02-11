package com.cdac.esaadhya.ChildCaseRecord.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.cdac.esaadhya.ChildCaseRecord.model.ChildCaseRecord;

@Repository
public interface ChildCaseRecordRepository extends MongoRepository<ChildCaseRecord, String> {
    
    ChildCaseRecord findByChildIdAndRegistrationNo(String childId, String registrationNo);
    
    boolean existsByChildIdAndRegistrationNo(String childId, String registrationNo);
    
    ChildCaseRecord findByChildId(String childId);
    
    ChildCaseRecord findByRegistrationNo(String registrationNo);
}