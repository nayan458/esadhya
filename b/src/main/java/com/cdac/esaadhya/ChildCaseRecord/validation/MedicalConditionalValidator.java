package com.cdac.esaadhya.ChildCaseRecord.validation;

import com.cdac.esaadhya.ChildCaseRecord.dto.MedicalDevelopmentalSectionDTO;
import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public class MedicalConditionalValidator
        implements ConstraintValidator<MedicalConditionalValidation, MedicalDevelopmentalSectionDTO> {

    @Override
    public boolean isValid(MedicalDevelopmentalSectionDTO dto,
                           ConstraintValidatorContext context) {

        if (dto == null) return true;

        // Yes → description required pattern

        if ("Yes".equalsIgnoreCase(dto.getChromosomalAberrations()) &&
            isBlank(dto.getChromosomalAberrationsDesc()))
            return err(context, "chromosomalAberrationsDesc", "Please specify chromosomal aberrations");

        if ("Yes".equalsIgnoreCase(dto.getGeneticAberrations()) &&
            isBlank(dto.getGeneticAberrationsDesc()))
            return err(context, "geneticAberrationsDesc", "Please specify genetic aberrations");

        if ("Yes".equalsIgnoreCase(dto.getConsanguinity()) &&
            isBlank(dto.getConsanguinityDesc()))
            return err(context, "consanguinityDesc", "Please specify relationship");

        if ("Yes".equalsIgnoreCase(dto.getRhIncompatibility()) &&
            isBlank(dto.getRhIncompatibilityDesc()))
            return err(context, "rhIncompatibilityDesc", "Please specify Rh details");

        if ("Planned".equalsIgnoreCase(dto.getPregnancyType()) &&
            isBlank(dto.getPregnancyPlannedDetails()))
            return err(context, "pregnancyPlannedDetails", "Please specify pregnancy details");

        if ("Yes".equalsIgnoreCase(dto.getPhysicaldeformity()) &&
            isBlank(dto.getPhysicaldeformityRemarks()))
            return err(context, "physicaldeformityRemarks", "Please specify deformity details");

        if ("Yes".equalsIgnoreCase(dto.getSensoryimpairments()) &&
            isBlank(dto.getSensoryimpairmentsRemarks()))
            return err(context, "sensoryimpairmentsRemarks", "Please specify impairment details");

        if ("Yes".equalsIgnoreCase(dto.getFits()) &&
            isBlank(dto.getFitsRemarks()))
            return err(context, "fitsRemarks", "Please specify fits details");

        return true;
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
