import React, { useState, useRef, useEffect } from 'react';
import {
    Box,
    Paper,
    Avatar,
    Typography,
    TextField,
    Button,
    IconButton,
    Alert,
    CircularProgress,
    styled,
    Container,
    CardContent,
    Select,
    MenuItem,
    FormControl,
    InputLabel,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
    Fade,
    InputAdornment,
    LinearProgress,
    Zoom,
    Snackbar
} from '@mui/material';
import Grid from '@mui/material/Grid';
import {
    PhotoCamera,
    Save,
    Cancel as CancelIcon,
    Person,
    Image as ImageIcon,
    Edit as EditIcon,
    Email as EmailIcon,
    Phone as PhoneIcon,
    Check,
    Close as CloseIcon,
    Refresh as RefreshIcon,
    CheckCircleOutline as CheckCircleOutlineIcon,
    ErrorOutline as ErrorOutlineIcon,
    Visibility as VisibilityIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import axios from 'axios';
import { API_URL } from '../../config';
import axiosInstance from '../../services/axiosInterceptor';

const SOFT_GRADIENT = 'linear-gradient(135deg, #ff8533, #d33d97)';

const GradientButton = styled(Button)({
    background: 'linear-gradient(135deg, #f06d24, #d43a82)',
    color: '#fff',
    fontWeight: 'bold',
    textTransform: 'none',
    padding: '10px 20px',
    fontSize: '14px',
    borderRadius: 25,
    // Apply hover style only when NOT disabled
    '&:not(.Mui-disabled):hover': {
        background: 'linear-gradient(135deg, #e55b1d, #c13576)',
        cursor: 'pointer',
    },
    // Style for disabled state
    '&.Mui-disabled': {
        background: '#cccccc',
        color: '#666666',
        cursor: 'not-allowed',
        pointerEvents: 'auto',
    },
});

const OutlinedButton = styled(Button)(({ theme }) => ({
    position: 'relative',
    fontWeight: 'bold',
    textTransform: 'none',
    padding: '10px 20px',
    fontSize: '14px',
    borderRadius: 25,
    letterSpacing: '0.05rem',
    color: 'transparent',
    zIndex: 1,
    backgroundClip: 'text',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundImage: 'linear-gradient(135deg, #f06d24, #d43a82)',
    transition: 'all 0.3s ease',
    overflow: 'hidden',
    border: 'none',

    // Gradient border using pseudo-element
    '&::before': {
        content: '""',
        position: 'absolute',
        inset: 0,
        padding: '1px', // Border thickness
        borderRadius: 'inherit',
        background: 'linear-gradient(135deg, #f06d24, #d43a82)',
        WebkitMask:
            'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
        WebkitMaskComposite: 'xor',
        maskComposite: 'exclude',
        zIndex: 0,
    },

    // On hover: filled button with white text
    '&:not(.Mui-disabled):hover': {
        background: 'linear-gradient(135deg, #f06d24, #d43a82)',
        color: '#fff',
        WebkitTextFillColor: 'unset',
        backgroundClip: 'unset',
        WebkitBackgroundClip: 'unset',
        cursor: 'pointer',
    },

    // Disabled
    '&.Mui-disabled': {
        color: '#999',
        WebkitTextFillColor: '#999',
        backgroundClip: 'unset',
        WebkitBackgroundClip: 'unset',
        cursor: 'not-allowed',

        '&::before': {
            background: '#ccc',
        },
    },
}));

// Styled Components (keeping your existing ones)
const GradientPaper = styled(Paper)({
    background: '#ffffff',
    borderRadius: '24px',
    overflow: 'hidden',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)',
    position: 'relative',
    '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '240px',
        background: SOFT_GRADIENT,
        zIndex: 0
    }
});

// const GradientButton = styled(Button)({
//     background: SOFT_GRADIENT,
//     color: '#fff',
//     fontWeight: 600,
//     padding: '12px 32px',
//     borderRadius: '12px',
//     textTransform: 'none',
//     fontSize: '16px',
//     boxShadow: '0 4px 15px rgba(255, 133, 51, 0.3)',
//     '&:hover': {
//         background: 'linear-gradient(135deg, #ff7a2f, #d93d9a)',
//         boxShadow: '0 6px 20px rgba(255, 133, 51, 0.4)'
//     },
//     '&:disabled': {
//         background: '#ccc',
//         color: '#666'
//     }
// });

const GradientText = styled(Typography)({
    background: SOFT_GRADIENT,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    fontWeight: 700,
    letterSpacing: '-0.5px'
});

const StyledTextField = styled(TextField)({
    '& .MuiOutlinedInput-root': {
        borderRadius: '12px',
        backgroundColor: '#fff',
        '&:hover fieldset': {
            borderColor: 'rgba(255, 133, 51, 0.5)'
        },
        '&.Mui-focused fieldset': {
            borderColor: '#ff8533',
            borderWidth: '2px'
        }
    },
    '& .MuiInputLabel-root.Mui-focused': {
        color: '#ff8533'
    }
});

const StyledFormControl = styled(FormControl)({
    '& .MuiOutlinedInput-root': {
        borderRadius: '12px',
        backgroundColor: '#fff',
        '&:hover fieldset': {
            borderColor: 'rgba(255, 133, 51, 0.5)'
        },
        '&.Mui-focused fieldset': {
            borderColor: '#ff8533',
            borderWidth: '2px'
        }
    },
    '& .MuiInputLabel-root.Mui-focused': {
        color: '#ff8533'
    }
});

// OTP Dialog Components (from your registration page)
const StyledDialog = styled(Dialog)(({ theme }) => ({
    '& .MuiDialog-paper': {
        borderRadius: 16,
        padding: theme.spacing(1),
        maxWidth: 400,
        width: '100%'
    }
}));

const StyledDialogTitle = styled(DialogTitle)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing(2)
}));

const OtpInputBox = styled(Box)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'space-between',
    margin: theme.spacing(2, 0)
}));

const OtpDigitInput = styled(TextField)(({ theme }) => ({
    width: 50,
    textAlign: 'center',
    '& input': {
        textAlign: 'center',
        fontSize: '1.5rem',
        padding: theme.spacing(1)
    },
    '& .MuiOutlinedInput-root': {
        borderRadius: 8
    }
}));

const StyledAvatar = styled(Avatar)(({ theme, type }) => ({
    width: 50,
    height: 50,
    background: 'linear-gradient(135deg, #f06d24, #d43a82)',
    color: '#fff',
    margin: '0 auto',
    marginBottom: theme.spacing(2),
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
}));

// Enhanced OTP Dialog Component
const EnhancedOtpDialog = ({ open, onClose, otpType, contact, onVerify, onResendOtp }) => {
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [timeLeft, setTimeLeft] = useState(60);
    const [isResending, setIsResending] = useState(false);
    const [verificationStatus, setVerificationStatus] = useState(null);
    const [errorMessage, setErrorMessage] = useState('');

    const inputRefs = Array(6).fill(0).map(() => React.createRef());

    // Timer countdown
    React.useEffect(() => {
        if (open && timeLeft > 0) {
            const timer = setTimeout(() => setTimeLeft(prevTime => prevTime - 1), 1000);
            return () => clearTimeout(timer);
        }
    }, [timeLeft, open]);

    // Reset on open
    React.useEffect(() => {
        if (open) {
            setOtp(['', '', '', '', '', '']);
            setTimeLeft(60);
            setVerificationStatus(null);
            setErrorMessage('');
        }
    }, [open]);

    const handleOtpChange = (index, value) => {
        if (value.length > 1) value = value.slice(-1);
        if (!/^\d*$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        if (value && index < 5) {
            inputRefs[index + 1].current.focus();
        }
    };

    const handleKeyDown = (index, e) => {
        if ((e.key === 'Backspace' || e.key === 'Delete') && !otp[index] && index > 0) {
            inputRefs[index - 1].current.focus();
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData('text').trim();
        if (/^\d{6}$/.test(pastedData)) {
            const newOtp = pastedData.split('');
            setOtp(newOtp);
            inputRefs[5].current.focus();
        }
    };

    const handleResendOtp = async () => {
        setIsResending(true);
        try {
            await onResendOtp();
            setTimeLeft(60);
            setErrorMessage('');
        } catch (error) {
            setErrorMessage('Failed to resend OTP. Please try again.');
        } finally {
            setIsResending(false);
        }
    };

    const handleVerify = async () => {
        const enteredOtp = otp.join('');
        if (enteredOtp.length !== 6) {
            setErrorMessage('Please enter a complete 6-digit OTP');
            return;
        }

        setVerificationStatus('verifying');

        try {
            if (otpType === 'email') {
                const response = await axios.post(`${API_URL}/api/otp/validate`, {
                    email: contact,
                    otp: enteredOtp
                });

                if (response.data === true) {
                    setVerificationStatus('success');
                    setTimeout(() => onVerify(), 1000);
                }
            } else {
                const response = await axios.post(`${API_URL}/mobileotpvalidate`, {
                    phoneNumber: contact,
                    otp: enteredOtp
                });

                if (response.data === true) {
                    setVerificationStatus('success');
                    setTimeout(() => onVerify(), 1000);
                }
            }
        } catch (error) {
            const errorMsg = error?.response?.data || 'Invalid OTP';
            setVerificationStatus('error');
            setErrorMessage(errorMsg);
        }
    };

    return (
        <StyledDialog open={open} onClose={verificationStatus !== 'verifying' ? onClose : undefined}>
            <StyledDialogTitle>
                <Typography variant="h6">
                    {otpType === 'email' ? 'Email Verification' : 'Phone Verification'}
                </Typography>
                <IconButton onClick={onClose} disabled={verificationStatus === 'verifying'}>
                    <CloseIcon />
                </IconButton>
            </StyledDialogTitle>

            <DialogContent sx={{ px: 3, pb: 3 }}>
                <Box sx={{ textAlign: 'center', mb: 3 }}>
                    <StyledAvatar>
                        {otpType === 'email' ? <EmailIcon fontSize="large" /> : <PhoneIcon fontSize="large" />}
                    </StyledAvatar>
                    <DialogContentText sx={{ mb: 2 }}>
                        Enter the 6-digit code sent to<br />
                        <Typography component="span" fontWeight="bold" color="primary">
                            {contact}
                        </Typography>
                    </DialogContentText>
                </Box>

                <OtpInputBox onPaste={handlePaste}>
                    {otp.map((digit, index) => (
                        <OtpDigitInput
                            key={index}
                            inputRef={inputRefs[index]}
                            value={digit}
                            onChange={(e) => handleOtpChange(index, e.target.value)}
                            onKeyDown={(e) => handleKeyDown(index, e)}
                            variant="outlined"
                            size="small"
                            autoComplete="off"
                            inputProps={{ maxLength: 1 }}
                            autoFocus={index === 0}
                        />
                    ))}
                </OtpInputBox>

                {errorMessage && (
                    <Typography variant="body2" color="error" sx={{ mt: 1 }}>
                        <ErrorOutlineIcon fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
                        {errorMessage}
                    </Typography>
                )}

                {timeLeft > 0 ? (
                    <Box sx={{ textAlign: 'center', mt: 2 }}>
                        <Typography variant="body2" color="text.secondary">
                            Resend OTP in {timeLeft}s
                        </Typography>
                        <LinearProgress variant="determinate" value={(timeLeft / 60) * 100} sx={{ mt: 1 }} />
                    </Box>
                ) : (
                    <Box sx={{ textAlign: 'center', mt: 2 }}>
                        <Button
                            startIcon={isResending ? <CircularProgress size={16} /> : <RefreshIcon />}
                            onClick={handleResendOtp}
                            disabled={isResending}
                            color="primary"
                        >
                            Resend OTP
                        </Button>
                    </Box>
                )}
            </DialogContent>

            <DialogActions sx={{ justifyContent: 'center', pb: 3 }}>
                <GradientButton
                    onClick={handleVerify}
                    fullWidth
                    disabled={otp.join('').length !== 6 || verificationStatus === 'verifying'}
                    startIcon={verificationStatus === 'verifying' ? <CircularProgress size={20} /> :
                        verificationStatus === 'success' ? <CheckCircleOutlineIcon /> : null}
                >
                    {verificationStatus === 'verifying' ? 'Verifying...' :
                        verificationStatus === 'success' ? 'Verified!' : 'Verify'}
                </GradientButton>
            </DialogActions>
        </StyledDialog>
    );
};

const FormSection = ({ title, children }) => {
    const GradientText = styled(Typography)({
        background: 'linear-gradient(135deg, #ff8533, #d33d97)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        fontWeight: 700,
        letterSpacing: '-0.5px'
    });

    return (
        <>
            <GradientText variant="h5" gutterBottom sx={{ mb: 3, fontSize: '1.75rem', fontWeight: 700, letterSpacing: 0.5 }}>
                {title}
            </GradientText>
            <Box sx={{
                p: 3,
                borderRadius: '20px',
                background: 'rgba(255, 255, 255, 0.65)',
                backdropFilter: 'blur(12px)',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                mb: 5
            }}>
                <CardContent sx={{ p: 0 }}>{children}</CardContent>
            </Box>
        </>
    );
};

const EditProfileUser = () => {

    const navigate = useNavigate();
    const { user, profileData, refreshProfileData } = useAuth();
    const profilePicInputRef = useRef(null);
    const signatureInputRef = useRef(null);
    const schoolLogoInputRef = useRef(null);

    const isSchoolAdmin = profileData?.roles?.includes('SCHOOL_ADMIN') ||
        profileData?.adminName !== undefined;

    // Store original values for comparison
    const [originalEmail] = useState(isSchoolAdmin ? profileData?.adminEmail : profileData?.email || '');
    const [originalContact] = useState(isSchoolAdmin ? profileData?.adminContactNumber : profileData?.contactNumber || '');

    useEffect(() => {
        console.log('Profile Data:', profileData);
        console.log('Profile ID:', profileData?.id);
        console.log('Username:', profileData?.username);
    }, [profileData]);

    // Add validation states at the top with other states
    const [emailError, setEmailError] = useState('');
    const [phoneError, setPhoneError] = useState('');

    // Email validation regex
    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    // Phone validation (exactly 10 digits)
    const validatePhone = (phone) => {
        const phoneRegex = /^[0-9]{10}$/;
        return phoneRegex.test(phone);
    };

    // Updated handleInputChange with validation
    const handleInputChange = (e) => {
        const { name, value } = e.target;

        // Email validation
        if (name === 'email') {
            if (value && !validateEmail(value)) {
                setEmailError('Please enter a valid email address');
            } else {
                setEmailError('');
            }

            if (value !== originalEmail) {
                setEmailVerified(false);
            }
        }

        // Phone number validation - only allow digits and max 10
        if (name === 'contactNumber' || name === 'schoolContactNumber') {
            // Only allow digits
            const digitsOnly = value.replace(/\D/g, '');

            // Limit to 10 digits
            const limitedValue = digitsOnly.slice(0, 10);

            setFormData(prev => ({
                ...prev,
                [name]: limitedValue
            }));

            // Validate length
            if (name === 'contactNumber') {
                if (limitedValue && limitedValue.length !== 10) {
                    setPhoneError('Phone number must be exactly 10 digits');
                } else {
                    setPhoneError('');
                }

                if (limitedValue !== originalContact) {
                    setPhoneVerified(false);
                }
            }

            return; // Don't execute the default setFormData below
        }

        // Default update for other fields
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Form state
    const [formData, setFormData] = useState({
        fullName: isSchoolAdmin ? profileData?.adminName : profileData?.fullName || '',
        email: isSchoolAdmin ? profileData?.adminEmail : profileData?.email || '',
        contactNumber: isSchoolAdmin ? profileData?.adminContactNumber : profileData?.contactNumber || '',
        gender: profileData?.gender || '',
        dateOfBirth: profileData?.dateOfBirth || '',
        occupation: profileData?.occupation || '',
        houseNumber: profileData?.houseNumber || '',
        street: profileData?.street || '',
        belonging: profileData?.belonging || '',
        cityOrMandal: profileData?.cityOrMandal || '',
        district: profileData?.district || '',
        state: profileData?.state || '',
        country: profileData?.country || '',
        address: profileData?.address || '',
        schoolContactNumber: profileData?.schoolContactNumber || '',
        schoolLandline: profileData?.schoolLandline || '',
        schoolBuildingNumber: profileData?.schoolBuildingNumber || '',
        schoolStreet: profileData?.schoolStreet || '',
        schoolCityOrMandal: profileData?.schoolCityOrMandal || '',
        schoolDistrict: profileData?.schoolDistrict || '',
        schoolState: profileData?.schoolState || '',
        schoolCountry: profileData?.schoolCountry || '',
        schoolPincode: profileData?.schoolPincode || ''
    });

    // Verification states
    const [emailVerified, setEmailVerified] = useState(true); // Start as verified
    const [phoneVerified, setPhoneVerified] = useState(true); // Start as verified
    const [emailOtpDialog, setEmailOtpDialog] = useState(false);
    const [phoneOtpDialog, setPhoneOtpDialog] = useState(false);
    const [sendingEmailOtp, setSendingEmailOtp] = useState(false);
    const [sendingPhoneOtp, setSendingPhoneOtp] = useState(false);

    const profileImage = isSchoolAdmin
        ? (profileData?.adminProfilePicBase64?.startsWith('data:')
            ? profileData?.adminProfilePicBase64
            : `data:${profileData?.adminProfilePicContentType || 'image/png'};base64,${profileData?.adminProfilePicBase64}`)
        : profileData?.profilePicBase64;

    const [currentProfileImage, setCurrentProfileImage] = useState(profileImage);
    const [profileImageFile, setProfileImageFile] = useState(null);
    const [currentSignature, setCurrentSignature] = useState(profileData?.signatureBase64 || null);
    const [signatureFile, setSignatureFile] = useState(null);

    const schoolLogo = profileData?.schoolLogoBase64?.startsWith('data:')
        ? profileData?.schoolLogoBase64
        : profileData?.schoolLogoBase64
            ? `data:${profileData?.schoolLogoContentType || 'image/png'};base64,${profileData?.schoolLogoBase64}`
            : null;
    const [currentSchoolLogo, setCurrentSchoolLogo] = useState(schoolLogo);
    const [schoolLogoFile, setSchoolLogoFile] = useState(null);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // const handleInputChange = (e) => {
    //     const { name, value } = e.target;
    //     setFormData(prev => ({
    //         ...prev,
    //         [name]: value
    //     }));

    //     // Mark as unverified if email or contact changed
    //     if (name === 'email' && value !== originalEmail) {
    //         setEmailVerified(false);
    //     }
    //     if (name === 'contactNumber' && value !== originalContact) {
    //         setPhoneVerified(false);
    //     }
    // };

    const handleProfileImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (!file.type.startsWith('image/')) {
                setError('Please select an image file');
                return;
            }
            if (file.size > 5 * 1024 * 1024) {
                setError('Image size should be less than 5MB');
                return;
            }

            setProfileImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => setCurrentProfileImage(reader.result);
            reader.readAsDataURL(file);
            setError('');
        }
    };

    const handleSignatureChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (!file.type.startsWith('image/')) {
                setError('Please select an image file');
                return;
            }
            if (file.size > 2 * 1024 * 1024) {
                setError('Signature size should be less than 2MB');
                return;
            }

            setSignatureFile(file);
            const reader = new FileReader();
            reader.onloadend = () => setCurrentSignature(reader.result);
            reader.readAsDataURL(file);
            setError('');
        }
    };

    const handleSchoolLogoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (!file.type.startsWith('image/')) {
                setError('Please select an image file');
                return;
            }
            if (file.size > 5 * 1024 * 1024) {
                setError('Logo size should be less than 5MB');
                return;
            }

            setSchoolLogoFile(file);
            const reader = new FileReader();
            reader.onloadend = () => setCurrentSchoolLogo(reader.result);
            reader.readAsDataURL(file);
            setError('');
        }
    };

    // OTP Handlers
    // Update OTP send functions to validate first
    const handleSendEmailOtp = async () => {
        if (!formData.email) {
            setError('Please enter an email address');
            return;
        }

        if (!validateEmail(formData.email)) {
            setError('Please enter a valid email address');
            return;
        }

        setSendingEmailOtp(true);
        try {
            const response = await axios.post(`${API_URL}/api/otp/generate`, {
                email: formData.email
            });

            if (response.data === true) {
                setEmailOtpDialog(true);
                setSuccess('OTP sent to your email');
            }
        } catch (error) {
            setError(error.response?.data || 'Failed to send OTP');
        } finally {
            setSendingEmailOtp(false);
        }
    };

    const handleSendPhoneOtp = async () => {
        if (!formData.contactNumber) {
            setError('Please enter a phone number');
            return;
        }

        if (!validatePhone(formData.contactNumber)) {
            setError('Please enter a valid 10-digit phone number');
            return;
        }

        setSendingPhoneOtp(true);
        try {
            const response = await axios.post(`${API_URL}/sendmobileotp`, {
                phoneNumber: formData.contactNumber
            });

            if (response.data === true) {
                setPhoneOtpDialog(true);
                setSuccess('OTP sent to your phone');
            }
        } catch (error) {
            setError(error.response?.data || 'Failed to send OTP');
        } finally {
            setSendingPhoneOtp(false);
        }
    };

    const verifyEmailOtp = () => {
        setEmailVerified(true);
        setEmailOtpDialog(false);
        setSuccess('Email verified successfully');
    };

    const verifyPhoneOtp = () => {
        setPhoneVerified(true);
        setPhoneOtpDialog(false);
        setSuccess('Phone verified successfully');
    };

    const resendEmailOtp = () => {
        return new Promise((resolve, reject) => {
            axios.post(`${API_URL}/api/otp/generate`, { email: formData.email })
                .then(response => {
                    if (response.data === true) resolve();
                })
                .catch(error => reject(error));
        });
    };

    const resendPhoneOtp = () => {
        return new Promise((resolve, reject) => {
            axios.post(`${API_URL}/send/mobile/otp`, { phoneNumber: formData.contactNumber })
                .then(response => {
                    if (response.data === true) resolve();
                })
                .catch(error => reject(error));
        });
    };

    // ✅ Add Snackbar state
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: '',
        severity: 'success' // 'success' | 'error' | 'warning' | 'info'
    });

    // ✅ Handler to show snackbar
    const showSnackbar = (message, severity = 'success') => {
        setSnackbar({
            open: true,
            message,
            severity
        });
    };

    // ✅ Handler to close snackbar
    const handleCloseSnackbar = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }
        setSnackbar({ ...snackbar, open: false });
    };

    // const handleSubmit = async (e) => {
    //     e.preventDefault();

    //     // Check if verification is required
    //     const emailChanged = formData.email !== originalEmail;
    //     const contactChanged = formData.contactNumber !== originalContact;

    //     if ((emailChanged && !emailVerified) || (contactChanged && !phoneVerified)) {
    //         setError('Please verify your email and contact number before saving');
    //         return;
    //     }

    //     setLoading(true);
    //     setError('');
    //     setSuccess('');

    //     try {
    //         const updateData = new FormData();
    //         let endpoint = '';

    //         if (isSchoolAdmin) {
    //             endpoint = `${API_URL}/api/school-registration/update/${user.username}`;
    //             updateData.append('adminName', formData.fullName);
    //             updateData.append('adminEmail', formData.email);
    //             updateData.append('adminContactNumber', formData.contactNumber);
    //             updateData.append('schoolContactNumber', formData.schoolContactNumber);
    //             updateData.append('schoolLandline', formData.schoolLandline);
    //             updateData.append('schoolBuildingNumber', formData.schoolBuildingNumber);
    //             updateData.append('schoolStreet', formData.schoolStreet);
    //             updateData.append('schoolCityOrMandal', formData.schoolCityOrMandal);
    //             updateData.append('schoolDistrict', formData.schoolDistrict);
    //             updateData.append('schoolState', formData.schoolState);
    //             updateData.append('schoolCountry', formData.schoolCountry);
    //             updateData.append('schoolPincode', formData.schoolPincode);

    //             if (profileImageFile) updateData.append('adminProfilePic', profileImageFile);
    //             if (schoolLogoFile) updateData.append('schoolLogo', schoolLogoFile);
    //         } else {
    //             endpoint = `${API_URL}/api/user/update/${user.username}`;
    //             updateData.append('fullName', formData.fullName);
    //             updateData.append('gender', formData.gender);
    //             updateData.append('dateOfBirth', formData.dateOfBirth);
    //             updateData.append('occupation', formData.occupation);
    //             updateData.append('email', formData.email);
    //             updateData.append('contactNumber', formData.contactNumber);
    //             updateData.append('houseNumber', formData.houseNumber);
    //             updateData.append('street', formData.street);
    //             updateData.append('belonging', formData.belonging);
    //             updateData.append('cityOrMandal', formData.cityOrMandal);
    //             updateData.append('district', formData.district);
    //             updateData.append('state', formData.state);
    //             updateData.append('country', formData.country);
    //             updateData.append('address', formData.address);

    //             if (profileImageFile) updateData.append('profilePic', profileImageFile);
    //             if (signatureFile) updateData.append('signature', signatureFile);
    //         }

    //         const response = await axios.put(endpoint, updateData, {
    //             headers: { 'Content-Type': 'multipart/form-data' }
    //         });

    //         if (response.data) {
    //             setSuccess('Profile updated successfully!');
    //             setTimeout(() => {
    //                 navigate('/dashboard/view-profile');
    //                 window.location.reload();
    //             }, 2000);
    //         }
    //     } catch (err) {
    //         console.error('Error updating profile:', err);
    //         setError(err.response?.data?.message || 'Failed to update profile. Please try again.');
    //     } finally {
    //         setLoading(false);
    //     }
    // };

    // Modified handleSubmit - Stay on page with Snackbar

    // const handleSubmit = async (e) => {
    //     e.preventDefault();

    //     const emailChanged = formData.email !== originalEmail;
    //     const contactChanged = formData.contactNumber !== originalContact;

    //     if ((emailChanged && !emailVerified) || (contactChanged && !phoneVerified)) {
    //         showSnackbar('Please verify your email and contact number before saving', 'error');
    //         return;
    //     }

    //     setLoading(true);
    //     setError('');
    //     setSuccess('');

    //     try {
    //         const updateData = new FormData();
    //         let endpoint = '';

    //         if (isSchoolAdmin) {
    //             endpoint = `${API_URL}/api/school-registration/${profileData.id}`;

    //             updateData.append('adminName', formData.fullName);
    //             updateData.append('adminPasscode', profileData.adminPasscode);
    //             updateData.append('username', profileData.username);
    //             updateData.append('adminEmail', formData.email);
    //             updateData.append('adminContactNumber', formData.contactNumber);
    //             updateData.append('schoolId', profileData.schoolId);
    //             updateData.append('schoolName', profileData.schoolName);
    //             updateData.append('schoolRegNumber', profileData.schoolRegNumber);
    //             updateData.append('schoolType', profileData.schoolType);
    //             updateData.append('schoolLandline', formData.schoolLandline || '');
    //             updateData.append('schoolContactNumber', formData.schoolContactNumber || '');
    //             updateData.append('schoolBuildingNumber', formData.schoolBuildingNumber || '');
    //             updateData.append('schoolStreet', formData.schoolStreet || '');
    //             updateData.append('schoolCityOrMandal', formData.schoolCityOrMandal || '');
    //             updateData.append('schoolDistrict', formData.schoolDistrict || '');
    //             updateData.append('schoolState', formData.schoolState || '');
    //             updateData.append('schoolCountry', formData.schoolCountry || '');
    //             updateData.append('schoolPincode', formData.schoolPincode || '');

    //             if (profileImageFile) updateData.append('adminProfilePic', profileImageFile);
    //             if (schoolLogoFile) updateData.append('schoolLogo', schoolLogoFile);
    //         } else {
    //             // endpoint = `${API_URL}/api/user/update/${profileData.username}`;
    //             endpoint = `/api/user/update/${profileData.username}`;

    //             updateData.append('fullName', formData.fullName);
    //             updateData.append('gender', formData.gender || '');
    //             updateData.append('dateOfBirth', formData.dateOfBirth || '');
    //             updateData.append('occupation', formData.occupation || '');
    //             updateData.append('email', formData.email);
    //             updateData.append('contactNumber', formData.contactNumber);
    //             updateData.append('houseNumber', formData.houseNumber || '');
    //             updateData.append('street', formData.street || '');
    //             updateData.append('belonging', formData.belonging || '');
    //             updateData.append('cityOrMandal', formData.cityOrMandal || '');
    //             updateData.append('district', formData.district || '');
    //             updateData.append('state', formData.state || '');
    //             updateData.append('country', formData.country || '');
    //             updateData.append('address', formData.address || '');

    //             if (profileImageFile) updateData.append('profilePic', profileImageFile);
    //             if (signatureFile) updateData.append('signature', signatureFile);
    //         }

    //         console.log('Update endpoint:', endpoint);

    //         // const response = await axios.put(endpoint, updateData, {
    //         //     headers: { 'Content-Type': 'multipart/form-data' }
    //         // });

    //         const response = await axiosInstance.put(endpoint, updateData, {
    //             headers: { 'Content-Type': 'multipart/form-data' }
    //         });

    //         console.log('Update response:', response.data);

    //         if (response.data) {
    //             // ✅ Show success snackbar
    //             showSnackbar('Profile updated successfully!!', 'success');

    //             // ✅ Refresh profile data from backend
    //             await refreshProfileData();

    //             // ✅ Reset verification states
    //             setEmailVerified(true);
    //             setPhoneVerified(true);

    //             // ✅ Clear file selections
    //             setProfileImageFile(null);
    //             setSignatureFile(null);
    //             setSchoolLogoFile(null);
    //         }
    //     } catch (err) {
    //         console.error('Error updating profile:', err);
    //         const errorMessage = err.response?.data?.message ||
    //             err.response?.data ||
    //             'Failed to update profile. Please try again.';

    //         showSnackbar(errorMessage, 'error');
    //     } finally {
    //         setLoading(false);
    //     }
    // };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Reset errors
        setError('');
        setSuccess('');

        // Comprehensive validation
        const validationErrors = [];

        if (isSchoolAdmin) {
            // Validate School Admin fields
            if (!formData.fullName?.trim()) validationErrors.push('Admin name is required');
            if (!formData.email?.trim()) validationErrors.push('Admin email is required');
            if (!validateEmail(formData.email)) validationErrors.push('Valid admin email is required');
            if (!formData.contactNumber?.trim()) validationErrors.push('Admin contact number is required');
            if (!validatePhone(formData.contactNumber)) validationErrors.push('Valid 10-digit admin contact number is required');

            // School Contact validation
            if (!formData.schoolContactNumber?.trim()) validationErrors.push('School contact number is required');
            if (!validatePhone(formData.schoolContactNumber)) validationErrors.push('Valid 10-digit school contact number is required');
            if (!formData.schoolLandline?.trim()) validationErrors.push('School landline is required');

            // School Address validation
            if (!formData.schoolBuildingNumber?.trim()) validationErrors.push('School building number is required');
            if (!formData.schoolStreet?.trim()) validationErrors.push('School street is required');
            if (!formData.schoolCityOrMandal?.trim()) validationErrors.push('School city/mandal is required');
            if (!formData.schoolDistrict?.trim()) validationErrors.push('School district is required');
            if (!formData.schoolState?.trim()) validationErrors.push('School state is required');
            if (!formData.schoolCountry?.trim()) validationErrors.push('School country is required');
            if (!formData.schoolPincode?.trim()) validationErrors.push('School pincode is required');
            if (formData.schoolPincode && !/^\d{6}$/.test(formData.schoolPincode)) {
                validationErrors.push('School pincode must be 6 digits');
            }
        } else {
            // Validate Regular User fields
            if (!formData.fullName?.trim()) validationErrors.push('Full name is required');
            if (!formData.gender) validationErrors.push('Gender is required');
            if (!formData.dateOfBirth) validationErrors.push('Date of birth is required');
            if (!formData.occupation?.trim()) validationErrors.push('Occupation is required');

            // Contact validation
            if (!formData.email?.trim()) validationErrors.push('Email is required');
            if (!validateEmail(formData.email)) validationErrors.push('Valid email is required');
            if (!formData.contactNumber?.trim()) validationErrors.push('Contact number is required');
            if (!validatePhone(formData.contactNumber)) validationErrors.push('Valid 10-digit contact number is required');

            // Address validation
            if (!formData.houseNumber?.trim()) validationErrors.push('House number is required');
            if (!formData.street?.trim()) validationErrors.push('Street is required');
            if (!formData.belonging?.trim()) validationErrors.push('Belonging is required');
            if (!formData.cityOrMandal?.trim()) validationErrors.push('City/Mandal is required');
            if (!formData.district?.trim()) validationErrors.push('District is required');
            if (!formData.state?.trim()) validationErrors.push('State is required');
            if (!formData.country?.trim()) validationErrors.push('Country is required');
            if (!formData.address?.trim()) validationErrors.push('Full address is required');
        }

        // Check email/phone verification
        const emailChanged = formData.email !== originalEmail;
        const contactChanged = formData.contactNumber !== originalContact;

        if (emailChanged && !emailVerified) {
            validationErrors.push('Please verify your email address');
        }

        if (contactChanged && !phoneVerified) {
            validationErrors.push('Please verify your contact number');
        }

        // If validation errors exist, show them and stop submission
        if (validationErrors.length > 0) {
            const errorMessage = validationErrors.join(', ');
            showSnackbar(errorMessage, 'error');
            setError(errorMessage);
            return; // STOP submission
        }

        // Proceed with submission only if no validation errors
        setLoading(true);

        try {
            const updateData = new FormData();
            let endpoint;

            if (isSchoolAdmin) {
                // endpoint = `${API_URL}/api/school-registration/${profileData.id}`;
                endpoint = `/api/school-registration/${profileData.id}`;
                updateData.append('adminName', formData.fullName);
                updateData.append('adminPasscode', profileData.adminPasscode);
                updateData.append('username', profileData.username);
                updateData.append('adminEmail', formData.email);
                updateData.append('adminContactNumber', formData.contactNumber);
                updateData.append('schoolId', profileData.schoolId);
                updateData.append('schoolName', profileData.schoolName);
                updateData.append('schoolRegNumber', profileData.schoolRegNumber);
                updateData.append('schoolType', profileData.schoolType);
                updateData.append('schoolLandline', formData.schoolLandline);
                updateData.append('schoolContactNumber', formData.schoolContactNumber);
                updateData.append('schoolBuildingNumber', formData.schoolBuildingNumber);
                updateData.append('schoolStreet', formData.schoolStreet);
                updateData.append('schoolCityOrMandal', formData.schoolCityOrMandal);
                updateData.append('schoolDistrict', formData.schoolDistrict);
                updateData.append('schoolState', formData.schoolState);
                updateData.append('schoolCountry', formData.schoolCountry);
                updateData.append('schoolPincode', formData.schoolPincode);

                if (profileImageFile) updateData.append('adminProfilePic', profileImageFile);
                if (schoolLogoFile) updateData.append('schoolLogo', schoolLogoFile);
            } else {
                // endpoint = `${API_URL}/api/user/update/${profileData.username}`;
                endpoint = `/api/user/update/${profileData.username}`;
                updateData.append('fullName', formData.fullName);
                updateData.append('gender', formData.gender);
                updateData.append('dateOfBirth', formData.dateOfBirth);
                updateData.append('occupation', formData.occupation);
                updateData.append('email', formData.email);
                updateData.append('contactNumber', formData.contactNumber);
                updateData.append('houseNumber', formData.houseNumber);
                updateData.append('street', formData.street);
                updateData.append('belonging', formData.belonging);
                updateData.append('cityOrMandal', formData.cityOrMandal);
                updateData.append('district', formData.district);
                updateData.append('state', formData.state);
                updateData.append('country', formData.country);
                updateData.append('address', formData.address);

                if (profileImageFile) updateData.append('profilePic', profileImageFile);
                if (signatureFile) updateData.append('signature', signatureFile);
            }

            const response = await axiosInstance.put(endpoint, updateData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            if (response.data) {
                showSnackbar('Profile updated successfully!!', 'success');
                await refreshProfileData();
                setEmailVerified(true);
                setPhoneVerified(true);
                setProfileImageFile(null);
                setSignatureFile(null);
                setSchoolLogoFile(null);
            }
        } catch (err) {
            console.error('Error updating profile:', err);
            const errorMessage = err.response?.data?.message || err.response?.data || 'Failed to update profile. Please try again.';
            showSnackbar(errorMessage, 'error');
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        navigate('/dashboard/view-profile');
    };

    // Check if save button should be enabled
    const isSaveEnabled = () => {
        const emailChanged = formData.email !== originalEmail;
        const contactChanged = formData.contactNumber !== originalContact;

        // If neither changed, allow save
        if (!emailChanged && !contactChanged) return true;

        // If changed, must be verified
        return (!emailChanged || emailVerified) && (!contactChanged || phoneVerified);
    };

    // const FormSection = ({ title, children }) => (
    //     <>
    //         <GradientText variant="h5" gutterBottom sx={{ mb: 3, fontSize: '1.75rem', fontWeight: 700, letterSpacing: 0.5 }}>
    //             {title}
    //         </GradientText>
    //         <Box sx={{
    //             p: 3,
    //             borderRadius: '20px',
    //             background: 'rgba(255, 255, 255, 0.65)',
    //             backdropFilter: 'blur(12px)',
    //             boxShadow: '0 8px 24px rgba(0, 0, 0, 0.05)',
    //             border: '1px solid rgba(255, 255, 255, 0.3)',
    //             mb: 5
    //         }}>
    //             <CardContent sx={{ p: 0 }}>{children}</CardContent>
    //         </Box>
    //     </>
    // );

    return (
        <Container maxWidth={false} disableGutters sx={{ width: '100%', py: 0 }}>
            <GradientPaper elevation={0}>

                {/* Header Section */}
                <Box sx={{ position: 'relative', zIndex: 1, pt: 5, px: { xs: 3, md: 5 }, pb: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
                        <Box sx={{ flex: 1 }}>
                            <Typography
                                variant="h3"
                                sx={{
                                    color: '#fff',
                                    fontWeight: 700,
                                    fontSize: { xs: '1.75rem', md: '2.5rem' },
                                    letterSpacing: '-0.5px',
                                    mb: 0.5
                                }}
                            >
                                Edit Profile
                            </Typography>
                            <Typography
                                variant="h6"
                                sx={{
                                    color: 'rgba(255, 255, 255, 0.85)',
                                    fontWeight: 400,
                                    fontSize: { xs: '1rem', md: '1.25rem' }
                                }}
                            >
                                Update your personal information
                            </Typography>
                        </Box>

                        {/* ✅ Add View Profile Button */}
                        <IconButton
                            onClick={() => navigate('/dashboard/view-profile')}
                            sx={{
                                bgcolor: 'rgba(255, 255, 255, 0.2)',
                                color: '#fff',
                                width: 56,
                                height: 56,
                                backdropFilter: 'blur(10px)',
                                border: '1px solid rgba(255, 255, 255, 0.3)',
                                '&:hover': {
                                    bgcolor: 'rgba(255, 255, 255, 0.3)',
                                    transform: 'scale(1.05)'
                                },
                                transition: 'all 0.2s ease'
                            }}
                        >
                            <VisibilityIcon sx={{ fontSize: 24 }} />
                        </IconButton>
                    </Box>
                </Box>

                {/* Form Section */}
                <Box sx={{ bgcolor: '#fafafa', px: { xs: 3, md: 5 }, py: 5 }}>
                    {error && <Alert severity="error" sx={{ mb: 3, borderRadius: '12px' }} onClose={() => setError('')}>{error}</Alert>}
                    {success && <Alert severity="success" sx={{ mb: 3, borderRadius: '12px' }} onClose={() => setSuccess('')}>{success}</Alert>}

                    <form onSubmit={handleSubmit}>
                        {/* Profile Picture */}
                        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 5 }}>
                            <Box sx={{ position: 'relative' }}>
                                {/* <Avatar src={currentProfileImage} sx={{ width: 160, height: 160, border: '5px solid rgba(255, 255, 255, 0.95)', boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)' }}>
                                    <Person sx={{ fontSize: 80 }} />
                                </Avatar> */}
                                <Avatar
                                    src={
                                        profileImageFile
                                            ? currentProfileImage  // Show newly selected image
                                            : ( // Otherwise show current profile data
                                                isSchoolAdmin
                                                    ? (profileData?.adminProfilePicBase64?.startsWith('data:')
                                                        ? profileData?.adminProfilePicBase64
                                                        : `data:${profileData?.adminProfilePicContentType || 'image/png'};base64,${profileData?.adminProfilePicBase64}`)
                                                    : (profileData?.profilePicBase64?.startsWith('data:')
                                                        ? profileData?.profilePicBase64
                                                        : profileData?.profilePicBase64
                                                            ? `data:image/png;base64,${profileData?.profilePicBase64}`
                                                            : null)
                                            )
                                    }
                                    sx={{ width: 160, height: 160, border: '5px solid rgba(255, 255, 255, 0.95)', boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)' }}
                                >
                                    <Person sx={{ fontSize: 80 }} />
                                </Avatar>
                                <IconButton onClick={() => profilePicInputRef.current.click()} sx={{ position: 'absolute', bottom: 5, right: 5, background: SOFT_GRADIENT, color: '#fff', width: 50, height: 50, '&:hover': { background: 'linear-gradient(135deg, #ff7a2f, #d93d9a)' } }}>
                                    <PhotoCamera sx={{ fontSize: 24 }} />
                                </IconButton>
                                <input ref={profilePicInputRef} type="file" accept="image/*" hidden onChange={handleProfileImageChange} />
                            </Box>
                            <Typography variant="body2" color="text.secondary" sx={{ mt: 2, textAlign: 'center' }}>
                                Click the camera icon to change profile picture
                            </Typography>
                        </Box>

                        {isSchoolAdmin ? (
                            // School Admin Form (keeping your existing structure)
                            <>
                                <FormSection title="Administrator Information">
                                    <Grid container spacing={3}>
                                        <Grid size={{ xs: 12, md: 6 }}>
                                            <StyledTextField fullWidth label="Admin Name" name="fullName" value={formData.fullName} onChange={handleInputChange} required />
                                        </Grid>
                                        <Grid size={{ xs: 12, md: 6 }}>
                                            <StyledTextField fullWidth label="Admin Email" name="email" type="email" value={formData.email} onChange={handleInputChange} required
                                                // disabled={emailVerified && formData.email === originalEmail}
                                                InputProps={{
                                                    startAdornment: <InputAdornment position="start"><EmailIcon fontSize="small" /></InputAdornment>,
                                                    endAdornment: (
                                                        <InputAdornment position="end">
                                                            {formData.email !== originalEmail && !emailVerified && (
                                                                <Button variant="contained" size="small" onClick={handleSendEmailOtp} disabled={sendingEmailOtp} sx={{ borderRadius: '20px', minWidth: '80px' }}>
                                                                    {sendingEmailOtp ? <CircularProgress size={20} color="inherit" /> : 'Verify'}
                                                                </Button>
                                                            )}
                                                            {formData.email !== originalEmail && emailVerified && <Check sx={{ color: 'green' }} />}
                                                        </InputAdornment>
                                                    )
                                                }}
                                            />
                                        </Grid>
                                        <Grid size={{ xs: 12, md: 6 }}>
                                            <StyledTextField fullWidth label="Admin Contact Number" name="contactNumber" value={formData.contactNumber} onChange={handleInputChange} required
                                                // disabled={phoneVerified && formData.contactNumber === originalContact}
                                                InputProps={{
                                                    startAdornment: <InputAdornment position="start"><PhoneIcon fontSize="small" /></InputAdornment>,
                                                    endAdornment: (
                                                        <InputAdornment position="end">
                                                            {formData.contactNumber !== originalContact && !phoneVerified && (
                                                                <Button variant="contained" size="small" onClick={handleSendPhoneOtp} disabled={sendingPhoneOtp} sx={{ borderRadius: '20px', minWidth: '80px' }}>
                                                                    {sendingPhoneOtp ? <CircularProgress size={20} color="inherit" /> : 'Verify'}
                                                                </Button>
                                                            )}
                                                            {formData.contactNumber !== originalContact && phoneVerified && <Check sx={{ color: 'green' }} />}
                                                        </InputAdornment>
                                                    )
                                                }}
                                            />
                                        </Grid>
                                    </Grid>
                                </FormSection>

                                {/* Rest of School Admin sections... (keeping your existing structure) */}
                                <FormSection title="School Contact">
                                    <Grid container spacing={3}>
                                        <Grid size={{ xs: 12, md: 6 }}>
                                            <StyledTextField fullWidth label="School Contact Number" required name="schoolContactNumber" value={formData.schoolContactNumber} onChange={handleInputChange} />
                                        </Grid>
                                        <Grid size={{ xs: 12, md: 6 }}>
                                            <StyledTextField fullWidth required label="School Landline" name="schoolLandline" value={formData.schoolLandline} onChange={handleInputChange} />
                                        </Grid>
                                    </Grid>
                                </FormSection>

                                <FormSection title="School Address">
                                    <Grid container spacing={3}>
                                        <Grid size={{ xs: 12, md: 6 }}><StyledTextField required fullWidth label="Building Number" name="schoolBuildingNumber" value={formData.schoolBuildingNumber} onChange={handleInputChange} /></Grid>
                                        <Grid size={{ xs: 12, md: 6 }}><StyledTextField required fullWidth label="Street" name="schoolStreet" value={formData.schoolStreet} onChange={handleInputChange} /></Grid>
                                        <Grid size={{ xs: 12, md: 6 }}><StyledTextField required fullWidth label="City/Mandal" name="schoolCityOrMandal" value={formData.schoolCityOrMandal} onChange={handleInputChange} /></Grid>
                                        <Grid size={{ xs: 12, md: 6 }}><StyledTextField required fullWidth label="District" name="schoolDistrict" value={formData.schoolDistrict} onChange={handleInputChange} /></Grid>
                                        <Grid size={{ xs: 12, md: 6 }}><StyledTextField required fullWidth label="State" name="schoolState" value={formData.schoolState} onChange={handleInputChange} /></Grid>
                                        <Grid size={{ xs: 12, md: 6 }}><StyledTextField required fullWidth label="Country" name="schoolCountry" value={formData.schoolCountry} onChange={handleInputChange} /></Grid>
                                        <Grid size={{ xs: 12, md: 6 }}><StyledTextField required fullWidth label="Pincode" name="schoolPincode" value={formData.schoolPincode} onChange={handleInputChange} /></Grid>
                                    </Grid>
                                </FormSection>

                                {/* School Logo Upload */}
                                <FormSection title="School Logo">
                                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                                        {currentSchoolLogo && (
                                            <Box sx={{ width: 200, height: 200, border: '2px dashed #ccc', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', bgcolor: '#fff' }}>
                                                <img src={currentSchoolLogo} alt="School Logo" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                                            </Box>
                                        )}
                                        <Button variant="outlined" startIcon={<ImageIcon />} onClick={() => schoolLogoInputRef.current.click()} sx={{ borderColor: 'rgba(255, 133, 51, 0.5)', color: '#ff8533', borderRadius: '12px', padding: '10px 24px', '&:hover': { borderColor: '#ff8533', bgcolor: 'rgba(255, 133, 51, 0.05)' } }}>
                                            {currentSchoolLogo ? 'Change School Logo' : 'Upload School Logo'}
                                        </Button>
                                        <input ref={schoolLogoInputRef} type="file" accept="image/*" hidden onChange={handleSchoolLogoChange} />
                                        <Typography variant="caption" color="text.secondary">Recommended: Square image, max 5MB</Typography>
                                    </Box>
                                </FormSection>
                            </>
                        ) : (
                            // Regular User Form
                            <>
                                <FormSection title="Personal Information">
                                    <Grid container spacing={3}>
                                        <Grid size={{ xs: 12, md: 6 }}><StyledTextField fullWidth label="Full Name" name="fullName" value={formData.fullName} onChange={handleInputChange} required /></Grid>
                                        <Grid size={{ xs: 12, md: 6 }}>
                                            <StyledFormControl fullWidth>
                                                <InputLabel>Gender</InputLabel>
                                                <Select name="gender" value={formData.gender} onChange={handleInputChange} label="Gender">
                                                    <MenuItem value="male">Male</MenuItem>
                                                    <MenuItem value="female">Female</MenuItem>
                                                    <MenuItem value="other">Other</MenuItem>
                                                </Select>
                                            </StyledFormControl>
                                        </Grid>
                                        <Grid size={{ xs: 12, md: 6 }}><StyledTextField required fullWidth label="Date of Birth" name="dateOfBirth" type="date" value={formData.dateOfBirth} onChange={handleInputChange} InputLabelProps={{ shrink: true }} /></Grid>
                                        <Grid size={{ xs: 12, md: 6 }}><StyledTextField required fullWidth label="Occupation" name="occupation" value={formData.occupation} onChange={handleInputChange} /></Grid>
                                    </Grid>
                                </FormSection>

                                <FormSection title="Contact Information">
                                    <Grid container spacing={3}>
                                        <Grid size={{ xs: 12, md: 6 }}>
                                            <StyledTextField
                                                fullWidth
                                                label="Email Address"
                                                name="email"
                                                type="email"
                                                value={formData.email}
                                                onChange={handleInputChange}
                                                required
                                                error={!!emailError}
                                                helperText={emailError}
                                                InputProps={{
                                                    startAdornment: <InputAdornment position="start"><EmailIcon fontSize="small" /></InputAdornment>,
                                                    endAdornment: (
                                                        <InputAdornment position="end">
                                                            {formData.email !== originalEmail && !emailVerified && !emailError && (
                                                                <Button
                                                                    variant="contained"
                                                                    size="small"
                                                                    onClick={handleSendEmailOtp}
                                                                    disabled={sendingEmailOtp}
                                                                    sx={{ borderRadius: '20px', minWidth: '80px' }}
                                                                >
                                                                    {sendingEmailOtp ? <CircularProgress size={20} color="inherit" /> : 'Verify'}
                                                                </Button>
                                                            )}
                                                            {formData.email !== originalEmail && emailVerified && <Check sx={{ color: 'green' }} />}
                                                        </InputAdornment>
                                                    )
                                                }}
                                            />
                                        </Grid>
                                        <Grid size={{ xs: 12, md: 6 }}>
                                            <StyledTextField
                                                fullWidth
                                                label="Contact Number"
                                                name="contactNumber"
                                                value={formData.contactNumber}
                                                onChange={handleInputChange}
                                                required
                                                error={!!phoneError}
                                                helperText={phoneError || (formData.contactNumber.length > 0 && formData.contactNumber.length < 10 ? 'Phone number must be 10 digits' : '')}
                                                inputProps={{
                                                    maxLength: 10,
                                                    inputMode: 'numeric',
                                                    pattern: '[0-9]*'
                                                }}
                                                InputProps={{
                                                    startAdornment: <InputAdornment position="start"><PhoneIcon fontSize="small" /></InputAdornment>,
                                                    endAdornment: (
                                                        <InputAdornment position="end">
                                                            {formData.contactNumber !== originalContact && !phoneVerified && !phoneError && formData.contactNumber.length === 10 && (
                                                                <Button
                                                                    variant="contained"
                                                                    size="small"
                                                                    onClick={handleSendPhoneOtp}
                                                                    disabled={sendingPhoneOtp}
                                                                    sx={{ borderRadius: '20px', minWidth: '80px' }}
                                                                >
                                                                    {sendingPhoneOtp ? <CircularProgress size={20} color="inherit" /> : 'Verify'}
                                                                </Button>
                                                            )}
                                                            {formData.contactNumber !== originalContact && phoneVerified && <Check sx={{ color: 'green' }} />}
                                                        </InputAdornment>
                                                    )
                                                }}
                                            />
                                        </Grid>
                                    </Grid>
                                </FormSection>

                                {/* Rest of user sections... (keeping your existing structure) */}
                                <FormSection title="Address Details">
                                    <Grid container spacing={3}>
                                        <Grid size={{ xs: 12, md: 6 }}><StyledTextField required fullWidth label="House Number" name="houseNumber" value={formData.houseNumber} onChange={handleInputChange} /></Grid>
                                        <Grid size={{ xs: 12, md: 6 }}><StyledTextField required fullWidth label="Street" name="street" value={formData.street} onChange={handleInputChange} /></Grid>
                                        <Grid size={{ xs: 12, md: 6 }}><StyledTextField required fullWidth label="Belonging" name="belonging" value={formData.belonging} onChange={handleInputChange} /></Grid>
                                        <Grid size={{ xs: 12, md: 6 }}><StyledTextField required fullWidth label="City/Mandal" name="cityOrMandal" value={formData.cityOrMandal} onChange={handleInputChange} /></Grid>
                                        <Grid size={{ xs: 12, md: 6 }}><StyledTextField required fullWidth label="District" name="district" value={formData.district} onChange={handleInputChange} /></Grid>
                                        <Grid size={{ xs: 12, md: 6 }}><StyledTextField required fullWidth label="State" name="state" value={formData.state} onChange={handleInputChange} /></Grid>
                                        <Grid size={{ xs: 12, md: 6 }}><StyledTextField required fullWidth label="Country" name="country" value={formData.country} onChange={handleInputChange} /></Grid>
                                        <Grid size={{ xs: 12 }}><StyledTextField required fullWidth label="Full Address" name="address" multiline rows={3} value={formData.address} onChange={handleInputChange} /></Grid>
                                    </Grid>
                                </FormSection>

                                {/* Digital Signature Upload */}
                                <FormSection title="Digital Signature">
                                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                                        {currentSignature && (
                                            <Box sx={{ width: 300, height: 150, border: '2px dashed #ccc', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', bgcolor: '#fff' }}>
                                                <img src={currentSignature} alt="Signature" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                                            </Box>
                                        )}
                                        <Button variant="outlined" startIcon={<EditIcon />} onClick={() => signatureInputRef.current.click()} sx={{ borderColor: 'rgba(255, 133, 51, 0.5)', color: '#ff8533', borderRadius: '12px', padding: '10px 24px', '&:hover': { borderColor: '#ff8533', bgcolor: 'rgba(255, 133, 51, 0.05)' } }}>
                                            {currentSignature ? 'Change Signature' : 'Upload Signature'}
                                        </Button>
                                        <input ref={signatureInputRef} type="file" accept="image/*" hidden onChange={handleSignatureChange} />
                                        <Typography variant="caption" color="text.secondary">Transparent background recommended, max 2MB</Typography>
                                    </Box>
                                </FormSection>
                            </>
                        )}

                        {/* Action Buttons */}
                        {/* <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 2 }}>
                            <Button variant="outlined" startIcon={<CancelIcon />} onClick={handleCancel} disabled={loading} sx={{ borderColor: 'rgba(255, 133, 51, 0.5)', color: '#ff8533', borderRadius: '12px', padding: '12px 32px', fontWeight: 600, textTransform: 'none', fontSize: '16px', '&:hover': { borderColor: '#ff8533', bgcolor: 'rgba(255, 133, 51, 0.05)' } }}>
                                Cancel
                            </Button>

                            <GradientButton type="submit" startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <Save />} disabled={loading || !isSaveEnabled()}>
                                {loading ? 'Saving...' : 'Save Changes'}
                            </GradientButton>
                        </Box> */}

                        <Grid container spacing={2} sx={{ mt: 4, pb: 3 }}>
                            <Grid size={{ xs: 12, md: 6 }}>
                                <OutlinedButton
                                    fullWidth
                                    onClick={() => navigate('/dashboard/view-profile')}
                                    disabled={loading}
                                >
                                    Cancel
                                </OutlinedButton>
                            </Grid>

                            <Grid size={{ xs: 12, md: 6 }}>
                                <GradientButton
                                    fullWidth
                                    onClick={handleSubmit}
                                    disabled={loading}
                                    startIcon={loading ? <CircularProgress size={20} color="inherit" /> : null}
                                >
                                    {loading ? 'Saving...' : 'Save Changes'}
                                </GradientButton>
                            </Grid>
                        </Grid>

                        {/* Helper text for verification */}
                        {(!isSaveEnabled() && !loading) && (
                            <Typography variant="caption" color="error" sx={{ display: 'block', textAlign: 'center', mt: 2 }}>
                                Please verify your email and contact number to save changes
                            </Typography>
                        )}
                    </form>
                </Box>
            </GradientPaper>

            {/* OTP Dialogs */}
            <EnhancedOtpDialog
                open={emailOtpDialog}
                onClose={() => setEmailOtpDialog(false)}
                otpType="email"
                contact={formData.email}
                onVerify={verifyEmailOtp}
                onResendOtp={resendEmailOtp}
            />

            <EnhancedOtpDialog
                open={phoneOtpDialog}
                onClose={() => setPhoneOtpDialog(false)}
                otpType="phone"
                contact={formData.contactNumber}
                onVerify={verifyPhoneOtp}
                onResendOtp={resendPhoneOtp}
            />

            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            >
                <Alert
                    onClose={handleCloseSnackbar}
                    severity={snackbar.severity}
                    variant="filled"
                    sx={{
                        width: '100%',
                        borderRadius: '12px',
                        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)'
                    }}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Container >
    );
};

export default EditProfileUser;
