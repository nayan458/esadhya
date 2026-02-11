package com.cdac.esaadhya.ChildCaseRecord.dto;

import com.cdac.esaadhya.ChildCaseRecord.validation.RequiredIfOther;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@RequiredIfOther
@Data
public class IdentificationSectionDTO {

	@NotBlank(message = "Assessment date is required")
	private String assessmentdate;

	@NotBlank(message = "Informant is required")
	@Size(max = 100, message = "Informant must not exceed 100 characters")
	private String informant;

	@NotBlank(message = "Education is required")
	@Size(max = 100, message = "Education must not exceed 100 characters")
	private String education;

	@NotBlank(message = "Referred by is required")
	@Size(max = 100, message = "Referred by must not exceed 100 characters")
	private String refBy;

	@NotBlank(message = "Occupation is required")
	@Size(max = 100, message = "Occupation must not exceed 100 characters")
	private String occupation;

	@NotBlank(message = "Language spoken is required")
	@Size(max = 50, message = "Language must not exceed 50 characters")
	private String languagespoken;

	@Size(max = 100, message = "Other language must not exceed 100 characters")
	private String otherlanguagespoken;
}
