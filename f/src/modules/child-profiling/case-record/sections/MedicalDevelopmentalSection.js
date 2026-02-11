// src/sections/MedicalDevelopmentalSection.jsx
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
    Healing,
    PregnantWoman,
    BabyChangingStation,
    ChildCare,
    DirectionsRun,
    Warning,
    LocalHospital,
    Description,
    Clear as ClearIcon
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    CircularProgress
} from '@mui/material';
import {
    Close,
    ZoomIn,
    ZoomOut,
    RotateRight,
    Download,
    PictureAsPdf,
    Image
} from '@mui/icons-material';

// Validation utility (same as in other sections)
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

    // Array validation
    if (Array.isArray(value)) {
        if (options.required && value.length === 0) {
            return 'At least one item must be selected';
        }
    }

    // Age validation (for age fields)
    if ((lowercaseName.includes('age') || lowercaseName.includes('months') || lowercaseName.includes('years'))
        && !lowercaseName.includes('language') && stringValue !== '') {
        const agePattern = /^\d+\.?\d*\s*(months?|years?|yrs?|m|y)?$/i;
        if (!agePattern.test(stringValue)) {
            return 'Invalid format. Use: "5 years", "18 months", "3 yrs", etc.';
        }
    }

    return null;
};

// Validate file upload
const validateFileUpload = (file, fieldName, options = {}) => {
    const errors = [];

    if (options.required && !file) {
        return ['File is required'];
    }

    if (file) {
        // Check file type
        if (options.accept && !options.accept.split(',').some(type => {
            const mimeType = type.trim();
            if (mimeType.startsWith('.')) {
                return file.name.toLowerCase().endsWith(mimeType.toLowerCase());
            }
            return file.type.includes(mimeType.replace('application/', '').replace('image/', ''));
        })) {
            errors.push(`Invalid file type. Allowed: ${options.accept}`);
        }

        // Check file size
        if (options.maxSize && file.size > options.maxSize) {
            const maxSizeMB = options.maxSize / (1024 * 1024);
            errors.push(`File size must be less than ${maxSizeMB}MB`);
        }
    }

    return errors.length > 0 ? errors : null;
};

const StyledDialogTitle = styled(DialogTitle)(({ theme }) => ({
    margin: 0,
    padding: theme.spacing(2),
    backgroundColor: theme.palette.primary.main,
    color: 'white',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
}));

const ControlsBar = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing(1, 2),
    backgroundColor: theme.palette.grey[100],
    borderTop: `1px solid ${theme.palette.divider}`
}));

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
    '&:before': {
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
const INFECTIONTYPES = ['Toxoplasmosis', 'Rubella', 'Cytomegalovirus (CMV)', 'Herpes Simplex', 'HIV', 'Syphilis', 'Gonorrhea', 'Hepatitis B', 'Others', 'Does not know the type of infection'];
const PHYSICALDEFORMITYOPTIONS = ['None', 'Limb Deformity', 'Spinal Deformity', 'Facial Deformity', 'Multiple Deformities', 'Others'];
const SENSORYIMPAIRMENTOPTIONS = ['None', 'Visual Impairment', 'Hearing Impairment', 'Both Visual and Hearing', 'Others'];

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

const MedicalDevelopmentalSection = ({ formData, updateFormData }) => {
    // Local state for instant UI updates and errors
    const [localValues, setLocalValues] = useState(formData || {});
    const [fieldErrors, setFieldErrors] = useState({});
    const [touchedFields, setTouchedFields] = useState({});
    const [fileErrors, setFileErrors] = useState({});
    const [dragActive, setDragActive] = useState(false);

    // Modal state
    const [previewOpen, setPreviewOpen] = useState(false);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [previewType, setPreviewType] = useState(null);
    const [zoomLevel, setZoomLevel] = useState(1);
    const [rotation, setRotation] = useState(0);
    const [loading, setLoading] = useState(false);

    const fileInputRef = useRef(null);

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

    // Age validation handler
    const handleAgeChange = useCallback((field, value, validationRules = {}) => {
        handleChangeImmediate(field, value);

        if (!value) {
            validateSingleField(field, value, validationRules);
            debouncedUpdate(field, value);
            return;
        }

        const agePattern = /^\d+\.?\d*\s*(months?|years?|yrs?|m|y)?$/i;
        if (agePattern.test(value.trim()) || /^\d+$/.test(value)) {
            if (touchedFields[field] || validationRules.validateOnChange) {
                validateSingleField(field, value, validationRules);
            }
            debouncedUpdate(field, value);
        } else {
            // Set error immediately for invalid format
            setFieldErrors(prev => ({
                ...prev,
                [field]: 'Invalid format. Use: "5 years", "18 months", "3 yrs", etc.'
            }));
        }
    }, [handleChangeImmediate, debouncedUpdate, validateSingleField, touchedFields]);

    // File upload handler
    const handleFileUpload = useCallback((fieldName, file, validationRules = {}) => {
        if (!file) return;

        // Validate file
        const fileErrors = validateFileUpload(file, fieldName, validationRules);
        if (fileErrors && fileErrors.length > 0) {
            setFileErrors(prev => ({
                ...prev,
                [fieldName]: fileErrors[0]
            }));
            return;
        }

        setFileErrors(prev => ({ ...prev, [fieldName]: null }));
        setLoading(true);

        const reader = new FileReader();
        reader.onloadend = () => {
            const base64String = reader.result.split(',')[1]; // Remove data URL prefix
            setLocalValues(prev => ({
                ...prev,
                [fieldName]: base64String,
                [`${fieldName}Name`]: file.name,
                [`${fieldName}Type`]: file.type,
                [`${fieldName}Size`]: file.size
            }));

            // Update parent form data
            updateFormData({
                ...formData,
                [fieldName]: base64String,
                [`${fieldName}Name`]: file.name,
                [`${fieldName}Type`]: file.type,
                [`${fieldName}Size`]: file.size
            });

            setLoading(false);
        };

        reader.onerror = () => {
            setFileErrors(prev => ({
                ...prev,
                [fieldName]: 'Error reading file'
            }));
            setLoading(false);
        };

        reader.readAsDataURL(file);
    }, [formData, updateFormData]);

    // File removal handler
    const handleRemoveFile = useCallback((fieldName) => {
        setLocalValues(prev => ({
            ...prev,
            [fieldName]: '',
            [`${fieldName}Name`]: '',
            [`${fieldName}Type`]: '',
            [`${fieldName}Size`]: 0
        }));

        updateFormData({
            ...formData,
            [fieldName]: '',
            [`${fieldName}Name`]: '',
            [`${fieldName}Type`]: '',
            [`${fieldName}Size`]: 0
        });

        // Clear errors
        setFieldErrors(prev => ({ ...prev, [fieldName]: null }));
        setFileErrors(prev => ({ ...prev, [fieldName]: null }));

        // Reset the file input
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    }, [formData, updateFormData]);

    // Drag handlers
    const handleDrag = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    }, []);

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFileUpload('pedigreeChart', e.dataTransfer.files[0], {
                accept: '.jpg,.jpeg,.pdf',
                maxSize: 10 * 1024 * 1024
            });
        }
    }, [handleFileUpload]);

    // Preview handlers
    const handleViewPedigreeChart = useCallback(() => {
        if (!localValues.pedigreeChart) return;

        setLoading(true);

        try {
            const mimeType = localValues.pedigreeChartType || 'image/jpeg';
            const byteCharacters = atob(localValues.pedigreeChart);
            const byteNumbers = new Array(byteCharacters.length);

            for (let i = 0; i < byteCharacters.length; i++) {
                byteNumbers[i] = byteCharacters.charCodeAt(i);
            }

            const byteArray = new Uint8Array(byteNumbers);
            const blob = new Blob([byteArray], { type: mimeType });
            const url = URL.createObjectURL(blob);

            setPreviewUrl(url);
            setPreviewType(mimeType);
            setPreviewOpen(true);
            setZoomLevel(1);
            setRotation(0);
        } catch (error) {
            console.error('Error previewing file:', error);
            setFileErrors(prev => ({
                ...prev,
                pedigreeChart: 'Error previewing file'
            }));
        } finally {
            setLoading(false);
        }
    }, [localValues.pedigreeChart, localValues.pedigreeChartType]);

    const handleClosePreview = useCallback(() => {
        setPreviewOpen(false);
        if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
            setPreviewUrl(null);
        }
        setZoomLevel(1);
        setRotation(0);
    }, [previewUrl]);

    const handleZoomIn = useCallback(() => {
        setZoomLevel(prev => Math.min(prev + 0.2, 3));
    }, []);

    const handleZoomOut = useCallback(() => {
        setZoomLevel(prev => Math.max(prev - 0.2, 0.5));
    }, []);

    const handleRotate = useCallback(() => {
        setRotation(prev => (prev + 90) % 360);
    }, []);

    const handleDownload = useCallback(() => {
        if (!previewUrl) return;

        const a = document.createElement('a');
        a.href = previewUrl;
        a.download = localValues.pedigreeChartName || 'pedigree-chart';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    }, [previewUrl, localValues.pedigreeChartName]);

    // Field configurations with validation rules
    const medicalSections = useMemo(() => [
        {
            name: 'preConceptional',
            title: 'Pre-Conceptional Period',
            subtitle: 'Before Conceiving',
            icon: <Healing sx={{ fontSize: 28 }} />,
            color: '#c7d2fe',
            gradient: 'linear-gradient(135deg, #c7d2fe 0%, #ddd6fe 100%)',
            fields: [
                {
                    name: 'chromosomalAberrations',
                    label: 'Chromosomal Aberrations',
                    code: '3.1.1',
                    type: 'dropdown-with-desc',
                    options: ['Yes', 'No'],
                    descField: 'chromosomalAberrationsDesc',
                    descPlaceholder: 'Specify chromosomal aberrations...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'geneticAberrations',
                    label: 'Genetic Aberrations',
                    code: '3.1.2',
                    type: 'dropdown-with-desc',
                    options: ['Yes', 'No'],
                    descField: 'geneticAberrationsDesc',
                    descPlaceholder: 'Specify genetic aberrations...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'consanguinity',
                    label: 'Consanguinity',
                    code: '3.1.3',
                    type: 'dropdown-with-desc',
                    options: ['Yes', 'No'],
                    descField: 'consanguinityDesc',
                    descPlaceholder: 'Specify relationship...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'rhIncompatibility',
                    label: 'Rh Incompatibility',
                    code: '3.1.4',
                    type: 'dropdown-with-desc',
                    options: ['Yes', 'No'],
                    descField: 'rhIncompatibilityDesc',
                    descPlaceholder: 'Specify details...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                }
            ]
        },
        {
            name: 'prenatalHistory',
            title: 'Prenatal History',
            subtitle: 'Conception to Delivery Period',
            icon: <PregnantWoman sx={{ fontSize: 28 }} />,
            color: '#dbeafe',
            gradient: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
            fields: [
                {
                    name: 'pregnancyType',
                    label: 'Pregnancy',
                    code: '3.2.1',
                    type: 'dropdown-with-conditional',
                    options: ['Planned', 'Unplanned', 'Not Known'],
                    conditionalField: 'pregnancyPlannedDetails',
                    conditionalValue: 'Planned',
                    conditionalPlaceholder: 'e.g., Thyroid management, etc.',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'ageAtConception',
                    label: 'Age at Conception',
                    code: '3.2.2',
                    type: 'age',
                    placeholder: 'e.g., 28 years',
                    validationRules: {
                        required: false,
                        validateOnChange: true,
                        pattern: '^\\d+(\\.\\d+)?\\s*(months?|years?|yrs?|m|y)?$',
                        patternMessage: 'Use: "5 years", "18 months", "3 yrs", etc.'
                    }
                },
                {
                    name: 'attemptedAbortion',
                    label: 'Attempted Abortion',
                    code: '3.2.3',
                    type: 'select',
                    options: ['Yes', 'No', 'Not Known'],
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'threatenedAbortion',
                    label: 'Threatened Abortion',
                    code: '3.2.4',
                    type: 'select',
                    options: ['Yes', 'No', 'Not Known'],
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'antenatalCheckups',
                    label: 'Antenatal Check-ups',
                    code: '3.2.5',
                    type: 'select',
                    options: ['Regular', 'Irregular', 'Never Gone'],
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'nutritionDuringPregnancy',
                    label: 'Nutrition During Pregnancy',
                    code: '3.2.6',
                    type: 'select',
                    options: ['Adequate', 'Inadequate', 'Not Known'],
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'hypertension',
                    label: 'Hypertension',
                    code: '3.2.7',
                    type: 'select',
                    options: ['Yes', 'No', 'Not Known'],
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'diabetes',
                    label: 'Diabetes',
                    code: '3.2.8',
                    type: 'select',
                    options: ['Yes', 'No', 'Not Known'],
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'psychologicalTrauma',
                    label: 'Psychological Trauma',
                    code: '3.2.9',
                    type: 'select',
                    options: ['Yes', 'No', 'Not Known'],
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'prenatalJaundice',
                    label: 'Jaundice',
                    code: '3.2.10',
                    type: 'select',
                    options: ['Yes', 'No', 'Not Known'],
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'fetalMovements',
                    label: 'Fetal Movements',
                    code: '3.2.11',
                    type: 'dropdown-with-remarks',
                    options: ['Normal', 'Slow', 'Not Known'],
                    remarksField: 'fetalMovementsRemarks',
                    remarksPlaceholder: 'Additional details...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'prenatalAccidents',
                    label: 'Significant Accidents/Injury',
                    code: '3.2.12',
                    type: 'select',
                    options: ['Yes', 'No', 'Not Known'],
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'amnioticFluid',
                    label: 'Amniotic Fluid',
                    code: '3.2.13',
                    type: 'select',
                    options: ['Adequate', 'Inadequate', 'Not Known'],
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'prenatalInfections',
                    label: 'Infections',
                    code: '3.2.14',
                    type: 'dropdown-with-autocomplete',
                    options: ['Yes', 'No', 'Not Known'],
                    autocompleteField: 'prenatalInfectionTypes',
                    autocompleteOptions: INFECTIONTYPES,
                    conditionalValue: 'Yes',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'irradiationExposure',
                    label: 'Irradiation Exposure',
                    code: '3.2.15',
                    type: 'select',
                    options: ['Yes', 'No', 'Not Known'],
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'bleedingLatePregnancy',
                    label: 'Bleeding During Late Pregnancy',
                    code: '3.2.16',
                    type: 'select',
                    options: ['Yes', 'No', 'Not Known'],
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'nicotineExposure',
                    label: 'Nicotine Exposure',
                    code: '3.2.17',
                    type: 'select',
                    options: ['Yes', 'No', 'Not Known'],
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'alcoholExposure',
                    label: 'Alcohol Exposure',
                    code: '3.2.18',
                    type: 'select',
                    options: ['Yes', 'No', 'Not Known'],
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'harmfulMedication',
                    label: 'Potentially Harmful Medication',
                    code: '3.2.19',
                    type: 'select',
                    options: ['Yes', 'No', 'Not Known'],
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                }
            ]
        },
        {
            name: 'natalNeonatal',
            title: 'Natal/Neonatal History',
            subtitle: 'Delivery to 4 Weeks After Delivery',
            icon: <BabyChangingStation sx={{ fontSize: 28 }} />,
            color: '#d1fae5',
            gradient: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
            fields: [
                {
                    name: 'deliveryPlace',
                    label: 'Delivery Place',
                    code: '3.3.1',
                    type: 'dropdown-with-conditional',
                    options: ['Home', 'Hospital', 'Others'],
                    conditionalField: 'deliveryPlaceOthers',
                    conditionalValue: 'Others',
                    conditionalPlaceholder: 'Specify...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'term',
                    label: 'Term',
                    code: '3.3.2',
                    type: 'select',
                    options: ['Full Term', 'Premature', 'Post Mature'],
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'deliveryConductedBy',
                    label: 'Delivery Conducted By',
                    code: '3.3.3',
                    type: 'select',
                    options: ['Trained Person', 'Untrained Person', 'Not Known'],
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'labourDuration',
                    label: 'Labour Duration',
                    code: '3.3.4',
                    type: 'select',
                    options: ['Normal', 'Prolonged', 'Not Known'],
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'labourInduction',
                    label: 'Labour Induction',
                    code: '3.3.5',
                    type: 'select',
                    options: ['Yes', 'No', 'Not Known'],
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'deliveryTypeDetailed',
                    label: 'Delivery Type',
                    code: '3.3.6',
                    type: 'select',
                    options: ['Spontaneous/Normal', 'Forceps/Instrumental', 'Cesarean'],
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'abnormalPresentation',
                    label: 'Abnormal Presentation',
                    code: '3.3.7',
                    type: 'select',
                    options: ['Yes', 'No', 'Not Known'],
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'prolapsedCord',
                    label: 'Prolapsed Cord',
                    code: '3.3.8',
                    type: 'select',
                    options: ['Yes', 'No', 'Not Known'],
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'cordAroundNeck',
                    label: 'Cord Around Neck',
                    code: '3.3.9',
                    type: 'select',
                    options: ['Yes', 'No', 'Not Known'],
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'birthCry',
                    label: 'Birth Cry',
                    code: '3.3.10',
                    type: 'select',
                    options: ['Immediate', 'Delayed', 'Not Known'],
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'birthWeightCategory',
                    label: 'Birth Weight',
                    code: '3.3.11',
                    type: 'dropdown-with-text',
                    options: ['Below 2.5 kg', '2.5 - 3.2 kg', 'Above 3.2 kg'],
                    textField: 'birthWeightSpecify',
                    textPlaceholder: 'e.g., 2.8 kg',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'babyColor',
                    label: 'Color of the Baby',
                    code: '3.3.12',
                    type: 'dropdown-with-text',
                    options: ['Pink', 'Yellow', 'Blue'],
                    textField: 'babyColorSpecify',
                    textPlaceholder: 'Additional details...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'respiratoryDistress',
                    label: 'Respiratory Distress',
                    code: '3.3.13',
                    type: 'select',
                    options: ['Yes', 'No', 'Not Known'],
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'multiplePregnancies',
                    label: 'Multiple Pregnancies',
                    code: '3.3.14',
                    type: 'dropdown-with-conditional',
                    options: ['Yes', 'No', 'Not Known'],
                    conditionalField: 'multiplePregnanciesSpecify',
                    conditionalValue: 'Yes',
                    conditionalPlaceholder: 'e.g., Twins, Triplets',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'neonatalInfections',
                    label: 'Infections',
                    code: '3.3.15',
                    type: 'select',
                    options: ['Yes', 'No', 'Not Known'],
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'neonatalFeedingProblems',
                    label: 'Feeding Problems',
                    code: '3.3.16',
                    type: 'select',
                    options: ['Yes', 'No', 'Not Known'],
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'neonatalConvulsions',
                    label: 'Convulsions',
                    code: '3.3.17',
                    type: 'select',
                    options: ['Yes', 'No', 'Not Known'],
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'neonatalJaundice',
                    label: 'Jaundice',
                    code: '3.3.18',
                    type: 'select',
                    options: ['Yes', 'No', 'Not Known'],
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'neonatalSignificantInjury',
                    label: 'Significant Injury',
                    code: '3.3.19',
                    type: 'select',
                    options: ['Yes', 'No', 'Not Known'],
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'breastFeeding',
                    label: 'Breast Feeding',
                    code: '3.3.20',
                    type: 'dropdown-with-remarks',
                    options: ['Yes', 'No', 'Not Known'],
                    remarksField: 'breastFeedingRemarks',
                    remarksPlaceholder: 'Additional details...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'separationFromMother',
                    label: 'Separation from Mother Immediately After Delivery',
                    code: '3.3.21',
                    type: 'select',
                    options: ['Yes', 'No', 'Not Known'],
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'apgarScore',
                    label: 'APGAR Score',
                    code: '3.3.22',
                    type: 'text',
                    placeholder: 'e.g., 8/10',
                    validationRules: {
                        required: false,
                        pattern: '^\\d+\\/\\d+$',
                        patternMessage: 'Format: number/number (e.g., 8/10)',
                        validateOnChange: true,
                    }
                }
            ]
        },
        {
            name: 'postnatal',
            title: 'Postnatal History',
            icon: <ChildCare sx={{ fontSize: 28 }} />,
            color: '#fef3c7',
            gradient: 'linear-gradient(135deg, #fef3c7 0%, #fed7aa 100%)',
            fields: [
                {
                    name: 'postnatalInfections',
                    label: 'Infections',
                    code: '3.4.1',
                    type: 'dropdown-with-remarks',
                    options: ['Yes', 'No', 'Not Known'],
                    remarksField: 'postnatalInfectionsRemarks',
                    remarksPlaceholder: 'Specify infections...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'postnatalJaundice',
                    label: 'Jaundice',
                    code: '3.4.2',
                    type: 'dropdown-with-remarks',
                    options: ['Yes', 'No', 'Not Known'],
                    remarksField: 'postnatalJaundiceRemarks',
                    remarksPlaceholder: 'Treatment details...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'thyroidDysfunction',
                    label: 'Thyroid Dysfunctions',
                    code: '3.4.3',
                    type: 'dropdown-with-remarks',
                    options: ['Hyper', 'Hypo', 'Not Known'],
                    remarksField: 'thyroidDysfunctionRemarks',
                    remarksPlaceholder: 'Treatment details...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'postnatalConvulsions',
                    label: 'Convulsions',
                    code: '3.4.4',
                    type: 'dropdown-with-remarks',
                    options: ['Yes', 'No', 'Not Known'],
                    remarksField: 'postnatalConvulsionsRemarks',
                    remarksPlaceholder: 'Frequency and treatment...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'significantHeadInjury',
                    label: 'Significant Head Injury',
                    code: '3.4.5',
                    type: 'dropdown-with-remarks',
                    options: ['Yes', 'No', 'Not Known'],
                    remarksField: 'significantHeadInjuryRemarks',
                    remarksPlaceholder: 'Details of injury...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'nutritionalDisorders',
                    label: 'Nutritional Disorders',
                    code: '3.4.6',
                    type: 'dropdown-with-remarks',
                    options: ['Yes', 'No', 'Not Known'],
                    remarksField: 'nutritionalDisordersRemarks',
                    remarksPlaceholder: 'Type of disorder...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                }
            ]
        },
        {
            name: 'pedigreeChart',
            title: 'Pedigree Chart',
            subtitle: 'Family History Documentation',
            icon: <Description sx={{ fontSize: 28 }} />,
            color: '#E8F5E9',
            gradient: 'linear-gradient(135deg, #E8F5E9 0%, #C8E6C9 100%)',
            fields: [
                {
                    name: 'pedigreeChart',
                    label: 'Pedigree Chart File',
                    code: '3.8.1',
                    type: 'file-upload',
                    accept: '.jpg,.jpeg,.pdf',
                    maxSize: 10 * 1024 * 1024, // 10MB
                    helperText: 'Drag & drop or click to upload pedigree chart (JPG, JPEG, or PDF, max 10MB)',
                    validationRules: {
                        required: false,
                        validateOnChange: true,
                    }
                }
            ]
        },
        {
            name: 'detailedDevelopmental',
            title: 'Developmental History',
            subtitle: 'Comprehensive Milestone Assessment',
            icon: <DirectionsRun sx={{ fontSize: 28 }} />,
            color: '#ede9fe',
            gradient: 'linear-gradient(135deg, #ede9fe 0%, #e0e7ff 100%)',
            fields: [
                {
                    name: 'headControl',
                    label: 'Head Control (3-5 Months)',
                    code: '5.1.1',
                    type: 'dropdown-with-remarks',
                    options: ['On Time', 'Delayed'],
                    remarksField: 'headControlRemarks',
                    remarksPlaceholder: 'Details about milestone...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'rolling',
                    label: 'Rolling (3-5 Months)',
                    code: '5.1.2',
                    type: 'dropdown-with-remarks',
                    options: ['On Time', 'Delayed'],
                    remarksField: 'rollingRemarks',
                    remarksPlaceholder: 'Details about milestone...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'independentSitting',
                    label: 'Independent Sitting (6-8 Months)',
                    code: '5.1.3',
                    type: 'dropdown-with-remarks',
                    options: ['On Time', 'Delayed'],
                    remarksField: 'independentSittingRemarks',
                    remarksPlaceholder: 'Details about milestone...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'crawling',
                    label: 'Crawling (6-8 Months)',
                    code: '5.1.4',
                    type: 'dropdown-with-remarks',
                    options: ['On Time', 'Delayed'],
                    remarksField: 'crawlingRemarks',
                    remarksPlaceholder: 'Details about milestone...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'walking',
                    label: 'Walking (11-14 Months)',
                    code: '5.1.5',
                    type: 'dropdown-with-remarks',
                    options: ['On Time', 'Delayed'],
                    remarksField: 'walkingRemarks',
                    remarksPlaceholder: 'Details about milestone...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'bilateralHoldingToys',
                    label: 'Bilateral Holding of Toys (3-6 Months)',
                    code: '5.2.1',
                    type: 'dropdown-with-remarks',
                    options: ['On Time', 'Delayed'],
                    remarksField: 'bilateralHoldingToysRemarks',
                    remarksPlaceholder: 'Details about milestone...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'holdingSmallItems',
                    label: 'Holding Small Items with Finger and Thumb (6-9 Months)',
                    code: '5.2.2',
                    type: 'dropdown-with-remarks',
                    options: ['On Time', 'Delayed'],
                    remarksField: 'holdingSmallItemsRemarks',
                    remarksPlaceholder: 'Details about milestone...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'scribblingCrayon',
                    label: 'Scribbling with a Crayon (12-18 Months)',
                    code: '5.2.3',
                    type: 'dropdown-with-remarks',
                    options: ['On Time', 'Delayed'],
                    remarksField: 'scribblingCrayonRemarks',
                    remarksPlaceholder: 'Details about milestone...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'stacks3to5Blocks',
                    label: 'Stacks 3-5 Blocks (18-24 Months)',
                    code: '5.2.4.1',
                    type: 'dropdown-with-remarks',
                    options: ['On Time', 'Delayed'],
                    remarksField: 'stacks3to5BlocksRemarks',
                    remarksPlaceholder: 'Details about milestone...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'stacks5to7Blocks',
                    label: 'Stacks 5-7 Small Blocks (3-4 Years)',
                    code: '5.2.4.2',
                    type: 'dropdown-with-remarks',
                    options: ['On Time', 'Delayed'],
                    remarksField: 'stacks5to7BlocksRemarks',
                    remarksPlaceholder: 'Details about milestone...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'hearingScreening',
                    label: 'Hearing Screening Checklist',
                    code: '5.3.1',
                    type: 'dropdown-with-remarks',
                    options: ['Checklist Available', 'Checklist Not Available'],
                    remarksField: 'hearingScreeningRemarks',
                    remarksPlaceholder: 'Details...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'babbling',
                    label: 'Babbling (4-8 Months)',
                    code: '5.3.2',
                    type: 'dropdown-with-remarks',
                    options: ['On Time', 'Delayed'],
                    remarksField: 'babblingRemarks',
                    remarksPlaceholder: 'Details about milestone...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'firstWords',
                    label: 'First Words (11-12 Months)',
                    code: '5.3.3',
                    type: 'dropdown-with-remarks',
                    options: ['On Time', 'Delayed'],
                    remarksField: 'firstWordsRemarks',
                    remarksPlaceholder: 'Details about milestone...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'twoWordPhrases',
                    label: 'Two-Word Phrases (18-24 Months)',
                    code: '5.3.4',
                    type: 'dropdown-with-remarks',
                    options: ['On Time', 'Delayed'],
                    remarksField: 'twoWordPhrasesRemarks',
                    remarksPlaceholder: 'Details about milestone...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'sentenceFormation',
                    label: 'Sentence Formation (2 Years 6 Months - 3 Years)',
                    code: '5.3.5',
                    type: 'dropdown-with-remarks',
                    options: ['On Time', 'Delayed'],
                    remarksField: 'sentenceFormationRemarks',
                    remarksPlaceholder: 'Details about milestone...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'smilesAtOthers',
                    label: 'Smiles at Others (2-4 Months)',
                    code: '5.4.1',
                    type: 'dropdown-with-remarks',
                    options: ['On Time', 'Delayed'],
                    remarksField: 'smilesAtOthersRemarks',
                    remarksPlaceholder: 'Details about milestone...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'respondsToName',
                    label: 'Responds to Name (7-12 Months)',
                    code: '5.4.2',
                    type: 'dropdown-with-remarks',
                    options: ['On Time', 'Delayed'],
                    remarksField: 'respondsToNameRemarks',
                    remarksPlaceholder: 'Details about milestone...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'feedsSelf',
                    label: 'Feeds Self (3-4 Years)',
                    code: '5.4.3',
                    type: 'dropdown-with-remarks',
                    options: ['On Time', 'Delayed'],
                    remarksField: 'feedsSelfRemarks',
                    remarksPlaceholder: 'Details about milestone...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'dressesSelf',
                    label: 'Dresses Self (4-5 Years)',
                    code: '5.4.4',
                    type: 'dropdown-with-remarks',
                    options: ['On Time', 'Delayed'],
                    remarksField: 'dressesSelfRemarks',
                    remarksPlaceholder: 'Details about milestone...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'toiletControl',
                    label: 'Toilet Control (3-4 Years)',
                    code: '5.4.5',
                    type: 'dropdown-with-remarks',
                    options: ['On Time', 'Delayed'],
                    remarksField: 'toiletControlRemarks',
                    remarksPlaceholder: 'Details about milestone...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                }
            ]
        },
        {
            name: 'milestoneRegression',
            title: 'Regression of Milestones',
            subtitle: 'Developmental Regression Assessment',
            icon: <Warning sx={{ fontSize: 28 }} />,
            color: '#fbcfe8',
            gradient: 'linear-gradient(135deg, #fbcfe8 0%, #f9a8d4 100%)',
            fields: [
                {
                    name: 'cognitiveRegression',
                    label: 'Cognitive Regression',
                    code: '5.5.1',
                    type: 'dropdown-with-remarks',
                    options: ['Yes', 'No', 'Not Known'],
                    remarksField: 'cognitiveRegressionRemarks',
                    remarksPlaceholder: 'Specify details...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'motorRegression',
                    label: 'Motor Regression',
                    code: '5.5.2',
                    type: 'dropdown-with-remarks',
                    options: ['Yes', 'No', 'Not Known'],
                    remarksField: 'motorRegressionRemarks',
                    remarksPlaceholder: 'Specify details...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'speechLanguageRegression',
                    label: 'Speech and Language Regression',
                    code: '5.5.3',
                    type: 'dropdown-with-remarks',
                    options: ['Yes', 'No', 'Not Known'],
                    remarksField: 'speechLanguageRegressionRemarks',
                    remarksPlaceholder: 'Specify details...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'socialRegression',
                    label: 'Social Regression',
                    code: '5.5.4',
                    type: 'dropdown-with-remarks',
                    options: ['Yes', 'No', 'Not Known'],
                    remarksField: 'socialRegressionRemarks',
                    remarksPlaceholder: 'Specify details...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'regressionAge',
                    label: 'Age at Which Regression Occurred',
                    code: '5.5.5',
                    type: 'age',
                    placeholder: 'e.g., 18 months',
                    validationRules: {
                        required: false,
                        validateOnChange: true,
                        pattern: '^\\d+(\\.\\d+)?\\s*(months?|years?|yrs?|m|y)?$',
                        patternMessage: 'Use: "5 years", "18 months", "3 yrs", etc.'
                    }
                },
                {
                    name: 'regressionReasons',
                    label: 'Specify Reasons for Regression',
                    code: '5.5.6',
                    type: 'textarea',
                    placeholder: 'Describe possible causes or circumstances...',
                    validationRules: {
                        required: false,
                        minLength: 10,
                        maxLength: 1000,
                        validateOnChange: true,
                    }
                }
            ]
        },
        {
            name: 'pastMedicalHistory',
            title: 'Past Medical History',
            icon: <LocalHospital sx={{ fontSize: 28 }} />,
            color: '#fed7d7',
            gradient: 'linear-gradient(135deg, #fed7d7 0%, #fecaca 100%)',
            fields: [
                {
                    name: 'significantMedicalIllness',
                    label: 'Significant Medical Illness',
                    code: '5.6.1',
                    type: 'dropdown-with-remarks',
                    options: ['Yes', 'No'],
                    remarksField: 'significantMedicalIllnessRemarks',
                    remarksPlaceholder: 'Specify illnesses...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'significantSurgicalIllness',
                    label: 'Significant Surgical Illness',
                    code: '5.6.2',
                    type: 'dropdown-with-remarks',
                    options: ['Yes', 'No'],
                    remarksField: 'significantSurgicalIllnessRemarks',
                    remarksPlaceholder: 'Specify surgeries...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'significantPsychologicalIllness',
                    label: 'Significant Psychological Illness',
                    code: '5.6.3',
                    type: 'dropdown-with-remarks',
                    options: ['Yes', 'No'],
                    remarksField: 'significantPsychologicalIllnessRemarks',
                    remarksPlaceholder: 'Specify conditions...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'medicationAllergy',
                    label: 'Any Negative Reactions/Allergy to Medication',
                    code: '5.6.4',
                    type: 'dropdown-with-remarks',
                    options: ['Yes', 'No'],
                    remarksField: 'medicationAllergyRemarks',
                    remarksPlaceholder: 'Specify medications and reactions...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                }
            ]
        },
        {
            name: 'medicalHealth',
            title: 'Medical Health Issues',
            icon: <Warning sx={{ fontSize: 28 }} />,
            color: '#fce7f3',
            gradient: 'linear-gradient(135deg, #fce7f3 0%, #f9a8d4 100%)',
            fields: [
                {
                    name: 'physicaldeformity',
                    label: 'Physical Deformity',
                    type: 'dropdown-with-remarks',
                    options: PHYSICALDEFORMITYOPTIONS,
                    remarksField: 'physicaldeformityRemarks',
                    remarksPlaceholder: 'Specify details...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'sensoryimpairments',
                    label: 'Sensory Impairments',
                    type: 'dropdown-with-remarks',
                    options: SENSORYIMPAIRMENTOPTIONS,
                    remarksField: 'sensoryimpairmentsRemarks',
                    remarksPlaceholder: 'Specify details...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                },
                {
                    name: 'fits',
                    label: 'History of Fits/Seizures',
                    type: 'dropdown-with-remarks',
                    options: ['Yes', 'No', 'Not Sure'],
                    remarksField: 'fitsRemarks',
                    remarksPlaceholder: 'Specify details...',
                    validationRules: {
                        required: true,
                        validateOnChange: true,
                    }
                }
            ]
        }
    ], []);

    // Render different field types
    const renderField = useCallback((fieldConfig, section) => {
        if (fieldConfig.showCondition !== undefined && !fieldConfig.showCondition) {
            return null;
        }

        const { name, label, type, placeholder, helperText, validationRules = {}, options = [],
            descField, descPlaceholder, remarksField, remarksPlaceholder,
            conditionalField, conditionalValue, conditionalPlaceholder,
            textField, textPlaceholder, autocompleteField, autocompleteOptions, accept, maxSize } = fieldConfig;

        const value = localValues[name] || '';
        const error = fieldErrors[name];
        const isTouched = touchedFields[name];
        const showError = isTouched && error;
        const fileError = fileErrors[name];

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

        // const selectCommonStyles = {
        //     '& .MuiInputLabel-root': {
        //         transform: 'translate(14px, 16px) scale(1)',
        //         '&.Mui-focused': {
        //             color: showError ? '#f44336' : 'primary.main',
        //         },
        //         '&.MuiInputLabel-shrink': {
        //             transform: 'translate(14px, -6px) scale(0.75)',
        //             backgroundColor: '#ffffff',
        //             padding: '0 4px',
        //         },
        //     },
        //     '& .MuiOutlinedInput-root': {
        //         borderRadius: '12px',
        //         '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
        //             borderColor: showError ? '#f44336' : 'primary.main',
        //             borderWidth: '2px',
        //         },
        //         '&.Mui-error .MuiOutlinedInput-notchedOutline': {
        //             borderColor: '#f44336',
        //             borderWidth: '2px',
        //         },
        //     },
        // };
        const selectCommonStyles = {
            '& .MuiInputLabel-root': {
                transform: 'translate(14px, 16px) scale(1)',
                '&.Mui-focused': {
                    color: showError ? '#f44336' : 'primary.main',
                },
                '&.MuiInputLabel-shrink': {
                    transform: 'translate(14px, -6px) scale(0.75)',
                    backgroundColor: '#ffffff',
                    padding: '0 4px',
                    marginLeft: '-4px',
                },
            },
            '& .MuiOutlinedInput-root': {
                borderRadius: '12px',
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                    borderColor: showError ? '#f44336' : 'primary.main',
                    borderWidth: '2px',
                },
                '&.Mui-error .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#f44336',
                    borderWidth: '2px',
                },
            },
        };

        switch (type) {
            case 'textarea':
                return (
                    <TextField
                        {...commonProps}
                        multiline
                        rows={4}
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

            case 'age':
                return (
                    <TextField
                        {...commonProps}
                        multiline={type === 'textarea'}
                        rows={type === 'textarea' ? 4 : undefined}
                        onChange={(e) => {
                            if (type === 'age') {
                                handleAgeChange(name, e.target.value, validationRules);
                            } else if (type === 'textarea') {
                                handleTextareaChange(name, e.target.value, validationRules);
                            } else {
                                handleTextChange(name, e.target.value, validationRules);
                            }
                        }}
                        sx={{
                            ...commonProps.sx,
                            mt: 2,
                        }}
                    />
                );

            case 'select':
                return (
                    <FormControl fullWidth error={Boolean(showError)} sx={{ mt: 2 }}>
                        <InputLabel
                            id={`${name}-label`}
                            sx={{
                                ...selectCommonStyles['& .MuiInputLabel-root'],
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
                            labelId={`${name}-label`}
                            value={value}
                            onChange={(e) => handleSelectChange(name, e.target.value, validationRules)}
                            onBlur={(e) => handleBlur(name, e.target.value, validationRules)}
                            label={label}
                            sx={selectCommonStyles['& .MuiOutlinedInput-root']}
                            MenuProps={{
                                PaperProps: {
                                    sx: {
                                        borderRadius: '12px',
                                        marginTop: '8px',
                                        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                    }
                                }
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
                            <FormHelperText error sx={{ ml: '14px', mt: 0.5 }}>
                                {error}
                            </FormHelperText>
                        )}
                        {!showError && helperText && (
                            <FormHelperText sx={{ ml: '14px', mt: 0.5 }}>
                                {helperText}
                            </FormHelperText>
                        )}
                    </FormControl>
                );

            case 'dropdown-with-desc':
                return (
                    <Box>
                        <FormControl fullWidth error={Boolean(showError)} sx={{ mt: 2 }}>
                            <InputLabel
                                id={`${name}-label`}
                                sx={{
                                    ...selectCommonStyles['& .MuiInputLabel-root'],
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
                                labelId={`${name}-label`}
                                value={value}
                                onChange={(e) => handleSelectChange(name, e.target.value, validationRules)}
                                onBlur={(e) => handleBlur(name, e.target.value, validationRules)}
                                label={label}
                                sx={selectCommonStyles['& .MuiOutlinedInput-root']}
                                MenuProps={{
                                    PaperProps: {
                                        sx: {
                                            borderRadius: '12px',
                                            marginTop: '8px',
                                            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                        }
                                    }
                                }}
                            >
                                <MenuItem value="">
                                    <em>Select an option</em>
                                </MenuItem>
                                {options.map((option) => (
                                    <MenuItem key={option} value={option}>
                                        {option}
                                    </MenuItem>
                                ))}
                            </Select>
                            {showError && (
                                <FormHelperText error sx={{ ml: '14px', mt: 0.5 }}>
                                    {error}
                                </FormHelperText>
                            )}
                        </FormControl>

                        <TextField
                            fullWidth
                            label="Description"
                            placeholder={descPlaceholder}
                            value={localValues[descField] || ''}
                            onChange={(e) => handleTextChange(descField, e.target.value)}
                            disabled={value !== 'Yes'}
                            multiline
                            rows={3}
                            sx={{
                                mt: 2,
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: '12px',
                                }
                            }}
                        />
                    </Box>
                );

            case 'dropdown-with-remarks':
                return (
                    <Box sx={{ mt: 2 }}>
                        <FormControl fullWidth error={Boolean(showError)}>
                            <InputLabel
                                id={`${name}-label`}
                                sx={selectCommonStyles['& .MuiInputLabel-root']}
                            >
                                {label}
                                {validationRules.required && (
                                    <Box component="span" sx={{ color: '#f44336', ml: 0.5 }}>
                                        *
                                    </Box>
                                )}
                            </InputLabel>
                            <Select
                                labelId={`${name}-label`}
                                value={value}
                                onChange={(e) => handleSelectChange(name, e.target.value, validationRules)}
                                onBlur={(e) => handleBlur(name, e.target.value, validationRules)}
                                label={label}
                                sx={selectCommonStyles['& .MuiOutlinedInput-root']}
                                MenuProps={{
                                    PaperProps: {
                                        sx: {
                                            borderRadius: '12px',
                                            marginTop: '8px',
                                            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                        }
                                    }
                                }}
                            >
                                <MenuItem value="">
                                    <em>Select an option</em>
                                </MenuItem>
                                {options.map((option) => (
                                    <MenuItem key={option} value={option}>
                                        {option}
                                    </MenuItem>
                                ))}
                            </Select>
                            {showError && (
                                <FormHelperText error sx={{ ml: '14px', mt: 0.5 }}>
                                    {error}
                                </FormHelperText>
                            )}
                        </FormControl>

                        <TextField
                            fullWidth
                            label="Clinical Notes"
                            multiline
                            rows={3}
                            placeholder={remarksPlaceholder}
                            value={localValues[remarksField] || ''}
                            onChange={(e) => handleTextChange(remarksField, e.target.value)}
                            sx={{
                                mt: 2,
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: '12px',
                                }
                            }}
                        />
                    </Box>
                );

            case 'dropdown-with-conditional':
                return (
                    <Box sx={{ mt: 2 }}>
                        <FormControl fullWidth error={Boolean(showError)}>
                            <InputLabel
                                id={`${name}-label`}
                                sx={selectCommonStyles['& .MuiInputLabel-root']}
                            >
                                {label}
                                {validationRules.required && (
                                    <Box component="span" sx={{ color: '#f44336', ml: 0.5 }}>
                                        *
                                    </Box>
                                )}
                            </InputLabel>
                            <Select
                                labelId={`${name}-label`}
                                value={value}
                                onChange={(e) => handleSelectChange(name, e.target.value, validationRules)}
                                onBlur={(e) => handleBlur(name, e.target.value, validationRules)}
                                label={label}
                                sx={selectCommonStyles['& .MuiOutlinedInput-root']}
                                MenuProps={{
                                    PaperProps: {
                                        sx: {
                                            borderRadius: '12px',
                                            marginTop: '8px',
                                            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                        }
                                    }
                                }}
                            >
                                <MenuItem value="">
                                    <em>Select an option</em>
                                </MenuItem>
                                {options.map((option) => (
                                    <MenuItem key={option} value={option}>
                                        {option}
                                    </MenuItem>
                                ))}
                            </Select>
                            {showError && (
                                <FormHelperText error sx={{ ml: '14px', mt: 0.5 }}>
                                    {error}
                                </FormHelperText>
                            )}
                        </FormControl>

                        {value === conditionalValue && (
                            <TextField
                                fullWidth
                                label="Specify"
                                placeholder={conditionalPlaceholder}
                                value={localValues[conditionalField] || ''}
                                onChange={(e) => handleTextChange(conditionalField, e.target.value)}
                                multiline
                                rows={2}
                                sx={{
                                    mt: 2,
                                    '& .MuiOutlinedInput-root': {
                                        borderRadius: '12px',
                                    }
                                }}
                            />
                        )}
                    </Box>
                );

            case 'dropdown-with-text':
                return (
                    <Box sx={{ mt: 2 }}>
                        <FormControl fullWidth error={Boolean(showError)}>
                            <InputLabel
                                id={`${name}-label`}
                                sx={selectCommonStyles['& .MuiInputLabel-root']}
                            >
                                {label}
                                {validationRules.required && (
                                    <Box component="span" sx={{ color: '#f44336', ml: 0.5 }}>
                                        *
                                    </Box>
                                )}
                            </InputLabel>
                            <Select
                                labelId={`${name}-label`}
                                value={value}
                                onChange={(e) => handleSelectChange(name, e.target.value, validationRules)}
                                onBlur={(e) => handleBlur(name, e.target.value, validationRules)}
                                label={label}
                                sx={selectCommonStyles['& .MuiOutlinedInput-root']}
                                MenuProps={{
                                    PaperProps: {
                                        sx: {
                                            borderRadius: '12px',
                                            marginTop: '8px',
                                            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                        }
                                    }
                                }}
                            >
                                <MenuItem value="">
                                    <em>Select an option</em>
                                </MenuItem>
                                {options.map((option) => (
                                    <MenuItem key={option} value={option}>
                                        {option}
                                    </MenuItem>
                                ))}
                            </Select>
                            {showError && (
                                <FormHelperText error sx={{ ml: '14px', mt: 0.5 }}>
                                    {error}
                                </FormHelperText>
                            )}
                        </FormControl>

                        <TextField
                            fullWidth
                            label="Specify"
                            placeholder={textPlaceholder}
                            value={localValues[textField] || ''}
                            onChange={(e) => handleTextChange(textField, e.target.value)}
                            multiline
                            rows={2}
                            sx={{
                                mt: 2,
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: '12px',
                                }
                            }}
                        />
                    </Box>
                );

            case 'dropdown-with-autocomplete':
                return (
                    <Box sx={{ mt: 2 }}>
                        <FormControl fullWidth error={Boolean(showError)}>
                            <InputLabel
                                id={`${name}-label`}
                                sx={selectCommonStyles['& .MuiInputLabel-root']}
                            >
                                {label}
                                {validationRules.required && (
                                    <Box component="span" sx={{ color: '#f44336', ml: 0.5 }}>
                                        *
                                    </Box>
                                )}
                            </InputLabel>
                            <Select
                                labelId={`${name}-label`}
                                value={value}
                                onChange={(e) => handleSelectChange(name, e.target.value, validationRules)}
                                onBlur={(e) => handleBlur(name, e.target.value, validationRules)}
                                label={label}
                                sx={selectCommonStyles['& .MuiOutlinedInput-root']}
                                MenuProps={{
                                    PaperProps: {
                                        sx: {
                                            borderRadius: '12px',
                                            marginTop: '8px',
                                            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                        }
                                    }
                                }}
                            >
                                <MenuItem value="">
                                    <em>Select an option</em>
                                </MenuItem>
                                {options.map((option) => (
                                    <MenuItem key={option} value={option}>
                                        {option}
                                    </MenuItem>
                                ))}
                            </Select>
                            {showError && (
                                <FormHelperText error sx={{ ml: '14px', mt: 0.5 }}>
                                    {error}
                                </FormHelperText>
                            )}
                        </FormControl>

                        {value === conditionalValue && (
                            <Autocomplete
                                multiple
                                fullWidth
                                options={autocompleteOptions}
                                value={localValues[autocompleteField] || []}
                                onChange={(event, newValue) =>
                                    handleAutocompleteChange(autocompleteField, newValue, validationRules)
                                }
                                onBlur={() => handleBlur(autocompleteField, localValues[autocompleteField], validationRules)}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        label="Type of Infection"
                                        placeholder="Select infection types"
                                        sx={{
                                            mt: 2,
                                            '& .MuiOutlinedInput-root': {
                                                borderRadius: '12px',
                                            },
                                            '& .MuiInputLabel-root': {
                                                transform: 'translate(14px, 16px) scale(1)',
                                                '&.MuiInputLabel-shrink': {
                                                    transform: 'translate(14px, -6px) scale(0.75)',
                                                    backgroundColor: '#ffffff',
                                                    padding: '0 4px',
                                                    marginLeft: '-4px',
                                                },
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
                                        />
                                    ))
                                }
                            />
                        )}
                    </Box>
                );

            case 'file-upload':
                const hasFile = localValues[name];
                const fileName = localValues[`${name}Name`];
                const fileSize = localValues[`${name}Size`];
                const fileType = localValues[`${name}Type`];
                const showFileError = fileError;

                return (
                    <Box>
                        {/* Hidden file input */}
                        <input
                            ref={fileInputRef}
                            accept={accept}
                            style={{ display: 'none' }}
                            id={`file-upload-${name}`}
                            type="file"
                            onChange={(e) => handleFileUpload(name, e.target.files[0], {
                                accept,
                                maxSize,
                                required: validationRules.required
                            })}
                        />

                        {/* Drag & Drop Area */}
                        <Box
                            onDragEnter={handleDrag}
                            onDragOver={handleDrag}
                            onDragLeave={handleDrag}
                            onDrop={handleDrop}
                            onClick={() => document.getElementById(`file-upload-${name}`).click()}
                            sx={{
                                border: showFileError
                                    ? '2px dashed #f44336'
                                    : dragActive
                                        ? '2px dashed #4CAF50'
                                        : '2px dashed #BDBDBD',
                                borderRadius: '12px',
                                padding: 4,
                                textAlign: 'center',
                                backgroundColor: showFileError
                                    ? 'rgba(244, 67, 54, 0.05)'
                                    : dragActive
                                        ? 'rgba(76, 175, 80, 0.05)'
                                        : '#FAFAFA',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                mb: 2,
                                '&:hover': {
                                    backgroundColor: '#F5F5F5',
                                    borderColor: '#757575',
                                },
                            }}
                        >
                            {loading ? (
                                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                    <CircularProgress size={24} sx={{ mb: 2 }} />
                                    <Typography variant="body2" color="text.secondary">
                                        Uploading file...
                                    </Typography>
                                </Box>
                            ) : (
                                <>
                                    <Box sx={{ mb: 2 }}>
                                        <svg
                                            width="48"
                                            height="48"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                            style={{ color: showFileError ? '#f44336' : dragActive ? '#4CAF50' : '#757575' }}
                                        >
                                            <path
                                                d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM14 13v4h-4v-4H7l5-5 5 5h-3z"
                                                fill="currentColor"
                                            />
                                        </svg>
                                    </Box>

                                    <Typography variant="h6" color="text.primary" gutterBottom>
                                        {dragActive ? 'Drop your file here' : 'Drag & drop your pedigree chart'}
                                    </Typography>

                                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                        or{' '}
                                        <Box
                                            component="span"
                                            sx={{
                                                color: 'primary.main',
                                                textDecoration: 'underline',
                                                cursor: 'pointer'
                                            }}
                                        >
                                            browse files
                                        </Box>
                                    </Typography>

                                    <Typography variant="caption" color="text.secondary">
                                        Supported formats: JPG, JPEG, PDF • Max size: 10MB
                                    </Typography>
                                </>
                            )}
                        </Box>

                        {/* Error Message */}
                        {showFileError && (
                            <Typography
                                variant="caption"
                                sx={{
                                    color: '#f44336',
                                    fontSize: '0.75rem',
                                    display: 'block',
                                    mb: 1,
                                }}
                            >
                                {fileError}
                            </Typography>
                        )}

                        {/* File Info Display */}
                        {hasFile && (
                            <Card variant="outlined" sx={{ mb: 2 }}>
                                <CardContent>
                                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                        <svg
                                            width="24"
                                            height="24"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                            style={{ marginRight: 8 }}
                                        >
                                            <path
                                                d="M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2ZM18 20H6V4H13V9H18V20ZM8 15.01L9.41 16.42L11 14.84V19H13V14.84L14.59 16.43L16 15.01L12.01 11L8 15.01Z"
                                                fill="#4CAF50"
                                            />
                                        </svg>
                                        <Typography variant="subtitle1" color="primary">
                                            File uploaded successfully
                                        </Typography>
                                    </Box>

                                    <Box sx={{ pl: 4 }}>
                                        <Typography variant="body2" color="text.secondary">
                                            <strong>Name:</strong> {fileName}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            <strong>Size:</strong> {(fileSize / (1024 * 1024)).toFixed(2)} MB
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            <strong>Type:</strong> {fileType}
                                        </Typography>
                                    </Box>

                                    {/* Action Buttons */}
                                    <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
                                        <Button
                                            variant="outlined"
                                            size="small"
                                            startIcon={
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                                    <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"
                                                        fill="currentColor" />
                                                </svg>
                                            }
                                            onClick={handleViewPedigreeChart}
                                        >
                                            Preview
                                        </Button>
                                        <Button
                                            variant="outlined"
                                            color="error"
                                            size="small"
                                            startIcon={
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                                    <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"
                                                        fill="currentColor" />
                                                </svg>
                                            }
                                            onClick={() => handleRemoveFile(name)}
                                        >
                                            Remove
                                        </Button>
                                    </Box>
                                </CardContent>
                            </Card>
                        )}

                        {/* Helper Text */}
                        <Typography variant="caption" color="text.secondary">
                            {helperText || 'Upload pedigree chart for family history documentation'}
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
        fileErrors,
        dragActive,
        loading,
        handleBlur,
        handleTextChange,
        handleTextareaChange,
        handleSelectChange,
        handleAutocompleteChange,
        handleAgeChange,
        handleFileUpload,
        handleRemoveFile,
        handleClearField,
        handleDrag,
        handleDrop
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
                {medicalSections.map((section) => {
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
                                                <Grid size={{ xs: 12, md: field.type === 'file-upload' ? 12 : 6 }} key={field.name}>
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

            {/* Preview Modal */}
            <Dialog
                open={previewOpen}
                onClose={handleClosePreview}
                maxWidth="lg"
                fullWidth
                PaperProps={{
                    sx: {
                        maxHeight: '85vh',
                        height: '85vh',
                        width: '90vw',
                        maxWidth: '1200px',
                        borderRadius: '16px',
                        overflow: 'hidden',
                        background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
                        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                    }
                }}
            >
                <StyledDialogTitle>
                    <Box display="flex" alignItems="center" gap={2}>
                        <Box
                            sx={{
                                width: 40,
                                height: 40,
                                borderRadius: '10px',
                                background: 'rgba(255,255,255,0.2)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backdropFilter: 'blur(10px)',
                            }}
                        >
                            {previewType?.includes('image') ? (
                                <Image sx={{ fontSize: 22 }} />
                            ) : (
                                <PictureAsPdf sx={{ fontSize: 22 }} />
                            )}
                        </Box>
                        <Box>
                            <Typography
                                variant="h6"
                                sx={{
                                    fontWeight: 500,
                                    fontSize: '1.25rem',
                                    letterSpacing: '-0.5px',
                                }}
                            >
                                Pedigree Chart Preview
                            </Typography>
                            <Typography
                                variant="body2"
                                sx={{
                                    opacity: 0.9,
                                    fontSize: '0.875rem',
                                }}
                            >
                                {localValues.pedigreeChartName}
                            </Typography>
                        </Box>
                    </Box>
                    <IconButton
                        onClick={handleClosePreview}
                        sx={{
                            color: 'white',
                            background: 'rgba(255,255,255,0.2)',
                            '&:hover': {
                                background: 'rgba(255,255,255,0.3)',
                            },
                        }}
                    >
                        <Close />
                    </IconButton>
                </StyledDialogTitle>

                <DialogContent
                    sx={{
                        p: 0,
                        flex: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        position: 'relative',
                        overflow: 'hidden',
                    }}
                >
                    {loading ? (
                        <Box
                            sx={{
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                height: '100%',
                                minHeight: '500px',
                            }}
                        >
                            <Box textAlign="center">
                                <CircularProgress size={60} thickness={4} />
                                <Typography
                                    variant="body1"
                                    sx={{ mt: 2, color: 'text.secondary' }}
                                >
                                    Loading preview...
                                </Typography>
                            </Box>
                        </Box>
                    ) : previewType?.includes('image') ? (
                        <Box
                            sx={{
                                flex: 1,
                                display: 'flex',
                                flexDirection: 'column',
                                height: '100%',
                                overflow: 'hidden',
                                background: 'linear-gradient(45deg, #f9fafb 0%, #f3f4f6 100%)',
                            }}
                        >
                            {/* Main Preview Area */}
                            <Box
                                sx={{
                                    flex: 1,
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    overflow: 'auto',
                                    p: 4,
                                    position: 'relative',
                                }}
                            >
                                <Box
                                    sx={{
                                        maxWidth: '100%',
                                        maxHeight: '100%',
                                        display: 'flex',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        transform: `scale(${zoomLevel}) rotate(${rotation}deg)`,
                                        transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                        boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
                                        borderRadius: '8px',
                                        overflow: 'hidden',
                                        background: 'white',
                                    }}
                                >
                                    <img
                                        src={previewUrl}
                                        alt="Pedigree Chart"
                                        style={{
                                            maxWidth: '100%',
                                            maxHeight: '70vh',
                                            objectFit: 'contain',
                                            display: 'block',
                                        }}
                                    />
                                </Box>
                            </Box>

                            {/* Enhanced Controls Panel */}
                            <ControlsBar>
                                <Box>
                                    <Typography variant="body2" color="text.secondary">
                                        <strong>File:</strong> {localValues.pedigreeChartName}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        <strong>Size:</strong> {(localValues.pedigreeChartSize / (1024 * 1024)).toFixed(2)} MB •
                                        <strong> Type:</strong> {localValues.pedigreeChartType}
                                    </Typography>
                                </Box>

                                {/* Zoom Info */}
                                <Chip
                                    label={`${Math.round(zoomLevel * 100)}%`}
                                    size="small"
                                    variant="outlined"
                                    sx={{ fontWeight: 600 }}
                                />

                                {/* Controls */}
                                <Box display="flex" gap={1}>
                                    <IconButton
                                        size="small"
                                        onClick={handleZoomOut}
                                        disabled={zoomLevel <= 0.5}
                                    >
                                        <ZoomOut />
                                    </IconButton>
                                    <Button
                                        variant="text"
                                        size="small"
                                        onClick={() => setZoomLevel(1)}
                                    >
                                        Reset
                                    </Button>
                                    <IconButton
                                        size="small"
                                        onClick={handleZoomIn}
                                        disabled={zoomLevel >= 3}
                                    >
                                        <ZoomIn />
                                    </IconButton>
                                    <IconButton
                                        size="small"
                                        onClick={handleRotate}
                                    >
                                        <RotateRight />
                                    </IconButton>
                                    <Button
                                        variant="contained"
                                        size="small"
                                        startIcon={<Download />}
                                        onClick={handleDownload}
                                    >
                                        Download
                                    </Button>
                                </Box>
                            </ControlsBar>
                        </Box>
                    ) : previewType === 'application/pdf' ? (
                        <Box
                            sx={{
                                flex: 1,
                                display: 'flex',
                                flexDirection: 'column',
                                height: '100%',
                                overflow: 'hidden',
                            }}
                        >
                            {/* PDF Preview */}
                            <Box
                                sx={{
                                    flex: 1,
                                    position: 'relative',
                                    border: '1px solid',
                                    borderColor: 'divider',
                                    borderRadius: '8px',
                                    overflow: 'hidden',
                                    m: 3,
                                    mb: 2,
                                }}
                            >
                                <iframe
                                    src={previewUrl}
                                    title="Pedigree Chart PDF"
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        border: 'none',
                                    }}
                                />
                            </Box>

                            {/* PDF Controls */}
                            <ControlsBar>
                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    {localValues.pedigreeChartName} • {(localValues.pedigreeChartSize / (1024 * 1024)).toFixed(2)} MB
                                </Typography>
                                <Button
                                    variant="contained"
                                    startIcon={<Download />}
                                    onClick={handleDownload}
                                >
                                    Download PDF
                                </Button>
                            </ControlsBar>
                        </Box>
                    ) : null}
                </DialogContent>

                <DialogActions
                    sx={{
                        px: 3,
                        py: 2,
                        background: '#f8fafc',
                        borderTop: '1px solid',
                        borderColor: 'divider',
                    }}
                >
                    <Button
                        onClick={handleClosePreview}
                        variant="outlined"
                        sx={{
                            borderRadius: '8px',
                            px: 3,
                            fontWeight: 600,
                        }}
                    >
                        Close Preview
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default MedicalDevelopmentalSection;