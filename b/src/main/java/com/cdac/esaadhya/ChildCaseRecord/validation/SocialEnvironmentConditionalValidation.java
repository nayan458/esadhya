package com.cdac.esaadhya.ChildCaseRecord.validation;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;
import java.lang.annotation.*;

@Documented
@Constraint(validatedBy = SocialEnvironmentConditionalValidator.class)
@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
public @interface SocialEnvironmentConditionalValidation {

    String message() default "Invalid social environment data";

    Class<?>[] groups() default {};

    Class<? extends Payload>[] payload() default {};
}
