package com.cdac.esaadhya.ChildCaseRecord.validation;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;
import java.lang.annotation.*;

@Documented
@Constraint(validatedBy = CaseHistoryConditionalValidator.class)
@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
public @interface CaseHistoryConditionalValidation {

    String message() default "Invalid case history data";

    Class<?>[] groups() default {};

    Class<? extends Payload>[] payload() default {};
}
