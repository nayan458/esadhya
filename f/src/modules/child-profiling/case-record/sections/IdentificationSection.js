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
  CalendarToday,
  Person,
  Language,
  Work,
  School as SchoolIcon,
  Clear as ClearIcon,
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
    if (!/^[A-Za-z\s\.\-']+$/.test(stringValue)) {
      return 'Only letters, spaces, dots, hyphens, and apostrophes allowed';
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

// Styled Components (keep your existing styles)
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

// Dropdown Options (keep your existing options)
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

const INDIAN_LANGUAGES = [
  'Hindi',
  'English',
  'Bengali',
  'Telugu',
  'Marathi',
  'Tamil',
  'Gujarati',
  'Urdu',
  'Kannada',
  'Odia',
  'Malayalam',
  'Punjabi',
  'Assamese',
  'Maithili',
  'Sanskrit',
  'Konkani',
  'Nepali',
  'Sindhi',
  'Dogri',
  'Kashmiri',
  'Manipuri',
  'Bodo',
  'Santali',
  'Others'
];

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

const IdentificationSection = ({ formData, updateFormData }) => {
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

  // Field configurations with validation rules
  const identificationSections = useMemo(() => [
    {
      name: 'assessmentInfo',
      title: 'Assessment Information',
      subtitle: 'Date and referral details',
      icon: <CalendarToday sx={{ fontSize: 28 }} />,
      color: '#dbeafe',
      gradient: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
      fields: [
        {
          label: 'Assessment Date',
          field: 'assessmentdate',
          type: 'date',
          placeholder: 'Select assessment date',
          helperText: 'Date of this case record assessment',
          validationRules: {
            required: true,
            validateOnChange: true,
          }
        },
        {
          label: 'Referred By',
          field: 'refBy',
          type: 'text',
          placeholder: 'e.g., Dr. Sharma, Community Health Center',
          helperText: 'Name of the person/organization who referred this case',
          validationRules: {
            required: true,
            minLength: 3,
            maxLength: 100,
            pattern: '^[A-Za-z\\s\\.\\-\',]+$',
            patternMessage: 'Only letters, spaces, dots, hyphens, commas and apostrophes allowed',
            validateOnChange: true,
          }
        }
      ]
    },
    {
      name: 'informantDetails',
      title: 'Informant Details',
      subtitle: 'Person providing case information',
      icon: <Person sx={{ fontSize: 28 }} />,
      color: '#fce7f3',
      gradient: 'linear-gradient(135deg, #fce7f3 0%, #fbcfe8 100%)',
      fields: [
        {
          label: 'Informant Name',
          field: 'informant',
          type: 'text',
          placeholder: 'e.g., Mrs. Priya Kumar (Mother)',
          helperText: 'Name and relationship to child',
          validationRules: {
            required: true,
            minLength: 3,
            maxLength: 100,
            pattern: '^[A-Za-z\\s\\.\\-\',]+$',
            patternMessage: 'Only letters, spaces, dots, hyphens, commas and apostrophes allowed',
            validateOnChange: true,
          }
        },
        {
          label: "Informant's Education",
          field: 'education',
          type: 'select',
          options: EDUCATION_OPTIONS,
          placeholder: 'Select education level',
          helperText: 'Educational qualification of the informant',
          validationRules: {
            required: true,
            validateOnChange: true,
          }
        },
        {
          label: "Informant's Occupation",
          field: 'occupation',
          type: 'select',
          options: OCCUPATION_OPTIONS,
          placeholder: 'Select occupation',
          helperText: 'Current occupation/profession of the informant',
          validationRules: {
            required: true,
            validateOnChange: true,
          }
        }
      ]
    },
    {
      name: 'languageInfo',
      title: 'Language Information',
      subtitle: 'Languages spoken by child/family',
      icon: <Language sx={{ fontSize: 28 }} />,
      color: '#e0f2fe',
      gradient: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)',
      fields: [
        {
          label: 'Primary Language Spoken',
          field: 'languagespoken',
          type: 'select',
          options: INDIAN_LANGUAGES,
          placeholder: 'Select primary language',
          helperText: 'Main language used at home for communication',
          validationRules: {
            required: true,
            validateOnChange: true,
          }
        },
        {
          label: 'Other Languages Spoken',
          field: 'otherlanguagespoken',
          type: 'select',
          options: INDIAN_LANGUAGES,
          placeholder: 'Select additional languages',
          helperText: 'Additional languages the child/family understands or speaks',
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

      case 'date':
        return (
          <TextField
            {...commonProps}
            type="date"
            onChange={(e) => handleTextChange(field, e.target.value, validationRules)}
            InputLabelProps={{ shrink: true }}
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

      case 'select':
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
              onChange={(e) => handleSelectChange(field, e.target.value, validationRules)}
              onBlur={(e) => handleBlur(field, e.target.value, validationRules)}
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
                  onClick={() => handleClearField(field)}
                  sx={{ mr: 1 }}
                >
                  <ClearIcon fontSize="small" />
                </IconButton>
              )}
            >
              <MenuItem value="">
                <em>{placeholder}</em>
              </MenuItem>
              {options.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </Select>
            {showError && (
              <Typography
                variant="caption"
                sx={{
                  color: '#f44336',
                  fontSize: '0.75rem',
                  ml: '14px',
                  mt: '3px',
                }}
              >
                {error}
              </Typography>
            )}
            {!showError && helperText && (
              <Typography
                variant="caption"
                sx={{
                  color: 'text.secondary',
                  fontSize: '0.75rem',
                  ml: '14px',
                  mt: '3px',
                }}
              >
                {helperText}
              </Typography>
            )}
          </FormControl>
        );

      default:
        return null;
    }
  }, [localValues, fieldErrors, touchedFields, handleTextChange, handleSelectChange, handleBlur, handleClearField]);

  return (
    <Box sx={{ background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)', p: 3, borderRadius: 3 }}>
      <Grid container spacing={3}>
        {identificationSections.map((section) => (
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
                    label={`${section.fields.length} Field${section.fields.length > 1 ? 's' : ''}`}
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
                  {section.fields.map((fieldConfig, index) => (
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

export default IdentificationSection;