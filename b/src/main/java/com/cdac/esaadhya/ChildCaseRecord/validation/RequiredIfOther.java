package com.cdac.esaadhya.ChildCaseRecord.validation;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;

import java.lang.annotation.*;

@Documented
@Constraint(validatedBy = RequiredIfOtherValidator.class)
@Target({ ElementType.TYPE })
@Retention(RetentionPolicy.RUNTIME)
public @interface RequiredIfOther {

    String message() default "Other field must be specified";

    Class<?>[] groups() default {};

    Class<? extends Payload>[] payload() default {};
}
