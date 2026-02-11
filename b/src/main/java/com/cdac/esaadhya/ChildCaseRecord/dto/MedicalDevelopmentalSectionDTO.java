package com.cdac.esaadhya.ChildCaseRecord.dto;

import java.util.List;

import com.cdac.esaadhya.ChildCaseRecord.validation.MedicalConditionalValidation;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Data;

@Data
@MedicalConditionalValidation   // custom rule handler
public class MedicalDevelopmentalSectionDTO {

    // ===== Pre-Conceptional =====
    @NotBlank(message = "Chromosomal aberrations is required")
    private String chromosomalAberrations;

    private String chromosomalAberrationsDesc;

    @NotBlank(message = "Genetic aberrations is required")
    private String geneticAberrations;

    private String geneticAberrationsDesc;

    @NotBlank(message = "Consanguinity is required")
    private String consanguinity;

    private String consanguinityDesc;

    @NotBlank(message = "Rh incompatibility is required")
    private String rhIncompatibility;

    private String rhIncompatibilityDesc;

    // ===== Prenatal =====
    @NotBlank(message = "Pregnancy type is required")
    private String pregnancyType;

    private String pregnancyPlannedDetails;

    @Pattern(
        regexp = "^\\d+(\\.\\d+)?\\s*(months?|years?|yrs?|m|y)?$",
        message = "Invalid age format (e.g., 28 years, 18 months)"
    )
    private String ageAtConception;

    @NotBlank(message = "Attempted abortion is required")
    private String attemptedAbortion;

    @NotBlank(message = "Threatened abortion is required")
    private String threatenedAbortion;

    @NotBlank(message = "Antenatal checkups is required")
    private String antenatalCheckups;

    @NotBlank(message = "Nutrition during pregnancy is required")
    private String nutritionDuringPregnancy;

    private String hypertension;
    private String diabetes;
    private String psychologicalTrauma;

    private String prenatalJaundice;

    private String fetalMovements;

    private String fetalMovementsRemarks;

    private String prenatalAccidents;

    private String amnioticFluid;

    private String prenatalInfections;

    private List<String> prenatalInfectionTypes;

    private String irradiationExposure;
    private String bleedingLatePregnancy;
    private String nicotineExposure;
    private String alcoholExposure;
    private String harmfulMedication;

    // ===== Pedigree =====
    private String pedigreeChart;
    private String pedigreeChartName;
    private String pedigreeChartType;
    private Long pedigreeChartSize;

    // ===== Medical Health =====
    private String physicaldeformity;
    private String physicaldeformityRemarks;

    private String sensoryimpairments;
    private String sensoryimpairmentsRemarks;

    private String fits;
    private String fitsRemarks;
}
