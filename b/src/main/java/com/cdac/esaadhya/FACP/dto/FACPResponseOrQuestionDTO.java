package com.cdac.esaadhya.FACP.dto;

public class FACPResponseOrQuestionDTO {
	
	private String childId;
	private String groupId;
	private String sectionId;
	private String sectionName;
	private String termName;
	private String year;
	private String academicYears;
	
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
	public String getGroupId() {
		return groupId;
	}
	public void setGroupId(String groupId) {
		this.groupId = groupId;
	}
	public String getSectionId() {
		return sectionId;
	}
	public void setSectionId(String sectionId) {
		this.sectionId = sectionId;
	}
	public String getSectionName() {
		return sectionName;
	}
	public void setSectionName(String sectionName) {
		this.sectionName = sectionName;
	}
	public String getTermName() {
		return termName;
	}
	public void setTermName(String termName) {
		this.termName = termName;
	}
	public String getYear() {
		return year;
	}
	public void setYear(String year) {
		this.year = year;
	}
	
}
