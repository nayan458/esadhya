package com.cdac.esaadhya.FACP.dto;

public class QuestionRequestDTO {
	
	private String childId;
	private String groupId;
	private String year;
	private String termName;
	private String academicYears;
	
	public QuestionRequestDTO() {}
	
	public String getChildId() {
		return childId;
	}

	public void setChildId(String childId) {
		this.childId = childId;
	}

	public String getGroupId() {
		return groupId;
	}
	public void setGroupId(String groudpId) {
		this.groupId = groudpId;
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
	
	
}
