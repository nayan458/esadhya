import React, { useState } from 'react';
import {
    Box,
    Button,
    Typography,
    TextField,
    IconButton,
    Toolbar,
    Container,
    Paper,
    InputAdornment,
    Divider,
    useMediaQuery,
    useTheme,
    CircularProgress,
    AppBar
} from '@mui/material';
import { styled } from '@mui/system';
import MailOutlineRoundedIcon from '@mui/icons-material/MailOutlineRounded';
import PasswordRoundedIcon from '@mui/icons-material/PasswordRounded';
import LockResetIcon from '@mui/icons-material/LockReset';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ShieldIcon from '@mui/icons-material/Shield';
import LockIcon from '@mui/icons-material/Lock';
import { useNavigate } from 'react-router-dom';
import Visibility from '@mui/icons-material/Visibility';
import PhoneIcon from '@mui/icons-material/Phone';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { Dialog, DialogContent, Zoom, keyframes } from '@mui/material';
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import Emblem from '../../assets/images/landing-page/emblem.png';
import { API_URL } from '../../config';
import axios from 'axios';

const LogoBar = styled(Toolbar)(({ theme }) => ({
    // No styles needed here as they're applied directly in the component
}));

const ShieldWithLock = styled(Box)(({ theme }) => ({
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: theme.spacing(1),
    marginRight: theme.spacing(1),
}));

const LockInsideShield = styled(LockIcon)({
    position: 'absolute',
    fontSize: '14px',
    color: '#fff',
});

const GradientButton = styled(Button)({
    background: 'linear-gradient(135deg, #f06d24, #d43a82)',
    color: '#fff',
    fontWeight: 'bold',
    textTransform: 'none',
    padding: '10px 20px',
    fontSize: '14px',
    borderRadius: 25,
    marginTop: '16px',
    '&:hover': {
        background: 'linear-gradient(135deg, #e55b1d, #c13576)',
    },
    '&.Mui-disabled': {
        background: 'none !important',
        backgroundColor: '#e0e0e0 !important',
        color: '#9e9e9e !important',
    },
});

const GradientText = styled(Typography)({
    fontFamily: '"Happy Monkey", sans-serif',
    fontWeight: 'bold',
    fontSize: '18px',
    lineHeight: '1.5',
    background: 'linear-gradient(90deg, #00f260, #0575e6, #ff3cac, #ff5e62)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    display: 'inline',
});

const ForgotPasswordCard = styled(Paper)(({ theme }) => ({
    maxWidth: 500,
    margin: 'auto',
    padding: theme.spacing(4),
    borderRadius: 16,
    boxShadow: '0px 10px 40px rgba(0, 0, 0, 0.1)',
    [theme.breakpoints.down('sm')]: {
        padding: theme.spacing(3),
        margin: theme.spacing(2),
        marginTop: theme.spacing(4),
    },
}));

const GovMainAppBar = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const navigate = useNavigate();

    return (
        <AppBar
            position="sticky"
            sx={{
                background: '#fff',
                borderBottom: '1px solid #eee',
                zIndex: (theme) => theme.zIndex.drawer + 1,
                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.2)',
            }}
        >
            <Container maxWidth="xl">
                <LogoBar
                    sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        flexDirection: { xs: 'column', sm: 'row' },
                        py: { xs: 1, sm: 2 },
                        gap: { xs: 1, sm: 2 },
                        textAlign: 'center',
                    }}
                >
                    <Box
                        display="flex"
                        alignItems="center"
                        flexWrap="wrap"
                        justifyContent="center"
                        gap={1}
                    >
                        <img
                            src={Emblem}
                            alt="India Emblem"
                            height={isMobile ? "35" : "45"}
                            style={{ display: 'block' }}
                        />
                        <Divider
                            orientation="vertical"
                            flexItem
                            sx={{
                                mx: 1,
                                display: { xs: 'none', sm: 'block' },
                                borderColor: '#eee',
                                borderRightWidth: 3,
                            }}
                        />

                        <GradientText
                            onClick={() => navigate('/')}
                            sx={{
                                fontSize: { xs: '22px', sm: '30px' },
                                ml: { xs: 0, sm: 0.5 },
                                cursor: 'pointer',
                                userSelect: 'none',
                            }}
                        >
                            e-Saadhya
                        </GradientText>

                        <Box
                            display="flex"
                            alignItems="center"
                            ml={{ xs: 0, sm: 1 }}
                            mt={{ xs: 0.5, sm: 0 }}
                        >
                            <ShieldWithLock sx={{ mr: 0.2 }}>
                                <ShieldIcon sx={{ fontSize: isMobile ? 24 : 28, color: 'grey' }} />
                                <LockInsideShield sx={{ fontSize: isMobile ? 12 : 14 }} />
                            </ShieldWithLock>

                            <Typography
                                variant="h6"
                                sx={{
                                    fontFamily: 'cursive',
                                    fontWeight: 500,
                                    color: 'grey',
                                    lineHeight: 1,
                                    transform: 'rotate(-5deg)',
                                    transformOrigin: 'left bottom',
                                    fontSize: { xs: '16px', sm: '18px' },
                                    ml: 0.5,
                                }}
                            >
                                Auth
                            </Typography>
                        </Box>
                    </Box>
                </LogoBar>
            </Container>
        </AppBar>
    );
};

const LoginFooter = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    return (
        <Box
            mt={{ xs: 2, sm: 0 }}
            py={2}
            borderTop="1px solid #ddd"
            display="flex"
            justifyContent="center"
            alignItems="center"
            flexDirection={{ xs: 'column', sm: 'row' }}
            gap={1}
            textAlign={{ xs: 'center', sm: 'left' }}
            sx={{ backgroundColor: '#f9f9f9' }}
        >
            {/* Logos Section */}
            <Box display="flex" alignItems="center" gap={2}>
                <Box
                    component="img"
                    src="https://static.mygov.in/avatar/s3fs-public/mygovauth/nic_logo.png"
                    alt="NIC Logo"
                    sx={{ height: isMobile ? 30 : 35 }}
                />
                <Box
                    component="img"
                    src="/images/logos/CDAC_S.png"
                    alt="CDAC Logo"
                    sx={{ height: isMobile ? 35 : 40 }}
                />
            </Box>

            {/* Divider */}
            <Box
                height="60px"
                width="1px"
                bgcolor="#ccc"
                mx={2}
                display={{ xs: 'none', sm: 'block' }}
            />

            {/* Text Section */}
            <Box maxWidth={800} px={isMobile ? 2 : 0}>
                <Typography fontSize="12px" variant="body2" color="textSecondary" lineHeight={1.6}>
                    © Content owned, updated and maintained by the{' '}
                    <Box component="span" fontWeight="500" color="black">
                        CDAC Bengaluru
                    </Box>
                    . This website belongs to{' '}
                    <Box component="span" fontWeight="500" color="black">
                        CDAC, Ministry of Electronics & Information Technology, Government of India
                    </Box>
                    .
                    <br />
                    Platform is designed, developed and hosted by{' '}
                    <Box component="span" fontWeight="500" color="black">
                        NIC
                    </Box>
                    .
                </Typography>
            </Box>
        </Box>
    );
};

const TopBar = () => (
    <GovMainAppBar />
);

// Email validation
const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) return "Email is required";
    if (!emailRegex.test(email)) return "Please enter a valid email address";
    return null;
};

// Combined validation for email or phone number
const validateIdentifier = (identifier) => {
    if (!identifier) return "Email or phone number is required";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    // const phoneRegex = /^[6-9]\d{9}$/;
    const phoneRegex = /^\d{10}$/;

    if (!emailRegex.test(identifier) && !phoneRegex.test(identifier)) {
        return "Please enter a valid email address or 10-digit phone number";
    }

    return null;
};

// Password validation
const validatePassword = (password) => {
    if (!password) return "Password is required";
    if (password.length < 8) return "Password must be at least 8 characters long";

    // Check for letter, number, and special character
    const hasLetter = /[a-zA-Z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    if (!hasLetter) return "Password must contain at least one letter";
    if (!hasNumber) return "Password must contain at least one number";
    if (!hasSpecial) return "Password must contain at least one special character";

    return null;
};

// Confirm password validation
const validateConfirmPassword = (password, confirmPassword) => {
    if (!confirmPassword) return "Confirm password is required";
    if (password !== confirmPassword) return "Passwords do not match";
    return null;
};

// OTP Input Field Component
const OtpInput = ({ otp, setOtp, length = 6, error, setError }) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    const handleChange = (e, index) => {
        const value = e.target.value;

        // Allow only one digit
        if (value && !/^\d+$/.test(value)) return;

        // Update OTP
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Clear error when user starts typing
        if (error) setError(null);

        // Auto focus next input if value is entered
        if (value && index < length - 1) {
            const nextInput = document.getElementById(`otp-input-${index + 1}`);
            if (nextInput) nextInput.focus();
        }
    };

    const handleKeyDown = (e, index) => {
        // Handle backspace
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            const prevInput = document.getElementById(`otp-input-${index - 1}`);
            if (prevInput) prevInput.focus();
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData('text/plain').slice(0, length).split('');

        // Validate that all are digits
        if (pastedData.some(char => !/^\d$/.test(char))) {
            setError("OTP must contain only numbers");
            return;
        }

        const newOtp = [...otp];
        pastedData.forEach((value, index) => {
            if (index < length) newOtp[index] = value;
        });
        setOtp(newOtp);

        // Clear error if exists
        if (error) setError(null);

        // Focus the last field
        if (pastedData.length > 0) {
            const lastIndex = Math.min(pastedData.length - 1, length - 1);
            const lastInput = document.getElementById(`otp-input-${lastIndex}`);
            if (lastInput) lastInput.focus();
        }
    };

    return (
        <Box
            display="flex"
            justifyContent="space-between"
            width="100%"
            mt={2}
            gap={isMobile ? 1 : 2}
        >
            {Array(length).fill(0).map((_, index) => (
                <TextField
                    key={index}
                    id={`otp-input-${index}`}
                    variant="outlined"
                    inputProps={{
                        maxLength: 1,
                        style: {
                            textAlign: 'center',
                            padding: isMobile ? '8px 0' : '12px 0',
                            fontSize: isMobile ? '16px' : '20px',
                            fontWeight: 'bold'
                        }
                    }}
                    value={otp[index] || ''}
                    onChange={(e) => handleChange(e, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    onPaste={index === 0 ? handlePaste : undefined}
                    error={!!error}
                    sx={{
                        '& .MuiOutlinedInput-root': {
                            borderRadius: '12px',
                            width: isMobile ? '32px' : '42px',
                            height: isMobile ? '48px' : '56px',
                            '&.Mui-focused': {
                                '& .MuiOutlinedInput-notchedOutline': {
                                    borderColor: '#e04835',
                                    borderWidth: 2
                                }
                            },
                            '&.Mui-error': {
                                '& .MuiOutlinedInput-notchedOutline': {
                                    borderColor: theme.palette.error.main,
                                }
                            }
                        },
                    }}
                />
            ))}
        </Box>
    );
};

const ForgotPasswordPage = () => {

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const navigate = useNavigate();

    // States
    const [email, setEmail] = useState('');
    const [emailError, setEmailError] = useState(null);

    const [identifier, setIdentifier] = useState('');
    const [identifierError, setIdentifierError] = useState(null);

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [password, setPassword] = useState('');
    const [passwordError, setPasswordError] = useState(null);
    const [confirmPassword, setConfirmPassword] = useState('');
    const [confirmPasswordError, setConfirmPasswordError] = useState(null);
    const [step, setStep] = useState(1); // 1: Email, 2: OTP, 3: Reset Password
    const [otp, setOtp] = useState(Array(6).fill(''));
    const [otpError, setOtpError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [otpTimer, setOtpTimer] = useState(0); // Timer for OTP resend
    const [error, setError] = useState(null);

    // Add state for success dialog
    const [showSuccessDialog, setShowSuccessDialog] = useState(false);

    // Password strength indicator
    const [passwordStrength, setPasswordStrength] = useState(0); // 0: none, 1: weak, 2: medium, 3: strong

    // Toggle visibility functions
    const togglePasswordVisibility = () => setShowPassword(prev => !prev);
    const toggleConfirmPasswordVisibility = () => setShowConfirmPassword(prev => !prev);

    // Handle email change with real-time validation
    const handleEmailChange = (e) => {
        const newEmail = e.target.value;
        setEmail(newEmail);

        // Validate email in real time
        const validationError = validateEmail(newEmail);
        setEmailError(validationError);

        // Clear general error when typing
        if (error) setError(null);
    };

    const handleIdentifierChange = (e) => {
        const newIdentifier = e.target.value;
        setIdentifier(newIdentifier);

        const validationError = validateIdentifier(newIdentifier);
        setIdentifierError(validationError);

        if (error) setError(null);
    };

    // Handle password change with real-time strength checking and validation
    const handlePasswordChange = (e) => {
        const newPassword = e.target.value;
        setPassword(newPassword);

        // Validate password in real time
        const validationError = validatePassword(newPassword);
        setPasswordError(validationError);

        // Clear general error when typing
        if (error) setError(null);

        // Calculate password strength
        let strength = 0;

        if (newPassword.length >= 8) strength += 1;
        if (/[a-zA-Z]/.test(newPassword) && /\d/.test(newPassword)) strength += 1;
        if (/[!@#$%^&*(),.?":{}|<>]/.test(newPassword)) strength += 1;

        setPasswordStrength(strength);

        // If confirm password already has input, validate it against the new password
        if (confirmPassword) {
            const confirmValidationError = validateConfirmPassword(newPassword, confirmPassword);
            setConfirmPasswordError(confirmValidationError);
        }
    };

    // Handle confirm password change with real-time validation
    const handleConfirmPasswordChange = (e) => {
        const newConfirmPassword = e.target.value;
        setConfirmPassword(newConfirmPassword);

        // Validate confirm password in real time
        const validationError = validateConfirmPassword(password, newConfirmPassword);
        setConfirmPasswordError(validationError);

        // Clear general error when typing
        if (error) setError(null);
    };

    // Handle email submit
    const handleEmailSubmit = async (e) => {
        // e.preventDefault();

        // const emailValidationError = validateEmail(email);
        // if (emailValidationError) {
        //     setEmailError(emailValidationError);
        //     return;
        // }

        e.preventDefault();
        const identifierValidationError = validateIdentifier(identifier);
        if (identifierValidationError) {
            setIdentifierError(identifierValidationError);
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const response = await axios.post(`${API_URL}/api/auth/forgot-password/send-otp`, {
                // identifier: email
                identifier: identifier
            });

            if (response.data.data && response.data.data.success) {
                setStep(2);
                setOtpTimer(response.data.data.resendSeconds || 60);

                // Start countdown timer
                const interval = setInterval(() => {
                    setOtpTimer((prev) => {
                        if (prev <= 1) {
                            clearInterval(interval);
                            return 0;
                        }
                        return prev - 1;
                    });
                }, 1000);
            }
        } catch (err) {
            const errorData = err.response?.data;

            if (errorData && typeof errorData === 'object' && errorData.alreadySent) {
                // OTP already sent, open dialog anyway
                setStep(2);
                setOtpTimer(errorData.resendSeconds || 60);

                const interval = setInterval(() => {
                    setOtpTimer((prev) => {
                        if (prev <= 1) {
                            clearInterval(interval);
                            return 0;
                        }
                        return prev - 1;
                    });
                }, 1000);
            } else {
                setError(typeof errorData === 'string' ? errorData : 'Failed to send OTP');
            }
        } finally {
            setLoading(false);
        }
    };

    // Validate OTP
    const validateOtp = (otpValue) => {
        if (!otpValue || otpValue.length !== 6) {
            return "Please enter the complete 6-digit OTP";
        }

        if (!/^\d{6}$/.test(otpValue)) {
            return "OTP must contain only numbers";
        }

        return null;
    };

    // Handle OTP verification
    const handleOtpVerification = async () => {
        const otpValue = otp.join('');
        const otpValidationError = validateOtp(otpValue);

        if (otpValidationError) {
            setOtpError(otpValidationError);
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const response = await axios.post(`${API_URL}/api/auth/forgot-password/verify-otp`, {
                // identifier: email,
                identifier: identifier,
                otp: otpValue
            });

            if (response.data.data === true) {
                setStep(3);
            }
        } catch (err) {
            setOtpError(err.response?.data || 'Invalid OTP');
        } finally {
            setLoading(false);
        }
    };

    // Update handlePasswordReset function
    const handlePasswordReset = async (e) => {
        e.preventDefault();

        const passwordValidationError = validatePassword(password);
        if (passwordValidationError) {
            setPasswordError(passwordValidationError);
            return;
        }

        const confirmPasswordValidationError = validateConfirmPassword(password, confirmPassword);
        if (confirmPasswordValidationError) {
            setConfirmPasswordError(confirmPasswordValidationError);
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const response = await axios.post(`${API_URL}/api/auth/forgot-password/reset`, {
                // identifier: email,
                identifier: identifier,
                newPassword: password
            });

            if (response.data.status === 'OK' || response.data.data === true) {
                // Show success dialog
                setShowSuccessDialog(true);

                // Redirect to login after 3 seconds
                setTimeout(() => {
                    navigate('/login', {
                        replace: true,
                        state: {
                            successMessage: 'Password reset successful! Please login with your new password.'
                        }
                    });
                }, 3000);
            }
        } catch (err) {
            setError(err.response?.data || 'Failed to reset password. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Handle resend OTP
    const handleResendOtp = async () => {
        if (otpTimer > 0) return;

        setLoading(true);
        setError(null);
        setOtpError(null);

        try {
            const response = await axios.post(`${API_URL}/api/auth/forgot-password/send-otp`, {
                // identifier: email
                identifier: identifier
            });

            if (response.data.data && response.data.data.success) {
                setOtpTimer(response.data.data.resendSeconds || 60);
                setOtp(Array(6).fill(''));

                // Start countdown
                const interval = setInterval(() => {
                    setOtpTimer((prev) => {
                        if (prev <= 1) {
                            clearInterval(interval);
                            return 0;
                        }
                        return prev - 1;
                    });
                }, 1000);
            }
        } catch (err) {
            setOtpError(err.response?.data || 'Failed to resend OTP');
        } finally {
            setLoading(false);
        }
    };

    // Step title and description based on current step
    const getStepContent = () => {
        switch (step) {
            case 1:
                return {
                    title: 'Forgot Password',
                    description: 'Enter your registered email address to receive a verification code'
                };
            // case 2:
            //     return {
            //         title: 'Verify OTP',
            //         description: `Enter the 6-digit code sent to ${email}`
            //     };
            case 2:
                const maskedIdentifier = identifier.includes('@')
                    ? identifier.replace(/(.{2})(.*)(@.*)/, '$1***$3')
                    : identifier.replace(/(\d{2})(\d{6})(\d{2})/, '$1******$3');
                return {
                    title: 'Verify OTP',
                    description: `Enter the 6-digit code sent to ${maskedIdentifier}`
                };
            case 3:
                return {
                    title: 'Reset Password',
                    description: 'Create a new password for your account'
                };
            default:
                return { title: '', description: '' };
        }
    };

    const { title, description } = getStepContent();

    // Get password strength label and color
    const getPasswordStrengthInfo = () => {
        switch (passwordStrength) {
            case 0:
                return { label: "Weak", color: "#f44336" };
            case 1:
                return { label: "Fair", color: "#ff9800" };
            case 2:
                return { label: "Good", color: "#2196f3" };
            case 3:
                return { label: "Strong", color: "#4caf50" };
            default:
                return { label: "", color: "#e0e0e0" };
        }
    };

    const passwordStrengthInfo = getPasswordStrengthInfo();

    return (
        <Box
            display="flex"
            flexDirection="column"
            minHeight="100vh"
            sx={{ backgroundColor: '#fafafa' }}
        >
            {/* Topbar */}
            <TopBar />

            {/* Main Content */}
            <Box flexGrow={1} display="flex" alignItems="center">
                <Container maxWidth="md" sx={{ py: { xs: 2, sm: 4 } }}>
                    <ForgotPasswordCard elevation={isMobile ? 2 : 6}>
                        {/* Title */}
                        <Typography
                            textAlign="center"
                            variant={isMobile ? "h5" : "h4"}
                            fontWeight="bold"
                            gutterBottom
                            sx={{
                                background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                letterSpacing: 1,
                                mb: 1,
                            }}
                        >
                            {title}
                        </Typography>

                        {/* Description */}
                        <Typography
                            textAlign="center"
                            color="text.secondary"
                            variant="body2"
                            sx={{ mb: 3 }}
                            fontSize={isMobile ? "12px" : "14px"}
                        >
                            {description}
                        </Typography>

                        {/* Error message if any */}
                        {error && (
                            <Typography
                                color="error"
                                variant="body2"
                                textAlign="center"
                                sx={{ mb: 2 }}
                                fontSize={isMobile ? "12px" : "14px"}
                            >
                                {error}
                            </Typography>
                        )}

                        {/* Step 1: Email Input */}
                        {/* {step === 1 && (
                            <form onSubmit={handleEmailSubmit}>
                                <TextField
                                    fullWidth
                                    placeholder="Registered E-mail"
                                    variant="outlined"
                                    margin="normal"
                                    autoComplete="off"
                                    name="email"
                                    type="email"
                                    required
                                    value={email}
                                    onChange={handleEmailChange}
                                    error={!!emailError}
                                    helperText={emailError}

                                    size={isMobile ? "small" : "medium"}
                                    FormHelperTextProps={{
                                        sx: { mx: 0, mt: 1 }
                                    }}
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '25px',
                                            paddingLeft: '6px',
                                        },
                                        '& .MuiInputAdornment-root': {
                                            paddingRight: '8px',
                                            paddingLeft: '10px',
                                            borderRight: '1px solid #ccc',
                                            height: '100%',
                                            display: 'flex',
                                            alignItems: 'center',
                                        },
                                    }}
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <MailOutlineRoundedIcon
                                                    color={emailError ? "error" : "action"}
                                                    fontSize={isMobile ? "small" : "medium"}
                                                />
                                            </InputAdornment>
                                        ),
                                    }}
                                />

                                <GradientButton
                                    fullWidth
                                    size={isMobile ? "medium" : "large"}
                                    type="submit"
                                    disabled={loading || !email || !!emailError || validateEmail(email) !== null}
                                >
                                    {loading ? <CircularProgress size={24} color="inherit" /> : 'Send OTP'}
                                </GradientButton>
                            </form>
                        )} */}

                        {step === 1 && (
                            <form onSubmit={handleEmailSubmit}>
                                <TextField
                                    fullWidth
                                    placeholder="Email or Phone Number"
                                    variant="outlined"
                                    margin="normal"
                                    autoComplete="off"
                                    name="identifier"
                                    type="text"
                                    required
                                    value={identifier}
                                    onChange={handleIdentifierChange}
                                    error={!!identifierError}
                                    helperText={identifierError}
                                    size={isMobile ? "small" : "medium"}
                                    FormHelperTextProps={{ sx: { mx: 0, mt: 1 } }}
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '25px',
                                            paddingLeft: '6px',
                                        },
                                        '& .MuiInputAdornment-root': {
                                            paddingRight: '8px',
                                            paddingLeft: '10px',
                                            borderRight: '1px solid #ccc',
                                            height: '100%',
                                            display: 'flex',
                                            alignItems: 'center',
                                        },
                                    }}
                                    // InputProps={{
                                    //     startAdornment: (
                                    //         <InputAdornment position="start">
                                    //             <MailOutlineRoundedIcon
                                    //                 color={identifierError ? "error" : "action"} 
                                    //                 fontSize={isMobile ? "small" : "medium"}
                                    //             />
                                    //         </InputAdornment>
                                    //     ),
                                    // }}

                                    // InputProps={{
                                    //     startAdornment: (
                                    //         <InputAdornment position="start">
                                    //             {identifier.includes('@') || !identifier ? (
                                    //                 <MailOutlineRoundedIcon
                                    //                     color={identifierError ? "error" : "action"}
                                    //                     fontSize={isMobile ? "small" : "medium"}
                                    //                 />
                                    //             ) : (
                                    //                 <PhoneIcon
                                    //                     color={identifierError ? "error" : "action"}
                                    //                     fontSize={isMobile ? "small" : "medium"}
                                    //                 />
                                    //             )}
                                    //         </InputAdornment>
                                    //     ),
                                    // }}

                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <Box display="flex" alignItems="center" gap={0.5}>
                                                    <MailOutlineRoundedIcon
                                                        color={identifierError ? "error" : "action"}
                                                        fontSize={isMobile ? "small" : "medium"}
                                                    />
                                                    <Typography variant="caption" color="textSecondary" sx={{ mx: 0.5 }}>
                                                        /
                                                    </Typography>
                                                    <PhoneIcon
                                                        color={identifierError ? "error" : "action"}
                                                        fontSize={isMobile ? "small" : "medium"}
                                                    />
                                                </Box>
                                            </InputAdornment>
                                        ),
                                    }}
                                />

                                <GradientButton
                                    fullWidth
                                    size={isMobile ? "medium" : "large"}
                                    type="submit"
                                    disabled={loading || !identifier || !!identifierError || validateIdentifier(identifier) !== null}
                                >
                                    {loading ? <CircularProgress size={24} color="inherit" /> : 'Send OTP'}
                                </GradientButton>
                            </form>
                        )}

                        {/* Step 2: OTP Verification */}
                        {step === 2 && (
                            <Box>
                                <OtpInput
                                    otp={otp}
                                    setOtp={setOtp}
                                    error={otpError}
                                    setError={setOtpError}
                                />

                                {otpError && (
                                    <Typography
                                        color="error"
                                        variant="caption"
                                        textAlign="center"
                                        sx={{ display: 'block', mt: 1 }}
                                        fontSize={isMobile ? "10px" : "12px"}
                                    >
                                        {otpError}
                                    </Typography>
                                )}

                                <Box textAlign="center" mt={2} mb={1}>
                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                        fontSize={isMobile ? "12px" : "14px"}
                                    >
                                        {otpTimer > 0 ? (
                                            <>Resend OTP in <b>{otpTimer}s</b></>
                                        ) : (
                                            <Typography
                                                component="span"
                                                fontWeight="bold"
                                                color="primary"
                                                fontSize={isMobile ? "12px" : "14px"}
                                                sx={{ cursor: 'pointer', textDecoration: 'underline' }}
                                                onClick={handleResendOtp}
                                            >
                                                Resend OTP
                                            </Typography>
                                        )}
                                    </Typography>
                                </Box>

                                <GradientButton
                                    fullWidth
                                    size={isMobile ? "medium" : "large"}
                                    onClick={handleOtpVerification}
                                    disabled={loading || otp.join('').length !== 6 || !!otpError}
                                >
                                    {loading ? <CircularProgress size={24} color="inherit" /> : 'Verify OTP'}
                                </GradientButton>

                                <Box textAlign="center" mt={2}>
                                    <Typography
                                        component="span"
                                        fontWeight="bold"
                                        fontSize={isMobile ? "12px" : "14px"}
                                        color="text.secondary"
                                        sx={{ cursor: 'pointer', textDecoration: 'underline' }}
                                        onClick={() => setStep(1)}
                                    >
                                        Change Email/Phone Number
                                    </Typography>
                                </Box>
                            </Box>
                        )}

                        {/* Step 3: Reset Password */}
                        {step === 3 && (
                            <form onSubmit={handlePasswordReset}>
                                <TextField
                                    fullWidth
                                    placeholder="New Password"
                                    variant="outlined"
                                    type={showPassword ? 'text' : 'password'}
                                    autoComplete="new-password"
                                    name="password"
                                    margin="normal"
                                    required
                                    value={password}
                                    onChange={handlePasswordChange}
                                    // No need for onBlur validation since we're validating in real-time
                                    error={!!passwordError}
                                    helperText={passwordError}
                                    size={isMobile ? "small" : "medium"}
                                    FormHelperTextProps={{
                                        sx: { mx: 0, mt: 1 }
                                    }}
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '25px',
                                            paddingLeft: '6px',
                                        },
                                        '& .MuiInputAdornment-positionStart': {
                                            paddingRight: '8px',
                                            paddingLeft: '10px',
                                            borderRight: '1px solid #ccc',
                                            height: '100%',
                                            display: 'flex',
                                            alignItems: 'center',
                                        },
                                        '& .MuiInputAdornment-positionEnd': {
                                            paddingRight: '4px',
                                        },
                                    }}
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <PasswordRoundedIcon
                                                    color={passwordError ? "error" : "action"}
                                                    fontSize={isMobile ? "small" : "medium"}
                                                />
                                            </InputAdornment>
                                        ),
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <IconButton onClick={togglePasswordVisibility} edge="end" size={isMobile ? "small" : "medium"}>
                                                    {showPassword ? <Visibility fontSize={isMobile ? "small" : "medium"} /> : <VisibilityOff fontSize={isMobile ? "small" : "medium"} />}
                                                </IconButton>
                                            </InputAdornment>
                                        ),
                                    }}
                                />

                                {/* Password strength indicator */}
                                {password && (
                                    <Box sx={{ mt: 1, mb: 2 }}>
                                        <Box display="flex" alignItems="center" justifyContent="space-between">
                                            <Typography variant="caption" color="text.secondary">
                                                Password Strength:
                                                <Typography
                                                    component="span"
                                                    variant="caption"
                                                    sx={{ ml: 1, color: passwordStrengthInfo.color, fontWeight: 'bold' }}
                                                >
                                                    {passwordStrengthInfo.label}
                                                </Typography>
                                            </Typography>
                                        </Box>
                                        <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                                            {[1, 2, 3].map((level) => (
                                                <Box
                                                    key={level}
                                                    sx={{
                                                        height: 4,
                                                        flexGrow: 1,
                                                        mx: 0.25,
                                                        bgcolor: passwordStrength >= level ? passwordStrengthInfo.color : '#e0e0e0',
                                                        borderRadius: 1,
                                                    }}
                                                />
                                            ))}
                                        </Box>
                                    </Box>
                                )}

                                <TextField
                                    fullWidth
                                    placeholder="Confirm Password"
                                    variant="outlined"
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    autoComplete="new-password"
                                    name="confirm_password"
                                    margin="normal"
                                    required
                                    value={confirmPassword}
                                    onChange={handleConfirmPasswordChange}
                                    // No need for onBlur validation since we're validating in real-time
                                    error={!!confirmPasswordError}
                                    helperText={confirmPasswordError}
                                    size={isMobile ? "small" : "medium"}
                                    FormHelperTextProps={{
                                        sx: { mx: 0, mt: 1 }
                                    }}
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '25px',
                                            paddingLeft: '6px',
                                        },
                                        '& .MuiInputAdornment-positionStart': {
                                            paddingRight: '8px',
                                            paddingLeft: '10px',
                                            borderRight: '1px solid #ccc',
                                            height: '100%',
                                            display: 'flex',
                                            alignItems: 'center',
                                        },
                                        '& .MuiInputAdornment-positionEnd': {
                                            paddingRight: '4px',
                                        },
                                    }}
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <LockResetIcon
                                                    color={confirmPasswordError ? "error" : "action"}
                                                    fontSize={isMobile ? "small" : "medium"}
                                                />
                                            </InputAdornment>
                                        ),
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <IconButton onClick={toggleConfirmPasswordVisibility} edge="end" size={isMobile ? "small" : "medium"}>
                                                    {showConfirmPassword ? <Visibility fontSize={isMobile ? "small" : "medium"} /> : <VisibilityOff fontSize={isMobile ? "small" : "medium"} />}
                                                </IconButton>
                                            </InputAdornment>
                                        ),
                                    }}
                                />

                                <Typography
                                    variant="caption"
                                    color="text.secondary"
                                    fontSize={isMobile ? "10px" : "12px"}
                                    sx={{ display: 'block', mt: 1, mb: 2 }}
                                >
                                    Password must be at least 8 characters long and contain letters, numbers and special characters
                                </Typography>

                                <GradientButton
                                    fullWidth
                                    size={isMobile ? "medium" : "large"}
                                    type="submit"
                                    disabled={loading || !password || !confirmPassword || !!passwordError || !!confirmPasswordError ||
                                        validatePassword(password) !== null || validateConfirmPassword(password, confirmPassword) !== null}
                                >
                                    {loading ? <CircularProgress size={24} color="white" /> : 'Reset Password'}
                                </GradientButton>
                            </form>
                        )}

                        {/* Return to login link */}
                        <Box mt={3} textAlign="center">
                            <Typography
                                variant="body2"
                                fontSize={isMobile ? "12px" : "14px"}
                            >
                                Remember your password?{' '}
                                <Typography
                                    component="span"
                                    fontWeight="bold"
                                    color="text.secondary"
                                    fontSize={isMobile ? "12px" : "14px"}
                                    sx={{ cursor: 'pointer', textDecoration: 'underline' }}
                                    onClick={() => navigate('/login')}
                                >
                                    Back to Login
                                </Typography>
                            </Typography>
                        </Box>
                    </ForgotPasswordCard>
                </Container>
            </Box>

            {/* Success Dialog */}
            <Dialog
                open={showSuccessDialog}
                TransitionComponent={Zoom}
                transitionDuration={400}
                PaperProps={{
                    sx: {
                        borderRadius: 4,
                        padding: 3,
                        textAlign: 'center',
                        minWidth: { xs: 300, sm: 400 }
                    }
                }}
            >
                <DialogContent>
                    <Box sx={{ textAlign: 'center' }}>
                        <CheckCircleOutlineRoundedIcon
                            sx={{
                                fontSize: 80,
                                color: '#4caf50',
                                mb: 2,
                                animation: 'checkmark 0.6s ease-in-out'
                            }}
                        />

                        <Typography
                            variant="h5"
                            fontWeight="bold"
                            sx={{
                                background: 'linear-gradient(135deg, #4caf50, #66bb6a)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                mb: 2
                            }}
                        >
                            Success!
                        </Typography>

                        <Typography variant="body1" color="text.secondary" sx={{ mb: 1 }}>
                            Your password has been reset successfully.
                        </Typography>

                        <Typography variant="body2" color="text.secondary">
                            Redirecting to login page...
                        </Typography>

                        <Box sx={{ mt: 3 }}>
                            <CircularProgress size={30} sx={{ color: '#4caf50' }} />
                        </Box>
                    </Box>
                </DialogContent>
            </Dialog>

            {/* Add this CSS animation in a style tag or your CSS file */}
            <style>
                {`
        @keyframes checkmark {
          0% {
            transform: scale(0);
            opacity: 0;
          }
          50% {
            transform: scale(1.2);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}
            </style>

            {/* Footer */}
            <LoginFooter />
        </Box>
    );
};

export default ForgotPasswordPage;