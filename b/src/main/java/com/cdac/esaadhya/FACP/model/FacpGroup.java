package com.cdac.esaadhya.FACP.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document("M_FACP_Group")
public class FacpGroup {
	
	@Id
	private String id;
	private String groupId;
	private String groupName;
	private String ageGroup;
	private String description;
	private String srlno;
	private String lastModifiedBy;
	private String lastModifiedDate;
	
	FacpGroup(){}

	public FacpGroup(String id, String groupId, String groupName, String ageGroup, String description, String srlno,
			String lastModifiedBy, String lastModifiedDate) {
		super();
		this.id = id;
		this.groupId = groupId;
		this.groupName = groupName;
		this.ageGroup = ageGroup;
		this.description = description;
		this.srlno = srlno;
		this.lastModifiedBy = lastModifiedBy;
		this.lastModifiedDate = lastModifiedDate;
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

	public String getGroupName() {
		return groupName;
	}

	public void setGroupName(String groupName) {
		this.groupName = groupName;
	}

	public String getAgeGroup() {
		return ageGroup;
	}

	public void setAgeGroup(String ageGroup) {
		this.ageGroup = ageGroup;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public String getSrlno() {
		return srlno;
	}

	public void setSrlno(String srlno) {
		this.srlno = srlno;
	}

	public String getLastModifiedBy() {
		return lastModifiedBy;
	}

	public void setLastModifiedBy(String lastModifiedBy) {
		this.lastModifiedBy = lastModifiedBy;
	}

	public String getLastModifiedDate() {
		return lastModifiedDate;
	}

	public void setLastModifiedDate(String lastModifiedDate) {
		this.lastModifiedDate = lastModifiedDate;
	}
	
}