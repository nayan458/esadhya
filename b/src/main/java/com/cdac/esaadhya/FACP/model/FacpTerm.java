package com.cdac.esaadhya.FACP.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document("M_FACP_Term")
public class FacpTerm {
	
	@Id
	private String id;
	private String termId;
	private String srlno;
	private String termName;
	private String year;
	
	FacpTerm(){}

	public FacpTerm(String id, String termId, String srlno, String termName, String year) {
		super();
		this.id = id;
		this.termId = termId;
		this.srlno = srlno;
		this.termName = termName;
		this.year = year;
	}

	public String getId() {
		return id;
	}

	public void setId(String id) {
		this.id = id;
	}

	public String getTermId() {
		return termId;
	}

	public void setTermId(String termId) {
		this.termId = termId;
	}

	public String getSrlno() {
		return srlno;
	}

	public void setSrlno(String srlno) {
		this.srlno = srlno;
	}

	public String getTermName() {
		return termName;
	}

	public void setTermName(String termName) {
		this.termName = termName;
	}

	public String getYear() {
		return year;
	}

	public void setYear(String year) {
		this.year = year;
	}
	
	
}
