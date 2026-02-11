package com.cdac.esaadhya.cai.dto;

public class UtlCategoryItemDTO {
	
	private String filename;
	private String description;
	private String id;
	
	public String getId() {
		return id;
	}
	public void setId(String id) {
		this.id = id;
	}
	public UtlCategoryItemDTO(String filename, String description, String id) {
		super();
		this.filename = filename;
		this.description = description;
		this.id=id;
		}
	public String getFilename() {
		return filename;
	}
	public void setFilename(String filename) {
		this.filename = filename;
	}
	public String getDescription() {
		return description;
	}
	public void setDescription(String description) {
		this.description = description;
	}
	
	
}
