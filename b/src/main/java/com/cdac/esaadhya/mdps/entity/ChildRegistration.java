package com.cdac.esaadhya.mdps.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import com.fasterxml.jackson.annotation.JsonFormat;

import java.time.Instant;
import java.util.Date;

@Document(collection = "m_childregistration")
public class ChildRegistration {

	@Id
	private String id;

	private String fullname;
	private String username;
	private String password;
	private String gender;
	private Instant dateOfBirth;
	private String registrationNo;
	private String email;
	private String contactNo;
	private String houseNo;
	private String street;
	private String country;
	private String state;
	private String district;
	private String belonging;
	private String cityOrMandal;
	private String address;
	private String class_s;
	private String academicYear;
	private String parentId;
	private Instant lastmodifiedDate;
	public ChildRegistration(String id, String fullname, String username, String password, String gender,
			Instant dateOfBirth, String registrationNo, String email, String contactNo, String houseNo, String street,
			String country, String state, String district, String belonging, String cityOrMandal, String address,
			String class_s, String academicYear, String parentId, Instant lastmodifiedDate) {
		super();
		this.id = id;
		this.fullname = fullname;
		this.username = username;
		this.password = password;
		this.gender = gender;
		this.dateOfBirth = dateOfBirth;
		this.registrationNo = registrationNo;
		this.email = email;
		this.contactNo = contactNo;
		this.houseNo = houseNo;
		this.street = street;
		this.country = country;
		this.state = state;
		this.district = district;
		this.belonging = belonging;
		this.cityOrMandal = cityOrMandal;
		this.address = address;
		this.class_s = class_s;
		this.academicYear = academicYear;
		this.parentId = parentId;
		this.lastmodifiedDate = lastmodifiedDate;
	}
	public ChildRegistration() {
		super();
		// TODO Auto-generated constructor stub
	}
	public String getId() {
		return id;
	}
	public void setId(String id) {
		this.id = id;
	}
	public String getFullname() {
		return fullname;
	}
	public void setFullname(String fullname) {
		this.fullname = fullname;
	}
	public String getUsername() {
		return username;
	}
	public void setUsername(String username) {
		this.username = username;
	}
	public String getPassword() {
		return password;
	}
	public void setPassword(String password) {
		this.password = password;
	}
	public String getGender() {
		return gender;
	}
	public void setGender(String gender) {
		this.gender = gender;
	}
	public Instant getDateOfBirth() {
		return dateOfBirth;
	}
	public void setDateOfBirth(Instant dateOfBirth) {
		this.dateOfBirth = dateOfBirth;
	}
	public String getRegistrationNo() {
		return registrationNo;
	}
	public void setRegistrationNo(String registrationNo) {
		this.registrationNo = registrationNo;
	}
	public String getEmail() {
		return email;
	}
	public void setEmail(String email) {
		this.email = email;
	}
	public String getContactNo() {
		return contactNo;
	}
	public void setContactNo(String contactNo) {
		this.contactNo = contactNo;
	}
	public String getHouseNo() {
		return houseNo;
	}
	public void setHouseNo(String houseNo) {
		this.houseNo = houseNo;
	}
	public String getStreet() {
		return street;
	}
	public void setStreet(String street) {
		this.street = street;
	}
	public String getCountry() {
		return country;
	}
	public void setCountry(String country) {
		this.country = country;
	}
	public String getState() {
		return state;
	}
	public void setState(String state) {
		this.state = state;
	}
	public String getDistrict() {
		return district;
	}
	public void setDistrict(String district) {
		this.district = district;
	}
	public String getBelonging() {
		return belonging;
	}
	public void setBelonging(String belonging) {
		this.belonging = belonging;
	}
	public String getCityOrMandal() {
		return cityOrMandal;
	}
	public void setCityOrMandal(String cityOrMandal) {
		this.cityOrMandal = cityOrMandal;
	}
	public String getAddress() {
		return address;
	}
	public void setAddress(String address) {
		this.address = address;
	}
	public String getClass_s() {
		return class_s;
	}
	public void setClass_s(String class_s) {
		this.class_s = class_s;
	}
	public String getAcademicYear() {
		return academicYear;
	}
	public void setAcademicYear(String academicYear) {
		this.academicYear = academicYear;
	}
	public String getParentId() {
		return parentId;
	}
	public void setParentId(String parentId) {
		this.parentId = parentId;
	}
	public Instant getLastmodifiedDate() {
		return lastmodifiedDate;
	}
	public void setLastmodifiedDate(Instant lastmodifiedDate) {
		this.lastmodifiedDate = lastmodifiedDate;
	}
	@Override
	public String toString() {
		return "ChildRegistration [id=" + id + ", fullname=" + fullname + ", username=" + username + ", password="
				+ password + ", gender=" + gender + ", dateOfBirth=" + dateOfBirth + ", registrationNo="
				+ registrationNo + ", email=" + email + ", contactNo=" + contactNo + ", houseNo=" + houseNo
				+ ", street=" + street + ", country=" + country + ", state=" + state + ", district=" + district
				+ ", belonging=" + belonging + ", cityOrMandal=" + cityOrMandal + ", address=" + address + ", class_s="
				+ class_s + ", academicYear=" + academicYear + ", parentId=" + parentId + ", lastmodifiedDate="
				+ lastmodifiedDate + "]";
	}
	
}
