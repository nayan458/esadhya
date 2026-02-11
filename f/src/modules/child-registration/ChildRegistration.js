import React, { useState, useEffect } from "react";
import {
    Card, CardContent, CardHeader, Grid, Box, Typography, TextField,
    Button, Dialog, DialogActions, DialogContent, DialogTitle,
    Zoom, InputAdornment, IconButton, Autocomplete,
    Snackbar,
    Alert,
    CircularProgress,
    Tooltip
} from "@mui/material";
import {
    Email as EmailIcon, Phone as PhoneIcon, Check,
    Visibility as VisibilityIcon, VisibilityOff as VisibilityOffIcon,
    Close
} from '@mui/icons-material';
import dayjs from 'dayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { MobileDatePicker } from '@mui/x-date-pickers/MobileDatePicker';

// Custom components
import { GradientButton } from './GradientButton';
import { SectionHeader } from './SectionHeader';
import { ContactDetailsHeader } from './ContactDetailsHeader';
import { FileUpload } from './FileUpload';
import OTPDialog from '../../components/OTPDialog';

// Custom hooks
import { useFormValidation } from './useFormValidation';
// import { useOtpVerification } from './useOtpVerification';

// Constants
import { FORM_OPTIONS, TEXT_FIELD_STYLES } from './formOptions';

import axios from 'axios';
import { childRegistrationService } from './childRegistrationService';
import axiosInstance from "../../services/axiosInterceptor";
import { useAuth } from "../../contexts/AuthContext";
import { API_URL } from "../../config";

import { useCallback } from 'react';

import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import { EmptyClassState } from "./EmptyClassState";

const INITIAL_FORM_DATA = {

    // Child Details
    studentFullName: '',
    studentRegistrationNumber: '',
    userName: '',
    password: '',
    confirmPassword: '',
    gender: null,
    dob: null,

    // Contact Details
    email: '',
    contactNumber: '',
    emailVerified: false,
    phoneVerified: false,

    // Address Details (matching your DB structure)
    houseNo: '',
    street: '',
    country: '',
    state: '',
    district: '', // Added
    belonging: '',
    cityOrMandal: '',
    schoolAddress: '', // Additional address details

    // Academic Details
    currentClass: '',
    group: '',
    section: '',
    academicYear: '',
    parentId: '', // Added - optional parent ID

    // File Upload
    schoolLogo: null,
};

export const countryService = {
    // Fetch all countries with states and districts
    getAllCountries: async () => {
        try {
            const response = await axiosInstance.get('/countries');
            return response.data;
        } catch (error) {
            console.error('Error fetching countries:', error);
            throw error;
        }
    }
};

export const ChildRegistration = () => {

    const [hasClasses, setHasClasses] = useState(true); // Default to true
    const [checkingClasses, setCheckingClasses] = useState(true);

    // Add these states after your existing state declarations
    const [classData, setClassData] = useState([]); // Store API response
    const [groupOptions, setGroupOptions] = useState([]); // Available groups
    const [classOptions, setClassOptions] = useState([]); // Available classes based on selected group
    const [sectionOptions, setSectionOptions] = useState([]); // Available sections based on selected class
    const [selectedGroupId, setSelectedGroupId] = useState(''); // Store selected group ID
    const [loadingClassData, setLoadingClassData] = useState(false);

    // states for dynamic country/state/district data
    const [countries, setCountries] = useState([]);
    const [states, setStates] = useState([]);
    const [districts, setDistricts] = useState([]);
    const [loadingCountries, setLoadingCountries] = useState(false);

    // OTP States
    const [emailOtpSent, setEmailOtpSent] = useState(false);
    const [phoneOtpSent, setPhoneOtpSent] = useState(false);
    const [sendingEmailOtp, setSendingEmailOtp] = useState(false);
    const [sendingPhoneOtp, setSendingPhoneOtp] = useState(false);
    const [emailOtpDialog, setEmailOtpDialog] = useState(false);
    const [phoneOtpDialog, setPhoneOtpDialog] = useState(false);

    // Add timing data states for OTP dialog
    const [emailTimingData, setEmailTimingData] = useState(null);
    const [phoneTimingData, setPhoneTimingData] = useState(null);
    const [emailInfoMessage, setEmailInfoMessage] = useState('');
    const [phoneInfoMessage, setPhoneInfoMessage] = useState('');

    const { user, profileData, getRoleDisplayName } = useAuth();

    // Extract user ID & school ID from profileData
    const registeredBy = profileData?.id || '';
    const schoolIdValue = profileData?.schoolId;

    const [formData, setFormData] = useState(INITIAL_FORM_DATA);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [showSchoolDetails, setShowSchoolDetails] = useState(true);

    const [openConfirmDialog, setOpenConfirmDialog] = useState(false);

    const [snackbar, setSnackbar] = useState({
        open: false,
        message: '',
        severity: 'success' // 'success', 'error', 'warning', 'info'
    });

    // Custom hooks
    // const { errors, validateField, validateForm, setFieldError } = useFormValidation();
    const {
        errors,
        validateField,
        validateForm,
        setFieldError,
        getErrorSummary // Add this
    } = useFormValidation();
    // const {
    //     generatedEmailOtp,
    //     generatedPhoneOtp,
    //     emailOtpDialog,
    //     phoneOtpDialog,
    //     setEmailOtpDialog,
    //     setPhoneOtpDialog,
    //     sendEmailOtp,
    //     sendPhoneOtp,
    //     resendEmailOtp,
    //     resendPhoneOtp
    // } = useOtpVerification();

    // Show school details when both email and phone are verified
    useEffect(() => {
        if (formData.emailVerified && formData.phoneVerified) {
            setShowSchoolDetails(true);
        }
    }, [formData.emailVerified, formData.phoneVerified]);

    // Generic input change handler
    // const handleInputChange = (event) => {
    //     const { name, value } = event.target;
    //     updateFormField(name, value);
    // };
    // Enhanced handleInputChange for username
    const handleInputChange = (event) => {
        const { name, value } = event.target;

        updateFormField(name, value);

        // Check username availability in real-time
        if (name === 'userName') {
            if (value.length >= 5) {
                checkUsernameAvailability(value);
            } else {
                setUsernameAvailability({
                    checking: false,
                    available: null,
                    message: ''
                });
            }
        }
    };

    // Autocomplete change handler
    const handleAutocompleteChange = (name, value) => {
        updateFormField(name, value);
    };

    // Update form field with validation
    const updateFormField = (name, value) => {
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        const errorMessage = validateField(name, value, formData);
        setFieldError(name, errorMessage);
    };

    // Password visibility toggles
    const togglePasswordVisibility = () => setShowPassword(prev => !prev);
    const toggleConfirmPasswordVisibility = () => setShowConfirmPassword(prev => !prev);

    // OTP handlers
    // const handleSendEmailOtp = () => {
    //     sendEmailOtp(formData.email, validateField, setFieldError);
    // };

    const handleSendEmailOtp = async () => {
        console.log('🔵 Sending Email OTP...');

        if (!formData.email || errors.email) {
            showSnackbar('Please enter a valid email address', 'error');
            return;
        }

        setSendingEmailOtp(true);
        try {
            // ✅ ALWAYS call the API to get fresh timing data
            const response = await axios.post(`${API_URL}/api/otp/generate`, {
                email: formData.email
            });

            console.log('✅ Email OTP Response:', response.data);

            // Handle new response structure
            if (response.data && response.data.data) {
                const { expirySeconds, resendSeconds } = response.data.data;

                setEmailOtpSent(true);

                // ✅ Always update timing data with fresh values from API
                setEmailTimingData({
                    expirySeconds: expirySeconds,
                    resendSeconds: resendSeconds
                });

                setEmailInfoMessage('');
                setEmailOtpDialog(true);
                showSnackbar(response.data.message || 'OTP sent to your email', 'success');
            }
        } catch (error) {
            console.error('❌ Email OTP Error:', error);
            const errorData = error.response?.data;

            if (errorData && errorData.alreadySent) {
                // OTP already sent - get remaining time from backend
                setEmailOtpSent(true);

                // ✅ Update timing data with remaining time from error response
                setEmailTimingData({
                    expirySeconds: errorData.expirySeconds || 240,
                    resendSeconds: errorData.resendSeconds || 60
                });

                setEmailInfoMessage(errorData.message || 'OTP already sent. Please use the existing OTP.');
                setEmailOtpDialog(true);
                showSnackbar(errorData.message || 'OTP already sent. Please check your email.', 'warning');
            } else {
                const errorMessage = typeof errorData === 'string'
                    ? errorData
                    : errorData?.message || 'Failed to send OTP';
                showSnackbar(errorMessage, 'error');
            }
        } finally {
            setSendingEmailOtp(false);
        }
    };


    // const handleSendPhoneOtp = () => {
    //     sendPhoneOtp(formData.contactNumber, validateField, setFieldError);
    // };

    const handleSendPhoneOtp = async () => {
        console.log('🔵 Sending Phone OTP...');

        if (!formData.contactNumber || errors.contactNumber) {
            showSnackbar('Please enter a valid phone number', 'error');
            return;
        }

        setSendingPhoneOtp(true);
        try {
            // ✅ ALWAYS call the API to get fresh timing data
            const response = await axios.post(`${API_URL}/sendmobileotp`, {
                phoneNumber: formData.contactNumber
            });

            console.log('✅ Phone OTP Response:', response.data);

            // Handle new response structure
            if (response.data && response.data.data) {
                const { expirySeconds, resendSeconds } = response.data.data;

                setPhoneOtpSent(true);

                // ✅ Always update timing data with fresh values from API
                setPhoneTimingData({
                    expirySeconds: expirySeconds,
                    resendSeconds: resendSeconds
                });

                setPhoneInfoMessage('');
                setPhoneOtpDialog(true);
                showSnackbar(response.data.message || 'OTP sent to your phone', 'success');
            }
        } catch (error) {
            console.error('❌ Phone OTP Error:', error);
            const errorData = error.response?.data;

            if (errorData && errorData.alreadySent) {
                // OTP already sent - get remaining time from backend
                setPhoneOtpSent(true);

                // ✅ Update timing data with remaining time from error response
                setPhoneTimingData({
                    expirySeconds: errorData.expirySeconds || 240,
                    resendSeconds: errorData.resendSeconds || 60
                });

                setPhoneInfoMessage(errorData.message || 'OTP already sent. Please use the existing OTP.');
                setPhoneOtpDialog(true);
                showSnackbar(errorData.message || 'OTP already sent. Please check your phone.', 'warning');
            } else {
                const errorMessage = typeof errorData === 'string'
                    ? errorData
                    : errorData?.message || 'Failed to send OTP';
                showSnackbar(errorMessage, 'error');
            }
        } finally {
            setSendingPhoneOtp(false);
        }
    };


    const handleVerifyEmailOtp = async (otp) => {
        try {
            const response = await axios.post(`${API_URL}/api/otp/validate`, {
                email: formData.email,
                otp: otp
            });

            // ✅ Handle both old and new response structure
            if (response.data && (response.data.data?.valid === true || response.data === true)) {
                setFormData(prev => ({ ...prev, emailVerified: true }));
                setEmailOtpDialog(false);
                showSnackbar('Email verified successfully!', 'success');
            } else {
                throw new Error('Invalid OTP');
            }
        } catch (error) {
            const errorMessage = error.response?.data || error.message || 'Invalid OTP';
            showSnackbar(errorMessage, 'error');
            throw error;
        }
    };

    const handleVerifyPhoneOtp = async (otp) => {
        try {
            const response = await axios.post(`${API_URL}/mobileotpvalidate`, { // ✅ Fixed URL
                phoneNumber: formData.contactNumber,
                otp: otp
            });

            // ✅ Handle both old and new response structure
            if (response.data && (response.data.data?.valid === true || response.data === true)) {
                setFormData(prev => ({ ...prev, phoneVerified: true }));
                setPhoneOtpDialog(false);
                showSnackbar('Phone verified successfully!', 'success');
            } else {
                throw new Error('Invalid OTP');
            }
        } catch (error) {
            const errorMessage = error.response?.data || error.message || 'Invalid OTP';
            showSnackbar(errorMessage, 'error');
            throw error;
        }
    };

    const handleEmailOtpDialogClose = () => {
        setEmailOtpDialog(false);
        // Don't reset emailOtpSent - keep it true if OTP was sent
    };

    const handlePhoneOtpDialogClose = () => {
        setPhoneOtpDialog(false);
        // Don't reset phoneOtpSent - keep it true if OTP was sent
    };

    const verifyEmailOtp = () => {
        setFormData(prev => ({ ...prev, emailVerified: true }));
        setEmailOtpDialog(false);
    };

    const verifyPhoneOtp = () => {
        setFormData(prev => ({ ...prev, phoneVerified: true }));
        setPhoneOtpDialog(false);
    };

    // Contact details change handlers
    const handleChangeContactDetails = () => {
        setOpenConfirmDialog(true);
    };

    const handleConfirmChangeContactDetails = () => {
        setFormData(prev => ({
            ...prev,
            emailVerified: false,
            phoneVerified: false,
        }));

        // Reset OTP states
        setEmailOtpSent(false);
        setPhoneOtpSent(false);
        setEmailTimingData(null);
        setPhoneTimingData(null);
        setEmailInfoMessage('');
        setPhoneInfoMessage('');

        setShowSchoolDetails(false);
        setOpenConfirmDialog(false);
    };

    // File upload handlers
    const handleFileUpload = (e) => {
        const file = e.target.files?.[0];
        handleFile(file);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        const file = e.dataTransfer.files?.[0];
        handleFile(file);
    };

    // const handleFile = (file) => {
    //     if (file) {
    //         if (file.size > 5 * 1024 * 1024) {
    //             setFieldError('schoolLogo', 'File size must be less than 5MB');
    //             setFormData(prev => ({ ...prev, schoolLogo: null }));
    //         } else {
    //             setFormData(prev => ({ ...prev, schoolLogo: file }));
    //             setFieldError('schoolLogo', '');
    //         }
    //     }
    // };

    // const handleFileRemove = () => {
    //     setFormData(prev => ({ ...prev, schoolLogo: null }));
    // };
    // File upload notifications
    const handleFile = (file) => {
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                setFieldError('schoolLogo', 'File size must be less than 5MB');
                setFormData(prev => ({ ...prev, schoolLogo: null }));
                showSnackbar('❌ File size must be less than 5MB', 'error');
            } else {
                setFormData(prev => ({ ...prev, schoolLogo: file }));
                setFieldError('schoolLogo', '');
                showSnackbar(`✅ File "${file.name}" uploaded successfully!`, 'success');
            }
        }
    };

    const handleFileRemove = () => {
        setFormData(prev => ({ ...prev, schoolLogo: null }));
        showSnackbar('🗑️ File removed successfully', 'info');
    };

    // Form submission with axios API integration and Snackbar notifications
    // const handleSubmit = async (event) => {
    //     event.preventDefault();

    //     const fieldsToValidate = showSchoolDetails
    //         ? Object.keys(formData).filter(key => !['emailVerified', 'phoneVerified', 'schoolLogo'].includes(key))
    //         : ['studentFullName', 'userName', 'password', 'confirmPassword', 'email', 'contactNumber', 'gender', 'dob', 'studentRegistrationNumber'];

    //     if (validateForm(formData, fieldsToValidate)) {
    //         try {
    //             // Show loading notification
    //             showSnackbar('Submitting registration...', 'info');

    //             // Create FormData for multipart submission
    //             const formDataToSend = new FormData();

    //             // Prepare childData JSON matching your API model
    //             const childData = {
    //                 fullname: formData.studentFullName,
    //                 username: formData.userName,
    //                 password: formData.password,
    //                 gender: formData.gender?.value || formData.gender,
    //                 dateOfBirth: formData.dob ? formData.dob.toISOString() : null,
    //                 registrationNo: formData.studentRegistrationNumber,
    //                 email: formData.email,
    //                 contactNo: formData.contactNumber,
    //                 registeredBy: registeredBy,           
    //                 schoolId: schoolIdValue,              
    //                 houseNo: formData.houseNo,
    //                 street: formData.street,
    //                 country: formData.country,
    //                 state: formData.state,
    //                 district: formData.district,
    //                 belonging: formData.belonging?.toLowerCase() || '',
    //                 cityOrMandal: formData.cityOrMandal,
    //                 address: formData.schoolAddress,
    //                 class_s: formData.class_s,
    //                 academicYear: formData.academicYear,
    //                 parentId: formData.parentId || null,
    //                 lastmodifiedBy: "admin"
    //             };

    //             console.log('📄 Child Data:', childData);

    //             // Append JSON data as string
    //             formDataToSend.append('childData', JSON.stringify(childData));

    //             // Append file if exists
    //             if (formData.schoolLogo) {
    //                 formDataToSend.append('childPicture', formData.schoolLogo);
    //                 console.log('📷 File attached:', formData.schoolLogo.name);
    //             }

    //             // Make API request
    //             const response = await axiosInstance.post(
    //                 '/api/registerchild',
    //                 formDataToSend,
    //                 {
    //                     headers: {
    //                         'Content-Type': 'multipart/form-data',
    //                     },
    //                     onUploadProgress: (progressEvent) => {
    //                         const percentCompleted = Math.round(
    //                             (progressEvent.loaded * 100) / progressEvent.total
    //                         );
    //                         console.log(`📊 Upload Progress: ${percentCompleted}%`);
    //                     },
    //                     timeout: 30000,
    //                 }
    //             );

    //             console.log('Registration successful!', response.data);

    //             // Show success notification
    //             const childId = response.data._id || response.data.id || 'N/A';
    //             showSnackbar(`🎉 Registration successful! Child ID: ${childId}`, 'success');

    //             // Optional: Reset form after successful submission
    //             // setFormData(INITIAL_FORM_DATA);
    //             // setShowSchoolDetails(false);

    //         } catch (error) {
    //             console.error('Registration failed:', error);

    //             let errorMessage = 'Registration failed. Please try again.';

    //             if (error.response) {
    //                 // Server responded with error status
    //                 const status = error.response.status;
    //                 const serverMessage = error.response.data || 'Unknown server error';

    //                 console.log(' Error Response:', {
    //                     status: status,
    //                     data: error.response.data,
    //                     headers: error.response.headers
    //                 });

    //                 if (status === 400) {
    //                     errorMessage = `Bad Request: ${serverMessage}`;
    //                 } else if (status === 500) {
    //                     errorMessage = `Server Error: ${serverMessage}`;
    //                 } else {
    //                     errorMessage = `Error (${status}): ${serverMessage}`;
    //                 }
    //             } else if (error.request) {
    //                 // Request was made but no response received
    //                 console.log('No response from server:', error.request);
    //                 errorMessage = 'No response from server. Please check your connection.';
    //             } else if (error.code === 'ECONNABORTED') {
    //                 // Request timeout
    //                 errorMessage = 'Request timeout. Please try again.';
    //             } else {
    //                 // Something else happened
    //                 console.log('Error:', error.message);
    //                 errorMessage = error.message;
    //             }

    //             // Show error notification
    //             showSnackbar(`${errorMessage}`, 'error');
    //         }
    //     } else {
    //         console.log(' Form validation failed');
    //         console.log('Validation errors:', Object.keys(errors).filter(key => errors[key]).map(key => `${key}: ${errors[key]}`));

    //         // Show validation error notification
    //         showSnackbar('Please fix the errors in the form before submitting.', 'error');
    //     }
    // };

    const handleSubmit = async (event) => {

        event.preventDefault();

        // Check username availability before submitting
        if (usernameAvailability.available === false) {
            showSnackbar('Username is already taken. Please choose a different username.', 'error');
            return;
        }

        if (usernameAvailability.checking) {
            showSnackbar('Please wait while we check username availability.', 'warning');
            return;
        }

        // Check registration number availability
        if (regNoAvailability.available === false) {
            showSnackbar('Registration number already exists. Please use a different one.', 'error');
            return;
        }

        if (regNoAvailability.checking) {
            showSnackbar('Please wait while we check registration number availability.', 'warning');
            return;
        }

        const dobYearError = validateDobWithAcademicYear(
            formData.dob,
            formData.academicYear
        );

        if (dobYearError) {
            setFieldError('dob', dobYearError);
            setFieldError('academicYear', dobYearError);
            showSnackbar(dobYearError, 'error');
            return;
        }

        // Define required fields
        const fieldsToValidate = showSchoolDetails
            ? [
                // Child Details
                'studentFullName',
                'studentRegistrationNumber',
                'dob',
                'userName',
                'password',
                'confirmPassword',
                'gender',
                // Contact Details
                'email',
                'contactNumber',
                // Address Details
                'country',
                'state',
                'district',
                'belonging',
                'cityOrMandal',
                'houseNo',
                'street',
                // Academic Details
                'currentClass',
                'group',
                'section',
                'academicYear',
            ]
            : [
                'studentFullName',
                'userName',
                'password',
                'confirmPassword',
                'email',
                'contactNumber',
                'gender',
                'dob',
                'studentRegistrationNumber'
            ];

        if (validateForm(formData, fieldsToValidate)) {
            try {
                showSnackbar('Submitting registration...', 'info');

                // Your existing submission logic...
                const formDataToSend = new FormData();

                const childData = {
                    fullname: formData.studentFullName,
                    username: formData.userName,
                    password: formData.password,
                    gender: formData.gender?.value || formData.gender,
                    dateOfBirth: formData.dob
                        ? new Date(formData.dob).toISOString().split("T")[0]
                        : null,
                    registrationNo: formData.studentRegistrationNumber,
                    email: formData.email,
                    contactNo: formData.contactNumber,
                    registeredBy: registeredBy,
                    schoolId: schoolIdValue,
                    houseNo: formData.houseNo,
                    street: formData.street,
                    country: formData.country,
                    state: formData.state,
                    district: formData.district,
                    belonging: formData.belonging?.toLowerCase(),
                    cityOrMandal: formData.cityOrMandal,
                    address: formData.schoolAddress,
                    class_s: formData.currentClass,
                    group: formData.group,
                    section: formData.section,
                    academicYear: formData.academicYear,
                    parentId: formData.parentId || null,
                    lastmodifiedBy: 'admin'
                };

                formDataToSend.append('childData', JSON.stringify(childData));

                if (formData.schoolLogo) {
                    formDataToSend.append('childPicture', formData.schoolLogo);
                }

                const response = await axiosInstance.post('/api/registerchild', formDataToSend, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                    timeout: 30000,
                });

                const childId = response.data.id || 'NA';
                showSnackbar(`Registration successful!!`, 'success');

                // Reset form
                setFormData(INITIAL_FORM_DATA);
                setShowSchoolDetails(false);

            } catch (error) {
                console.error('Registration failed:', error);
                const errorMessage = error.response?.data?.message || 'Registration failed. Please try again.';
                showSnackbar(errorMessage, 'error');
            }
        } else {
            // ✅ SHOW USER-FRIENDLY ERROR MESSAGE
            const errorSummary = getErrorSummary();

            if (errorSummary.length > 0) {
                // Show first 3 errors in snackbar
                const displayErrors = errorSummary.slice(0, 3);
                const errorMessage = displayErrors.join('\n');
                const remainingCount = errorSummary.length - 3;

                const fullMessage = remainingCount > 0
                    ? `${errorMessage}\n...and ${remainingCount} more error(s)`
                    : errorMessage;

                showSnackbar(fullMessage, 'error');
            } else {
                showSnackbar('Please fill all required fields correctly.', 'error');
            }

            // Scroll to first error field
            const firstErrorField = document.querySelector('.Mui-error');
            if (firstErrorField) {
                firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    };

    const showSnackbar = (message, severity = 'success') => {
        setSnackbar({
            open: true,
            message,
            severity
        });
    };

    const handleSnackbarClose = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }
        setSnackbar(prev => ({
            ...prev,
            open: false
        }));
    };

    const resendEmailOtp = () => {
        return new Promise((resolve, reject) => {
            let data = {
                email: formData.email,
            };

            let config = {
                method: 'post',
                maxBodyLength: Infinity,
                url: `${API_URL}/api/otp/generate`,
                headers: { 'Content-Type': 'application/json' },
                data: JSON.stringify(data),
            };

            axios
                .request(config)
                .then((response) => {
                    console.log('✅ Email OTP Resend Response:', response.data);

                    // ✅ Handle new response structure
                    if (response.data && response.data.data) {
                        const { expirySeconds, resendSeconds } = response.data.data;

                        // Update timing data with fresh values
                        setEmailTimingData({
                            expirySeconds: expirySeconds,
                            resendSeconds: resendSeconds
                        });

                        setEmailOtpSent(true);
                        showSnackbar(response.data.message || 'OTP resent successfully', 'info');
                        resolve({ expirySeconds, resendSeconds }); // ✅ Return timing data
                    } else if (response.data === true) {
                        // Fallback for old response format
                        setEmailOtpSent(true);
                        showSnackbar('OTP resent successfully', 'info');
                        resolve({ expirySeconds: 240, resendSeconds: 60 });
                    }
                })
                .catch((error) => {
                    console.error('❌ Email OTP Resend Error:', error);
                    const errorData = error?.response?.data;

                    // ✅ Handle "already sent" error with timing data
                    if (errorData && errorData.alreadySent) {
                        setEmailTimingData({
                            expirySeconds: errorData.expirySeconds || 240,
                            resendSeconds: errorData.resendSeconds || 60
                        });

                        showSnackbar(errorData.message || 'Please wait before resending', 'warning');
                        resolve({
                            expirySeconds: errorData.expirySeconds || 240,
                            resendSeconds: errorData.resendSeconds || 60
                        });
                    } else {
                        const errorMessage = errorData || 'Failed to resend OTP';
                        showSnackbar(errorMessage, 'error');
                        reject(error);
                    }
                });
        });
    };

    const resendPhoneOtp = () => {
        return new Promise((resolve, reject) => {
            let data = {
                phoneNumber: formData.contactNumber,
            };

            let config = {
                method: 'post',
                maxBodyLength: Infinity,
                url: `${API_URL}/sendmobileotp`,
                headers: { 'Content-Type': 'application/json' },
                data: JSON.stringify(data),
            };

            axios
                .request(config)
                .then((response) => {
                    console.log('✅ Phone OTP Resend Response:', response.data);

                    // ✅ Handle new response structure
                    if (response.data && response.data.data) {
                        const { expirySeconds, resendSeconds } = response.data.data;

                        // Update timing data with fresh values
                        setPhoneTimingData({
                            expirySeconds: expirySeconds,
                            resendSeconds: resendSeconds
                        });

                        setPhoneOtpSent(true);
                        showSnackbar(response.data.message || 'OTP resent successfully', 'info');
                        resolve({ expirySeconds, resendSeconds }); // ✅ Return timing data
                    } else if (response.data === true) {
                        // Fallback for old response format
                        setPhoneOtpSent(true);
                        showSnackbar('OTP resent successfully', 'info');
                        resolve({ expirySeconds: 240, resendSeconds: 60 });
                    }
                })
                .catch((error) => {
                    console.error('❌ Phone OTP Resend Error:', error);
                    const errorData = error?.response?.data;

                    // ✅ Handle "already sent" error with timing data
                    if (errorData && errorData.alreadySent) {
                        setPhoneTimingData({
                            expirySeconds: errorData.expirySeconds || 240,
                            resendSeconds: errorData.resendSeconds || 60
                        });

                        showSnackbar(errorData.message || 'Please wait before resending', 'warning');
                        resolve({
                            expirySeconds: errorData.expirySeconds || 240,
                            resendSeconds: errorData.resendSeconds || 60
                        });
                    } else {
                        const errorMessage = errorData || 'Failed to resend OTP';
                        showSnackbar(errorMessage, 'error');
                        reject(error);
                    }
                });
        });
    };

    useEffect(() => {
        const fetchCountries = async () => {
            setLoadingCountries(true);
            try {
                const countriesData = await countryService.getAllCountries();
                setCountries(countriesData);
                console.log('✅ Countries loaded:', countriesData);
            } catch (error) {
                console.error('❌ Failed to load countries:', error);
                showSnackbar('Failed to load country data', 'error');
            } finally {
                setLoadingCountries(false);
            }
        };

        fetchCountries();
    }, []);

    // Fetch class-group data when component mounts
    // Update your fetchClassData function
    useEffect(() => {
        const fetchClassData = async () => {
            if (!schoolIdValue) {
                console.warn('School ID not available');
                setCheckingClasses(false);
                return;
            }

            setLoadingClassData(true);
            setCheckingClasses(true);

            try {
                const response = await axiosInstance.post('/class-creation/fetch-classes',
                    `schoolId=${schoolIdValue}`,
                    {
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded'
                        }
                    }
                );

                console.log('Class Data loaded:', response.data);

                if (response.data && response.data.data) {
                    const classDataArray = response.data.data;
                    setClassData(classDataArray);

                    // CHECK IF ANY GROUP HAS CLASSES
                    const hasAnyClasses = classDataArray.some(
                        group => group.classDetails && group.classDetails.length > 0
                    );

                    setHasClasses(hasAnyClasses);

                    if (!hasAnyClasses) {
                        console.warn('⚠️ No classes configured in any group');
                        showSnackbar('No classes configured. Please set up classes first.', 'warning');
                        return;
                    }

                    // Extract groups that have classes
                    const groupsWithClasses = classDataArray.filter(
                        item => item.classDetails && item.classDetails.length > 0
                    );

                    const groups = groupsWithClasses.map(item => ({
                        id: item.id,
                        label: item.groupName,
                        fromAge: item.fromAge,
                        toAge: item.toAge
                    }));

                    setGroupOptions(groups);
                }
            } catch (error) {
                console.error('Failed to load class data:', error);
                showSnackbar('Failed to load class/group data', 'error');
                setHasClasses(false);
            } finally {
                setLoadingClassData(false);
                setCheckingClasses(false);
            }
        };

        fetchClassData();
    }, [schoolIdValue]);

    // Handle group selection - populate classes
    const handleGroupChange = (event, newValue) => {
        console.log('Group selected:', newValue);

        // Update form data
        setFormData(prev => ({
            ...prev,
            group: newValue ? newValue.id : '',
            currentClass: '', // Reset class
            section: '' // Reset section
        }));

        // Clear dependent dropdowns
        setClassOptions([]);
        setSectionOptions([]);

        if (newValue) {
            setSelectedGroupId(newValue.id);

            // Find selected group's class details
            const selectedGroup = classData.find(item => item.id === newValue.id);

            if (selectedGroup && selectedGroup.classDetails && selectedGroup.classDetails.length > 0) {
                const classes = selectedGroup.classDetails.map(cls => ({
                    label: cls.className,
                    value: cls.className,
                    sections: cls.sections
                }));
                setClassOptions(classes);
            } else {
                setClassOptions([]);
                showSnackbar('No classes available for this group', 'info');
            }
        } else {
            setSelectedGroupId('');
        }
    };

    // Handle class selection - populate sections
    const handleClassChange = (event, newValue) => {
        console.log('Class selected:', newValue);

        // Update form data
        setFormData(prev => ({
            ...prev,
            currentClass: newValue ? newValue.value : '',
            section: '' // Reset section
        }));

        // Clear sections
        setSectionOptions([]);

        if (newValue && newValue.sections) {
            setSectionOptions(newValue.sections);
        }
    };

    // Handle section selection
    const handleSectionChange = (event, newValue) => {
        console.log('Section selected:', newValue);

        setFormData(prev => ({
            ...prev,
            section: newValue || ''
        }));
    };

    // Handle country selection - populate states
    const handleCountryChange = (event, newValue) => {
        handleAutocompleteChange('country', newValue);

        // Reset dependent fields
        setFormData(prev => ({
            ...prev,
            country: newValue,
            state: '',
            district: ''
        }));

        // Find selected country and set its states
        if (newValue) {
            const selectedCountry = countries.find(c => c.country === newValue);
            if (selectedCountry && selectedCountry.states) {
                setStates(selectedCountry.states);
                setDistricts([]); // Reset districts
                console.log('States loaded for', newValue, ':', selectedCountry.states);
            }
        } else {
            setStates([]);
            setDistricts([]);
        }
    };

    // Handle state selection - populate districts
    const handleStateChange = (event, newValue) => {
        handleAutocompleteChange('state', newValue);

        // Reset district
        setFormData(prev => ({
            ...prev,
            state: newValue,
            district: ''
        }));

        // Find selected state and set its districts
        if (newValue) {
            const selectedState = states.find(s => s.state === newValue);
            if (selectedState && selectedState.districts) {
                setDistricts(selectedState.districts);
                console.log('Districts loaded for', newValue, ':', selectedState.districts);
            }
        } else {
            setDistricts([]);
        }
    };

    // Add state for username availability
    const [usernameAvailability, setUsernameAvailability] = useState({
        checking: false,
        available: null,
        message: ''
    });

    const [regNoAvailability, setRegNoAvailability] = useState({
        checking: false,
        available: null,
        message: ''
    });

    // Create a custom debounce function if you don't want to use lodash
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Debounced username check function
    const checkUsernameAvailability = useCallback(
        debounce(async (username) => {
            if (!username || username.length < 5) {
                setUsernameAvailability({
                    checking: false,
                    available: null,
                    message: ''
                });
                return;
            }

            setUsernameAvailability(prev => ({
                ...prev,
                checking: true
            }));

            try {
                const response = await axiosInstance.get(
                    `/api/child/check-username/${username}`
                );

                setUsernameAvailability({
                    checking: false,
                    available: response.data.available,
                    message: response.data.message
                });

            } catch (error) {
                console.error('Error checking username:', error);
                setUsernameAvailability({
                    checking: false,
                    available: false,
                    message: 'Error checking username availability'
                });
            }
        }, 500), // 500ms delay
        []
    );

    // Check registration number availability with schoolId

    const checkRegNoAvailability = async (registrationNo) => {
        if (!registrationNo || registrationNo.trim().length < 3) {
            setRegNoAvailability({
                checking: false,
                available: null,
                message: ''
            });
            return;
        }

        // ✅ Check if schoolId is available
        if (!schoolIdValue) {
            setRegNoAvailability({
                checking: false,
                available: null,
                message: 'School information not found'
            });
            return;
        }

        setRegNoAvailability(prev => ({ ...prev, checking: true }));

        try {
            // Include schoolId in the API call
            // const response = await axiosInstance.get(
            //     `/api/child/check-regno/${encodeURIComponent(registrationNo.trim())}/${schoolIdValue}`
            // );
            const response = await axiosInstance.get('/api/child/check-regno', {
                params: {
                    registrationNo: registrationNo.trim(),
                    schoolId: schoolIdValue
                }
            });

            setRegNoAvailability({
                checking: false,
                available: response.data.available,
                message: response.data.message
            });
        } catch (error) {
            console.error('Error checking registration number:', error);
            setRegNoAvailability({
                checking: false,
                available: null,
                message: 'Error checking availability'
            });
        }
    };

    const validateDobWithAcademicYear = (dob, academicYear) => {
        if (!dob || !academicYear) return '';

        const birthDate = dayjs(dob);

        // Academic year format: 2024-2025 → take starting year
        const startYear = parseInt(academicYear.split('-')[0], 10);
        const academicYearStart = dayjs(`${startYear}-06-01`); // assume school year starts June

        const ageAtStart = academicYearStart.diff(birthDate, 'year', true);

        if (ageAtStart < 3) {
            return 'Child must be at least 3 years old for the selected academic year';
        }

        return '';
    };

    const handleDobChange = (newValue) => {
        setFormData(prev => ({
            ...prev,
            dob: newValue
        }));

        const error = validateDobWithAcademicYear(newValue, formData.academicYear);
        setFieldError('dob', error);
        setFieldError('academicYear', error);
    };

    const handleAcademicYearChange = (newValue) => {
        setFormData(prev => ({
            ...prev,
            academicYear: newValue
        }));

        const error = validateDobWithAcademicYear(formData.dob, newValue);
        setFieldError('academicYear', error);
        setFieldError('dob', error);
    };

    const generateAcademicYears = () => {
        const currentYear = dayjs().year();
        const years = [];

        for (let i = 0; i < 10; i++) {
            const startYear = currentYear - i;
            const endYear = startYear + 1;
            years.push(`${startYear}-${endYear}`);
        }

        return years;
    };

    const academicYearOptions = generateAcademicYears();

    // Debounced version
    const debouncedRegNoCheck = useCallback(
        debounce((registrationNo) => {
            checkRegNoAvailability(registrationNo);
        }, 500),
        []
    );

    // Show error if schoolId is missing
    if (!profileData) {
        return (
            <Card sx={{ borderRadius: '16px', p: 4, textAlign: 'center' }}>
                <Typography>Loading your profile...</Typography>
            </Card>
        );
    }

    if (!schoolIdValue) {
        return (
            <Card sx={{ borderRadius: '16px', p: 4, textAlign: 'center' }}>
                <Typography color="error">
                    School information not found. Please contact support.
                </Typography>
            </Card>
        );
    }

    // Show loading state
    if (checkingClasses) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
                <CircularProgress />
            </Box>
        );
    }

    // Show empty state if no classes configured
    if (!hasClasses) {
        return <EmptyClassState onSetupClick={() => {
            // Navigate to class creation page or show appropriate action
            window.location.href = '/dashboard/class-creation'; // Update with your route
        }} />;
    }

    return (
        <Card
            sx={{
                borderRadius: "16px",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
                overflow: "hidden",
                backgroundColor: "#fff",
                maxWidth: "100%",
            }}
        >
            <CardHeader
                title={
                    <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
                        <Box sx={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 1 }}>
                            <Typography
                                variant="h6"
                                fontWeight={700}
                                fontSize={{ xs: "1rem", sm: "1.2rem" }}
                                color="#344767"
                                letterSpacing="0.3px"
                            >
                                New Child Registration
                            </Typography>
                        </Box>
                    </Box>
                }
                subheader={
                    <Typography variant="body2" sx={{ color: "#64748b", mt: 0.5 }}>
                        Register a new child in your school
                    </Typography>
                }
                sx={{
                    padding: { xs: "12px", sm: "16px", md: "20px 24px" },
                    borderBottom: "1px solid #f1f5f9",
                }}
            />

            <CardContent>
                <Box component="form" noValidate autoComplete="off" onSubmit={handleSubmit}>
                    <Grid container spacing={2}>

                        {/* Student Details Section */}
                        <Grid size={{ xs: 12 }}>
                            <SectionHeader title="Child Specific Details" />
                        </Grid>

                        <Grid size={{ xs: 12, sm: 4 }}>
                            <TextField
                                size='small'
                                fullWidth
                                label="Child Full Name"
                                variant="outlined"
                                name="studentFullName"
                                value={formData.studentFullName}
                                onChange={handleInputChange}
                                error={!!errors.studentFullName}
                                helperText={errors.studentFullName}
                                sx={TEXT_FIELD_STYLES}
                                required
                            />
                        </Grid>

                        <Grid size={{ xs: 12, sm: 4 }}>
                            {/* <TextField
                                size='small'
                                fullWidth
                                label="Student Registration Number"
                                variant="outlined"
                                name="studentRegistrationNumber"
                                value={formData.studentRegistrationNumber}
                                onChange={handleInputChange}
                                error={!!errors.studentRegistrationNumber}
                                helperText={errors.studentRegistrationNumber}
                                required
                                sx={TEXT_FIELD_STYLES}
                            /> */}
                            <TextField
                                fullWidth
                                label="Child Registration Number"
                                name="studentRegistrationNumber"
                                value={formData.studentRegistrationNumber}
                                onChange={(e) => {
                                    handleInputChange(e);
                                    debouncedRegNoCheck(e.target.value);
                                }}
                                required
                                size="small"

                                error={!!errors.studentRegistrationNumber || regNoAvailability.available === false}
                                helperText={errors.studentRegistrationNumber || regNoAvailability.message || (regNoAvailability.checking ? 'Checking availability...' : '')}

                                // error={!!errors.userName || usernameAvailability.available === false}
                                // helperText={
                                //     errors.userName ||
                                //     usernameAvailability.message ||
                                //     (usernameAvailability.checking ? 'Checking availability...' : '')
                                // }

                                InputProps={{
                                    endAdornment: formData.studentRegistrationNumber && (
                                        <InputAdornment position="end">
                                            {regNoAvailability.checking ? (
                                                <CircularProgress size={20} />
                                            ) : regNoAvailability.available === true ? (
                                                <Tooltip title="Registration number available">
                                                    <CheckCircleOutlineIcon color="success" />
                                                </Tooltip>
                                            ) : regNoAvailability.available === false ? (
                                                <Tooltip title={regNoAvailability.message}>
                                                    <ErrorOutlineIcon color="error" />
                                                </Tooltip>
                                            ) : null}
                                        </InputAdornment>
                                    ),
                                }}
                                sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}
                            />
                        </Grid>

                        <Grid size={{ xs: 12, sm: 4 }}>
                            <LocalizationProvider dateAdapter={AdapterDayjs}>
                                <MobileDatePicker
                                    label="Date of Birth"
                                    value={formData.dob}
                                    // onChange={(newValue) => handleAutocompleteChange('dob', newValue)}
                                    onChange={handleDobChange}
                                    format="DD/MM/YY"
                                    slotProps={{
                                        textField: {
                                            size: 'small',
                                            fullWidth: true,
                                            variant: 'outlined',
                                            error: !!errors.dob,
                                            helperText: errors.dob,
                                            required: true,
                                            sx: TEXT_FIELD_STYLES,
                                        },
                                    }}
                                />
                            </LocalizationProvider>
                        </Grid>

                        {/* <Grid size={{ xs: 12, sm: 3 }}>
                            <TextField
                                size='small'
                                fullWidth
                                label="Username"
                                variant="outlined"
                                name="userName"
                                value={formData.userName}
                                onChange={handleInputChange}
                                error={!!errors.userName}
                                helperText={errors.userName}
                                required
                                sx={TEXT_FIELD_STYLES}
                            />
                        </Grid> */}
                        <Grid size={{ xs: 12, sm: 3 }}>
                            <TextField
                                size="small"
                                fullWidth
                                label="Username"
                                variant="outlined"
                                name="userName"
                                value={formData.userName}
                                onChange={handleInputChange}
                                error={!!errors.userName || usernameAvailability.available === false}
                                helperText={
                                    errors.userName ||
                                    usernameAvailability.message ||
                                    (usernameAvailability.checking ? 'Checking availability...' : '')
                                }
                                required
                                sx={TEXT_FIELD_STYLES}
                                InputProps={{
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            {usernameAvailability.checking && (
                                                <CircularProgress size={20} />
                                            )}
                                            {!usernameAvailability.checking && usernameAvailability.available === true && (
                                                <Check sx={{ color: 'green' }} />
                                            )}
                                            {!usernameAvailability.checking && usernameAvailability.available === false && (
                                                <Close sx={{ color: 'red' }} />
                                            )}
                                        </InputAdornment>
                                    )
                                }}
                            />
                        </Grid>

                        <Grid size={{ xs: 12, sm: 3 }}>
                            <TextField
                                size='small'
                                fullWidth
                                label="Password"
                                variant="outlined"
                                name="password"
                                type={showPassword ? 'text' : 'password'}
                                value={formData.password}
                                onChange={handleInputChange}
                                error={!!errors.password}
                                helperText={errors.password}
                                required
                                InputProps={{
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton onClick={togglePasswordVisibility} edge="end">
                                                {showPassword ? <VisibilityIcon /> : <VisibilityOffIcon />}
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                }}
                                sx={TEXT_FIELD_STYLES}
                            />
                        </Grid>

                        <Grid size={{ xs: 12, sm: 3 }}>
                            <TextField
                                size='small'
                                fullWidth
                                label="Confirm Password"
                                variant="outlined"
                                name="confirmPassword"
                                type={showConfirmPassword ? 'text' : 'password'}
                                value={formData.confirmPassword}
                                onChange={handleInputChange}
                                error={!!errors.confirmPassword}
                                helperText={errors.confirmPassword}
                                required
                                InputProps={{
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton onClick={toggleConfirmPasswordVisibility} edge="end">
                                                {showConfirmPassword ? <VisibilityIcon /> : <VisibilityOffIcon />}
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                }}
                                sx={TEXT_FIELD_STYLES}
                            />
                        </Grid>

                        <Grid size={{ xs: 12, sm: 3 }}>
                            <Autocomplete
                                size='small'
                                fullWidth
                                options={FORM_OPTIONS.genderOptions}
                                getOptionLabel={(option) => option.label}
                                value={formData.gender}
                                onChange={(event, newValue) => handleAutocompleteChange('gender', newValue)}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        label="Gender"
                                        variant="outlined"
                                        error={!!errors.gender}
                                        helperText={errors.gender}
                                        required
                                        sx={TEXT_FIELD_STYLES}
                                    />
                                )}
                            />
                        </Grid>

                        {/* Contact Details Section */}
                        <Grid size={{ xs: 12 }}>
                            <ContactDetailsHeader
                                showChangeButton={showSchoolDetails}
                                onChangeClick={handleChangeContactDetails}
                            />
                        </Grid>

                        <Grid size={{ xs: 12, sm: 6 }}>
                            <TextField
                                size='small'
                                fullWidth
                                label="Email"
                                variant="outlined"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                error={!!errors.email}
                                helperText={errors.email}
                                required
                                disabled={formData.emailVerified}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <EmailIcon fontSize="small" />
                                        </InputAdornment>
                                    ),
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            {formData.emailVerified ? (
                                                <Check sx={{ color: 'green' }} />
                                            ) : (
                                                // <Button
                                                //     variant="contained"
                                                //     size="small"
                                                //     onClick={handleSendEmailOtp}
                                                //     disabled={!formData.email || !!errors.email}
                                                //     sx={{ borderRadius: '20px', minWidth: '80px' }}
                                                // >
                                                //     Verify
                                                // </Button>
                                                <Button
                                                    variant="contained"
                                                    color="primary"
                                                    size="small"
                                                    onClick={handleSendEmailOtp}
                                                    disabled={!formData.email || !!errors.email || sendingEmailOtp}
                                                    sx={{ borderRadius: '20px', minWidth: '80px' }}
                                                >
                                                    {sendingEmailOtp ? <CircularProgress size={20} color="inherit" /> : 'Verify'}
                                                </Button>
                                            )}
                                        </InputAdornment>
                                    ),
                                }}
                                sx={TEXT_FIELD_STYLES}
                            />
                        </Grid>

                        <Grid size={{ xs: 12, sm: 6 }}>
                            <TextField
                                size='small'
                                fullWidth
                                label="Contact Number"
                                variant="outlined"
                                name="contactNumber"
                                value={formData.contactNumber}
                                onChange={handleInputChange}
                                error={!!errors.contactNumber}
                                helperText={errors.contactNumber}
                                required
                                disabled={formData.phoneVerified}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <PhoneIcon fontSize="small" />
                                        </InputAdornment>
                                    ),
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            {formData.phoneVerified ? (
                                                <Check sx={{ color: 'green' }} />
                                            ) : (
                                                // <Button
                                                //     variant="contained"
                                                //     size="small"
                                                //     onClick={handleSendPhoneOtp}
                                                //     disabled={!formData.contactNumber || !!errors.contactNumber}
                                                //     sx={{ borderRadius: '20px', minWidth: '80px' }}
                                                // >
                                                //     Verify
                                                // </Button>

                                                <Button
                                                    variant="contained"
                                                    color="primary"
                                                    size="small"
                                                    onClick={handleSendPhoneOtp}
                                                    disabled={!formData.contactNumber || !!errors.contactNumber || sendingPhoneOtp}
                                                    sx={{ borderRadius: '20px', minWidth: '80px' }}
                                                >
                                                    {sendingPhoneOtp ? <CircularProgress size={20} color="inherit" /> : 'Verify'}
                                                </Button>
                                            )}
                                        </InputAdornment>
                                    ),
                                }}
                                sx={TEXT_FIELD_STYLES}
                            />
                        </Grid>

                        {/* Address Section (Conditional) */}
                        {showSchoolDetails && (
                            <>
                                <Grid size={{ xs: 12 }}>
                                    <SectionHeader title="Address" />
                                </Grid>

                                {/* Right side - stacked fields in remaining 4/12 */}
                                <Grid size={{ xs: 12, sm: 4 }}>
                                    <Grid container direction="column" spacing={2}>
                                        {/* House Number */}
                                        <Grid>
                                            <TextField
                                                fullWidth
                                                size="small"
                                                label="House Number"
                                                variant="outlined"
                                                name="houseNo"
                                                value={formData.houseNo}
                                                onChange={handleInputChange}
                                                error={!!errors.houseNo}
                                                helperText={errors.houseNo}
                                                required
                                                sx={TEXT_FIELD_STYLES}
                                            />
                                        </Grid>

                                        {/* Street */}
                                        <Grid>
                                            <TextField
                                                fullWidth
                                                size="small"
                                                label="Street"
                                                variant="outlined"
                                                name="street"
                                                value={formData.street}
                                                onChange={handleInputChange}
                                                error={!!errors.street}
                                                helperText={errors.street}
                                                required
                                                sx={TEXT_FIELD_STYLES}
                                            />
                                        </Grid>
                                    </Grid>
                                </Grid>

                                {/* Additional Address Details - takes 8/12 */}
                                <Grid size={{ xs: 12, sm: 8 }}>
                                    <TextField
                                        size="small"
                                        fullWidth
                                        label="Additional Address Details"
                                        variant="outlined"
                                        name="schoolAddress"
                                        value={formData.schoolAddress}
                                        onChange={handleInputChange}
                                        error={!!errors.schoolAddress}
                                        helperText={errors.schoolAddress}
                                        multiline
                                        rows={4}
                                        sx={TEXT_FIELD_STYLES}
                                    />
                                </Grid>

                                {/* First Row - Country and State */}
                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <Autocomplete
                                        size='small'
                                        options={countries.map(c => c.country)} // Dynamic country list
                                        value={formData.country}
                                        onChange={handleCountryChange} // Use custom handler
                                        loading={loadingCountries}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                label="Country"
                                                variant="outlined"
                                                fullWidth
                                                error={!!errors.country}
                                                helperText={errors.country}
                                                required
                                                sx={TEXT_FIELD_STYLES}
                                                InputProps={{
                                                    ...params.InputProps,
                                                    endAdornment: (
                                                        <>
                                                            {loadingCountries ? <CircularProgress color="inherit" size={20} /> : null}
                                                            {params.InputProps.endAdornment}
                                                        </>
                                                    ),
                                                }}
                                            />
                                        )}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <Autocomplete
                                        size='small'
                                        options={states.map(s => s.state)} // Dynamic state list
                                        value={formData.state}
                                        onChange={handleStateChange} // Use custom handler
                                        disabled={!formData.country} // Disable until country is selected
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                label="State"
                                                variant="outlined"
                                                fullWidth
                                                error={!!errors.state}
                                                helperText={errors.state || (!formData.country ? 'Please select country first' : '')}
                                                required
                                                sx={TEXT_FIELD_STYLES}
                                            />
                                        )}
                                    />
                                </Grid>

                                {/* District - Added */}
                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <Autocomplete
                                        size='small'
                                        options={districts} // Dynamic district list
                                        value={formData.district}
                                        onChange={(e, newValue) => handleAutocompleteChange('district', newValue)}
                                        disabled={!formData.state} // Disable until state is selected
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                label="District"
                                                variant="outlined"
                                                fullWidth
                                                error={!!errors.district}
                                                helperText={errors.district || (!formData.state ? 'Please select state first' : '')}
                                                required
                                                sx={TEXT_FIELD_STYLES}
                                            />
                                        )}
                                    />
                                </Grid>

                                {/* Second Row - Belonging (Dynamic sizing based on selection) */}
                                <Grid size={{ xs: 12, sm: formData.belonging ? 3 : 6 }}>
                                    <Autocomplete
                                        size="small"
                                        options={['City', 'Mandal']}
                                        value={formData.belonging}
                                        onChange={(e, newValue) => {
                                            handleAutocompleteChange('belonging', newValue);
                                            handleAutocompleteChange('cityOrMandal', '');
                                        }}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                label="Belonging"
                                                variant="outlined"
                                                fullWidth
                                                error={!!errors.belonging}
                                                helperText={errors.belonging}
                                                required
                                                sx={TEXT_FIELD_STYLES}
                                            />
                                        )}
                                    />
                                </Grid>

                                {/* City or Mandal (Conditional) - Shows only when belonging is selected */}
                                {formData.belonging && (
                                    <Grid size={{ xs: 12, sm: 3 }}>
                                        {formData.belonging === 'City' ? (
                                            <Autocomplete
                                                size="small"
                                                freeSolo
                                                options={FORM_OPTIONS.cityOptions || FORM_OPTIONS.cityMandalOptions}
                                                value={formData.cityOrMandal}
                                                onChange={(e, newValue) => handleAutocompleteChange('cityOrMandal', newValue)}
                                                onInputChange={(e, newInputValue) => {
                                                    handleAutocompleteChange('cityOrMandal', newInputValue);
                                                }}
                                                renderInput={(params) => (
                                                    <TextField
                                                        {...params}
                                                        label="Enter City"
                                                        variant="outlined"
                                                        fullWidth
                                                        error={!!errors.cityOrMandal}
                                                        helperText={errors.cityOrMandal || "Select from list or type your own"}
                                                        required
                                                        sx={TEXT_FIELD_STYLES}
                                                    />
                                                )}
                                            />
                                        ) : (
                                            <Autocomplete
                                                size="small"
                                                freeSolo
                                                options={FORM_OPTIONS.mandalOptions || FORM_OPTIONS.cityMandalOptions}
                                                value={formData.cityOrMandal}
                                                onChange={(e, newValue) => handleAutocompleteChange('cityOrMandal', newValue)}
                                                onInputChange={(e, newInputValue) => {
                                                    handleAutocompleteChange('cityOrMandal', newInputValue);
                                                }}
                                                renderInput={(params) => (
                                                    <TextField
                                                        {...params}
                                                        label="Enter Mandal"
                                                        variant="outlined"
                                                        fullWidth
                                                        error={!!errors.cityOrMandal}
                                                        helperText={errors.cityOrMandal || "Select from list or type your own"}
                                                        required
                                                        sx={TEXT_FIELD_STYLES}
                                                    />
                                                )}
                                            />
                                        )}
                                    </Grid>
                                )}


                                {/* Academic Details Section */}
                                {/* Academic Details Section */}
                                <Grid size={{ xs: 12 }}>
                                    <SectionHeader title="Academic Details" />
                                </Grid>

                                {/* Group Dropdown */}
                                <Grid size={{ xs: 12, sm: 4 }}>
                                    <Autocomplete
                                        size="small"
                                        options={groupOptions}
                                        value={groupOptions.find(g => g.id === formData.group) || null}
                                        onChange={handleGroupChange}
                                        getOptionLabel={(option) => option.label || ''}
                                        isOptionEqualToValue={(option, value) => option.id === value.id}
                                        loading={loadingClassData}
                                        disabled={loadingClassData}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                label="Group"
                                                variant="outlined"
                                                fullWidth
                                                error={!!errors.group}
                                                helperText={errors.group}
                                                required
                                                sx={TEXT_FIELD_STYLES}
                                                InputProps={{
                                                    ...params.InputProps,
                                                    endAdornment: (
                                                        <>
                                                            {loadingClassData ? <CircularProgress color="inherit" size={20} /> : null}
                                                            {params.InputProps.endAdornment}
                                                        </>
                                                    ),
                                                }}
                                            />
                                        )}
                                    />
                                </Grid>

                                {/* Class Dropdown */}
                                <Grid size={{ xs: 12, sm: 4 }}>
                                    <Autocomplete
                                        size="small"
                                        options={classOptions}
                                        value={classOptions.find(c => c.value === formData.currentClass) || null}
                                        onChange={handleClassChange}
                                        getOptionLabel={(option) => option.label || ''}
                                        isOptionEqualToValue={(option, value) => option.value === value.value}
                                        disabled={!formData.group || classOptions.length === 0}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                label="Class"
                                                variant="outlined"
                                                fullWidth
                                                error={!!errors.currentClass}
                                                helperText={errors.currentClass || (!formData.group ? 'Please select group first' : '')}
                                                required
                                                sx={TEXT_FIELD_STYLES}
                                            />
                                        )}
                                    />
                                </Grid>

                                {/* Section Dropdown */}
                                <Grid size={{ xs: 12, sm: 4 }}>
                                    <Autocomplete
                                        size="small"
                                        options={sectionOptions}
                                        value={formData.section || null}
                                        onChange={handleSectionChange}
                                        disabled={!formData.currentClass || sectionOptions.length === 0}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                label="Section"
                                                variant="outlined"
                                                fullWidth
                                                error={!!errors.section}
                                                helperText={errors.section || (!formData.currentClass ? 'Please select class first' : '')}
                                                required
                                                sx={TEXT_FIELD_STYLES}
                                            />
                                        )}
                                    />
                                </Grid>

                                {/* Academic Year */}
                                <Grid size={{ xs: 12, sm: 12 }}>
                                    {/* <Autocomplete
                                        size="small"
                                        options={FORM_OPTIONS.academicYearOptions}
                                        value={formData.academicYear}
                                        onChange={(e, newValue) => handleAutocompleteChange('academicYear', newValue)}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                label="Academic Year"
                                                variant="outlined"
                                                fullWidth
                                                error={!!errors.academicYear}
                                                helperText={errors.academicYear}
                                                required
                                                sx={TEXT_FIELD_STYLES}
                                            />
                                        )}
                                    /> */}
                                    <Autocomplete
                                        size="small"
                                        options={academicYearOptions}
                                        value={formData.academicYear}
                                        onChange={(e, newValue) => handleAcademicYearChange(newValue)}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                label="Academic Year"
                                                variant="outlined"
                                                fullWidth
                                                error={!!errors.academicYear}
                                                helperText={errors.academicYear}
                                                required
                                                sx={TEXT_FIELD_STYLES}
                                            />
                                        )}
                                    />
                                </Grid>

                                {/* Parent Details Section */}
                                <Grid size={{ xs: 12 }}>
                                    <SectionHeader title="Parent Details (Optional)" />
                                </Grid>

                                <Grid size={{ xs: 12, sm: 12 }}>
                                    <Autocomplete
                                        size="small"
                                        freeSolo
                                        options={FORM_OPTIONS.parentIdOptions || []}
                                        value={formData.parentId}
                                        onChange={(e, newValue) => handleAutocompleteChange('parentId', newValue)}
                                        onInputChange={(e, newInputValue) => {
                                            handleAutocompleteChange('parentId', newInputValue);
                                        }}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                // label="Parent ID (Optional)"
                                                label="Choose Parent"
                                                variant="outlined"
                                                fullWidth
                                                error={!!errors.parentId}
                                                helperText={errors.parentId || "Select from list or type your own"}
                                                sx={TEXT_FIELD_STYLES}
                                            />
                                        )}
                                    />
                                </Grid>

                                {/* File Upload Section */}
                                {/* <Grid size={{ xs: 12 }}>
                                    <SectionHeader title="Child Picture" />
                                </Grid> */}
                                <Grid size={{ xs: 12 }}>
                                    <SectionHeader title="Child Picture (Optional)" />
                                </Grid>

                                <Grid size={{ xs: 12 }}>
                                    <FileUpload
                                        file={formData.schoolLogo}
                                        onFileChange={handleFileUpload}
                                        onFileRemove={handleFileRemove}
                                        onDrop={handleDrop}
                                        error={errors.schoolLogo}
                                        label="Upload Child Picture"
                                    />
                                </Grid>
                            </>
                        )}

                        {/* Submit Button */}
                        <Grid size={{ xs: 12 }} sx={{ mt: 2 }}>
                            <GradientButton
                                fullWidth
                                type="submit"
                                disabled={!showSchoolDetails}
                            >
                                Register
                            </GradientButton>
                            {!showSchoolDetails && (
                                <Typography variant="caption" color="text.secondary" align="center" sx={{ display: 'block', mt: 1 }}>
                                    To proceed with registration, please verify the child's OR parent's email addresses and phone numbers
                                </Typography>
                            )}
                        </Grid>
                    </Grid>
                </Box>
            </CardContent>

            {/* Dialogs */}
            <Dialog
                open={openConfirmDialog}
                onClose={() => setOpenConfirmDialog(false)}
                maxWidth="xs"
                fullWidth
                TransitionComponent={Zoom}
            >
                <DialogTitle>Confirm Change</DialogTitle>
                <DialogContent>
                    <Typography variant="body2">
                        Are you sure you want to change your contact details? This will require re-verification of your email and phone number.
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenConfirmDialog(false)}>Cancel</Button>
                    <Button onClick={handleConfirmChangeContactDetails} variant="contained">
                        Confirm
                    </Button>
                </DialogActions>
            </Dialog>

            <OTPDialog
                open={emailOtpDialog}
                onClose={handleEmailOtpDialogClose}
                identifier={formData.email}
                onSuccess={handleVerifyEmailOtp}
                infoMessage={emailInfoMessage}
                timingData={emailTimingData}
                onResendOtp={resendEmailOtp} // ✅ Add this prop
            />

            <OTPDialog
                open={phoneOtpDialog}
                onClose={handlePhoneOtpDialogClose}
                identifier={formData.contactNumber}
                onSuccess={handleVerifyPhoneOtp}
                infoMessage={phoneInfoMessage}
                timingData={phoneTimingData}
                onResendOtp={resendPhoneOtp} // ✅ Add this prop
            />

            {/* Snackbar for notifications */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={handleSnackbarClose}
            // anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            // sx={{ zIndex: 9999 }}
            >
                <Alert
                    onClose={handleSnackbarClose}
                    severity={snackbar.severity}
                    sx={{
                        width: '100%',
                        '& .MuiAlert-message': {
                            fontSize: '0.9rem',
                            fontWeight: 500
                        }
                    }}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>

        </Card>
    );
};
