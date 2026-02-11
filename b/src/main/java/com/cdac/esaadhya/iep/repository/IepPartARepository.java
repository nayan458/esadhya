package com.cdac.esaadhya.iep.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.cdac.esaadhya.iep.model.IepPartA;

@Repository
public interface IepPartARepository extends MongoRepository<IepPartA,String> {

//	IepPartA findByRegistrationNo(String registrationNo);
	
	IepPartA findByChildId(String childId);
}
