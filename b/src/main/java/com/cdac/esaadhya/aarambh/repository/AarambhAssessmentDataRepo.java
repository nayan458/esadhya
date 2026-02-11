package com.cdac.esaadhya.aarambh.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.cdac.esaadhya.aarambh.entity.AarambhAssessmentData;

@Repository
public interface AarambhAssessmentDataRepo extends MongoRepository<AarambhAssessmentData, String> {

    AarambhAssessmentData findByChildIdAndAssessmentMonth(String childId, String month);

    AarambhAssessmentData findByChildId(String childId);

    // /**
    //  * Finds assessment data by child ID and assessment month.
    //  *
    //  * @param childId the ID of the child
    //  * @param assessmentMonth the month of the assessment
    //  * @return a list of AarambhAssessmentData for the specified child and month
    //  */
    // List<AarambhAssessmentData> findByChildIdAndAssessmentMonth(String childId, String assessmentMonth);

}
