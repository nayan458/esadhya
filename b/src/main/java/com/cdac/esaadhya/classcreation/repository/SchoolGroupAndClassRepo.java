package com.cdac.esaadhya.classcreation.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.cdac.esaadhya.classcreation.model.SchoolGroupAndClass;

@Repository
public interface SchoolGroupAndClassRepo extends MongoRepository<SchoolGroupAndClass, String> {

    Optional<List<SchoolGroupAndClass>> findBySchoolId(String schoolId);

    Optional<SchoolGroupAndClass> findBySchoolIdAndGroupName(String schoolId, String groupName);

}
