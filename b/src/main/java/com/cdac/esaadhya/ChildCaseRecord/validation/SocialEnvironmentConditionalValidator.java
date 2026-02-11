package com.cdac.esaadhya.ChildCaseRecord.validation;

import com.cdac.esaadhya.ChildCaseRecord.dto.SocialEnvironmentSectionDTO;
import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public class SocialEnvironmentConditionalValidator
        implements ConstraintValidator<SocialEnvironmentConditionalValidation, SocialEnvironmentSectionDTO> {

    @Override
    public boolean isValid(SocialEnvironmentSectionDTO dto,
                           ConstraintValidatorContext ctx) {

        if (dto == null) return true;

        // Others → specify
        if ("Others".equalsIgnoreCase(dto.getTypeOfFamily()) &&
            isBlank(dto.getTypeOfFamilyOthers()))
            return err(ctx, "typeOfFamilyOthers", "Please specify family type");

        // Yes → remarks pattern for family history block
        if ("Yes".equalsIgnoreCase(dto.getFamilyHistoryDelayDisability())) {

            requireRemarks(ctx, dto.getFamilyAutism(), dto.getFamilyAutismRemarks(), "familyAutismRemarks");
            requireRemarks(ctx, dto.getFamilyHearingProblems(), dto.getFamilyHearingProblemsRemarks(), "familyHearingProblemsRemarks");
            requireRemarks(ctx, dto.getFamilyLearningDisabilities(), dto.getFamilyLearningDisabilitiesRemarks(), "familyLearningDisabilitiesRemarks");
            requireRemarks(ctx, dto.getFamilyLocomotorProblems(), dto.getFamilyLocomotorProblemsRemarks(), "familyLocomotorProblemsRemarks");
            requireRemarks(ctx, dto.getFamilyIntellectualDisability(), dto.getFamilyIntellectualDisabilityRemarks(), "familyIntellectualDisabilityRemarks");
            requireRemarks(ctx, dto.getFamilyMentalIllness(), dto.getFamilyMentalIllnessRemarks(), "familyMentalIllnessRemarks");
            requireRemarks(ctx, dto.getFamilySeizures(), dto.getFamilySeizuresRemarks(), "familySeizuresRemarks");
            requireRemarks(ctx, dto.getFamilySpeechProblems(), dto.getFamilySpeechProblemsRemarks(), "familySpeechProblemsRemarks");
            requireRemarks(ctx, dto.getFamilyVisualProblems(), dto.getFamilyVisualProblemsRemarks(), "familyVisualProblemsRemarks");
        }

        // School conditional logic
        if ("Applicable".equalsIgnoreCase(dto.getEducationalHistory())) {

            if (isBlank(dto.getAgeOfAdmission()))
                return err(ctx, "ageOfAdmission", "Age of admission is required");

            if (isBlank(dto.getTypeOfSchooling()))
                return err(ctx, "typeOfSchooling", "Type of schooling is required");

            if (isBlank(dto.getDiscontinuedSchooling()))
                return err(ctx, "discontinuedSchooling", "Discontinued schooling is required");

            if ("Yes".equalsIgnoreCase(dto.getDiscontinuedSchooling()) &&
                isBlank(dto.getReasonDiscontinuing()))
                return err(ctx, "reasonDiscontinuing", "Reason is required");
        }

        // Menstrual conditional
        if ("Applicable".equalsIgnoreCase(dto.getMenstrualHistoryApplicable())) {

            if (isBlank(dto.getAttainedMenarche()))
                return err(ctx, "attainedMenarche", "Required");

            if ("Yes".equalsIgnoreCase(dto.getAttainedMenarche())) {

                if (isBlank(dto.getAgeOfMenarche()))
                    return err(ctx, "ageOfMenarche", "Age is required");

                if (isBlank(dto.getPeriodicity()))
                    return err(ctx, "periodicity", "Periodicity required");
            }
        }

        // Vocational conditional
        if ("Applicable".equalsIgnoreCase(dto.getOccupationalHistoryClient())) {

            if (isBlank(dto.getVocationalTraining()))
                return err(ctx, "vocationalTraining", "Vocational training required");

            if (isBlank(dto.getEmploymentStatus()))
                return err(ctx, "employmentStatus", "Employment status required");
        }

        return true;
    }

    private void requireRemarks(ConstraintValidatorContext ctx, String flag, String remarks, String field) {
        if ("Yes".equalsIgnoreCase(flag) && isBlank(remarks)) {
            err(ctx, field, "Please specify details");
        }
    }

    private boolean isBlank(String v) {
        return v == null || v.trim().isEmpty();
    }

    private boolean err(ConstraintValidatorContext ctx, String field, String msg) {
        ctx.disableDefaultConstraintViolation();
        ctx.buildConstraintViolationWithTemplate(msg)
           .addPropertyNode(field)
           .addConstraintViolation();
        return false;
    }
}
