package com.cdac.esaadhya.cai.model;

import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection="T_Cai_Acquiitemdetails")
public class CaiAcquiitemdetails {
	
	@Id
	private String id;
	private String lessonid;
	private List<String> pictures;
	
	public CaiAcquiitemdetails() {}
	public CaiAcquiitemdetails(String id, String lessonid, List<String> pictures) {
		super();
		this.id = id;
		this.lessonid = lessonid;
		this.pictures = pictures;
	}
	public String getId() {
		return id;
	}
	public void setId(String id) {
		this.id = id;
	}
	public String getLessonid() {
		return lessonid;
	}
	public void setLessonid(String lessonid) {
		this.lessonid = lessonid;
	}
	public List<String> getPictures() {
		return pictures;
	}
	public void setPictures(List<String> pictures) {
		this.pictures = pictures;
	}
	
	
}
