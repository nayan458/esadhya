package com.cdac.esaadhya.cai.dto;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection="M_CAI_Subject")
public class CaiSubjects {

	@Id
	private String id;
	private String subid;
	private Integer srlno;
	private String subname;
	
	
	public String getId() {
		return id;
	}
	public void setId(String id) {
		this.id = id;
	}
	public String getSubid() {
		return subid;
	}
	public void setSubid(String subid) {
		this.subid = subid;
	}
	public Integer getSrlno() {
		return srlno;
	}
	public void setSrlno(Integer srlno) {
		this.srlno = srlno;
	}
	public String getSubname() {
		return subname;
	}
	public void setSubname(String subname) {
		this.subname = subname;
	}
	
	
}
