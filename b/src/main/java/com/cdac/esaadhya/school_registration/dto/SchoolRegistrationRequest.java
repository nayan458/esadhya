package com.cdac.esaadhya.school_registration.dto;

import java.util.List;
import lombok.Data;

@Data
public class SchoolRegistrationRequest {
	private String adminName;
	private String username;
	private String password;
	private String adminEmail;
	private String adminContactNumber;
	
	private String adminProfilePicBase64;
    private String adminProfilePicOriginalName;
    private String adminProfilePicContentType;
    private Long adminProfilePicSize;
    
	private String schoolName;
	private String schoolRegNumber;
	private String schoolType;
	private String schoolLandline;
	private String schoolContactNumber;
	private String schoolBuildingNumber;
	private String schoolStreet;
	private String schoolPincode;
	private String schoolCountry;
	private String schoolState;
	private String schoolDistrict;
	private String schoolCityOrMandal;

	// Base64 logo fields
	private String schoolLogoBase64;
	private String schoolLogoOriginalName;
	private String schoolLogoContentType;
	private Long schoolLogoSize;

	// ✅ ADD THIS (optional, since you hardcode it)
	private List<String> roles;
}
