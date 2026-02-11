package com.cdac.esaadhya.FACP.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.cdac.esaadhya.FACP.model.FACPExtraActivity;

@Repository
public interface FACPExtraActivityRepository extends MongoRepository<FACPExtraActivity,String> {
	
	List<FACPExtraActivity> findByChildIdAndGroupIdAndSectionId(String childId,String groupId,String sectionId);
}
