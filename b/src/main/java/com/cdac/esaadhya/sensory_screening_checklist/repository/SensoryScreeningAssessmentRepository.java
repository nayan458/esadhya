package com.cdac.esaadhya.sensory_screening_checklist.repository;
import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.cdac.esaadhya.sensory_screening_checklist.model.SensoryScreeningAssessment;

@Repository
public interface SensoryScreeningAssessmentRepository extends MongoRepository<SensoryScreeningAssessment, String> {
	
    List<SensoryScreeningAssessment> findByAssesstypeid(String assesstypeid);
    List<SensoryScreeningAssessment> findByGroupId(String groupId);
    SensoryScreeningAssessment findByGroupIdAndSectionname(String groupId,String sectionname);
    SensoryScreeningAssessment findByGroupIdAndSectionid(String groupId,String sectionid);

}
