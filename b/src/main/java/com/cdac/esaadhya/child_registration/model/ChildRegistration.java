package com.cdac.esaadhya.child_registration.model;

import java.time.LocalDateTime;

import org.bson.types.ObjectId;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Document(collection = "t_child_registration")
@Data // Generates getters, setters, toString, equals, hashCode
@NoArgsConstructor // Default constructor
@AllArgsConstructor // All args constructor
@Builder // For builder pattern usage
public class ChildRegistration {

	@Id
	private String id;

	private ObjectId registeredBy;
	private ObjectId schoolId;

	private String fullname;
	private String username;
	private String password;
	private String gender;
	private String dateOfBirth;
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
	
	private String currentClass;
	private String group;
	private String section;
	
	private String academicYear;
	private String parentId;
	private LocalDateTime lastmodifiedDate;
	private String lastmodifiedBy;

	private byte[] childPicture;
	private String pictureContentType;
	private String pictureFileName;
	private Long pictureSize;

	// Optional: set default values with Lombok's @Builder.Default
	@Builder.Default
	private LocalDateTime createdDate = LocalDateTime.now();
}
