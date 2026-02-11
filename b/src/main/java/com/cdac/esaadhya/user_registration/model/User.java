package com.cdac.esaadhya.user_registration.model;

import java.time.LocalDateTime;
import java.util.List;

import org.bson.types.ObjectId;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "t_user")
public class User {
	@Id
	private String id;

	// Personal Information
	@Field("full_name")
	private String fullName;

	@Field("username")
	private String username;

	@Field("password")
	private String password;

	@Field("gender")
	private String gender;

	@Field("date_of_birth")
	private String dateOfBirth;

	@Field("roles")
	private List<String> roles; // Multiple roles from m_roles collection

	@Field("occupation")
	private String occupation;

	@Field("email")
	private String email;

	@Field("contact_number")
	private String contactNumber;

	// School Information
	@Field("school_id")
	private ObjectId schoolId; // MongoDB ObjectId reference to t_school_registration

	@Field("school_selected")
	private String schoolSelected;

	@Field("school_reg_number")
	private String schoolRegNumber;

	@Field("school_passcode")
	private String schoolPasscode;

	// Address Information
	@Field("country")
	private String country;

	@Field("state")
	private String state;

	@Field("district")
	private String district;

	@Field("belonging")
	private String belonging;

	@Field("city_or_mandal")
	private String cityOrMandal;

	@Field("street")
	private String street;

	@Field("house_number")
	private String houseNumber;

	@Field("address")
	private String address;

	// Signature (Base64 encoded image)
	@Field("signature_base64")
	private String signatureBase64;

	@Field("signature_filename")
	private String signatureFilename;

	@Field("signature_file_size")
	private Long signatureFileSize;

	// ✅ ADD Profile Picture Fields (Optional)
	@Field("profile_pic_base64")
	private String profilePicBase64;

	@Field("profile_pic_filename")
	private String profilePicFilename;

	@Field("profile_pic_content_type")
	private String profilePicContentType;

	@Field("profile_pic_file_size")
	private Long profilePicFileSize;

	// System Information
	@Field("registration_date")
	private LocalDateTime registrationDate;

	@Field("user_active_status")
	private Boolean userActiveStatus;

	// Constructor with default values - UPDATED: userActiveStatus = false
	public User(String fullName, String username, String email) {
		this.fullName = fullName;
		this.username = username;
		this.email = email;
		this.registrationDate = LocalDateTime.now();
		this.userActiveStatus = false; // ✅ CHANGED: Default to false
	}
}
