package com.cdac.esaadhya.cai.repository;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.cdac.esaadhya.cai.dto.CaiSubjects;

public interface CaiSubjectsRepository extends MongoRepository<CaiSubjects,String> {
	CaiSubjects findBySubname(String subname);
}
