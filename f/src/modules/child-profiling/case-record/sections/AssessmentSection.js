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
  DirectionsRun,
  SelfImprovement,
  RecordVoiceOver,
  School,
  Create,
  Calculate,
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
  },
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

// Custom debounce hook for text inputs
const useDebouncedCallback = (callback, delay) => {
  const timeoutRef = useRef(null);

  return useCallback((...args) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      callback(...args);
    }, delay);
  }, [callback, delay]);
};

const AssessmentSection = ({ formData, updateFormData }) => {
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

  // Render dropdown with remarks field
  const renderDropdownWithRemarks = useCallback((fieldGroup, section) => {
    const { dropdownField, dropdownOptions, remarksField, remarksPlaceholder } = fieldGroup;
    const dropdownValue = localValues[dropdownField] || '';
    const remarksValue = localValues[remarksField] || '';
    const dropdownError = fieldErrors[dropdownField];
    const remarksError = fieldErrors[remarksField];
    const dropdownTouched = touchedFields[dropdownField];
    const remarksTouched = touchedFields[remarksField];
    const showDropdownError = dropdownTouched && dropdownError;
    const showRemarksError = remarksTouched && remarksError;

    return (
      <>
        {/* Dropdown Field */}
        <FormControl fullWidth error={Boolean(showDropdownError)} sx={{ mb: 2 }}>
          <InputLabel shrink={!!dropdownValue} sx={{
            '&.Mui-focused': {
              color: showDropdownError ? '#f44336' : 'primary.main',
            },
          }}>
            {fieldGroup.label}
            {fieldGroup.dropdownValidationRules?.required && (
              <Box component="span" sx={{ color: '#f44336', ml: 0.5 }}>
                *
              </Box>
            )}
          </InputLabel>
          <Select
            value={dropdownValue}
            onChange={(e) => handleSelectChange(dropdownField, e.target.value, fieldGroup.dropdownValidationRules)}
            onBlur={(e) => handleBlur(dropdownField, e.target.value, fieldGroup.dropdownValidationRules)}
            label={fieldGroup.label}
            displayEmpty
            sx={{
              borderRadius: '12px',
              '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                borderColor: showDropdownError ? '#f44336' : 'primary.main',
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
            endAdornment={dropdownValue && (
              <IconButton
                size="small"
                onClick={() => handleClearField(dropdownField)}
                sx={{ mr: 1 }}
              >
                <ClearIcon fontSize="small" />
              </IconButton>
            )}
          >
            <MenuItem value="">
              <em>{fieldGroup.dropdownPlaceholder || 'Select an option'}</em>
            </MenuItem>
            {dropdownOptions.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </Select>
          {showDropdownError && (
            <FormHelperText sx={{ color: '#f44336', ml: '14px', mt: '3px' }}>
              {dropdownError}
            </FormHelperText>
          )}
          {!showDropdownError && fieldGroup.dropdownHelperText && (
            <FormHelperText sx={{ color: 'text.secondary', ml: '14px', mt: '3px' }}>
              {fieldGroup.dropdownHelperText}
            </FormHelperText>
          )}
        </FormControl>

        {/* Remarks Field */}
        <TextField
          fullWidth
          label="Remarks"
          placeholder={remarksPlaceholder}
          value={remarksValue}
          onChange={(e) => handleTextChange(remarksField, e.target.value, fieldGroup.remarksValidationRules)}
          onBlur={(e) => handleBlur(remarksField, e.target.value, fieldGroup.remarksValidationRules)}
          multiline
          rows={2}
          error={Boolean(showRemarksError)}
          helperText={
            showRemarksError 
              ? remarksError 
              : fieldGroup.remarksHelperText || 'Additional observations or notes'
          }
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: '12px',
            }
          }}
          InputProps={{
            endAdornment: remarksValue && (
              <IconButton
                size="small"
                onClick={() => handleClearField(remarksField)}
                sx={{ position: 'absolute', right: 8, top: 8 }}
              >
                <ClearIcon fontSize="small" />
              </IconButton>
            ),
          }}
        />
      </>
    );
  }, [localValues, fieldErrors, touchedFields, handleSelectChange, handleTextChange, handleBlur, handleClearField]);

  // Render textarea field
  const renderTextareaField = useCallback((fieldGroup, section) => {
    const { textareaField, textareaPlaceholder } = fieldGroup;
    const value = localValues[textareaField] || '';
    const error = fieldErrors[textareaField];
    const isTouched = touchedFields[textareaField];
    const showError = isTouched && error;

    return (
      <TextField
        fullWidth
        label={fieldGroup.label}
        placeholder={textareaPlaceholder}
        value={value}
        onChange={(e) => handleTextChange(textareaField, e.target.value, fieldGroup.textareaValidationRules)}
        onBlur={(e) => handleBlur(textareaField, e.target.value, fieldGroup.textareaValidationRules)}
        multiline
        rows={4}
        error={Boolean(showError)}
        helperText={
          showError 
            ? error 
            : fieldGroup.textareaHelperText || 'Enter detailed information'
        }
        sx={{
          '& .MuiOutlinedInput-root': {
            borderRadius: '12px',
          }
        }}
        InputProps={{
          endAdornment: value && (
            <IconButton
              size="small"
              onClick={() => handleClearField(textareaField)}
              sx={{ position: 'absolute', right: 8, top: 8 }}
            >
              <ClearIcon fontSize="small" />
            </IconButton>
          ),
        }}
      />
    );
  }, [localValues, fieldErrors, touchedFields, handleTextChange, handleBlur, handleClearField]);

  // Field configurations with validation rules
  const assessmentSections = useMemo(() => [
    {
      name: 'motorAssessment',
      title: 'Motor Assessment',
      subtitle: 'Gross and fine motor skills evaluation',
      icon: <DirectionsRun sx={{ fontSize: 28 }} />,
      color: '#dbeafe',
      gradient: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
      fieldGroups: [
        {
          label: 'Gross Motor',
          code: '8.2.1',
          dropdownField: 'grossMotor',
          dropdownOptions: ['Adequate', 'Inadequate'],
          dropdownPlaceholder: 'Select motor skill level',
          dropdownHelperText: 'Assessment of gross motor coordination',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'grossMotorRemarks',
          remarksPlaceholder: 'Enter specific observations...',
          remarksHelperText: 'Describe coordination, balance, and movement',
          remarksValidationRules: {
            required: false,
            maxLength: 500,
            validateOnChange: true,
          }
        },
        {
          label: 'Fine Motor',
          code: '8.2.2',
          dropdownField: 'fineMotor',
          dropdownOptions: ['Adequate', 'Inadequate'],
          dropdownPlaceholder: 'Select fine motor skill level',
          dropdownHelperText: 'Assessment of fine motor coordination',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'fineMotorRemarks',
          remarksPlaceholder: 'Enter specific observations...',
          remarksHelperText: 'Describe hand-eye coordination, dexterity',
          remarksValidationRules: {
            required: false,
            maxLength: 500,
            validateOnChange: true,
          }
        }
      ]
    },
    {
      name: 'selfHelpAssessment',
      title: 'Self-Help Assessment',
      subtitle: 'Daily living and independence skills',
      icon: <SelfImprovement sx={{ fontSize: 28 }} />,
      color: '#fce7f3',
      gradient: 'linear-gradient(135deg, #fce7f3 0%, #fbcfe8 100%)',
      fieldGroups: [
        {
          label: 'Overall Self-Help Status',
          code: '8.1.0',
          dropdownField: 'overallSelfHelp',
          dropdownOptions: ['Totally dependent', 'Partially dependent', 'Functionally independent'],
          dropdownPlaceholder: 'Select overall status',
          dropdownHelperText: 'General level of independence',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'overallSelfHelpRemarks',
          remarksPlaceholder: 'Describe overall self-help abilities...',
          remarksHelperText: 'General observations on independence',
          remarksValidationRules: {
            required: false,
            maxLength: 500,
            validateOnChange: true,
          }
        },
        {
          label: 'Drinking',
          code: '8.1.1',
          dropdownField: 'drinking',
          dropdownOptions: ['Dependent', 'Independent'],
          dropdownPlaceholder: 'Select drinking ability',
          dropdownHelperText: 'Ability to drink independently',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'drinkingRemarks',
          remarksPlaceholder: 'Describe drinking skills...',
          remarksHelperText: 'Specific observations on drinking',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Eating',
          code: '8.1.2',
          dropdownField: 'eating',
          dropdownOptions: ['Dependent', 'Independent'],
          dropdownPlaceholder: 'Select eating ability',
          dropdownHelperText: 'Ability to eat independently',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'eatingRemarks',
          remarksPlaceholder: 'Describe eating skills...',
          remarksHelperText: 'Specific observations on eating',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Toileting',
          code: '8.1.3',
          dropdownField: 'toileting',
          dropdownOptions: ['Dependent', 'Independent'],
          dropdownPlaceholder: 'Select toileting ability',
          dropdownHelperText: 'Ability to use toilet independently',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'toiletingRemarks',
          remarksPlaceholder: 'Describe toileting skills...',
          remarksHelperText: 'Specific observations on toileting',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Brushing',
          code: '8.1.4',
          dropdownField: 'brushing',
          dropdownOptions: ['Dependent', 'Independent'],
          dropdownPlaceholder: 'Select brushing ability',
          dropdownHelperText: 'Ability to brush teeth independently',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'brushingRemarks',
          remarksPlaceholder: 'Describe brushing skills...',
          remarksHelperText: 'Specific observations on brushing',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Undressing',
          code: '8.1.5',
          dropdownField: 'undressing',
          dropdownOptions: ['Dependent', 'Independent'],
          dropdownPlaceholder: 'Select undressing ability',
          dropdownHelperText: 'Ability to undress independently',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'undressingRemarks',
          remarksPlaceholder: 'Describe undressing skills...',
          remarksHelperText: 'Specific observations on undressing',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Dressing',
          code: '8.1.6',
          dropdownField: 'dressing',
          dropdownOptions: ['Dependent', 'Independent'],
          dropdownPlaceholder: 'Select dressing ability',
          dropdownHelperText: 'Ability to dress independently',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'dressingRemarks',
          remarksPlaceholder: 'Describe dressing skills...',
          remarksHelperText: 'Specific observations on dressing',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Bathing',
          code: '8.1.7',
          dropdownField: 'bathing',
          dropdownOptions: ['Dependent', 'Independent'],
          dropdownPlaceholder: 'Select bathing ability',
          dropdownHelperText: 'Ability to bathe independently',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'bathingRemarks',
          remarksPlaceholder: 'Describe bathing skills...',
          remarksHelperText: 'Specific observations on bathing',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Grooming',
          code: '8.1.8',
          dropdownField: 'grooming',
          dropdownOptions: ['Dependent', 'Independent'],
          dropdownPlaceholder: 'Select grooming ability',
          dropdownHelperText: 'Ability to groom independently',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'groomingRemarks',
          remarksPlaceholder: 'Describe grooming skills...',
          remarksHelperText: 'Specific observations on grooming',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Any Other Relevant Information',
          code: '8.1.9',
          textareaField: 'selfHelpOtherInfo',
          textareaPlaceholder: 'Enter additional details about self-help skills...',
          textareaHelperText: 'Additional observations not covered above',
          textareaValidationRules: {
            required: false,
            maxLength: 1000,
            validateOnChange: true,
          },
          isTextarea: true
        }
      ]
    },
    {
      name: 'socialAssessment',
      title: 'Social Assessment',
      subtitle: 'Communication and social interaction skills',
      icon: <RecordVoiceOver sx={{ fontSize: 28 }} />,
      color: '#e0f2fe',
      gradient: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)',
      fieldGroups: [
        {
          label: 'Receptive Language and Communication',
          code: '8.3.1.1',
          dropdownField: 'receptiveLanguage',
          dropdownOptions: ['Adequate', 'Inadequate'],
          dropdownPlaceholder: 'Select receptive language level',
          dropdownHelperText: 'Understanding of spoken language',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'receptiveLanguageRemarks',
          remarksPlaceholder: 'Describe understanding of language...',
          remarksHelperText: 'Specific observations on comprehension',
          remarksValidationRules: {
            required: false,
            maxLength: 500,
            validateOnChange: true,
          }
        },
        {
          label: 'Expressive Language and Communication',
          code: '8.3.1.2',
          dropdownField: 'expressiveLanguage',
          dropdownOptions: ['Adequate', 'Inadequate'],
          dropdownPlaceholder: 'Select expressive language level',
          dropdownHelperText: 'Ability to express thoughts verbally',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'expressiveLanguageRemarks',
          remarksPlaceholder: 'Describe verbal expression...',
          remarksHelperText: 'Specific observations on expression',
          remarksValidationRules: {
            required: false,
            maxLength: 500,
            validateOnChange: true,
          }
        },
        {
          label: 'Social Behaviour',
          code: '8.3.2.1',
          dropdownField: 'socialBehaviour',
          dropdownOptions: ['Adequate', 'Inadequate'],
          dropdownPlaceholder: 'Select social behavior level',
          dropdownHelperText: 'Appropriateness of social interactions',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'socialBehaviourRemarks',
          remarksPlaceholder: 'Describe social interactions...',
          remarksHelperText: 'Specific observations on behavior',
          remarksValidationRules: {
            required: false,
            maxLength: 500,
            validateOnChange: true,
          }
        },
        {
          label: 'Interaction in the Neighbourhood',
          code: '8.3.3.1',
          dropdownField: 'neighbourhoodInteraction',
          dropdownOptions: ['Adequate', 'Inadequate'],
          dropdownPlaceholder: 'Select neighborhood interaction level',
          dropdownHelperText: 'Interaction with community members',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'neighbourhoodInteractionRemarks',
          remarksPlaceholder: 'Describe community interactions...',
          remarksHelperText: 'Specific observations on community engagement',
          remarksValidationRules: {
            required: false,
            maxLength: 500,
            validateOnChange: true,
          }
        },
        {
          label: 'Any Other Relevant Information',
          code: '8.3.3.2',
          textareaField: 'socialOtherInfo',
          textareaPlaceholder: 'Enter additional details about social skills...',
          textareaHelperText: 'Additional social observations',
          textareaValidationRules: {
            required: false,
            maxLength: 1000,
            validateOnChange: true,
          },
          isTextarea: true
        }
      ]
    },
    {
      name: 'preAcademicsAssessment',
      title: 'Pre-Academics Assessment',
      subtitle: 'Concept identification and early learning',
      icon: <School sx={{ fontSize: 28 }} />,
      color: '#ede9fe',
      gradient: 'linear-gradient(135deg, #ede9fe 0%, #ddd6fe 100%)',
      fieldGroups: [
        {
          label: 'Pre-Academics Status',
          code: '8.4.1',
          dropdownField: 'preAcademicsStatus',
          dropdownOptions: ['Achieved', 'Partially Achieved', 'Not Achieved', 'No Exposure', 'Not Applicable'],
          dropdownPlaceholder: 'Select overall status',
          dropdownHelperText: 'General pre-academic readiness',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'preAcademicsStatusRemarks',
          remarksPlaceholder: 'Describe overall pre-academic abilities...',
          remarksHelperText: 'General pre-academic observations',
          remarksValidationRules: {
            required: false,
            maxLength: 500,
            validateOnChange: true,
          }
        },
        {
          label: 'Colour',
          code: '8.4.2',
          dropdownField: 'colour',
          dropdownOptions: ['Yes', 'No'],
          dropdownPlaceholder: 'Select color recognition',
          dropdownHelperText: 'Ability to identify colors',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'colourRemarks',
          remarksPlaceholder: 'Describe color recognition...',
          remarksHelperText: 'Specific observations on colors',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Shape',
          code: '8.4.3',
          dropdownField: 'shape',
          dropdownOptions: ['Yes', 'No'],
          dropdownPlaceholder: 'Select shape recognition',
          dropdownHelperText: 'Ability to identify shapes',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'shapeRemarks',
          remarksPlaceholder: 'Describe shape recognition...',
          remarksHelperText: 'Specific observations on shapes',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Size',
          code: '8.4.4',
          dropdownField: 'size',
          dropdownOptions: ['Yes', 'No'],
          dropdownPlaceholder: 'Select size recognition',
          dropdownHelperText: 'Ability to compare sizes',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'sizeRemarks',
          remarksPlaceholder: 'Describe size comparison...',
          remarksHelperText: 'Specific observations on sizes',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Gender',
          code: '8.4.5',
          dropdownField: 'gender',
          dropdownOptions: ['Yes', 'No'],
          dropdownPlaceholder: 'Select gender recognition',
          dropdownHelperText: 'Understanding of gender differences',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'genderRemarks',
          remarksPlaceholder: 'Describe gender understanding...',
          remarksHelperText: 'Specific observations on gender',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Body Parts',
          code: '8.4.6',
          dropdownField: 'bodyParts',
          dropdownOptions: ['Yes', 'No'],
          dropdownPlaceholder: 'Select body parts recognition',
          dropdownHelperText: 'Ability to identify body parts',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'bodyPartsRemarks',
          remarksPlaceholder: 'Describe body part identification...',
          remarksHelperText: 'Specific observations on body parts',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Fruits',
          code: '8.4.7',
          dropdownField: 'fruits',
          dropdownOptions: ['Yes', 'No'],
          dropdownPlaceholder: 'Select fruit recognition',
          dropdownHelperText: 'Ability to identify fruits',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'fruitsRemarks',
          remarksPlaceholder: 'Describe fruit recognition...',
          remarksHelperText: 'Specific observations on fruits',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Vegetables',
          code: '8.4.8',
          dropdownField: 'vegetables',
          dropdownOptions: ['Yes', 'No'],
          dropdownPlaceholder: 'Select vegetable recognition',
          dropdownHelperText: 'Ability to identify vegetables',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'vegetablesRemarks',
          remarksPlaceholder: 'Describe vegetable recognition...',
          remarksHelperText: 'Specific observations on vegetables',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Animals',
          code: '8.4.9',
          dropdownField: 'animals',
          dropdownOptions: ['Yes', 'No'],
          dropdownPlaceholder: 'Select animal recognition',
          dropdownHelperText: 'Ability to identify animals',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'animalsRemarks',
          remarksPlaceholder: 'Describe animal recognition...',
          remarksHelperText: 'Specific observations on animals',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Vehicles',
          code: '8.4.10',
          dropdownField: 'vehicles',
          dropdownOptions: ['Yes', 'No'],
          dropdownPlaceholder: 'Select vehicle recognition',
          dropdownHelperText: 'Ability to identify vehicles',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'vehiclesRemarks',
          remarksPlaceholder: 'Describe vehicle recognition...',
          remarksHelperText: 'Specific observations on vehicles',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Picture Reading',
          code: '8.4.11',
          textareaField: 'pictureReading',
          textareaPlaceholder: 'Describe picture reading abilities and observations...',
          textareaHelperText: 'Ability to interpret and describe pictures',
          textareaValidationRules: {
            required: false,
            maxLength: 800,
            validateOnChange: true,
          },
          isTextarea: true
        },
        {
          label: 'Any Other Relevant Information',
          code: '8.4.12',
          textareaField: 'preAcademicsOtherInfo',
          textareaPlaceholder: 'Enter additional details about pre-academic skills...',
          textareaHelperText: 'Additional pre-academic observations',
          textareaValidationRules: {
            required: false,
            maxLength: 1000,
            validateOnChange: true,
          },
          isTextarea: true
        }
      ]
    },
    {
      name: 'readingAssessment',
      title: 'Reading Assessment',
      subtitle: 'Reading skills and comprehension',
      icon: <School sx={{ fontSize: 28 }} />,
      color: '#fef3c7',
      gradient: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
      fieldGroups: [
        {
          label: 'Overall Reading Status',
          code: '8.5.1.0',
          dropdownField: 'overallReadingStatus',
          dropdownOptions: ['Achieved', 'Partially Achieved', 'Not Achieved', 'No Exposure', 'Not Applicable'],
          dropdownPlaceholder: 'Select overall reading status',
          dropdownHelperText: 'General reading ability level',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'overallReadingStatusRemarks',
          remarksPlaceholder: 'Describe overall reading abilities...',
          remarksHelperText: 'General reading observations',
          remarksValidationRules: {
            required: false,
            maxLength: 500,
            validateOnChange: true,
          }
        },
        {
          label: 'Alphabets',
          code: '8.5.1.1',
          dropdownField: 'alphabets',
          dropdownOptions: ['Yes', 'No'],
          dropdownPlaceholder: 'Select alphabet recognition',
          dropdownHelperText: 'Ability to recognize alphabets',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'alphabetsRemarks',
          remarksPlaceholder: 'Describe alphabet recognition...',
          remarksHelperText: 'Specific observations on alphabets',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Words',
          code: '8.5.1.2',
          dropdownField: 'words',
          dropdownOptions: ['Yes', 'No'],
          dropdownPlaceholder: 'Select word reading ability',
          dropdownHelperText: 'Ability to read words',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'wordsRemarks',
          remarksPlaceholder: 'Describe word reading...',
          remarksHelperText: 'Specific observations on words',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Sentences',
          code: '8.5.1.3',
          dropdownField: 'sentences',
          dropdownOptions: ['Yes', 'No'],
          dropdownPlaceholder: 'Select sentence reading ability',
          dropdownHelperText: 'Ability to read sentences',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'sentencesRemarks',
          remarksPlaceholder: 'Describe sentence reading...',
          remarksHelperText: 'Specific observations on sentences',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Paragraphs',
          code: '8.5.1.4',
          dropdownField: 'paragraphs',
          dropdownOptions: ['Yes', 'No'],
          dropdownPlaceholder: 'Select paragraph reading ability',
          dropdownHelperText: 'Ability to read paragraphs',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'paragraphsRemarks',
          remarksPlaceholder: 'Describe paragraph reading...',
          remarksHelperText: 'Specific observations on paragraphs',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Comprehension',
          code: '8.5.1.5',
          dropdownField: 'comprehension',
          dropdownOptions: ['Yes', 'No'],
          dropdownPlaceholder: 'Select comprehension ability',
          dropdownHelperText: 'Ability to comprehend reading',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'comprehensionRemarks',
          remarksPlaceholder: 'Describe reading comprehension...',
          remarksHelperText: 'Specific observations on comprehension',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Any Other Relevant Information',
          code: '8.5.1.6',
          textareaField: 'readingOtherInfo',
          textareaPlaceholder: 'Enter additional details about reading skills...',
          textareaHelperText: 'Additional reading observations',
          textareaValidationRules: {
            required: false,
            maxLength: 1000,
            validateOnChange: true,
          },
          isTextarea: true
        }
      ]
    },
    {
      name: 'writingAssessment',
      title: 'Writing Assessment',
      subtitle: 'Writing skills and abilities',
      icon: <Create sx={{ fontSize: 28 }} />,
      color: '#d1fae5',
      gradient: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
      fieldGroups: [
        {
          label: 'Overall Writing Status',
          code: '8.6.1',
          dropdownField: 'overallWritingStatus',
          dropdownOptions: ['Achieved', 'Partially Achieved', 'Not Achieved', 'No Exposure', 'Not Applicable'],
          dropdownPlaceholder: 'Select overall writing status',
          dropdownHelperText: 'General writing ability level',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'overallWritingStatusRemarks',
          remarksPlaceholder: 'Describe overall writing abilities...',
          remarksHelperText: 'General writing observations',
          remarksValidationRules: {
            required: false,
            maxLength: 500,
            validateOnChange: true,
          }
        },
        {
          label: 'Writing Ability',
          code: '8.6.2',
          dropdownField: 'writingAbility',
          dropdownOptions: ['Achieved', 'Partially Achieved'],
          dropdownPlaceholder: 'Select writing ability level',
          dropdownHelperText: 'Level of writing skill achievement',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'writingAbilityRemarks',
          remarksPlaceholder: 'Describe writing ability...',
          remarksHelperText: 'Specific observations on writing',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Tracing',
          code: '8.6.3',
          dropdownField: 'tracing',
          dropdownOptions: ['Yes', 'No'],
          dropdownPlaceholder: 'Select tracing ability',
          dropdownHelperText: 'Ability to trace letters/words',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'tracingRemarks',
          remarksPlaceholder: 'Describe tracing abilities...',
          remarksHelperText: 'Specific observations on tracing',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Copying',
          code: '8.6.4',
          dropdownField: 'copying',
          dropdownOptions: ['Yes', 'No'],
          dropdownPlaceholder: 'Select copying ability',
          dropdownHelperText: 'Ability to copy letters/words',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'copyingRemarks',
          remarksPlaceholder: 'Describe copying abilities...',
          remarksHelperText: 'Specific observations on copying',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Word Writing',
          code: '8.6.5',
          dropdownField: 'wordWriting',
          dropdownOptions: ['With Mistakes', 'Without Mistakes'],
          dropdownPlaceholder: 'Select word writing accuracy',
          dropdownHelperText: 'Accuracy in writing words',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'wordWritingRemarks',
          remarksPlaceholder: 'Describe word writing...',
          remarksHelperText: 'Specific observations on word writing',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Sentence Writing',
          code: '8.6.6',
          dropdownField: 'sentenceWriting',
          dropdownOptions: ['With Mistakes', 'Without Mistakes'],
          dropdownPlaceholder: 'Select sentence writing accuracy',
          dropdownHelperText: 'Accuracy in writing sentences',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'sentenceWritingRemarks',
          remarksPlaceholder: 'Describe sentence writing...',
          remarksHelperText: 'Specific observations on sentence writing',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Paragraph Writing',
          code: '8.6.7',
          dropdownField: 'paragraphWriting',
          dropdownOptions: ['With Mistakes', 'Without Mistakes'],
          dropdownPlaceholder: 'Select paragraph writing accuracy',
          dropdownHelperText: 'Accuracy in writing paragraphs',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'paragraphWritingRemarks',
          remarksPlaceholder: 'Describe paragraph writing...',
          remarksHelperText: 'Specific observations on paragraph writing',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Any Other Relevant Information',
          code: '8.6.8',
          textareaField: 'writingOtherInfo',
          textareaPlaceholder: 'Enter additional details about writing skills...',
          textareaHelperText: 'Additional writing observations',
          textareaValidationRules: {
            required: false,
            maxLength: 1000,
            validateOnChange: true,
          },
          isTextarea: true
        }
      ]
    },
    {
      name: 'arithmeticAssessment',
      title: 'Arithmetic & Application',
      subtitle: 'Mathematical skills and problem solving',
      icon: <Calculate sx={{ fontSize: 28 }} />,
      color: '#fed7d7',
      gradient: 'linear-gradient(135deg, #fed7d7 0%, #fbb6b6 100%)',
      fieldGroups: [
        {
          label: 'Overall Arithmetic Status',
          code: '8.8.1',
          dropdownField: 'overallArithmeticStatus',
          dropdownOptions: ['Achieved', 'Partially Achieved', 'Not Achieved', 'No Exposure', 'Not Applicable'],
          dropdownPlaceholder: 'Select overall arithmetic status',
          dropdownHelperText: 'General arithmetic ability level',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'overallArithmeticStatusRemarks',
          remarksPlaceholder: 'Describe overall arithmetic abilities...',
          remarksHelperText: 'General arithmetic observations',
          remarksValidationRules: {
            required: false,
            maxLength: 500,
            validateOnChange: true,
          }
        },
        {
          label: 'Meaningful Counting',
          code: '8.8.2',
          dropdownField: 'meaningfulCounting',
          dropdownOptions: ['Yes', 'No'],
          dropdownPlaceholder: 'Select counting ability',
          dropdownHelperText: 'Ability to count meaningfully',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'meaningfulCountingRemarks',
          remarksPlaceholder: 'Describe counting abilities...',
          remarksHelperText: 'Specific observations on counting',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Addition',
          code: '8.8.3',
          dropdownField: 'addition',
          dropdownOptions: ['Yes', 'No'],
          dropdownPlaceholder: 'Select addition ability',
          dropdownHelperText: 'Ability to perform addition',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'additionRemarks',
          remarksPlaceholder: 'Describe addition abilities...',
          remarksHelperText: 'Specific observations on addition',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Subtraction',
          code: '8.8.4',
          dropdownField: 'subtraction',
          dropdownOptions: ['Yes', 'No'],
          dropdownPlaceholder: 'Select subtraction ability',
          dropdownHelperText: 'Ability to perform subtraction',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'subtractionRemarks',
          remarksPlaceholder: 'Describe subtraction abilities...',
          remarksHelperText: 'Specific observations on subtraction',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Multiplication',
          code: '8.8.5',
          dropdownField: 'multiplication',
          dropdownOptions: ['Yes', 'No'],
          dropdownPlaceholder: 'Select multiplication ability',
          dropdownHelperText: 'Ability to perform multiplication',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'multiplicationRemarks',
          remarksPlaceholder: 'Describe multiplication abilities...',
          remarksHelperText: 'Specific observations on multiplication',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Division',
          code: '8.8.6',
          dropdownField: 'division',
          dropdownOptions: ['Yes', 'No'],
          dropdownPlaceholder: 'Select division ability',
          dropdownHelperText: 'Ability to perform division',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'divisionRemarks',
          remarksPlaceholder: 'Describe division abilities...',
          remarksHelperText: 'Specific observations on division',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Statement Problems',
          code: '8.8.7',
          dropdownField: 'statementProblems',
          dropdownOptions: ['Yes', 'No'],
          dropdownPlaceholder: 'Select problem-solving ability',
          dropdownHelperText: 'Ability to solve word problems',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'statementProblemsRemarks',
          remarksPlaceholder: 'Describe problem-solving abilities...',
          remarksHelperText: 'Specific observations on word problems',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Time',
          code: '8.8.8',
          dropdownField: 'time',
          dropdownOptions: ['Yes', 'No'],
          dropdownPlaceholder: 'Select time telling ability',
          dropdownHelperText: 'Ability to tell time',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'timeRemarks',
          remarksPlaceholder: 'Describe time telling abilities...',
          remarksHelperText: 'Specific observations on time',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Money',
          code: '8.8.9',
          dropdownField: 'money',
          dropdownOptions: ['Yes', 'No'],
          dropdownPlaceholder: 'Select money handling ability',
          dropdownHelperText: 'Ability to handle money',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'moneyRemarks',
          remarksPlaceholder: 'Describe money handling abilities...',
          remarksHelperText: 'Specific observations on money',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Measurement',
          code: '8.8.10',
          dropdownField: 'measurement',
          dropdownOptions: ['Yes', 'No'],
          dropdownPlaceholder: 'Select measurement ability',
          dropdownHelperText: 'Ability to understand measurements',
          dropdownValidationRules: {
            required: true,
            validateOnChange: true,
          },
          remarksField: 'measurementRemarks',
          remarksPlaceholder: 'Describe measurement abilities...',
          remarksHelperText: 'Specific observations on measurement',
          remarksValidationRules: {
            required: false,
            maxLength: 300,
            validateOnChange: true,
          }
        },
        {
          label: 'Any Other Relevant Information',
          code: '8.8.11',
          textareaField: 'arithmeticOtherInfo',
          textareaPlaceholder: 'Enter additional details about arithmetic skills...',
          textareaHelperText: 'Additional arithmetic observations',
          textareaValidationRules: {
            required: false,
            maxLength: 1000,
            validateOnChange: true,
          },
          isTextarea: true
        }
      ]
    }
  ], []);

  return (
    <Box sx={{ background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)', p: 3, borderRadius: 3 }}>
      <Grid container spacing={3}>
        {assessmentSections.map((section) => (
          <Grid size={{ xs: 12 }} key={section.name}>
            <StyledAccordion>
              <StyledAccordionSummary
                expandIcon={<ExpandMore />}
                bgcolor={section.color}
                sx={{ background: section.gradient }}
              >
                <Box display="flex" alignItems="center" width="100%">
                  <IconWrapper>
                    {section.icon}
                  </IconWrapper>
                  <Box flex={1}>
                    <Typography variant="h6" fontWeight="600" sx={{ fontSize: '1.1rem', color: '#2d3748' }}>
                      {section.title}
                    </Typography>
                    {section.subtitle && (
                      <Typography variant="body2" sx={{ opacity: 0.8, fontSize: '0.875rem', color: '#4a5568' }}>
                        {section.subtitle}
                      </Typography>
                    )}
                  </Box>
                  <Chip
                    label={`${section.fieldGroups.length} Field${section.fieldGroups.length > 1 ? 's' : ''}`}
                    size="small"
                    sx={{
                      backgroundColor: 'rgba(255,255,255,0.6)',
                      color: '#4a5568',
                      fontWeight: '500',
                      border: '1px solid rgba(255,255,255,0.4)',
                    }}
                  />
                </Box>
              </StyledAccordionSummary>

              <AccordionDetails sx={{ p: 4, backgroundColor: '#f8fafc' }}>
                <Grid container spacing={3}>
                  {section.fieldGroups.map((fieldGroup, index) => (
                    <Grid size={{ xs: 12, md: 6 }} key={index}>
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
                            <Typography variant="h6" fontWeight="600" color="text.primary" sx={{ fontSize: '0.95rem' }}>
                              {fieldGroup.label}
                              {fieldGroup.isTextarea 
                                ? fieldGroup.textareaValidationRules?.required 
                                : fieldGroup.dropdownValidationRules?.required
                              && (
                                <Box component="span" sx={{ color: '#f44336', ml: 0.5 }}>
                                  *
                                </Box>
                              )}
                            </Typography>
                            {fieldGroup.code && (
                              <Chip
                                label={fieldGroup.code}
                                size="small"
                                variant="outlined"
                                sx={{
                                  borderColor: '#a0aec0',
                                  color: '#4a5568',
                                  fontWeight: '500',
                                }}
                              />
                            )}
                          </Box>

                          {/* Card Content - Dropdown + Remarks OR Textarea */}
                          <Grid container spacing={2}>
                            {fieldGroup.isTextarea ? (
                              renderTextareaField(fieldGroup, section)
                            ) : (
                              renderDropdownWithRemarks(fieldGroup, section)
                            )}
                          </Grid>
                        </CardContent>
                      </ModernCard>
                    </Grid>
                  ))}
                </Grid>
              </AccordionDetails>
            </StyledAccordion>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default AssessmentSection;