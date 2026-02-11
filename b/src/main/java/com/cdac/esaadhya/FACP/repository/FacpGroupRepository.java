package com.cdac.esaadhya.FACP.repository;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.cdac.esaadhya.FACP.model.FacpGroup;

public interface FacpGroupRepository extends MongoRepository<FacpGroup,String>{
	FacpGroup findByGroupName(String groupName);
}
