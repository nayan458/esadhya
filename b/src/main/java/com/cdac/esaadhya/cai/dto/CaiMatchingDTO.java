package com.cdac.esaadhya.cai.dto;

import java.util.List;

public class CaiMatchingDTO {
	
	private String category;
	private String description;
	private String instructorid;
	private List<String> items;
	private String moduleid;
	private String subject;
	
	
	public CaiMatchingDTO(String category, String description, String instructorid, List<String> items, String moduleid,
			String subject) {
		super();
		this.category = category;
		this.description = description;
		this.instructorid = instructorid;
		this.items = items;
		this.moduleid = moduleid;
		this.subject = subject;
	}
	public String getCategory() {
		return category;
	}
	public void setCategory(String category) {
		this.category = category;
	}
	public String getDescription() {
		return description;
	}
	public void setDescription(String description) {
		this.description = description;
	}
	public String getInstructorid() {
		return instructorid;
	}
	public void setInstructorid(String instructorid) {
		this.instructorid = instructorid;
	}
	public List<String> getItems() {
		return items;
	}
	public void setItems(List<String> items) {
		this.items = items;
	}
	public String getModuleid() {
		return moduleid;
	}
	public void setModuleid(String moduleid) {
		this.moduleid = moduleid;
	}
	public String getSubject() {
		return subject;
	}
	public void setSubject(String subject) {
		this.subject = subject;
	}
	
	

}
