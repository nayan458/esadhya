package com.cdac.esaadhya.classcreation.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.cdac.esaadhya.classcreation.model.ClassDetails;

@Repository
public interface ClassDetailsRepo extends MongoRepository<ClassDetails, String> {

    List<ClassDetails> findBySchoolId(String schoolId);

    Optional<List<ClassDetails>> findBySchoolIdAndGroupId(String schoolId, String id);

    Optional<ClassDetailsRepo> findBySchoolIdAndGroupIdAndClassName(String schoolId, String groupId, String className);

}
