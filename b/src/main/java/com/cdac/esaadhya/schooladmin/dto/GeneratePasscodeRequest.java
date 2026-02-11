package com.cdac.esaadhya.schooladmin.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class GeneratePasscodeRequest {

	private String email;

//    private String schoolRegNumber; // Only identifier needed

	private String schoolId;

	private String schoolName;
}
