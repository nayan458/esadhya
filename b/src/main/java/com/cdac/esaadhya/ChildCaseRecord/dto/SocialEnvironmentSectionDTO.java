package com.cdac.esaadhya.ChildCaseRecord.dto;

import com.cdac.esaadhya.ChildCaseRecord.validation.SocialEnvironmentConditionalValidation;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
@SocialEnvironmentConditionalValidation
public class SocialEnvironmentSectionDTO {

	// ===== Family History =====
	@NotBlank(message = "Type of family is required")
	private String typeOfFamily;

	@Size(min = 3, max = 50)
	private String typeOfFamilyOthers;

	@NotBlank(message = "Family history of delay/disability is required")
	private String familyHistoryDelayDisability;

	@Size(max = 500)
	private String familyHistoryDelayDisabilityRemarks;

	@NotBlank(message = "Autism history is required")
	private String familyAutism;

	@Size(max = 300)
	private String familyAutismRemarks;

	@NotBlank(message = "Hearing problems history is required")
	private String familyHearingProblems;

	@Size(max = 300)
	private String familyHearingProblemsRemarks;

	@NotBlank(message = "Learning disabilities history is required")
	private String familyLearningDisabilities;

	@Size(max = 300)
	private String familyLearningDisabilitiesRemarks;

	@NotBlank(message = "Locomotor problems history is required")
	private String familyLocomotorProblems;

	@Size(max = 300)
	private String familyLocomotorProblemsRemarks;

	@NotBlank(message = "Intellectual disability history is required")
	private String familyIntellectualDisability;

	@Size(max = 300)
	private String familyIntellectualDisabilityRemarks;

	@NotBlank(message = "Mental illness history is required")
	private String familyMentalIllness;

	@Size(max = 300)
	private String familyMentalIllnessRemarks;

	@NotBlank(message = "Seizures history is required")
	private String familySeizures;

	@Size(max = 300)
	private String familySeizuresRemarks;

	@NotBlank(message = "Speech problems history is required")
	private String familySpeechProblems;

	@Size(max = 300)
	private String familySpeechProblemsRemarks;

	@NotBlank(message = "Visual problems history is required")
	private String familyVisualProblems;

	@Size(max = 300)
	private String familyVisualProblemsRemarks;

	@NotBlank(message = "Genogram availability is required")
	private String genogram;

	@Size(max = 200)
	private String genogramRemarks;

	@NotBlank(message = "Family consanguinity is required")
	private String familyConsanguinity;

	@Size(max = 200)
	private String familyConsanguinityRemarks;

	// ===== Home & Environment =====
	@NotBlank
	private String familyInvolvementPersonalNeeds;
	@NotBlank
	private String familyInvolvementEducation;
	@NotBlank
	private String familyInvolvementPlayLeisure;

	@NotBlank
	private String neighborhoodVisitsToFamily;
	@NotBlank
	private String familyVisitsOutside;

	@NotBlank
	private String extendedFamilySupport;

	@NotBlank
	private String negativeNeighborhoodIssues;

	@Size(max = 400)
	private String negativeNeighborhoodIssuesRemarks;

	@NotBlank
	private String positiveNeighborhoodIssues;

	@Size(max = 400)
	private String positiveNeighborhoodIssuesRemarks;

	// ===== School History =====
	@NotBlank
	private String educationalHistory;

	@Pattern(regexp = "^\\d+(\\.\\d{1})?$", message = "Enter valid age (e.g., 5 or 5.5)")
	private String ageOfAdmission;

	private String typeOfSchooling;

	private String discontinuedSchooling;

	private String reasonDiscontinuing;

	@Size(max = 1000)
	private String teacherReport;

	private String overallAcademicPerformance;

	// ===== Play History =====
	@NotBlank
	private String playBehaviour;
	@NotBlank
	private String observesOthersPlaying;
	@NotBlank
	private String involvementInPlay;

	// ===== Menstrual History =====
	@NotBlank
	private String menstrualHistoryApplicable;

	private String attainedMenarche;

	@Pattern(regexp = "^\\d+(\\.\\d{1})?$", message = "Enter valid age (e.g., 12 or 12.5)")
	private String ageOfMenarche;

	@Size(min = 3, max = 100)
	private String periodicity;

	@Size(max = 500)
	private String menstrualSignificantDetails;

	// ===== Vocational History =====
	@NotBlank
	private String occupationalHistoryClient;

	private String vocationalTraining;

	private String employmentStatus;
}
