package com.cdac.esaadhya.FACP.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document("T_FACP_Extra_Activity")
public class FACPExtraActivity {
	
	@Id
	private String id;
	private String childId;
	private String groupId;
	private String sectionId;
	private String subsecname;
	private String createdBy;
	
	public FACPExtraActivity() {}
	
	public FACPExtraActivity(String id, String childId, String groupId, String sectionId, String subsecname,
			String createdBy) {
		super();
		this.id = id;
		this.childId = childId;
		this.groupId = groupId;
		this.sectionId = sectionId;
		this.subsecname = subsecname;
		this.createdBy = createdBy;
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
	public String getSubsecname() {
		return subsecname;
	}
	public void setSubsecname(String subsecname) {
		this.subsecname = subsecname;
	}
	public String getCreatedBy() {
		return createdBy;
	}
	public void setCreatedBy(String createdBy) {
		this.createdBy = createdBy;
	}
	
	
}
