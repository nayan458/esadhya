package com.cdac.esaadhya.school_registration.model;

import java.time.LocalDateTime;
import java.util.List;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "t_school_registration")
public class SchoolRegistration {

	@Id
	private String id; // MongoDB auto-generated ID

	@Field("adminName")
	private String adminName;

	@Field("username")
	private String username;

	@Field("password")
	private String password;

	@Field("adminEmail")
	private String adminEmail;

	@Field("adminContactNumber")
	private String adminContactNumber;

	@Field("adminProfilePicBase64")
	private String adminProfilePicBase64;

	@Field("adminProfilePicOriginalName")
	private String adminProfilePicOriginalName;

	@Field("adminProfilePicContentType")
	private String adminProfilePicContentType;

	@Field("adminProfilePicSize")
	private Long adminProfilePicSize;

	@Field("schoolName")
	private String schoolName;

	@Field("schoolRegNumber")
	private String schoolRegNumber;

	@Field("schoolType")
	private String schoolType;

	@Field("schoolLandline")
	private String schoolLandline;

	@Field("schoolContactNumber")
	private String schoolContactNumber;

	@Field("schoolBuildingNumber")
	private String schoolBuildingNumber;

	@Field("schoolStreet")
	private String schoolStreet;

	@Field("schoolPincode")
	private String schoolPincode;

	@Field("schoolCountry")
	private String schoolCountry;

	@Field("schoolState")
	private String schoolState;

	@Field("schoolDistrict")
	private String schoolDistrict;

	@Field("schoolCityOrMandal")
	private String schoolCityOrMandal;

	// Base64 logo fields
	@Field("schoolLogoBase64")
	private String schoolLogoBase64;

	@Field("schoolLogoOriginalName")
	private String schoolLogoOriginalName;

	@Field("schoolLogoContentType")
	private String schoolLogoContentType;

	@Field("schoolLogoSize")
	private Long schoolLogoSize;

	@Field("schoolActivestatus")
	private Boolean schoolActiveStatus;

	@Field("dateofCreation")
	private LocalDateTime dateOfCreation;

	@Field("dateofModification")
	private LocalDateTime dateOfModification;

	// ✅ ADD THIS FIELD
	@Field("roles")
	private List<String> roles;
}
