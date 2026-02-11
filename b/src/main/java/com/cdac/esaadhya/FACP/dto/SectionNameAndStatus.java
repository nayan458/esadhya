package com.cdac.esaadhya.FACP.dto;

public class SectionNameAndStatus {
	
	private String sectionName;
	private String sectionid;
	private boolean sectionStatus;
	
	public SectionNameAndStatus(String sectionName, String sectionid, boolean sectionStatus) {
		super();
		this.sectionName = sectionName;
		this.sectionid = sectionid;
		this.sectionStatus = sectionStatus;
	}
	public String getSectionid() {
		return sectionid;
	}
	public void setSectionid(String sectionid) {
		this.sectionid = sectionid;
	}
	public String getSectionName() {
		return sectionName;
	}
	public void setSectionName(String sectionName) {
		this.sectionName = sectionName;
	}
	public boolean isSectionStatus() {
		return sectionStatus;
	}
	public void setSectionStatus(boolean sectionStatus) {
		this.sectionStatus = sectionStatus;
	}
	
	
	
}
