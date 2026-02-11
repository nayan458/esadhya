package com.cdac.esaadhya.superadmin.dto;

import java.time.LocalDateTime;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class SchoolResponseDto {

	private String id; // MongoDB ObjectId

	// ========== ADMIN FIELDS ==========

	@JsonProperty("adminName")
	private String adminName;

	@JsonProperty("adminEmail")
	private String adminEmail;

	@JsonProperty("adminContactNumber")
	private String adminContactNumber;

	@JsonProperty("adminProfilePic")
	private AdminProfilePicDto adminProfilePic;

	// ========== SCHOOL FIELDS ==========

	@JsonProperty("schoolName")
	private String schoolName;

	@JsonProperty("schoolRegNumber")
	private String schoolRegNumber;

	@JsonProperty("schoolType")
	private String schoolType;

	@JsonProperty("schoolLandline")
	private String schoolLandline;

	@JsonProperty("schoolContactNumber")
	private String schoolContactNumber;

	@JsonProperty("schoolAddress")
	private SchoolAddressDto schoolAddress;

	@JsonProperty("schoolLogo")
	private SchoolLogoDto schoolLogo;

	// ========== STATUS AND METADATA FIELDS ==========

	@JsonProperty("schoolActivestatus")
	private Boolean schoolActivestatus;

	@JsonProperty("dateofCreation")
	private LocalDateTime dateofCreation;

	@JsonProperty("dateofModification")
	private LocalDateTime dateofModification;

	@JsonProperty("roles")
	private List<String> roles;

	// ========== NESTED CLASSES ==========

	@Data
	@Builder
	@NoArgsConstructor
	@AllArgsConstructor
	public static class AdminProfilePicDto {
		private String originalName;
		private String contentType;
		private Long size;
		private String base64Data;
	}

	@Data
	@Builder
	@NoArgsConstructor
	@AllArgsConstructor
	public static class SchoolAddressDto {
		private String buildingNumber;
		private String street;
		private String pincode;
		private String country;
		private String state;
		private String district;
		private String cityOrMandal;
	}

	@Data
	@Builder
	@NoArgsConstructor
	@AllArgsConstructor
	public static class SchoolLogoDto {
		private String originalName;
		private String contentType;
		private Long size;
		private String base64Data;
	}
}
