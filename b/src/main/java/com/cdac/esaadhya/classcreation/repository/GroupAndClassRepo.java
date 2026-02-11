package com.cdac.esaadhya.classcreation.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.cdac.esaadhya.classcreation.model.GroupAndClass;

@Repository
public interface GroupAndClassRepo extends MongoRepository<GroupAndClass, String> {

}
