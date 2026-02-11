package com.cdac.esaadhya.ChildCaseRecord.validation;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;
import java.lang.annotation.*;

@Documented
@Constraint(validatedBy = MedicalConditionalValidator.class)
@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
public @interface MedicalConditionalValidation {

    String message() default "Invalid medical developmental data";

    Class<?>[] groups() default {};

    Class<? extends Payload>[] payload() default {};
}
