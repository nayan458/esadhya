// src/sections/DemographicsSection.jsx
import React, { useCallback, useMemo, useState, useEffect, useRef } from 'react';
import {
  Grid,
  TextField,
  Card,
  CardContent,
  Typography,
  Box,
  Autocomplete,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
} from '@mui/material';
import {
  ExpandMore,
  Person,
  Home,
  AccountBalance,
  School as SchoolIcon,
  Work,
  Clear as ClearIcon,
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';

// Validation utility
const validateField = (fieldName, value, options = {}) => {
  if (value === undefined || value === null || value === '') {
    if (options.required) return 'This field is required';
    return null;
  }

  const stringValue = String(value).trim();
  const lowercaseName = fieldName.toLowerCase();

  // Name validation
  if (lowercaseName.includes('name') && !lowercaseName.includes('filename')) {
    if (!/^[A-Za-z\s\.\-']+$/.test(stringValue)) {
      return 'Only letters, spaces, dots, hyphens, and apostrophes allowed';
    }
    if (stringValue.length < 2) {
      return 'Must be at least 2 characters';
    }
  }

  // Address validation
  if (lowercaseName.includes('address')) {
    if (options.required && stringValue.length < 10) {
      return 'Address must be at least 10 characters long';
    }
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

// Dropdown Options
const EDUCATION_OPTIONS = [
  'Post Graduate (M.Sc/M.A/M.Com/MBA etc.)',
  'Graduate (B.Sc/B.A/B.Com/B.Tech etc.)',
  'Post Doctoral (Ph.D)',
  'Diploma/ITI',
  '12th Standard/Intermediate/HSC',
  '10th Standard/SSC/Matriculation',
  '8th Standard',
  'Primary Education (1st-7th)',
  'Illiterate',
  'Others'
];

const OCCUPATION_OPTIONS = [
  'Government Service',
  'Private Service',
  'Self-Employed/Business',
  'Teacher/Professor',
  'Doctor/Medical Professional',
  'Engineer',
  'Lawyer/Advocate',
  'Homemaker',
  'Farmer/Agriculture',
  'Daily Wage Worker',
  'Unemployed',
  'Retired',
  'Student',
  'Others'
];

const INCOME_RANGES = [
  'Below ₹10,000',
  '₹10,000 - ₹20,000',
  '₹20,000 - ₹30,000',
  '₹30,000 - ₹50,000',
  '₹50,000 - ₹75,000',
  '₹75,000 - ₹1,00,000',
  '₹1,00,000 - ₹1,50,000',
  'Above ₹1,50,000',
  'Prefer not to disclose'
];

const INCOME_RANGES_PM = [
  'Below ₹10,000',
  '₹10,000 - ₹20,000',
  '₹20,000 - ₹30,000',
  '₹30,000 - ₹50,000',
  '₹50,000 - ₹75,000',
  '₹75,000 - ₹1,00,000',
  'Above ₹1,00,000',
  'Prefer not to disclose'
];

// Custom debounce hook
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

const DemographicsSection = ({ formData, updateFormData }) => {

  const [incomePeriod, setIncomePeriod] = useState('PM'); // PM or PA

  // Local state for instant UI updates and errors
  const [localValues, setLocalValues] = useState(formData || {});
  const [fieldErrors, setFieldErrors] = useState({});
  const [touchedFields, setTouchedFields] = useState({});

  // Update local state when formData changes from parent
  useEffect(() => {
    setLocalValues(formData || {});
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

  // Handler for autocomplete with validation
  const handleAutocompleteChange = useCallback((field, value, validationRules = {}) => {
    setLocalValues(prev => ({
      ...prev,
      [field]: value || ''
    }));

    if (touchedFields[field] || validationRules.validateOnChange) {
      validateSingleField(field, value || '', validationRules);
    }

    updateFormData({
      ...formData,
      [field]: value || ''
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

  // Field configurations with validation rules
  const demographicsSections = useMemo(() => [
    {
      name: 'fatherDetails',
      title: "Father's Details",
      subtitle: 'Paternal information',
      icon: <Person sx={{ fontSize: 28 }} />,
      color: '#dbeafe',
      gradient: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
      fieldGroups: [
        {
          label: "Father's Name",
          code: '2.1',
          type: 'text',
          field: 'fathername',
          placeholder: 'e.g., Mr. Rajesh Kumar',
          helperText: "Full name of the child's father",
          validationRules: {
            required: true,
            minLength: 2,
            maxLength: 100,
            pattern: '^[A-Za-z\\s\\.\\-\',]+$',
            patternMessage: 'Only letters, spaces, dots, hyphens, commas and apostrophes allowed',
            validateOnChange: true,
          }
        },
        {
          label: "Father's Education",
          code: '2.2',
          type: 'autocomplete',
          field: 'fathereducation',
          options: EDUCATION_OPTIONS,
          placeholder: 'Select or type education level',
          helperText: 'Educational qualification of father',
          validationRules: {
            required: false,
            validateOnChange: true,
          }
        },
        {
          label: "Father's Occupation",
          code: '2.3',
          type: 'autocomplete',
          field: 'fatheroccupation',
          options: OCCUPATION_OPTIONS,
          placeholder: 'Select or type occupation',
          helperText: 'Current profession or work of father',
          validationRules: {
            required: false,
            validateOnChange: true,
          }
        }
      ]
    },
    {
      name: 'motherDetails',
      title: "Mother's Details",
      subtitle: 'Maternal information',
      icon: <Person sx={{ fontSize: 28 }} />,
      color: '#fce7f3',
      gradient: 'linear-gradient(135deg, #fce7f3 0%, #fbcfe8 100%)',
      fieldGroups: [
        {
          label: "Mother's Name",
          code: '2.4',
          type: 'text',
          field: 'mothername',
          placeholder: 'e.g., Mrs. Priya Sharma',
          helperText: "Full name of the child's mother",
          validationRules: {
            required: true,
            minLength: 2,
            maxLength: 100,
            pattern: '^[A-Za-z\\s\\.\\-\',]+$',
            patternMessage: 'Only letters, spaces, dots, hyphens, commas and apostrophes allowed',
            validateOnChange: true,
          }
        },
        {
          label: "Mother's Education",
          code: '2.5',
          type: 'autocomplete',
          field: 'mothereducation',
          options: EDUCATION_OPTIONS,
          placeholder: 'Select or type education level',
          helperText: 'Educational qualification of mother',
          validationRules: {
            required: false,
            validateOnChange: true,
          }
        },
        {
          label: "Mother's Occupation",
          code: '2.6',
          type: 'autocomplete',
          field: 'motheroccupation',
          options: OCCUPATION_OPTIONS,
          placeholder: 'Select or type occupation',
          helperText: 'Current profession or work of mother',
          validationRules: {
            required: false,
            validateOnChange: true,
          }
        }
      ]
    },
    {
      name: 'residentialInfo',
      title: 'Residential Information',
      subtitle: 'Address details',
      icon: <Home sx={{ fontSize: 28 }} />,
      color: '#e0f2fe',
      gradient: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)',
      fieldGroups: [
        {
          label: 'Local/Current Address',
          code: '2.7',
          type: 'textarea',
          field: 'localaddress',
          placeholder: 'e.g., Flat 203, Green Valley Apartments, Sector 15, Pune - 411001',
          helperText: 'Current residential address where the family is living',
          validationRules: {
            required: true,
            minLength: 10,
            maxLength: 500,
            validateOnChange: true,
          }
        },
        {
          label: 'Permanent Address',
          code: '2.8',
          type: 'textarea',
          field: 'permannentaddress',
          placeholder: 'e.g., No. 45, 3rd Cross, Indiranagar, Bengaluru, Karnataka - 560038',
          helperText: 'Permanent/native address as per official documents',
          validationRules: {
            required: false,
            minLength: 10,
            maxLength: 500,
            validateOnChange: true,
          }
        }
      ]
    },
    {
      name: 'financialInfo',
      title: 'Family Income Information',
      subtitle: 'Optional - for socioeconomic assessment',
      icon: <AccountBalance sx={{ fontSize: 28 }} />,
      color: '#d1fae5',
      gradient: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
      fieldGroups: [
        {
          label: 'Family Income (Monthly)',
          code: '2.9',
          type: 'autocomplete',
          field: 'familyincome',
          options: INCOME_RANGES,
          placeholder: 'Select or type monthly income range',
          helperText: 'Total monthly family income (combined from all sources)',
          validationRules: {
            required: false,
            validateOnChange: true,
          }
        }
      ]
    }
  ], []);

  // Render different field types
  const renderField = useCallback((fieldConfig, section) => {
    const { field, label, type, placeholder, helperText, validationRules = {}, options = [] } = fieldConfig;
    const value = localValues[field] || '';
    const error = fieldErrors[field];
    const isTouched = touchedFields[field];
    const showError = isTouched && error;

    const commonProps = {
      fullWidth: true,
      label,
      placeholder,
      value,
      error: Boolean(showError),
      helperText: showError ? error : helperText,
      onBlur: (e) => handleBlur(field, e.target?.value || value, validationRules),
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
        return (
          <TextField
            {...commonProps}
            onChange={(e) => handleTextChange(field, e.target.value, validationRules)}
            InputProps={{
              endAdornment: value && (
                <IconButton
                  size="small"
                  onClick={() => handleClearField(field)}
                  sx={{ mr: -1 }}
                >
                  <ClearIcon fontSize="small" />
                </IconButton>
              ),
            }}
          />
        );

      case 'textarea':
        return (
          <TextField
            {...commonProps}
            multiline
            rows={3}
            onChange={(e) => handleTextareaChange(field, e.target.value, validationRules)}
            InputProps={{
              endAdornment: value && (
                <IconButton
                  size="small"
                  onClick={() => handleClearField(field)}
                  sx={{ mr: -1, mt: -2 }}
                >
                  <ClearIcon fontSize="small" />
                </IconButton>
              ),
            }}
          />
        );

      case 'autocomplete':
        return (
          <Autocomplete
            freeSolo
            options={options}
            value={value}
            onChange={(event, newValue) => handleAutocompleteChange(field, newValue, validationRules)}
            onBlur={() => handleBlur(field, value, validationRules)}
            onInputChange={(event, newInputValue) => {
              if (event && event.type === 'change') {
                handleAutocompleteChange(field, newInputValue, validationRules);
              }
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                {...commonProps}
                error={Boolean(showError)}
                helperText={showError ? error : helperText}
                InputProps={{
                  ...params.InputProps,
                  endAdornment: (
                    <>
                      {value && (
                        <IconButton
                          size="small"
                          onClick={() => handleClearField(field)}
                          sx={{ mr: -1 }}
                        >
                          <ClearIcon fontSize="small" />
                        </IconButton>
                      )}
                      {params.InputProps.endAdornment}
                    </>
                  ),
                }}
              />
            )}
            renderOption={(props, option) => (
              <li {...props} key={option}>
                {option}
              </li>
            )}
            sx={{
              '& .MuiAutocomplete-inputRoot': {
                borderRadius: '12px',
              },
            }}
          />
        );

      default:
        return null;
    }
  }, [localValues, fieldErrors, touchedFields, handleTextChange, handleTextareaChange, handleAutocompleteChange, handleBlur, handleClearField]);

  const getIncomeCategory = (value) => {
    if (value.includes('Prefer')) return '';

    const numbers = value.match(/\d+/g)?.map(Number);

    if (!numbers || numbers.length === 0) return '';

    const monthlyEstimate = value.includes('Above')
      ? numbers[0]
      : numbers[numbers.length - 1];

    return monthlyEstimate < 22000 ? 'BPL' : 'ABL';
  };

  return (
    <Box sx={{ background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)', p: 3, borderRadius: 3 }}>
      <Grid container spacing={3}>
        {demographicsSections.map((section) => (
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
                  {section.fieldGroups.map((fieldConfig, index) => (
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
                              {fieldConfig.label}
                              {fieldConfig.validationRules?.required && (
                                <Box component="span" sx={{ color: '#f44336', ml: 0.5 }}>
                                  *
                                </Box>
                              )}
                            </Typography>
                            {fieldConfig.code && (
                              <Chip
                                label={fieldConfig.code}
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

                          {/* Field */}
                          {renderField(fieldConfig, section)}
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

export default DemographicsSection;