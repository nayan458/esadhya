package com.cdac.esaadhya.cai.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection="T_Cai_TrainingPacakage")
public class CaiTrainingPacakage {
	
	@Id
	private String id;
	private String lessonid;
	private String instructorid;
	private String lessonname;
	private String subject;
	private String lessondescription;
	private String moduleid;
	
	public CaiTrainingPacakage() {}
	public CaiTrainingPacakage(String id, String lessonid, String instructorid, String lessonname, String subid,
			String lessondescription, String moduleid) {
		super();
		this.id = id;
		this.lessonid = lessonid;
		this.instructorid = instructorid;
		this.lessonname = lessonname;
		this.subject = subid;
		this.lessondescription = lessondescription;
		this.moduleid = moduleid;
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
	public String getInstructorid() {
		return instructorid;
	}
	public void setInstructorid(String instructorid) {
		this.instructorid = instructorid;
	}
	public String getLessonname() {
		return lessonname;
	}
	public void setLessonname(String lessonname) {
		this.lessonname = lessonname;
	}
	public String getSubject() {
		return subject;
	}
	public void setSubject(String subid) {
		this.subject = subid;
	}
	public String getLessondescription() {
		return lessondescription;
	}
	public void setLessondescription(String lessondescription) {
		this.lessondescription = lessondescription;
	}
	public String getModuleid() {
		return moduleid;
	}
	public void setModuleid(String moduleid) {
		this.moduleid = moduleid;
	}
	
	
	
}
