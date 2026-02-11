package com.cdac.esaadhya.FACP.dto;

public class FacpGroupDTO {
	
	private String id;
	private String groupId;
	private String groupName;
	
	FacpGroupDTO(){}

	public FacpGroupDTO(String id, String groupId, String groupName) {
		super();
		this.id = id;
		this.groupId = groupId;
		this.groupName = groupName;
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
	
	
}
