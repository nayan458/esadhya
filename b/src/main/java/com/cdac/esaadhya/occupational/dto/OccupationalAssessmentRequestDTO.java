// com.cdac.esaadhya.occupational.dto.OccupationalAssessmentRequestDTO.java

package com.cdac.esaadhya.occupational.dto;

import lombok.Data;
import com.cdac.esaadhya.occupational.model.OccupationalAssessment.*;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;

@Data
public class OccupationalAssessmentRequestDTO {

	@NotBlank(message = "Child ID is required")
	private String childId;

	@NotBlank(message = "Child registration number is required")
	private String childRegNumber;

	// ✅ Add these fields
	@NotBlank(message = "Assessor name is required")
	private String assessorName;

	@NotBlank(message = "Assessor ID is required")
	private String assessorId;

	private LocalDateTime assessmentDate;

	// Medical History is now mandatory
	@NotNull(message = "Medical history is required")
	@Valid
	private MedicalHistory medicalHistory;

	// All evaluations are now mandatory
	@NotNull(message = "Reflex evaluation is required")
	@Valid
	private ReflexEvaluation reflexEvaluation;

	@NotNull(message = "Motor evaluation is required")
	@Valid
	private MotorEvaluation motorEvaluation;

	@NotNull(message = "Sensory evaluation is required")
	@Valid
	private SensoryEvaluation sensoryEvaluation;

	@NotNull(message = "Functional evaluation is required")
	@Valid
	private FunctionalEvaluation functionalEvaluation;

	@NotNull(message = "Oro-motor evaluation is required")
	@Valid
	private OroMotorEvaluation oroMotorEvaluation;

	@NotNull(message = "Cognitive perceptual evaluation is required")
	@Valid
	private CognitivePerceptualEvaluation cognitivePerceptualEvaluation;

	@NotNull(message = "ADL evaluation is required")
	@Valid
	private AdlEvaluation adlEvaluation;

	@NotNull(message = "Play evaluation is required")
	@Valid
	private PlayEvaluation playEvaluation;

	@NotBlank(message = "Summary is required")
	private String summary;

	@NotBlank(message = "Provisional diagnosis is required")
	private String provisionalDiagnosis;

	@NotBlank(message = "Management plan is required")
	private String managementPlan;
}
