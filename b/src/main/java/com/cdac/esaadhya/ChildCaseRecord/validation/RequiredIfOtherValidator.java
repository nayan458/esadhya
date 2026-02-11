package com.cdac.esaadhya.ChildCaseRecord.validation;

import com.cdac.esaadhya.ChildCaseRecord.dto.IdentificationSectionDTO;
import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public class RequiredIfOtherValidator implements ConstraintValidator<RequiredIfOther, IdentificationSectionDTO> {

	@Override
	public boolean isValid(IdentificationSectionDTO dto, ConstraintValidatorContext context) {

		if (dto == null)
			return true;

		if (dto.getLanguagespoken() != null && "Other".equalsIgnoreCase(dto.getLanguagespoken())) {

			if (dto.getOtherlanguagespoken() == null || dto.getOtherlanguagespoken().trim().isEmpty()) {

				context.disableDefaultConstraintViolation();
				context.buildConstraintViolationWithTemplate("Please specify other language")
						.addPropertyNode("otherlanguagespoken").addConstraintViolation();

				return false;
			}
		}

		return true;
	}
}
