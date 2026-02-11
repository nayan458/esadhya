package com.cdac.esaadhya.mdps.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "children")
public class ChildSelection {

	@Id
	private String id;
	private String name;
	private String gender;
	private String age;
	private String regNo;
	private String academicYear;
	private String cls;

	public String getId() {
		return id;
	}

	public void setId(String id) {
		this.id = id;
	}

	public ChildSelection() {
		super();
		// TODO Auto-generated constructor stub
	}

	public ChildSelection(String name, String gender, String age, String regNo, String academicYear, String cls) {
		super();
		this.name = name;
		this.gender = gender;
		this.age = age;
		this.regNo = regNo;
		this.academicYear = academicYear;
		this.cls = cls;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getGender() {
		return gender;
	}

	public void setGender(String gender) {
		this.gender = gender;
	}

	public String getAge() {
		return age;
	}

	public void setAge(String age) {
		this.age = age;
	}

	public String getRegNo() {
		return regNo;
	}

	public void setRegNo(String regNo) {
		this.regNo = regNo;
	}

	public String getAcademicYear() {
		return academicYear;
	}

	public void setAcademicYear(String academicYear) {
		this.academicYear = academicYear;
	}

	public String getCls() {
		return cls;
	}

	public void setCls(String cls) {
		this.cls = cls;
	}

}
