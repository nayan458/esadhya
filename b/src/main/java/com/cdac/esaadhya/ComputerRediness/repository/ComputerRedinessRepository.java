package com.cdac.esaadhya.ComputerRediness.repository;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.cdac.esaadhya.ComputerRediness.model.ComputerRedinessAssessment;

public interface ComputerRedinessRepository extends MongoRepository<ComputerRedinessAssessment,String> {
	
	ComputerRedinessAssessment findByChildId(String childId);
}
