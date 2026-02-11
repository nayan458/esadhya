package com.cdac.esaadhya.child_registration.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ChildData {

	private String id;
	private String registrationNo;
	private String email;
	private String fullname;
	private String username;
	private String gender;
	private String dateOfBirth;

	private String registeredBy;
	private String schoolId;

	private String currentClass;
	private String group;
	private String section;
}
