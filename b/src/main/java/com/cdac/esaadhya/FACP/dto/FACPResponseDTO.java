package com.cdac.esaadhya.FACP.dto;

import java.util.List;

import com.cdac.esaadhya.sensory_screening_checklist.model.SensoryAssessmentResult.SensoryResponse;

public class FACPResponseDTO {

    private String id;
	private String childId;
    private String groupId;
    private String year;
    private String termName;
    private String academicYears;
    private List<SensoryResponse> responses;
    private int noofactivity;
    private int score;
    private String sectionId;
    private String recommendations;

    // Getters and Setters
    
    

    public String getChildId() {
        return childId;
    }

    public String getRecommendations() {
		return recommendations;
	}

	public void setRecommendations(String recommendations) {
		this.recommendations = recommendations;
	}

	public void setChildId(String childId) {
        this.childId = childId;
    }

    public String getGroupId() {
        return groupId;
    }

    public void setGroupId(String groupId) {
        this.groupId = groupId;
    }

    public String getYear() {
        return year;
    }

    public void setYear(String year) {
        this.year = year;
    }

    public String getTermName() {
        return termName;
    }

    public void setTermName(String termName) {
        this.termName = termName;
    }

    public String getAcademicYears() {
        return academicYears;
    }

    public void setAcademicYears(String academicYears) {
        this.academicYears = academicYears;
    }

    public List<SensoryResponse> getResponses() {
        return responses;
    }

    public void setResponses(List<SensoryResponse> responses) {
        this.responses = responses;
    }

    public int getNoofactivity() {
        return noofactivity;
    }

    public void setNoofactivity(int noofactivity) {
        this.noofactivity = noofactivity;
    }

    public int getScore() {
        return score;
    }

    public void setScore(int score) {
        this.score = score;
    }

	public String getSectionId() {
		return sectionId;
	}

	public void setSectionId(String sectionId) {
		this.sectionId = sectionId;
	}

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }
    
}
