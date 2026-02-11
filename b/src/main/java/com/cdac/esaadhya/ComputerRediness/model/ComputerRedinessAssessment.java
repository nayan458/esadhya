package com.cdac.esaadhya.ComputerRediness.model;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import com.cdac.esaadhya.sensory_screening_checklist.model.SensoryAssessmentResult.SensoryResponse;

import lombok.Data;

@Data
@Document (collection="T_computerRediness_assess_result_details")
public class ComputerRedinessAssessment {
	
	@Id
	private String id;
	private String childId;
	private List<SensoryResponse> responses;
	private LocalDateTime assessmentDate;
	
	public ComputerRedinessAssessment() {
		this.assessmentDate=LocalDateTime.now();
	}

	public String getId() {
		return id;
	}

	public void setId(String id) {
		this.id = id;
	}

	public String getChildId() {
		return childId;
	}

	public void setChildId(String childId) {
		this.childId = childId;
	}

	public List<SensoryResponse> getResponses() {
		return responses;
	}

	public void setResponses(List<SensoryResponse> responses) {
		this.responses = responses;
	}

	public LocalDateTime getAssessmentDate() {
		return assessmentDate;
	}

	public void setAssessmentDate(LocalDateTime assessmentDate) {
		this.assessmentDate = assessmentDate;
	}
	
	
}
