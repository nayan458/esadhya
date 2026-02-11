package com.cdac.esaadhya.cai.model;

import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection="T_CaiChildLessons")
public class CaiChildLessons {
	
	@Id
	private String id;
	private String lessonid;
	private byte[] acquiitem;
	private List<byte[]> distractors;
	
	public CaiChildLessons() {}
	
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
	public byte[] getAcquiitem() {
		return acquiitem;
	}
	public void setAcquiitem(byte[] acquiitem) {
		this.acquiitem = acquiitem;
	}
	public List<byte[]> getDistractors() {
		return distractors;
	}
	public void setDistractors(List<byte[]> distractors) {
		this.distractors = distractors;
	}
	
	
}
