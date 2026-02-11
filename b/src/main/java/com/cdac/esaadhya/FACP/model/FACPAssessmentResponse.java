package com.cdac.esaadhya.FACP.model;

import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.Date;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import com.cdac.esaadhya.sensory_screening_checklist.model.SensoryAssessmentResult.SensoryResponse;

@Document("T_Facp_Assessment_Response")
public class FACPAssessmentResponse {
	
	@Id
	private String id;
	private String childId;
	private String groupId;
	private String termId;
	private String sectionid;
	private int score;
	private int noofactivity;
	private Date dateofassessment;
	private String academicYears;
	private String recommendations;
	private List<SensoryResponse> responses;
	
	public FACPAssessmentResponse() {
		this.dateofassessment = Date.from(LocalDateTime.now()
			    .atZone(ZoneId.systemDefault())
			    .toInstant());
	}
	

	public FACPAssessmentResponse(String id, String childId, String groupId, String termId, String sectionid, int score,
			int noofactivity, Date dateofassessment, String academicYears, String recommendations,
			List<SensoryResponse> responses) {
		super();
		this.id = id;
		this.childId = childId;
		this.groupId = groupId;
		this.termId = termId;
		this.sectionid = sectionid;
		this.score = score;
		this.noofactivity = noofactivity;
		this.dateofassessment = dateofassessment;
		this.academicYears = academicYears;
		this.recommendations = recommendations;
		this.responses = responses;
	}


	public String getRecommendations() {
		return recommendations;
	}


	public void setRecommendations(String recommendations) {
		this.recommendations = recommendations;
	}


	public String getAcademicYears() {
		return academicYears;
	}






	public void setAcademicYears(String academicYears) {
		this.academicYears = academicYears;
	}






	public String getChildId() {
		return childId;
	}

	public void setChildId(String childId) {
		this.childId = childId;
	}

	public String getId() {
		return id;
	}
	public void setId(String id) {
		this.id = id;
	}
	public String getGroupId() {
		return groupId;
	}
	public void setGroupId(String groupId) {
		this.groupId = groupId;
	}
	public String getTermId() {
		return termId;
	}
	public void setTermId(String termId) {
		this.termId = termId;
	}
	public String getSectionid() {
		return sectionid;
	}
	public void setSectionid(String sectionid) {
		this.sectionid = sectionid;
	}
	public int getScore() {
		return score;
	}
	public void setScore(int score) {
		this.score = score;
	}
	public int getNoofactivity() {
		return noofactivity;
	}
	public void setNoofactivity(int noofactivity) {
		this.noofactivity = noofactivity;
	}
	public Date getDateofassessment() {
		return dateofassessment;
	}
	public void setDateofassessment(Date dateofassessment) {
		this.dateofassessment = dateofassessment;
	}
	public List<SensoryResponse> getResponses() {
		return responses;
	}
	public void setResponses(List<SensoryResponse> responses) {
		this.responses = responses;
	}


	@Override
	public String toString() {
		return "FACPAssessmentResponse [id=" + id + ", childId=" + childId + ", groupId=" + groupId + ", termId="
				+ termId + ", sectionid=" + sectionid + ", score=" + score + ", noofactivity=" + noofactivity
				+ ", dateofassessment=" + dateofassessment + ", academicYears=" + academicYears + ", recommendations="
				+ recommendations + ", responses=" + responses + "]";
	}
	
	

}
