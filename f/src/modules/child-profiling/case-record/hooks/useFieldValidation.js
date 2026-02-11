// src/hooks/useFieldValidation.js
import { useState, useCallback } from 'react';
import { validateField, validateAgeField, validateTextLength } from '../validation/caseRecordValidation';

export const useFieldValidation = () => {
    const [fieldErrors, setFieldErrors] = useState({});

    const validateSingleField = useCallback((fieldName, value, validationRules = {}) => {
        let error = null;

        // Apply validation rules in order
        if (validationRules.required && (!value || value.toString().trim() === '')) {
            error = validationRules.requiredMessage || 'This field is required';
        } else if (value && value.toString().trim() !== '') {
            // Type-specific validation
            if (validationRules.type === 'name') {
                error = validateField('name', value);
            } else if (validationRules.type === 'age') {
                error = validateAgeField(value);
            } else if (validationRules.type === 'date') {
                error = validateField('date', value);
            } else if (validationRules.type === 'number') {
                error = validateField('number', value);
            } else if (validationRules.type === 'email') {
                error = validateField('email', value);
            } else if (validationRules.type === 'phone') {
                error = validateField('phone', value);
            } else if (validationRules.type === 'pincode') {
                error = validateField('pincode', value);
            }

            // Length validation
            if (!error && (validationRules.minLength || validationRules.maxLength)) {
                error = validateTextLength(
                    value.toString(),
                    validationRules.minLength,
                    validationRules.maxLength
                );
            }

            // Pattern validation
            if (!error && validationRules.pattern) {
                const regex = new RegExp(validationRules.pattern);
                if (!regex.test(value.toString())) {
                    error = validationRules.patternMessage || 'Invalid format';
                }
            }

            // Custom validation function
            if (!error && validationRules.custom) {
                error = validationRules.custom(value);
            }
        }

        setFieldErrors(prev => ({
            ...prev,
            [fieldName]: error
        }));

        return error;
    }, []);

    const clearFieldError = useCallback((fieldName) => {
        setFieldErrors(prev => {
            const newErrors = { ...prev };
            delete newErrors[fieldName];
            return newErrors;
        });
    }, []);

    const clearAllErrors = useCallback(() => {
        setFieldErrors({});
    }, []);

    const hasErrors = useCallback(() => {
        return Object.values(fieldErrors).some(error => error !== null);
    }, [fieldErrors]);

    const getErrorCount = useCallback(() => {
        return Object.values(fieldErrors).filter(error => error !== null).length;
    }, [fieldErrors]);

    return {
        fieldErrors,
        validateSingleField,
        clearFieldError,
        clearAllErrors,
        hasErrors,
        getErrorCount,
    };
};

// Helper component for displaying field errors
export const FieldError = ({ error, show = true }) => {
    if (!error || !show) return null;

    return (
        <Typography
            variant="caption"
            sx={{
                color: '#f44336',
                fontSize: '0.75rem',
                mt: 0.5,
                display: 'block',
            }}
        >
            {error}
        </Typography>
    );
};