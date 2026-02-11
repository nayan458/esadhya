// src/sections/CaseHistorySection.jsx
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
  Autocomplete,
  IconButton,
  Button,
  FormHelperText
} from '@mui/material';
import {
  ExpandMore,
  Description,
  MedicalServices,
  AddCircleOutline,
  DeleteOutline,
  History as HistoryIcon,
  Clear as ClearIcon
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';

// Validation utility (same as in other sections)
const validateField = (fieldName, value, options = {}) => {
  // Early return for non-required fields that are empty
  if (!options.required && (value === undefined || value === null || value === '')) {
    return null;
  }

  const stringValue = value === undefined || value === null ? '' : String(value).trim();
  const lowercaseName = fieldName.toLowerCase();

  // Required field validation - check first
  if (options.required) {
    // Handle arrays (for autocomplete-multiple)
    if (Array.isArray(value)) {
      if (value.length === 0) {
        return 'At least one item must be selected';
      }
    }
    // Handle empty strings
    else if (stringValue === '') {
      return 'This field is required';
    }
    // Handle null/undefined
    else if (value === null || value === undefined) {
      return 'This field is required';
    }
  }

  // Name validation (only for text fields with "name" in field name)
  if (lowercaseName.includes('name') && !lowercaseName.includes('filename') && stringValue !== '') {
    if (!/^[A-Za-z\s\.\-']+$/.test(stringValue)) {
      return 'Only letters, spaces, dots, hyphens, and apostrophes allowed';
    }
    if (stringValue.length < 2) {
      return 'Must be at least 2 characters';
    }
  }

  // Length validation (only for non-empty strings)
  if (stringValue !== '') {
    if (options.minLength && stringValue.length < options.minLength) {
      return `Minimum ${options.minLength} characters required`;
    }

    if (options.maxLength && stringValue.length > options.maxLength) {
      return `Maximum ${options.maxLength} characters allowed`;
    }
  }

  // Pattern validation (only for non-empty strings)
  if (options.pattern && stringValue !== '' && !new RegExp(options.pattern).test(stringValue)) {
    return options.patternMessage || 'Invalid format';
  }

  return null;
};

// Validate complaint row
const validateComplaintRow = (complaint, index) => {
  const errors = [];

  if (!complaint.verbatim || complaint.verbatim.trim() === '') {
    errors.push(`Row ${index + 1}: Complaint description is required`);
  }

  if (complaint.verbatim && complaint.verbatim.trim().length < 5) {
    errors.push(`Row ${index + 1}: Complaint description must be at least 5 characters`);
  }

  return errors;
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

// Options
const PURPOSEOPTIONS = [
  'Intervention/Treatment',
  'IQ Report',
  'Court Case',
  'To know the current functioning level of the child',
  'Others (Specify)'
];

const CONSULTATIONNATUREOPTIONS = ['Medical', 'Faith Healers'];
const CONSULTATIONNAMEOPTIONS = ['Allopathy', 'Ayurvedic', 'Homeopathy', 'Herbal', 'Unani', 'Others (Specify)'];
const TREATMENTTYPEOPTIONS = ['Medical', 'Psychological', 'Educational', 'Therapeutic'];
const THERAPYTYPEOPTIONS = ['Physiotherapy (PT)', 'Speech Therapy (ST)', 'Occupational Therapy (OT)', 'Others (Specify)'];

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

const CaseHistorySection = ({ formData, updateFormData }) => {
  // Local state for instant UI updates and errors
  const [localValues, setLocalValues] = useState(formData || {});
  const [fieldErrors, setFieldErrors] = useState({});
  const [touchedFields, setTouchedFields] = useState({});
  const [complaintErrors, setComplaintErrors] = useState([]);
  const [showPurposeOtherField, setShowPurposeOtherField] = useState(false);
  const [showConsultationNameOtherField, setShowConsultationNameOtherField] = useState(false);
  const [showTherapyOtherField, setShowTherapyOtherField] = useState(false);

  // Update local state when formData changes from parent
  useEffect(() => {
    setLocalValues(formData || {});

    if (formData.purposeOfVisit?.includes('Others (Specify)')) {
      setShowPurposeOtherField(true);
    } else {
      setShowPurposeOtherField(false);
    }

    if (formData.consultationName === 'Others (Specify)') {
      setShowConsultationNameOtherField(true);
    } else {
      setShowConsultationNameOtherField(false);
    }

    if (formData.therapyType?.includes('Others (Specify)')) {
      setShowTherapyOtherField(true);
    } else {
      setShowTherapyOtherField(false);
    }
  }, [formData]);

  // Immediate handler - updates local state instantly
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

  // Handler for textarea inputs
  const handleTextareaChange = useCallback((field, value, validationRules = {}) => {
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

  // Handler for autocomplete with validation
  const handleAutocompleteChange = useCallback((field, value, validationRules = {}) => {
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

  // Special handlers for dropdowns with dependencies
  const handlePurposeChange = useCallback((value) => {
    setLocalValues(prev => ({ ...prev, purposeOfVisit: value }));

    // Handle "Others" field visibility
    if (value.includes('Others (Specify)')) {
      setShowPurposeOtherField(true);
    } else {
      setShowPurposeOtherField(false);
      // Clear other field if "Others" is not selected
      handleChangeImmediate('purposeOfVisitOther', '');
      updateFormData({ ...formData, purposeOfVisit: value, purposeOfVisitOther: '' });
      return;
    }

    updateFormData({ ...formData, purposeOfVisit: value });
  }, [formData, updateFormData, handleChangeImmediate]);

  const handleConsultationNameChange = useCallback((value) => {
    setLocalValues(prev => ({ ...prev, consultationName: value }));

    // Handle "Others" field visibility
    if (value === 'Others (Specify)') {
      setShowConsultationNameOtherField(true);
    } else {
      setShowConsultationNameOtherField(false);
      // Clear other field if "Others" is not selected
      handleChangeImmediate('consultationNameOther', '');
      updateFormData({ ...formData, consultationName: value, consultationNameOther: '' });
      return;
    }

    updateFormData({ ...formData, consultationName: value });
  }, [formData, updateFormData, handleChangeImmediate]);

  const handleTherapyTypeChange = useCallback((value) => {
    setLocalValues(prev => ({ ...prev, therapyType: value }));

    // Handle "Others" field visibility
    if (value.includes('Others (Specify)')) {
      setShowTherapyOtherField(true);
    } else {
      setShowTherapyOtherField(false);
      // Clear other field if "Others" is not selected
      handleChangeImmediate('therapyTypeOther', '');
      updateFormData({ ...formData, therapyType: value, therapyTypeOther: '' });
      return;
    }

    updateFormData({ ...formData, therapyType: value });
  }, [formData, updateFormData, handleChangeImmediate]);

  // Complaint table handlers
  const handleAddComplaint = useCallback(() => {
    const currentComplaints = localValues.presentingComplaintsTable || [];
    const newComplaints = [...currentComplaints, { verbatim: '', onset: '', duration: '' }];
    handleSelectChange('presentingComplaintsTable', newComplaints, {
      required: true,
      validateOnChange: true
    });
  }, [localValues.presentingComplaintsTable, handleSelectChange]);

  const handleDeleteComplaint = useCallback((index) => {
    const currentComplaints = localValues.presentingComplaintsTable || [];
    const newComplaints = currentComplaints.filter((_, i) => i !== index);
    handleSelectChange('presentingComplaintsTable', newComplaints, {
      required: true,
      validateOnChange: true
    });

    // Update complaint errors
    setComplaintErrors(prev => prev.filter((_, i) => i !== index));
  }, [localValues.presentingComplaintsTable, handleSelectChange]);

  const handleComplaintChange = useCallback((index, field, value) => {
    const currentComplaints = localValues.presentingComplaintsTable || [];
    const newComplaints = [...currentComplaints];
    newComplaints[index] = { ...newComplaints[index], [field]: value };

    handleSelectChange('presentingComplaintsTable', newComplaints, {
      required: true,
      validateOnChange: true
    });

    // Validate the specific complaint row
    const rowErrors = validateComplaintRow(newComplaints[index], index);
    setComplaintErrors(prev => {
      const newErrors = [...prev];
      newErrors[index] = rowErrors;
      return newErrors;
    });
  }, [localValues.presentingComplaintsTable, handleSelectChange]);

  // Field configurations with validation rules
  const caseHistorySections = useMemo(() => [
    {
      name: 'purposeOfVisit',
      title: 'Purpose of Visiting the Institution',
      subtitle: 'Reason for seeking services',
      icon: <Description sx={{ fontSize: 28 }} />,
      color: '#dbeafe',
      gradient: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
      fields: [
        {
          name: 'purposeOfVisit',
          label: 'Purpose of Visiting the Institution',
          code: '3.1',
          type: 'autocomplete-multiple',
          options: PURPOSEOPTIONS,
          placeholder: 'Select one or more purposes',
          helperText: 'Select all applicable purposes for the visit',
          validationRules: {
            required: true,
            validateOnChange: true,
          }
        },
        {
          name: 'purposeOfVisitOther',
          label: 'Please specify other purpose',
          code: '3.1.1',
          type: 'text',
          placeholder: 'Enter other purpose...',
          helperText: 'Specify other purpose not listed above',
          showCondition: showPurposeOtherField,
          validationRules: {
            required: showPurposeOtherField,
            minLength: 5,
            maxLength: 200,
            validateOnChange: true,
          }
        }
      ]
    },
    {
      name: 'previousConsultations',
      title: 'Previous Consultations and Treatment',
      subtitle: 'Medical history and prior interventions',
      icon: <MedicalServices sx={{ fontSize: 28 }} />,
      color: '#e0f2fe',
      gradient: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)',
      fields: [
        // {
        //   name: 'previousConsultationsTaken',
        //   label: 'Previous consultations and treatment taken',
        //   code: '3.2.1',
        //   type: 'select',
        //   options: ['Yes', 'No'],
        //   validationRules: {
        //     required: true,
        //     validateOnChange: true,
        //   }
        // },
        {
          name: 'previousConsultationsTaken',
          label: 'Previous consultations and treatment taken',
          code: '3.2.1',
          type: 'select',
          options: ['Yes', 'No'],
          placeholder: 'Select an option', // Add this
          validationRules: {
            required: true,
            validateOnChange: true,
          }
        },
        {
          name: 'consultationNature',
          label: 'Nature of consultations',
          code: '3.2.2',
          type: 'select',
          options: CONSULTATIONNATUREOPTIONS,
          showCondition: localValues.previousConsultationsTaken === 'Yes',
          validationRules: {
            required: localValues.previousConsultationsTaken === 'Yes',
            validateOnChange: true,
          }
        },
        {
          name: 'consultationName',
          label: 'Name of consultation',
          code: '3.2.3',
          type: 'select',
          options: CONSULTATIONNAMEOPTIONS,
          showCondition: localValues.previousConsultationsTaken === 'Yes',
          validationRules: {
            required: localValues.previousConsultationsTaken === 'Yes',
            validateOnChange: true,
          }
        },
        {
          name: 'consultationNameOther',
          label: 'Please specify other consultation',
          code: '3.2.3.1',
          type: 'text',
          placeholder: 'Enter consultation name...',
          showCondition: localValues.previousConsultationsTaken === 'Yes' && showConsultationNameOtherField,
          validationRules: {
            required: localValues.previousConsultationsTaken === 'Yes' && showConsultationNameOtherField,
            minLength: 3,
            maxLength: 100,
            validateOnChange: true,
          }
        },
        {
          name: 'treatmentUndergone',
          label: 'Treatment undergone',
          code: '3.2.4',
          type: 'select',
          options: ['Yes', 'No'],
          showCondition: localValues.previousConsultationsTaken === 'Yes',
          validationRules: {
            required: localValues.previousConsultationsTaken === 'Yes',
            validateOnChange: true,
          }
        },
        {
          name: 'treatmentType',
          label: 'Type of treatment',
          code: '3.2.5',
          type: 'autocomplete-multiple',
          options: TREATMENTTYPEOPTIONS,
          showCondition: localValues.treatmentUndergone === 'Yes',
          validationRules: {
            required: localValues.treatmentUndergone === 'Yes',
            validateOnChange: true,
          }
        },
        {
          name: 'therapyType',
          label: 'Therapy type',
          code: '3.2.6',
          type: 'autocomplete-multiple',
          options: THERAPYTYPEOPTIONS,
          showCondition: localValues.treatmentType?.includes('Therapeutic'),
          validationRules: {
            required: localValues.treatmentType?.includes('Therapeutic'),
            validateOnChange: true,
          }
        },
        {
          name: 'therapyTypeOther',
          label: 'Please specify other therapy type',
          code: '3.2.6.1',
          type: 'text',
          placeholder: 'Enter therapy type...',
          showCondition: localValues.treatmentType?.includes('Therapeutic') && showTherapyOtherField,
          validationRules: {
            required: localValues.treatmentType?.includes('Therapeutic') && showTherapyOtherField,
            minLength: 3,
            maxLength: 100,
            validateOnChange: true,
          }
        }
      ]
    },
    {
      name: 'presentingComplaints',
      title: 'Presenting Complaints',
      subtitle: 'Current concerns and symptoms',
      icon: <HistoryIcon sx={{ fontSize: 28 }} />,
      color: '#fce7f3',
      gradient: 'linear-gradient(135deg, #fce7f3 0%, #fed7d7 100%)',
      fields: [
        {
          name: 'presentingComplaintsTable',
          label: 'Presenting Complaints',
          code: '3.3',
          type: 'dynamic-table',
          helperText: 'Add multiple complaints with onset and duration details'
        }
      ]
    },
    {
      name: 'historyOfPresentingIllness',
      title: 'History of Presenting Illness (HOPI)',
      subtitle: 'Detailed history of current condition',
      icon: <Description sx={{ fontSize: 28 }} />,
      color: '#ede9fe',
      gradient: 'linear-gradient(135deg, #ede9fe 0%, #e0e7ff 100%)',
      fields: [
        {
          name: 'historyOfPresentCondition',
          label: 'History of Present Condition',
          code: '3.4',
          type: 'textarea-large',
          placeholder: 'Provide detailed history of the present condition...',
          helperText: 'Comprehensive description of the current illness and its progression',
          validationRules: {
            required: true,
            minLength: 20,
            maxLength: 5000,
            validateOnChange: true,
          }
        }
      ]
    }
  ], [
    localValues.previousConsultationsTaken,
    localValues.treatmentUndergone,
    localValues.treatmentType,
    showPurposeOtherField,
    showConsultationNameOtherField,
    showTherapyOtherField
  ]);

  // Render different field types
  const renderField = useCallback((fieldConfig, section) => {

    if (fieldConfig.showCondition !== undefined && !fieldConfig.showCondition) {
      return null;
    }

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
      case 'textarea':
      case 'textarea-large':
        return (
          <TextField
            {...commonProps}
            multiline
            rows={type === 'textarea-large' ? 8 : 4}
            onChange={(e) => handleTextareaChange(name, e.target.value, validationRules)}
            InputProps={{
              endAdornment: value && (
                <IconButton
                  size="small"
                  onClick={() => handleClearField(name)}
                  sx={{ mr: -1, mt: -2 }}
                >
                  <ClearIcon fontSize="small" />
                </IconButton>
              ),
            }}
          />
        );

      case 'text':
        return (
          <TextField
            {...commonProps}
            onChange={(e) => handleTextChange(name, e.target.value, validationRules)}
            InputProps={{
              endAdornment: value && (
                <IconButton
                  size="small"
                  onClick={() => handleClearField(name)}
                  sx={{ mr: -1 }}
                >
                  <ClearIcon fontSize="small" />
                </IconButton>
              ),
            }}
          />
        );

      case 'select':
        const hasValue = value && value !== '';
        const selectId = `${name}-select`;
        const labelId = `${name}-label`;

        return (
          <FormControl
            fullWidth
            error={Boolean(showError)}
            sx={{
              mb: 2,
              '& .MuiOutlinedInput-root': {
                borderRadius: '12px',
                '&:hover .MuiOutlinedInput-notchedOutline': {
                  borderColor: showError ? '#f44336' : 'rgba(0, 0, 0, 0.23)',
                },
              },
            }}
          >
            <InputLabel
              id={labelId}
              htmlFor={selectId}
              shrink={true}
              sx={{
                transform: 'translate(14px, -9px) scale(0.75)',
                backgroundColor: '#ffffff',
                px: 1,
                '&.Mui-focused': {
                  color: showError ? '#f44336' : '#1976d2',
                },
                '&.Mui-error': {
                  color: '#f44336',
                },
              }}
            >
              {label}
              {validationRules.required && (
                <Box component="span" sx={{ color: '#f44336', ml: 0.5 }}>
                  *
                </Box>
              )}
            </InputLabel>
            <Select
              labelId={labelId}
              id={selectId}
              value={value}
              onChange={(e) => {
                if (name === 'consultationName') {
                  handleConsultationNameChange(e.target.value);
                } else {
                  handleSelectChange(name, e.target.value, validationRules);
                }
              }}
              onBlur={(e) => handleBlur(name, e.target.value, validationRules)}
              label={label}
              displayEmpty
              sx={{
                borderRadius: '12px',
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: showError ? '#f44336' : 'rgba(0, 0, 0, 0.23)',
                  borderWidth: showError ? '2px' : '1px',
                },
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                  borderColor: showError ? '#f44336' : '#1976d2',
                  borderWidth: '2px',
                },
              }}
              MenuProps={{
                PaperProps: {
                  sx: {
                    borderRadius: '12px',
                    marginTop: '8px',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                    maxHeight: 300,
                  }
                }
              }}
              endAdornment={hasValue && (
                <IconButton
                  size="small"
                  onClick={() => {
                    if (name === 'consultationName') {
                      handleConsultationNameChange('');
                    } else {
                      handleSelectChange(name, '', validationRules);
                    }
                  }}
                  sx={{
                    mr: 1,
                    '&:hover': {
                      backgroundColor: 'rgba(0, 0, 0, 0.04)',
                    }
                  }}
                >
                  <ClearIcon fontSize="small" />
                </IconButton>
              )}
            >
              <MenuItem value="">
                <em>{placeholder || 'Select an option'}</em>
              </MenuItem>
              {options.map((option) => (
                <MenuItem
                  key={option}
                  value={option}
                  sx={{
                    '&:hover': {
                      backgroundColor: 'rgba(25, 118, 210, 0.08)',
                    },
                    '&.Mui-selected': {
                      backgroundColor: 'rgba(25, 118, 210, 0.16)',
                      '&:hover': {
                        backgroundColor: 'rgba(25, 118, 210, 0.24)',
                      },
                    },
                  }}
                >
                  {option}
                </MenuItem>
              ))}
            </Select>
            {showError && (
              <FormHelperText
                error
                sx={{
                  ml: '14px',
                  mt: '3px',
                  fontSize: '0.75rem',
                }}
              >
                {error}
              </FormHelperText>
            )}
            {!showError && helperText && (
              <FormHelperText
                sx={{
                  ml: '14px',
                  mt: '3px',
                  fontSize: '0.75rem',
                  color: 'text.secondary',
                }}
              >
                {helperText}
              </FormHelperText>
            )}
          </FormControl>
        );

      case 'autocomplete-multiple':
        const isPurposeOfVisit = name === 'purposeOfVisit';
        const isTherapyType = name === 'therapyType';

        return (
          <Autocomplete
            multiple
            options={options}
            value={value || []}
            onChange={(event, newValue) => {
              if (isPurposeOfVisit) {
                handlePurposeChange(newValue);
              } else if (isTherapyType) {
                handleTherapyTypeChange(newValue);
              } else {
                handleAutocompleteChange(name, newValue, validationRules);
              }
            }}
            onBlur={() => handleBlur(name, value, validationRules)}
            renderInput={(params) => (
              <TextField
                {...params}
                label={label}
                placeholder={placeholder}
                error={Boolean(showError)}
                helperText={showError ? error : helperText} // Only show error here
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '12px',
                    borderColor: showError ? '#f44336' : undefined,
                    '&.Mui-focused': {
                      '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: showError ? '#f44336' : '#1976d2',
                        borderWidth: showError ? '2px' : '1px',
                      },
                    },
                    '&:hover': {
                      '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: showError ? '#f44336' : 'rgba(0, 0, 0, 0.23)',
                      },
                    },
                  },
                  '& .MuiFormLabel-root.Mui-focused': {
                    color: showError ? '#f44336' : '#1976d2',
                  },
                }}
              />
            )}
            renderTags={(value, getTagProps) =>
              value.map((option, index) => (
                <Chip
                  label={option}
                  {...getTagProps({ index })}
                  size="small"
                  key={option}
                  onDelete={() => {
                    const newValue = [...value];
                    newValue.splice(index, 1);
                    if (isPurposeOfVisit) {
                      handlePurposeChange(newValue);
                    } else if (isTherapyType) {
                      handleTherapyTypeChange(newValue);
                    } else {
                      handleAutocompleteChange(name, newValue, validationRules);
                    }
                  }}
                />
              ))
            }
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '12px',
                minHeight: '56px',
              }
            }}
            ChipProps={{
              sx: {
                borderRadius: '6px',
                margin: '2px',
              }
            }}
          />
        );

      case 'dynamic-table':
        const complaints = localValues.presentingComplaintsTable || [];
        const tableHasErrors = complaintErrors.some(errors => errors && errors.length > 0);

        return (
          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
              {helperText}
            </Typography>

            {tableHasErrors && (
              <Box sx={{ mb: 2, p: 2, bgcolor: '#fff5f5', borderRadius: '8px', border: '1px solid #fed7d7' }}>
                <Typography variant="caption" color="error">
                  Please fix the following errors:
                </Typography>
                {complaintErrors.map((errors, index) =>
                  errors?.map((error, errorIndex) => (
                    <Typography key={`${index}-${errorIndex}`} variant="caption" color="error" sx={{ display: 'block', ml: 1 }}>
                      • {error}
                    </Typography>
                  ))
                )}
              </Box>
            )}

            {complaints.map((complaint, index) => {
              const rowErrors = complaintErrors[index] || [];
              const rowHasErrors = rowErrors.length > 0;

              return (
                <Box
                  key={index}
                  sx={{
                    mb: 2,
                    p: 2,
                    border: rowHasErrors ? '1px solid #f44336' : '1px solid #e0e0e0',
                    borderRadius: '12px',
                    background: rowHasErrors ? '#fff5f5' : '#fafbfc',
                  }}
                >
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12, md: 5 }}>
                      <TextField
                        fullWidth
                        label="Record Verbatim *"
                        placeholder="Describe the complaint..."
                        value={complaint.verbatim || ''}
                        onChange={(e) =>
                          handleComplaintChange(index, 'verbatim', e.target.value)
                        }
                        onBlur={() => {
                          const errors = validateComplaintRow(complaint, index);
                          setComplaintErrors(prev => {
                            const newErrors = [...prev];
                            newErrors[index] = errors;
                            return newErrors;
                          });
                        }}
                        size="small"
                        error={rowErrors.some(e => e.includes('description'))}
                        helperText={rowErrors.find(e => e.includes('description'))}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, md: 3 }}>
                      <TextField
                        fullWidth
                        label="Onset"
                        placeholder="e.g., 2 years ago"
                        value={complaint.onset || ''}
                        onChange={(e) =>
                          handleComplaintChange(index, 'onset', e.target.value)
                        }
                        size="small"
                      />
                    </Grid>
                    <Grid size={{ xs: 12, md: 3 }}>
                      <TextField
                        fullWidth
                        label="Duration"
                        placeholder="e.g., 6 months"
                        value={complaint.duration || ''}
                        onChange={(e) =>
                          handleComplaintChange(index, 'duration', e.target.value)
                        }
                        size="small"
                      />
                    </Grid>
                    <Grid size={{ xs: 12, md: 1 }}>
                      <IconButton
                        color="error"
                        onClick={() => handleDeleteComplaint(index)}
                        sx={{ mt: 0.5 }}
                      >
                        <DeleteOutline />
                      </IconButton>
                    </Grid>
                  </Grid>
                </Box>
              );
            })}

            <Button
              startIcon={<AddCircleOutline />}
              onClick={handleAddComplaint}
              variant="outlined"
              sx={{
                borderRadius: '12px',
                textTransform: 'none',
                fontWeight: 600
              }}
            >
              Add New Row
            </Button>

            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
              * Required field. At least one complaint must be added.
            </Typography>
          </Box>
        );

      default:
        return null;
    }
  }, [
    localValues,
    fieldErrors,
    touchedFields,
    complaintErrors,
    handleTextChange,
    handleTextareaChange,
    handleSelectChange,
    handleAutocompleteChange,
    handlePurposeChange,
    handleConsultationNameChange,
    handleTherapyTypeChange,
    handleBlur,
    handleClearField,
    handleComplaintChange,
    handleDeleteComplaint
  ]);

  return (
    <Box sx={{ background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)', p: 3, borderRadius: 3 }}>
      <Grid container spacing={3}>
        {caseHistorySections.map((section) => {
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
                    {section.fields.map((field) => {
                      if (field.showCondition !== undefined && !field.showCondition) {
                        return null;
                      }
                      return (
                        <Grid size={{ xs: 12, md: field.type === 'dynamic-table' || field.type === 'textarea-large' ? 12 : 6 }} key={field.name}>
                          <ModernCard elevation={0}>
                            <CardContent sx={{ p: 3 }}>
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
                              <Box sx={{ '& > *:not(:last-child)': { mb: 2 } }}>
                                {renderField(field, section.gradient)}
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

export default CaseHistorySection;