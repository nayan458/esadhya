// AssessmentUpdateRequest.java
package com.cdac.esaadhya.basicmr.dto;

import java.util.Map;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AssessmentUpdateRequest {

	@NotBlank(message = "Child ID is required")
	private String childId;

	@NotBlank(message = "Assessment type is required")
	private String assessmentType; // baseline, first, second, third

	@NotBlank(message = "Domain is required")
	private String domain; // motor, adl, partB_violentDestructive, etc.

	@NotNull(message = "Scores are required")
	private Map<String, Integer> scores; // itemId -> score mapping
}
