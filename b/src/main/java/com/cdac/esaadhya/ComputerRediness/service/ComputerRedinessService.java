package com.cdac.esaadhya.ComputerRediness.service;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.cdac.esaadhya.ComputerRediness.model.ComputerRedinessAssessment;
import com.cdac.esaadhya.ComputerRediness.repository.ComputerRedinessRepository;
import com.cdac.esaadhya.sensory_screening_checklist.model.SensoryScreeningAssessment;
import com.cdac.esaadhya.sensory_screening_checklist.model.SensoryScreeningAssessment.Subsection;
import com.cdac.esaadhya.sensory_screening_checklist.repository.SensoryScreeningAssessmentRepository;

@Service
public class ComputerRedinessService {
	
	@Autowired ComputerRedinessRepository computerrepository;
	@Autowired
    private SensoryScreeningAssessmentRepository assessmentRepository;
	
	public ComputerRedinessAssessment saveAssessment(ComputerRedinessAssessment request) {
		
		if(computerrepository.findByChildId(request.getChildId())!=null) {
			ComputerRedinessAssessment existingassess=computerrepository.findByChildId(request.getChildId());
			existingassess.setResponses(request.getResponses());
			existingassess.setAssessmentDate(LocalDateTime.now());
			return computerrepository.save(existingassess);
		}
		else {
		ComputerRedinessAssessment result= new ComputerRedinessAssessment();
		result.setChildId(request.getChildId());
		result.setResponses(request.getResponses());
			
		
		return computerrepository.save(result);
		}
	}
	
	public boolean isAssessmentExist(String childId) {
		ComputerRedinessAssessment existingAssessment= computerrepository.findByChildId(childId);
		if(existingAssessment!=null)
			return true;
		return false;
	}
	
	public ResponseEntity<Map<String,Object>> getExistingAssessment(String childId){
		try {
			List<SensoryScreeningAssessment> assessments=assessmentRepository.findByAssesstypeid("ASSESSTYPE_10");
			Map<String, List<Subsection>> questions = new LinkedHashMap<>();
			
			for (SensoryScreeningAssessment assessment : assessments) {
                questions.put(
                    assessment.getSectionname(),
                    assessment.getSubsection_details()
                );
            }
			
			ComputerRedinessAssessment existingResults= computerrepository.findByChildId(childId);
			
			Map<String , Object > response = new HashMap<>();
			response.put("questions", questions);
            response.put("responses", existingResults==null ?  null:existingResults);
            return ResponseEntity.ok(response);
		}catch(Exception e ) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(null);
		}
	}
}
