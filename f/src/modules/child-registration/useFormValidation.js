import { useState } from 'react';
import dayjs from 'dayjs';

export const useFormValidation = () => {
    const [errors, setErrors] = useState({});

    const validateField = (name, value, formData = {}) => {
        let errorMessage = '';

        switch (name) {
            case 'studentFullName':
                if (!value?.trim()) {
                    errorMessage = 'Student full name is required';
                } else if (value.trim().length < 3) {
                    errorMessage = 'Name must be at least 3 characters';
                } else if (!/^[a-zA-Z\s]+$/.test(value)) {
                    errorMessage = 'Name should contain only letters';
                }
                break;

            case 'userName':
                if (!value?.trim()) {
                    errorMessage = 'Username is required';
                } else if (value.trim().length < 5) {
                    errorMessage = 'Username must be at least 5 characters';
                } else if (!/^[a-zA-Z0-9_]+$/.test(value)) {
                    errorMessage = 'Username should contain only letters, numbers, and underscores';
                }
                break;

            case 'password':
                if (!value) {
                    errorMessage = 'Password is required';
                } else if (value.length < 8) {
                    errorMessage = 'Password must be at least 8 characters';
                } else if (!/(?=.*[a-z])/.test(value)) {
                    errorMessage = 'Password must contain at least one lowercase letter';
                } else if (!/(?=.*[A-Z])/.test(value)) {
                    errorMessage = 'Password must contain at least one uppercase letter';
                } else if (!/(?=.*\d)/.test(value)) {
                    errorMessage = 'Password must contain at least one number';
                } else if (!/(?=.*[!@#$%^&*])/.test(value)) {
                    errorMessage = 'Password must contain at least one special character (!@#$%^&*)';
                }
                break;

            case 'confirmPassword':
                if (!value) {
                    errorMessage = 'Please confirm your password';
                } else if (value !== formData.password) {
                    errorMessage = 'Passwords do not match';
                }
                break;

            case 'email':
                if (!value?.trim()) {
                    errorMessage = 'Email is required';
                } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
                    errorMessage = 'Invalid email address';
                }
                break;

            case 'contactNumber':
                if (!value?.trim()) {
                    errorMessage = 'Contact number is required';
                } else if (!/^\d{10}$/.test(value.replace(/\D/g, ''))) {
                    errorMessage = 'Contact number must be 10 digits';
                }
                break;

            case 'gender':
                if (!value) {
                    errorMessage = 'Gender is required';
                }
                break;

            case 'dob':
                if (!value) {
                    errorMessage = 'Date of birth is required';
                } else {
                    const today = dayjs();
                    const age = today.diff(value, 'year');
                    if (age < 5) {
                        errorMessage = 'Minimum age should be 5 years';
                    } else if (age > 100) {
                        errorMessage = 'Please enter a valid date of birth';
                    }
                }
                break;

            // case 'studentRegistrationNumber':
            //     if (!value?.trim()) {
            //         errorMessage = 'Student registration number is required';
            //     } else if (!/^[a-zA-Z0-9-]+$/.test(value)) {
            //         errorMessage = 'Registration number should contain only letters, numbers, and hyphens';
            //     }
            //     break;
            case 'studentRegistrationNumber':
                if (!value?.trim()) {
                    errorMessage = 'Student registration number is required';
                } else if (!/^[A-Za-z0-9\/\-|]+$/.test(value)) {
                    errorMessage = 'Only letters, numbers, /, -, | are allowed';
                }
                break;

            case 'country':
                if (!value?.trim()) {
                    errorMessage = 'Country is required';
                }
                break;

            case 'state':
                if (!value?.trim()) {
                    errorMessage = 'State is required';
                }
                break;

            case 'district':
                if (!value?.trim()) {
                    errorMessage = 'District is required';
                }
                break;

            case 'houseNo':
                if (!value?.trim()) {
                    errorMessage = 'House number is required';
                }
                break;

            case 'street':
                if (!value?.trim()) {
                    errorMessage = 'Street is required';
                }
                break;

            case 'belonging':
                if (!value?.trim()) {
                    errorMessage = 'Belonging (City/Mandal) is required';
                }
                break;

            case 'cityOrMandal':
                if (!value?.trim()) {
                    errorMessage = formData.belonging === 'City'
                        ? 'City name is required'
                        : 'Mandal name is required';
                }
                break;

            case 'currentClass':
                if (!value?.trim()) {
                    errorMessage = 'Class is required';
                }
                break;

            case 'group':
                if (!value?.trim()) {
                    errorMessage = 'Group is required';
                }
                break;

            case 'section':
                if (!value?.trim()) {
                    errorMessage = 'Section is required';
                }
                break;

            case 'academicYear':
                // ✅ MAKE ACADEMIC YEAR MANDATORY
                if (!value?.trim()) {
                    errorMessage = 'Academic year is required';
                }
                break;

            case 'parentId':
                // Optional field - no validation
                break;

            case 'schoolLogo':
                // File validation handled separately
                break;

            default:
                break;
        }

        return errorMessage;
    };

    const validateForm = (formData, fieldsToValidate) => {
        const newErrors = {};
        let isValid = true;

        fieldsToValidate.forEach(fieldName => {
            // Skip verification flags
            if (['emailVerified', 'phoneVerified'].includes(fieldName)) {
                return;
            }

            const value = formData[fieldName];
            const errorMessage = validateField(fieldName, value, formData);

            if (errorMessage) {
                newErrors[fieldName] = errorMessage;
                isValid = false;
            }
        });

        // Optional: Validate schoolLogo if included
        if (fieldsToValidate.includes('schoolLogo') && !formData.schoolLogo) {
            newErrors.schoolLogo = 'Child picture is required';
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    // ✅ NEW: Get user-friendly error summary
    const getErrorSummary = () => {
        const errorFields = Object.entries(errors)
            .filter(([_, message]) => message) // Only fields with errors
            .map(([field, message]) => {
                // Convert field names to readable labels
                const fieldLabels = {
                    studentFullName: 'Student Full Name',
                    userName: 'Username',
                    password: 'Password',
                    confirmPassword: 'Confirm Password',
                    email: 'Email',
                    contactNumber: 'Contact Number',
                    gender: 'Gender',
                    dob: 'Date of Birth',
                    studentRegistrationNumber: 'Registration Number',
                    country: 'Country',
                    state: 'State',
                    district: 'District',
                    houseNo: 'House Number',
                    street: 'Street',
                    belonging: 'Belonging',
                    cityOrMandal: 'City/Mandal',
                    currentClass: 'Class',
                    group: 'Group',
                    section: 'Section',
                    academicYear: 'Academic Year',
                    schoolLogo: 'Child Picture'
                };

                const label = fieldLabels[field] || field;
                return `${label}: ${message}`;
            });

        return errorFields;
    };

    const setFieldError = (fieldName, errorMessage) => {
        setErrors(prev => ({
            ...prev,
            [fieldName]: errorMessage
        }));
    };

    const clearErrors = () => {
        setErrors({});
    };

    return {
        errors,
        validateField,
        validateForm,
        setFieldError,
        clearErrors,
        setErrors,
        getErrorSummary // ✅ Export new function
    };
};
