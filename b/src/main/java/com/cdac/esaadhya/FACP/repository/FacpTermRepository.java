package com.cdac.esaadhya.FACP.repository;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.cdac.esaadhya.FACP.model.FacpTerm;

public interface FacpTermRepository extends MongoRepository<FacpTerm,String> {
	
	FacpTerm findByTermNameAndYear(String termName,String year);
}
