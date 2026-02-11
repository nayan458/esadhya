package com.cdac.esaadhya.cai.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection="M_utl_pictureGlossary")
public class Utl_PictureGlossary {
	
	@Id
	private String id;
	private String pictureid;
	private String instructorid;
	private String filename;
	private String picturetype;
	private String subid;
	private String description;
	private Integer srlno;
	public String getId() {
		return id;
	}
	public void setId(String id) {
		this.id = id;
	}
	public String getPictureid() {
		return pictureid;
	}
	public void setPictureid(String pictureid) {
		this.pictureid = pictureid;
	}
	public String getInstructorid() {
		return instructorid;
	}
	public void setInstructorid(String instructorid) {
		this.instructorid = instructorid;
	}
	public String getFilename() {
		return filename;
	}
	public void setFilename(String filename) {
		this.filename = filename;
	}
	public String getPicturetype() {
		return picturetype;
	}
	public void setPicturetype(String picturetype) {
		this.picturetype = picturetype;
	}
	public String getSubid() {
		return subid;
	}
	public void setSubid(String subid) {
		this.subid = subid;
	}
	public String getDescription() {
		return description;
	}
	public void setDescription(String description) {
		this.description = description;
	}
	public Integer getSrlno() {
		return srlno;
	}
	public void setSrlno(Integer srlno) {
		this.srlno = srlno;
	}
	
	
}
