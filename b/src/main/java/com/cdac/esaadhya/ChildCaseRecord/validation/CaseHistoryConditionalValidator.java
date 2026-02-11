package com.cdac.esaadhya.ChildCaseRecord.validation;

import com.cdac.esaadhya.ChildCaseRecord.dto.CaseHistorySectionDTO;
import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public class CaseHistoryConditionalValidator
        implements ConstraintValidator<CaseHistoryConditionalValidation, CaseHistorySectionDTO> {

    @Override
    public boolean isValid(CaseHistorySectionDTO dto,
                           ConstraintValidatorContext context) {

        if (dto == null) return true;

        // Purpose Other
        if (dto.getPurposeOfVisit() != null &&
            dto.getPurposeOfVisit().contains("Others (Specify)") &&
            isBlank(dto.getPurposeOfVisitOther())) {

            addError(context, "purposeOfVisitOther", "Please specify other purpose");
            return false;
        }

        // If previous consultations = Yes
        if ("Yes".equalsIgnoreCase(dto.getPreviousConsultationsTaken())) {

            if (isBlank(dto.getConsultationNature()))
                return error(context, "consultationNature", "Consultation nature is required");

            if (isBlank(dto.getConsultationName()))
                return error(context, "consultationName", "Consultation name is required");

            if ("Others (Specify)".equalsIgnoreCase(dto.getConsultationName()) &&
                isBlank(dto.getConsultationNameOther()))
                return error(context, "consultationNameOther", "Specify other consultation");

            if (isBlank(dto.getTreatmentUndergone()))
                return error(context, "treatmentUndergone", "Treatment undergone is required");
        }

        // If treatment = Yes
        if ("Yes".equalsIgnoreCase(dto.getTreatmentUndergone())) {

            if (dto.getTreatmentType() == null || dto.getTreatmentType().isEmpty())
                return error(context, "treatmentType", "Treatment type is required");

            if (dto.getTreatmentType().contains("Therapeutic")) {

                if (dto.getTherapyType() == null || dto.getTherapyType().isEmpty())
                    return error(context, "therapyType", "Therapy type is required");

                if (dto.getTherapyType().contains("Others (Specify)") &&
                    isBlank(dto.getTherapyTypeOther()))
                    return error(context, "therapyTypeOther", "Specify other therapy type");
            }
        }

        return true;
    }

    private boolean isBlank(String v) {
        return v == null || v.trim().isEmpty();
    }

    private boolean error(ConstraintValidatorContext ctx, String field, String msg) {
        addError(ctx, field, msg);
        return false;
    }

    private void addError(ConstraintValidatorContext ctx, String field, String msg) {
        ctx.disableDefaultConstraintViolation();
        ctx.buildConstraintViolationWithTemplate(msg)
           .addPropertyNode(field)
           .addConstraintViolation();
    }
}
