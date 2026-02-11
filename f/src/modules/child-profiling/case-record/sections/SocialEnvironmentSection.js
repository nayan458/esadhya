import React, { useCallback, useMemo, useState, useEffect, useRef } from 'react';
import {
    Grid,
    TextField,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Box,
    Typography,
    Card,
    CardContent,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Chip,
    IconButton,
    FormHelperText,
} from '@mui/material';
import {
    ExpandMore,
    FamilyRestroom,
    Home,
    School,
    SportsEsports,
    Wc,
    Work,
    Clear as ClearIcon
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';

// Validation utilities
const validateField = (fieldName, value, options = {}) => { 
    if (value === undefined || value === null || value === '') {
        if (options.required) return 'This field is required';
        return null;
    }

    const stringValue = String(value).trim();
    const lowercaseName = fieldName.toLowerCase();

    // Name validation (for names)
    if (lowercaseName.includes('name') && !lowercaseName.includes('filename')) {
        if (!/^[A-Za-z\s\.\-',]+$/.test(stringValue)) {
            return 'Only letters, spaces, dots, hyphens, commas and apostrophes allowed';
        }
        if (stringValue.length < 2) {
            return 'Must be at least 2 characters';
        }
    }

    // Date validation
    if (lowercaseName.includes('date')) {
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
        if (!dateRegex.test(stringValue)) return 'Format: YYYY-MM-DD';
        const date = new Date(stringValue);
        if (isNaN(date.getTime())) return 'Invalid date';
        if (date > new Date()) return 'Date cannot be in future';
    }

    // Age validation (years)
    if (lowercaseName.includes('age')) {
        if (!/^\d+(\.\d+)?$/.test(stringValue)) return 'Must be a number';
        const age = parseFloat(stringValue);
        if (age < 0 || age > 120) return 'Age must be between 0 and 120';
    }

    // Required field validation
    if (options.required && stringValue === '') {
        return 'This field is required';
    }

    // Length validation
    if (options.minLength && stringValue.length < options.minLength) {
        return `Minimum ${options.minLength} characters required`;
    }

    if (options.maxLength && stringValue.length > options.maxLength) {
        return `Maximum ${options.maxLength} characters allowed`;
    }

    // Pattern validation
    if (options.pattern && !new RegExp(options.pattern).test(stringValue)) {
        return options.patternMessage || 'Invalid format';
    }

    // Array validation (for multiple selections)
    if (Array.isArray(value)) {
        if (options.required && value.length === 0) {
            return 'Please select at least one option';
        }
        if (options.minItems && value.length < options.minItems) {
            return `Please select at least ${options.minItems} option(s)`;
        }
        if (options.maxItems && value.length > options.maxItems) {
            return `Please select at most ${options.maxItems} option(s)`;
        }
    }

    return null;
};

// Styled Components
const StyledAccordion = styled(Accordion)(({ theme }) => ({
    borderRadius: '16px !important',
    boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
    border: '1px solid rgba(0,0,0,0.04)',
    marginBottom: theme.spacing(3),
    background: 'linear-gradient(145deg, #ffffff 0%, #fafbfc 100%)',
    overflow: 'hidden',
    '&:before': {
        display: 'none',
    },
    '&.Mui-expanded': {
        margin: `0 0 ${theme.spacing(3)}px 0`,
        boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
    },
    '&:hover': {
        boxShadow: '0 3px 16px rgba(0,0,0,0.06)',
        transform: 'translateY(-1px)',
        transition: 'all 0.3s ease-in-out',
    }
}));

const StyledAccordionSummary = styled(AccordionSummary)(({ theme, bgcolor }) => ({
    borderRadius: '16px 16px 0 0',
    background: `linear-gradient(135deg, ${bgcolor} 0%, ${bgcolor}ee 100%)`,
    color: '#4a5568',
    minHeight: '72px',
    padding: theme.spacing(0, 3),
    position: 'relative',
    overflow: 'hidden',
    '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(45deg, rgba(255,255,255,0.3) 0%, transparent 50%)',
        pointerEvents: 'none',
    },
    '&.Mui-expanded': {
        minHeight: '72px',
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0,
    },
    '& .MuiAccordionSummary-content': {
        margin: '20px 0',
        alignItems: 'center',
        '&.Mui-expanded': {
            margin: '20px 0',
        },
    },
    '& .MuiAccordionSummary-expandIconWrapper': {
        color: '#4a5568',
        '&.Mui-expanded': {
            transform: 'rotate(180deg)',
        },
    },
}));

const ModernCard = styled(Card)(({ theme }) => ({
    background: '#ffffff',
    border: '1px solid rgba(0,0,0,0.05)',
    borderRadius: '12px',
    transition: 'all 0.3s ease-in-out',
    height: '100%',
    '&:hover': {
        boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
        transform: 'translateY(-1px)',
    }
}));

const IconWrapper = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    background: 'rgba(255,255,255,0.4)',
    backdropFilter: 'blur(10px)',
    marginRight: theme.spacing(2),
}));

// Custom debounce hook
const useDebouncedCallback = (callback, delay) => {
    const timeoutRef = useRef(null);
    return useCallback(
        (...args) => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
            timeoutRef.current = setTimeout(() => callback(...args), delay);
        },
        [callback, delay]
    );
};

const SocialEnvironmentSection = ({ formData, updateFormData }) => {
    // Local state for instant UI updates and errors
    const [localValues, setLocalValues] = useState(formData || {});
    const [fieldErrors, setFieldErrors] = useState({});
    const [touchedFields, setTouchedFields] = useState({});

    // Update local state when formData changes from parent
    useEffect(() => {
        setLocalValues(formData || {});
    }, [formData]);

    // Immediate handler - updates local state instantly (no lag)
    const handleChangeImmediate = useCallback((field, value) => {
        setLocalValues(prev => ({
            ...prev,
            [field]: value
        }));
    }, []);

    // Debounced handler - updates parent after 300ms of no typing
    const debouncedUpdate = useDebouncedCallback((field, value) => {
        updateFormData({
            ...formData,
            [field]: value
        });
    }, 300);

    // Mark field as touched
    const handleFieldTouch = useCallback((field) => {
        setTouchedFields(prev => ({
            ...prev,
            [field]: true
        }));
    }, []);

    // Validate a single field
    const validateSingleField = useCallback((field, value, validationRules = {}) => {
        const error = validateField(field, value, validationRules);
        setFieldErrors(prev => ({
            ...prev,
            [field]: error
        }));
        return error;
    }, []);

    // Combined handler for text inputs with immediate validation
    const handleTextChange = useCallback((field, value, validationRules = {}) => {
        handleChangeImmediate(field, value);
        if (touchedFields[field] || validationRules.validateOnChange) {
            validateSingleField(field, value, validationRules);
        }
        debouncedUpdate(field, value);
    }, [handleChangeImmediate, debouncedUpdate, validateSingleField, touchedFields]);

    // Handler for dropdowns with validation
    const handleSelectChange = useCallback((field, value, validationRules = {}) => {
        setLocalValues(prev => ({
            ...prev,
            [field]: value
        }));

        if (touchedFields[field] || validationRules.validateOnChange) {
            validateSingleField(field, value, validationRules);
        }

        updateFormData({
            ...formData,
            [field]: value
        });
    }, [formData, updateFormData, validateSingleField, touchedFields]);

    // Handle blur event for additional validation
    const handleBlur = useCallback((field, value, validationRules = {}) => {
        handleFieldTouch(field);
        validateSingleField(field, value, validationRules);
    }, [validateSingleField, handleFieldTouch]);

    // Clear field value and error
    const handleClearField = useCallback((field) => {
        handleChangeImmediate(field, '');
        setFieldErrors(prev => ({ ...prev, [field]: null }));
        updateFormData({ ...formData, [field]: '' });
    }, [formData, updateFormData, handleChangeImmediate]);

    // Render different field types with validation
    const renderField = useCallback((fieldConfig, section) => {
        const { name, label, type, placeholder, helperText, validationRules = {}, options = [] } = fieldConfig;
        const value = localValues[name] || '';
        const error = fieldErrors[name];
        const isTouched = touchedFields[name];
        const showError = isTouched && error;

        const commonProps = {
            fullWidth: true,
            label,
            placeholder,
            value,
            error: Boolean(showError),
            helperText: showError ? error : helperText,
            onBlur: (e) => handleBlur(name, e.target?.value || value, validationRules),
            sx: {
                '& .MuiOutlinedInput-root': {
                    borderRadius: '12px',
                    transition: 'all 0.3s ease',
                    '&.Mui-focused': {
                        borderColor: showError ? '#f44336' : 'primary.main',
                    },
                    '&.Mui-error': {
                        '&:hover fieldset': {
                            borderColor: '#f44336',
                        },
                    },
                },
                '& .MuiFormHelperText-root': {
                    marginLeft: 0,
                    fontSize: '0.75rem',
                    color: showError ? '#f44336' : 'text.secondary',
                },
                '& .MuiInputLabel-root': {
                    '&.Mui-focused': {
                        color: showError ? '#f44336' : 'primary.main',
                    },
                },
            },
        };

        switch (type) {
            case 'text':
            case 'textarea':
                return (
                    <TextField
                        {...commonProps}
                        multiline={type === 'textarea'}
                        rows={type === 'textarea' ? 4 : 2}
                        onChange={(e) => handleTextChange(name, e.target.value, validationRules)}
                        InputProps={{
                            endAdornment: value && (
                                <IconButton
                                    size="small"
                                    onClick={() => handleClearField(name)}
                                    sx={{ position: 'absolute', right: 8, top: 8 }}
                                >
                                    <ClearIcon fontSize="small" />
                                </IconButton>
                            ),
                        }}
                    />
                );

            case 'dropdown':
                return (
                    <FormControl fullWidth error={Boolean(showError)}>
                        <InputLabel shrink={!!value} sx={{
                            '&.Mui-focused': {
                                color: showError ? '#f44336' : 'primary.main',
                            },
                        }}>
                            {label}
                            {validationRules.required && (
                                <Box component="span" sx={{ color: '#f44336', ml: 0.5 }}>
                                    *
                                </Box>
                            )}
                        </InputLabel>
                        <Select
                            value={value}
                            onChange={(e) => handleSelectChange(name, e.target.value, validationRules)}
                            onBlur={(e) => handleBlur(name, e.target.value, validationRules)}
                            label={label}
                            displayEmpty
                            sx={{
                                borderRadius: '12px',
                                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                    borderColor: showError ? '#f44336' : 'primary.main',
                                    borderWidth: '2px',
                                },
                            }}
                            MenuProps={{
                                PaperProps: {
                                    sx: {
                                        borderRadius: '12px',
                                        marginTop: '8px',
                                        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                    }
                                }
                            }}
                            endAdornment={value && (
                                <IconButton
                                    size="small"
                                    onClick={() => handleClearField(name)}
                                    sx={{ mr: 1 }}
                                >
                                    <ClearIcon fontSize="small" />
                                </IconButton>
                            )}
                        >
                            <MenuItem value="">
                                <em>{placeholder || 'Select an option'}</em>
                            </MenuItem>
                            {options.map((option) => (
                                <MenuItem key={option} value={option}>
                                    {option}
                                </MenuItem>
                            ))}
                        </Select>
                        {showError && (
                            <FormHelperText sx={{ color: '#f44336', ml: '14px', mt: '3px' }}>
                                {error}
                            </FormHelperText>
                        )}
                        {!showError && helperText && (
                            <FormHelperText sx={{ color: 'text.secondary', ml: '14px', mt: '3px' }}>
                                {helperText}
                            </FormHelperText>
                        )}
                    </FormControl>
                );

            case 'dropdown-with-remarks':
                return (
                    <>
                        <FormControl fullWidth error={Boolean(showError)} sx={{ mb: 2 }}>
                            <InputLabel shrink={!!value}>
                                {label}
                                {validationRules.required && (
                                    <Box component="span" sx={{ color: '#f44336', ml: 0.5 }}>
                                        *
                                    </Box>
                                )}
                            </InputLabel>
                            <Select
                                value={value}
                                onChange={(e) => handleSelectChange(name, e.target.value, validationRules)}
                                onBlur={(e) => handleBlur(name, e.target.value, validationRules)}
                                label={label}
                                displayEmpty
                                sx={{
                                    borderRadius: '12px',
                                }}
                            >
                                <MenuItem value="">
                                    <em>{placeholder || 'Select an option'}</em>
                                </MenuItem>
                                {options.map((option) => (
                                    <MenuItem key={option} value={option}>
                                        {option}
                                    </MenuItem>
                                ))}
                            </Select>
                            {showError && (
                                <FormHelperText sx={{ color: '#f44336' }}>
                                    {error}
                                </FormHelperText>
                            )}
                            {!showError && helperText && (
                                <FormHelperText sx={{ color: 'text.secondary' }}>
                                    {helperText}
                                </FormHelperText>
                            )}
                        </FormControl>
                        
                        {/* Remarks field */}
                        <TextField
                            fullWidth
                            label="Remarks"
                            placeholder={fieldConfig.remarksPlaceholder || "Enter remarks..."}
                            value={localValues[fieldConfig.remarksField] || ''}
                            onChange={(e) => handleTextChange(fieldConfig.remarksField, e.target.value, fieldConfig.remarksValidationRules)}
                            multiline
                            rows={3}
                            onBlur={(e) => handleBlur(fieldConfig.remarksField, e.target.value, fieldConfig.remarksValidationRules)}
                            error={Boolean(touchedFields[fieldConfig.remarksField] && fieldErrors[fieldConfig.remarksField])}
                            helperText={
                                touchedFields[fieldConfig.remarksField] && fieldErrors[fieldConfig.remarksField] 
                                    ? fieldErrors[fieldConfig.remarksField]
                                    : fieldConfig.remarksHelperText || 'Additional details or comments'
                            }
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: '12px',
                                }
                            }}
                        />
                    </>
                );

            case 'dropdown-with-conditional':
                return (
                    <>
                        <FormControl fullWidth error={Boolean(showError)} sx={{ mb: 2 }}>
                            <InputLabel shrink={!!value}>
                                {label}
                                {validationRules.required && (
                                    <Box component="span" sx={{ color: '#f44336', ml: 0.5 }}>
                                        *
                                    </Box>
                                )}
                            </InputLabel>
                            <Select
                                value={value}
                                onChange={(e) => handleSelectChange(name, e.target.value, validationRules)}
                                onBlur={(e) => handleBlur(name, e.target.value, validationRules)}
                                label={label}
                                displayEmpty
                                sx={{
                                    borderRadius: '12px',
                                }}
                            >
                                <MenuItem value="">
                                    <em>{placeholder || 'Select an option'}</em>
                                </MenuItem>
                                {options.map((option) => (
                                    <MenuItem key={option} value={option}>
                                        {option}
                                    </MenuItem>
                                ))}
                            </Select>
                            {showError && (
                                <FormHelperText sx={{ color: '#f44336' }}>
                                    {error}
                                </FormHelperText>
                            )}
                            {!showError && helperText && (
                                <FormHelperText sx={{ color: 'text.secondary' }}>
                                    {helperText}
                                </FormHelperText>
                            )}
                        </FormControl>
                        
                        {/* Conditional field */}
                        {value === fieldConfig.conditionalValue && (
                            <TextField
                                fullWidth
                                label="Specify"
                                placeholder={fieldConfig.conditionalPlaceholder || 'Please specify...'}
                                value={localValues[fieldConfig.conditionalField] || ''}
                                onChange={(e) => handleTextChange(fieldConfig.conditionalField, e.target.value, fieldConfig.conditionalValidationRules)}
                                onBlur={(e) => handleBlur(fieldConfig.conditionalField, e.target.value, fieldConfig.conditionalValidationRules)}
                                error={Boolean(touchedFields[fieldConfig.conditionalField] && fieldErrors[fieldConfig.conditionalField])}
                                helperText={
                                    touchedFields[fieldConfig.conditionalField] && fieldErrors[fieldConfig.conditionalField]
                                        ? fieldErrors[fieldConfig.conditionalField]
                                        : 'Please provide details'
                                }
                                multiline
                                rows={2}
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        borderRadius: '12px',
                                    }
                                }}
                            />
                        )}
                    </>
                );

            default:
                return null;
        }
    }, [localValues, fieldErrors, touchedFields, handleTextChange, handleSelectChange, handleBlur, handleClearField]);

    // Field configurations with validation rules
    const socialSections = useMemo(() => [
        {
            name: 'familyHistory',
            title: 'Family History',
            subtitle: 'Detailed Family Information',
            icon: <FamilyRestroom sx={{ fontSize: 28 }} />,
            color: '#dbeafe',
            gradient: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
            fields: [
                {
                    name: 'typeOfFamily',
                    label: 'Type of Family',
                    code: '6.1.1',
                    type: 'dropdown-with-conditional',
                    options: ['Nuclear', 'Joint', 'Extended', 'Others'],
                    placeholder: 'Select family type',
                    helperText: 'Structure of the family unit',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    },
                    conditionalField: 'typeOfFamilyOthers',
                    conditionalValue: 'Others',
                    conditionalPlaceholder: 'Specify family type...',
                    conditionalValidationRules: {
                        required: true,
                        minLength: 3,
                        maxLength: 50,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'familyHistoryDelayDisability',
                    label: 'Any Family History of Delay/Disability/Disorder/Disease/Deficiency',
                    code: '6.1.2',
                    type: 'dropdown-with-remarks',
                    options: ['Yes', 'No'],
                    placeholder: 'Select',
                    helperText: 'History of conditions in family members',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    },
                    remarksField: 'familyHistoryDelayDisabilityRemarks',
                    remarksPlaceholder: 'Specify details, affected family members, and nature of conditions...',
                    remarksHelperText: 'Provide detailed family medical history',
                    remarksValidationRules: {
                        required: false,
                        maxLength: 500,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'familyAutism',
                    label: 'Autism or Spectrum Disorder',
                    code: '6.1.3.1',
                    type: 'dropdown-with-remarks',
                    options: ['Yes', 'No'],
                    placeholder: 'Select',
                    helperText: 'Family history of autism spectrum disorders',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    },
                    remarksField: 'familyAutismRemarks',
                    remarksPlaceholder: 'Family member details, age at diagnosis, severity...',
                    remarksHelperText: 'Specify affected family members',
                    remarksValidationRules: {
                        required: false,
                        maxLength: 300,
                        validateOnChange: true,
                    },
                    showCondition: localValues.familyHistoryDelayDisability === 'Yes'
                },
                {
                    name: 'familyHearingProblems',
                    label: 'Hearing Problems',
                    code: '6.1.3.2',
                    type: 'dropdown-with-remarks',
                    options: ['Yes', 'No'],
                    placeholder: 'Select',
                    helperText: 'Family history of hearing issues',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    },
                    remarksField: 'familyHearingProblemsRemarks',
                    remarksPlaceholder: 'Type of hearing loss, age of onset, treatment...',
                    remarksHelperText: 'Details about hearing conditions in family',
                    remarksValidationRules: {
                        required: false,
                        maxLength: 300,
                        validateOnChange: true,
                    },
                    showCondition: localValues.familyHistoryDelayDisability === 'Yes'
                },
                {
                    name: 'familyLearningDisabilities',
                    label: 'Learning Disabilities',
                    code: '6.1.3.3',
                    type: 'dropdown-with-remarks',
                    options: ['Yes', 'No'],
                    placeholder: 'Select',
                    helperText: 'Family history of learning difficulties',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    },
                    remarksField: 'familyLearningDisabilitiesRemarks',
                    remarksPlaceholder: 'Specific learning disabilities, impact on education...',
                    remarksHelperText: 'Specify type of learning disabilities',
                    remarksValidationRules: {
                        required: false,
                        maxLength: 300,
                        validateOnChange: true,
                    },
                    showCondition: localValues.familyHistoryDelayDisability === 'Yes'
                },
                {
                    name: 'familyLocomotorProblems',
                    label: 'Locomotor Problems',
                    code: '6.1.3.4',
                    type: 'dropdown-with-remarks',
                    options: ['Yes', 'No'],
                    placeholder: 'Select',
                    helperText: 'Family history of mobility issues',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    },
                    remarksField: 'familyLocomotorProblemsRemarks',
                    remarksPlaceholder: 'Type of locomotor issues, assistive devices used...',
                    remarksHelperText: 'Details about mobility conditions',
                    remarksValidationRules: {
                        required: false,
                        maxLength: 300,
                        validateOnChange: true,
                    },
                    showCondition: localValues.familyHistoryDelayDisability === 'Yes'
                },
                {
                    name: 'familyIntellectualDisability',
                    label: 'Intellectual Disability/Mental Retardation',
                    code: '6.1.3.5',
                    type: 'dropdown-with-remarks',
                    options: ['Yes', 'No'],
                    placeholder: 'Select',
                    helperText: 'Family history of intellectual disabilities',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    },
                    remarksField: 'familyIntellectualDisabilityRemarks',
                    remarksPlaceholder: 'Level of disability, support required, diagnosis...',
                    remarksHelperText: 'Details about intellectual disabilities',
                    remarksValidationRules: {
                        required: false,
                        maxLength: 300,
                        validateOnChange: true,
                    },
                    showCondition: localValues.familyHistoryDelayDisability === 'Yes'
                },
                {
                    name: 'familyMentalIllness',
                    label: 'Mental Illness',
                    code: '6.1.3.6',
                    type: 'dropdown-with-remarks',
                    options: ['Yes', 'No'],
                    placeholder: 'Select',
                    helperText: 'Family history of mental health conditions',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    },
                    remarksField: 'familyMentalIllnessRemarks',
                    remarksPlaceholder: 'Specific mental health conditions, treatment history...',
                    remarksHelperText: 'Details about mental health conditions',
                    remarksValidationRules: {
                        required: false,
                        maxLength: 300,
                        validateOnChange: true,
                    },
                    showCondition: localValues.familyHistoryDelayDisability === 'Yes'
                },
                {
                    name: 'familySeizures',
                    label: 'Seizures or Convulsions',
                    code: '6.1.3.7',
                    type: 'dropdown-with-remarks',
                    options: ['Yes', 'No'],
                    placeholder: 'Select',
                    helperText: 'Family history of seizure disorders',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    },
                    remarksField: 'familySeizuresRemarks',
                    remarksPlaceholder: 'Type of seizures, frequency, medication...',
                    remarksHelperText: 'Details about seizure history',
                    remarksValidationRules: {
                        required: false,
                        maxLength: 300,
                        validateOnChange: true,
                    },
                    showCondition: localValues.familyHistoryDelayDisability === 'Yes'
                },
                {
                    name: 'familySpeechProblems',
                    label: 'Speech Problems',
                    code: '6.1.3.8',
                    type: 'dropdown-with-remarks',
                    options: ['Yes', 'No'],
                    placeholder: 'Select',
                    helperText: 'Family history of speech and language issues',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    },
                    remarksField: 'familySpeechProblemsRemarks',
                    remarksPlaceholder: 'Type of speech issues, therapy received...',
                    remarksHelperText: 'Details about speech conditions',
                    remarksValidationRules: {
                        required: false,
                        maxLength: 300,
                        validateOnChange: true,
                    },
                    showCondition: localValues.familyHistoryDelayDisability === 'Yes'
                },
                {
                    name: 'familyVisualProblems',
                    label: 'Visual Problems',
                    code: '6.1.3.9',
                    type: 'dropdown-with-remarks',
                    options: ['Yes', 'No'],
                    placeholder: 'Select',
                    helperText: 'Family history of vision issues',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    },
                    remarksField: 'familyVisualProblemsRemarks',
                    remarksPlaceholder: 'Type of visual impairment, correction used...',
                    remarksHelperText: 'Details about vision conditions',
                    remarksValidationRules: {
                        required: false,
                        maxLength: 300,
                        validateOnChange: true,
                    },
                    showCondition: localValues.familyHistoryDelayDisability === 'Yes'
                },
                {
                    name: 'genogram',
                    label: 'Genogram',
                    code: '6.1.4',
                    type: 'dropdown-with-remarks',
                    options: ['Available', 'Not Available'],
                    placeholder: 'Select availability',
                    helperText: 'Family tree/diagram availability',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    },
                    remarksField: 'genogramRemarks',
                    remarksPlaceholder: 'Reference ID or details about genogram...',
                    remarksHelperText: 'Upload reference or specify details',
                    remarksValidationRules: {
                        required: false,
                        maxLength: 200,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'familyConsanguinity',
                    label: 'Consanguinity',
                    code: '6.1.5',
                    type: 'dropdown-with-remarks',
                    options: ['Yes', 'No'],
                    placeholder: 'Select',
                    helperText: 'Blood relationship between parents',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    },
                    remarksField: 'familyConsanguinityRemarks',
                    remarksPlaceholder: 'Relationship details, degree of consanguinity...',
                    remarksHelperText: 'Specify relationship between parents',
                    remarksValidationRules: {
                        required: false,
                        maxLength: 200,
                        validateOnChange: true,
                    }
                }
            ]
        },
        {
            name: 'homeEnvironment',
            title: 'Home and Environment',
            subtitle: 'Family Involvement & Neighborhood',
            icon: <Home sx={{ fontSize: 28 }} />,
            color: '#f0fdfa',
            gradient: 'linear-gradient(135deg, #f0fdfa 0%, #ccfbf1 100%)',
            fields: [
                {
                    name: 'familyInvolvementPersonalNeeds',
                    label: 'Family Involvement in Personal Needs of the Client',
                    code: '6.2.1.1',
                    type: 'dropdown',
                    options: ['Yes', 'No'],
                    placeholder: 'Select involvement level',
                    helperText: 'Family support for daily personal care',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'familyInvolvementEducation',
                    label: 'Family Involvement in Educational Activities',
                    code: '6.2.1.2',
                    type: 'dropdown',
                    options: ['Yes', 'No'],
                    placeholder: 'Select involvement level',
                    helperText: 'Family support for educational activities',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'familyInvolvementPlayLeisure',
                    label: 'Family Involvement in Play and Leisure Time Activities',
                    code: '6.2.1.3',
                    type: 'dropdown',
                    options: ['Yes', 'No'],
                    placeholder: 'Select involvement level',
                    helperText: 'Family participation in recreational activities',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'neighborhoodVisitsToFamily',
                    label: 'Visits to the Family by Others',
                    code: '6.2.2.1',
                    type: 'dropdown',
                    options: ['Normal', 'Less', 'Not known'],
                    placeholder: 'Select frequency',
                    helperText: 'Frequency of visits from neighbors/community',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'familyVisitsOutside',
                    label: 'Family\'s Visits Outside',
                    code: '6.2.2.2',
                    type: 'dropdown',
                    options: ['Normal', 'Less', 'Not known'],
                    placeholder: 'Select frequency',
                    helperText: 'Frequency of family outings/social visits',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'extendedFamilySupport',
                    label: 'Support of Extended Family',
                    code: '6.2.3',
                    type: 'dropdown',
                    options: ['Yes', 'No', 'Not known', 'Not Applicable'],
                    placeholder: 'Select support level',
                    helperText: 'Support from extended family members',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'negativeNeighborhoodIssues',
                    label: 'Negative Issues with Neighborhood Because of the Client',
                    code: '6.2.4',
                    type: 'dropdown-with-remarks',
                    options: ['Complaints', 'No', 'Sometimes', 'Often'],
                    placeholder: 'Select occurrence',
                    helperText: 'Negative interactions or complaints from neighbors',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    },
                    remarksField: 'negativeNeighborhoodIssuesRemarks',
                    remarksPlaceholder: 'Specify issues, frequency, and impact...',
                    remarksHelperText: 'Details about negative neighborhood interactions',
                    remarksValidationRules: {
                        required: false,
                        maxLength: 400,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'positiveNeighborhoodIssues',
                    label: 'Positive Issues with Neighborhood Because of the Client',
                    code: '6.2.5',
                    type: 'dropdown-with-remarks',
                    options: ['Respite', 'Appreciation', 'Allowing Inclusion'],
                    placeholder: 'Select positive aspects',
                    helperText: 'Positive interactions or support from neighbors',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    },
                    remarksField: 'positiveNeighborhoodIssuesRemarks',
                    remarksPlaceholder: 'Specify positive aspects and community support...',
                    remarksHelperText: 'Details about positive neighborhood interactions',
                    remarksValidationRules: {
                        required: false,
                        maxLength: 400,
                        validateOnChange: true,
                    }
                }
            ]
        },
        {
            name: 'schoolHistory',
            title: 'School History',
            subtitle: 'Educational Background',
            icon: <School sx={{ fontSize: 28 }} />,
            color: '#e0f2fe',
            gradient: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)',
            fields: [
                {
                    name: 'educationalHistory',
                    label: 'Educational History',
                    code: '6.3.1',
                    type: 'dropdown',
                    options: ['Applicable', 'Not Applicable'],
                    placeholder: 'Select applicability',
                    helperText: 'Whether educational history is applicable',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'ageOfAdmission',
                    label: 'Age of Admission into School (in Years)',
                    code: '6.3.2',
                    type: 'text',
                    placeholder: 'e.g., 5',
                    helperText: 'Age when first admitted to school',
                    validationRules: {
                        required: true,
                        pattern: '^\\d+(\\.\\d{1})?$',
                        patternMessage: 'Enter a valid age (e.g., 5 or 5.5)',
                        validateOnChange: true,
                    },
                    showCondition: localValues.educationalHistory === 'Applicable'
                },
                {
                    name: 'typeOfSchooling',
                    label: 'Type of Schooling',
                    code: '6.3.3',
                    type: 'dropdown',
                    options: [
                        'Regular School',
                        'Special School',
                        'Integrated School',
                        'Resource Room in Regular School',
                        'NIOS',
                        'Inclusive School',
                        'Not Attending'
                    ],
                    placeholder: 'Select school type',
                    helperText: 'Type of educational institution attended',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    },
                    showCondition: localValues.educationalHistory === 'Applicable'
                },
                {
                    name: 'discontinuedSchooling',
                    label: 'Discontinued Schooling',
                    code: '6.3.4',
                    type: 'dropdown',
                    options: ['Yes', 'No'],
                    placeholder: 'Select',
                    helperText: 'Whether schooling was discontinued',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    },
                    showCondition: localValues.educationalHistory === 'Applicable'
                },
                {
                    name: 'reasonDiscontinuing',
                    label: 'Reason for Discontinuing Schooling',
                    code: '6.3.5',
                    type: 'dropdown',
                    options: [
                        'Under Achievement/failure',
                        'Irregular',
                        'School Refusal',
                        'Financial Problems',
                        'Behavioural Problems',
                        'Lack of Trained Special Teachers',
                        'Request of school authorities'
                    ],
                    placeholder: 'Select reason',
                    helperText: 'Primary reason for discontinuing education',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    },
                    showCondition: localValues.discontinuedSchooling === 'Yes'
                },
                {
                    name: 'teacherReport',
                    label: 'Teachers Report/School Report',
                    code: '6.3.6',
                    type: 'textarea',
                    placeholder: 'Enter teacher/school report details...',
                    helperText: 'Academic and behavioral reports from school',
                    validationRules: {
                        required: false,
                        maxLength: 1000,
                        validateOnChange: true,
                    },
                    showCondition: localValues.educationalHistory === 'Applicable'
                },
                {
                    name: 'overallAcademicPerformance',
                    label: 'Overall Academic Performance',
                    code: '6.3.7',
                    type: 'dropdown',
                    options: ['Good', 'Fair', 'Poor', 'Not Known'],
                    placeholder: 'Select performance level',
                    helperText: 'General academic performance assessment',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    },
                    showCondition: localValues.educationalHistory === 'Applicable'
                }
            ]
        },
        {
            name: 'playHistory',
            title: 'Play History',
            icon: <SportsEsports sx={{ fontSize: 28 }} />,
            color: '#d1fae5',
            gradient: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
            fields: [
                {
                    name: 'playBehaviour',
                    label: 'Play Behaviour',
                    code: '6.4.1',
                    type: 'dropdown',
                    options: ['Yes', 'No'],
                    placeholder: 'Select',
                    helperText: 'Whether the child engages in play activities',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'observesOthersPlaying',
                    label: 'Observes Others Playing',
                    code: '6.4.2',
                    type: 'dropdown',
                    options: ['Yes', 'No'],
                    placeholder: 'Select',
                    helperText: 'Whether the child observes others during play',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'involvementInPlay',
                    label: 'Involvement in Play',
                    code: '6.4.3',
                    type: 'dropdown',
                    options: [
                        'Plays alone',
                        'Plays with older children',
                        'Plays with younger children',
                        'Plays with peer groups'
                    ],
                    placeholder: 'Select play style',
                    helperText: 'Nature of play involvement with others',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                }
            ]
        },
        {
            name: 'menstrualHistory',
            title: 'Menstrual History',
            icon: <Wc sx={{ fontSize: 28 }} />,
            color: '#fef3c7',
            gradient: 'linear-gradient(135deg, #fef3c7 0%, #fed7aa 100%)',
            fields: [
                {
                    name: 'menstrualHistoryApplicable',
                    label: 'Menstrual History',
                    code: '6.5.0',
                    type: 'dropdown',
                    options: ['Applicable', 'Not Applicable'],
                    placeholder: 'Select applicability',
                    helperText: 'Whether menstrual history is applicable',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'attainedMenarche',
                    label: 'Attained Menarche',
                    code: '6.5.1',
                    type: 'dropdown',
                    options: ['Yes', 'No'],
                    placeholder: 'Select',
                    helperText: 'Whether menarche has been attained',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    },
                    showCondition: localValues.menstrualHistoryApplicable === 'Applicable'
                },
                {
                    name: 'ageOfMenarche',
                    label: 'Age of Attainment of Menarche',
                    code: '6.5.2',
                    type: 'text',
                    placeholder: 'e.g., 12',
                    helperText: 'Age when menstruation began',
                    validationRules: {
                        required: true,
                        pattern: '^\\d+(\\.\\d{1})?$',
                        patternMessage: 'Enter a valid age (e.g., 12 or 12.5)',
                        validateOnChange: true,
                    },
                    showCondition: localValues.attainedMenarche === 'Yes'
                },
                {
                    name: 'periodicity',
                    label: 'Periodicity',
                    code: '6.5.3',
                    type: 'text',
                    placeholder: 'e.g., Regular 28-day cycle',
                    helperText: 'Regularity and cycle length',
                    validationRules: {
                        required: true,
                        minLength: 3,
                        maxLength: 100,
                        validateOnChange: true,
                    },
                    showCondition: localValues.attainedMenarche === 'Yes'
                },
                {
                    name: 'menstrualSignificantDetails',
                    label: 'Any Significant Details',
                    code: '6.5.4',
                    type: 'textarea',
                    placeholder: 'Any concerns or notable observations...',
                    helperText: 'Additional menstrual history details',
                    validationRules: {
                        required: false,
                        maxLength: 500,
                        validateOnChange: true,
                    },
                    showCondition: localValues.menstrualHistoryApplicable === 'Applicable'
                }
            ]
        },
        {
            name: 'vocationalHistory',
            title: 'Vocational/Occupational History',
            icon: <Work sx={{ fontSize: 28 }} />,
            color: '#c7d2fe',
            gradient: 'linear-gradient(135deg, #c7d2fe 0%, #ddd6fe 100%)',
            fields: [
                {
                    name: 'occupationalHistoryClient',
                    label: 'Occupational History (Client)',
                    code: '6.6.1',
                    type: 'dropdown',
                    options: ['Applicable', 'Not Applicable'],
                    placeholder: 'Select applicability',
                    helperText: 'Whether occupational history is applicable',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'vocationalTraining',
                    label: 'Vocational Training',
                    code: '6.6.2',
                    type: 'dropdown',
                    options: [
                        'Trained',
                        'Undergoing training',
                        'Not attended training',
                        'Completed training'
                    ],
                    placeholder: 'Select training status',
                    helperText: 'Vocational training status',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    },
                    showCondition: localValues.occupationalHistoryClient === 'Applicable'
                },
                {
                    name: 'employmentStatus',
                    label: 'Employment Status',
                    code: '6.6.3',
                    type: 'dropdown',
                    options: ['Currently Employed', 'Previously Employed', 'Unemployed'],
                    placeholder: 'Select employment status',
                    helperText: 'Current employment situation',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    },
                    showCondition: localValues.occupationalHistoryClient === 'Applicable'
                }
            ]
        }
    ], [
        localValues.familyHistoryDelayDisability,
        localValues.educationalHistory,
        localValues.discontinuedSchooling,
        localValues.menstrualHistoryApplicable,
        localValues.attainedMenarche,
        localValues.occupationalHistoryClient
    ]);

    return (
        <Box
            sx={{
                background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)',
                p: 3,
                borderRadius: 3,
                mb: 3
            }}
        >
            <Grid container spacing={3}>
                {socialSections.map((section) => {
                    const visibleFields = section.fields.filter(
                        (field) => field.showCondition === undefined || field.showCondition
                    );

                    if (visibleFields.length === 0) return null;

                    return (
                        <Grid size={{ xs: 12 }} key={section.name}>
                            <StyledAccordion>
                                <StyledAccordionSummary
                                    expandIcon={<ExpandMore />}
                                    bgcolor={section.color}
                                    sx={{ background: section.gradient }}
                                >
                                    <Box display="flex" alignItems="center" width="100%">
                                        <IconWrapper>{section.icon}</IconWrapper>
                                        <Box flex={1}>
                                            <Typography
                                                variant="h6"
                                                fontWeight={600}
                                                sx={{ fontSize: '1.1rem', color: '#2d3748' }}
                                            >
                                                {section.title}
                                            </Typography>
                                            {section.subtitle && (
                                                <Typography
                                                    variant="body2"
                                                    sx={{ opacity: 0.8, fontSize: '0.875rem', color: '#4a5568' }}
                                                >
                                                    {section.subtitle}
                                                </Typography>
                                            )}
                                        </Box>
                                        <Chip
                                            label={`${visibleFields.length} Field${visibleFields.length !== 1 ? 's' : ''}`}
                                            size="small"
                                            sx={{
                                                backgroundColor: 'rgba(255,255,255,0.6)',
                                                color: '#4a5568',
                                                fontWeight: 500,
                                                border: '1px solid rgba(255,255,255,0.4)',
                                            }}
                                        />
                                    </Box>
                                </StyledAccordionSummary>
                                <AccordionDetails sx={{ p: 4, backgroundColor: '#f8fafc' }}>
                                    <Grid container spacing={3}>
                                        {visibleFields.map((field) => {
                                            return (
                                                <Grid size={{ xs: 12, md: 6 }} key={field.name}>
                                                    <ModernCard elevation={0}>
                                                        <CardContent sx={{ p: 3 }}>
                                                            {/* Card Header */}
                                                            <Box display="flex" alignItems="center" gap={2} mb={3}>
                                                                <Box
                                                                    sx={{
                                                                        width: 8,
                                                                        height: 8,
                                                                        borderRadius: '50%',
                                                                        background: section.gradient,
                                                                        opacity: 0.8,
                                                                    }}
                                                                />
                                                                <Typography
                                                                    variant="h6"
                                                                    fontWeight={600}
                                                                    color="text.primary"
                                                                    sx={{ fontSize: '0.95rem' }}
                                                                >
                                                                    {field.label}
                                                                    {field.validationRules?.required && (
                                                                        <Box component="span" sx={{ color: '#f44336', ml: 0.5 }}>
                                                                            *
                                                                        </Box>
                                                                    )}
                                                                </Typography>
                                                                {field.code && (
                                                                    <Chip
                                                                        label={field.code}
                                                                        size="small"
                                                                        variant="outlined"
                                                                        sx={{
                                                                            borderColor: '#a0aec0',
                                                                            color: '#4a5568',
                                                                            fontWeight: 500,
                                                                        }}
                                                                    />
                                                                )}
                                                            </Box>
                                                            
                                                            {/* Field */}
                                                            <Box sx={{ '& > *:not(:last-child)': { mb: 2 } }}>
                                                                {renderField(field, section)}
                                                            </Box>
                                                        </CardContent>
                                                    </ModernCard>
                                                </Grid>
                                            );
                                        })}
                                    </Grid>
                                </AccordionDetails>
                            </StyledAccordion>
                        </Grid>
                    );
                })}
            </Grid>
        </Box>
    );
};

export default SocialEnvironmentSection;