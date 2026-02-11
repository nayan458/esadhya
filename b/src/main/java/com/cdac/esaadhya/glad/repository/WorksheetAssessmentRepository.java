package com.cdac.esaadhya.glad.repository;

import com.cdac.esaadhya.glad.model.WorksheetAssessment;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface WorksheetAssessmentRepository extends MongoRepository<WorksheetAssessment, String> {
	Optional<WorksheetAssessment> findByChildIdAndWorksheetId(String childId, String worksheetId);

	List<WorksheetAssessment> findByChildIdAndClassNameAndSubjectName(String childId, String className,
			String subjectName);

	List<WorksheetAssessment> findAllByChildId(String childId);

	List<WorksheetAssessment> findAllByChildIdAndClassName(String childId, String className);
}
