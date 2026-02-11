// com.cdac.esaadhya.speech.dto.SpeechAssessmentRequestDTO.java

package com.cdac.esaadhya.speech.dto;

import lombok.Data;
import com.cdac.esaadhya.speech.model.SpeechAssessment.*;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;

@Data
public class SpeechAssessmentRequestDTO {

    @NotBlank(message = "Child ID is required")
    private String childId;

    @NotBlank(message = "Child registration number is required")
    private String childRegNumber;

    @NotBlank(message = "Assessor name is required")
    private String assessorName;

    @NotBlank(message = "Assessor ID is required")
    private String assessorId;

    private LocalDateTime assessmentDate;

    // Primary Complaints Section
    private String complaints;
    
    private String significantHistory;
    
    private String treatmentHistory;

    // Language Input Section
    @Valid
    private LanguageInput languageInput;

    // Speech Mechanism Section
    @Valid
    private SpeechMechanism speechMechanism;

    // Hearing Assessment Section
    @Valid
    private HearingAssessment hearingAssessment;

    // Developmental Milestones Section
    @Valid
    private DevelopmentalMilestones developmentalMilestones;

    // Speech Characteristics Section
    @Valid
    private SpeechCharacteristics speechCharacteristics;

    // Language Assessment Section
    @Valid
    private LanguageAssessment languageAssessment;

    // Play Development Section
    @Valid
    private PlayDevelopment playDevelopment;

    // Clinical Impression & Intervention Plan
    private String clinicalImpression;
    
    private String interventionPlan;
}
