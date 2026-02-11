package com.cdac.esaadhya.FACP.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.cdac.esaadhya.FACP.model.FACPAssessmentResponse;

public interface FACPAssessmentResponseRepository extends MongoRepository<FACPAssessmentResponse,String> {
	
	List<FACPAssessmentResponse> findByChildIdAndGroupId(String childId,String groupId);
	FACPAssessmentResponse findByChildIdAndGroupIdAndTermIdAndSectionidAndAcademicYears(String childId,String groupId, String termId,String sectionId,String academicYears);
	List<FACPAssessmentResponse> findByChildIdAndGroupIdAndTermId(String childId,String groupId,String termId);
	
	List<FACPAssessmentResponse> findByChildIdAndGroupIdAndTermIdAndAcademicYears(String childId,String groupId, String termId,String academicYears);
	List<FACPAssessmentResponse> findByChildId(String childId);
	
	FACPAssessmentResponse findByChildIdAndGroupIdAndTermIdAndSectionid(String childId, String groupId, String termId,String sectionId);
	List<FACPAssessmentResponse> findByChildIdAndGroupIdAndAcademicYears(String childId,String groupId,String academicYears);
}
