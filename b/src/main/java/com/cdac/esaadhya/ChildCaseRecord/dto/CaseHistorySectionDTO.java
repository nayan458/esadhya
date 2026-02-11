package com.cdac.esaadhya.ChildCaseRecord.dto;

import java.util.List;

import com.cdac.esaadhya.ChildCaseRecord.validation.CaseHistoryConditionalValidation;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
@CaseHistoryConditionalValidation   // custom rules (like RequiredIfOther)
public class CaseHistorySectionDTO {

    @NotEmpty(message = "Purpose of visit is required")
    private List<String> purposeOfVisit;

    @Size(min = 5, max = 200)
    private String purposeOfVisitOther;

    @NotBlank(message = "Previous consultations field is required")
    private String previousConsultationsTaken;

    private String consultationNature;

    private String consultationName;

    @Size(min = 3, max = 100)
    private String consultationNameOther;

    private String treatmentUndergone;

    private List<String> treatmentType;

    private List<String> therapyType;

    @Size(min = 3, max = 100)
    private String therapyTypeOther;

    @Valid
    private List<PresentingComplaintDTO> presentingComplaintsTable;

    @NotBlank(message = "History of present condition is required")
    @Size(min = 20, max = 5000)
    private String historyOfPresentCondition;
}
