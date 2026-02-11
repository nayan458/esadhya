import React, { useState, useRef } from 'react';
import {
    Stack,
    Modal,
    Collapse,
    Box,
    Button,
    Divider,
    Typography,
    TextField,
    IconButton,
    Container,
    Paper,
    Avatar,
    InputAdornment,
    AppBar,
    Toolbar,
    Select,
    MenuItem,
    Menu,
    Fade,
    Autocomplete,
    LinearProgress,
    CircularProgress,
    Zoom,
    Slide,
} from '@mui/material';
import {
    FormControl,
    FormControlLabel,
    InputLabel,
    Radio,
    RadioGroup,
    useTheme,
    useMediaQuery,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
    Tooltip,
} from "@mui/material";
import { Grid, styled } from '@mui/system';
import DeleteIcon from '@mui/icons-material/Delete';
import { Alert } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import GoogleIcon from '@mui/icons-material/Google';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import TwitterIcon from '@mui/icons-material/Twitter';
import GitHubIcon from '@mui/icons-material/GitHub';
import MailOutlineRoundedIcon from '@mui/icons-material/MailOutlineRounded';
import PasswordRoundedIcon from '@mui/icons-material/PasswordRounded';
import { ExpandMore, Search } from '@mui/icons-material';
import ShieldIcon from '@mui/icons-material/Shield';
import LockIcon from '@mui/icons-material/Lock';
import { useNavigate } from 'react-router-dom';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import PersonIcon from '@mui/icons-material/Person';
import { MobileDatePicker } from '@mui/x-date-pickers/MobileDatePicker';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import dayjs from 'dayjs';
import {
    Accordion,
    AccordionSummary,
    AccordionDetails,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ArrowForwardIosSharpIcon from '@mui/icons-material/ArrowForwardIosSharp';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import { Email, Phone, Check, Lock } from '@mui/icons-material';
import '../../styles/ContactVerificationForm.css';
import { useEffect } from 'react';
import EmailIcon from '@mui/icons-material/Email';
import LocalPhoneIcon from '@mui/icons-material/LocalPhone';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { Close as CloseIcon, Refresh as RefreshIcon } from '@mui/icons-material';
import {
    ErrorOutline as ErrorOutlineIcon,
    ArrowBack as ArrowBackIcon,
    Phone as PhoneIcon,
} from '@mui/icons-material';
import Emblem from '../../assets/images/landing-page/emblem.png';

import axios from 'axios';
import { toast } from 'react-toastify';
import { API_URL } from '../../config';
import { useNotification } from '../../hooks/notification/useNotification';
import NotificationSnackbar from '../../hooks/notification/NotificationSnackbar';

// All your existing styled components remain the same...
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
    padding: theme.spacing(2),
}));

const OtpInputBox = styled(Box)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'space-between',
    margin: theme.spacing(2, 0),
}));

const OtpDigitInput = styled(TextField)(({ theme }) => ({
    width: 50,
    textAlign: 'center',
    '& input': {
        textAlign: 'center',
        fontSize: '1.5rem',
        padding: theme.spacing(1),
    },
    '& .MuiOutlinedInput-root': {
        borderRadius: 8,
    },
}));

const TimerBox = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: theme.spacing(2),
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
    alignItems: 'center',
}));

const VisuallyHiddenInput = (props) => (
    <input
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        {...props}
    />
);

const ShieldWithLock = styled(Box)(({ theme }) => ({
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: theme.spacing(1),
    marginRight: theme.spacing(1),
}));

const LogoBar = styled(Toolbar)(({ theme }) => ({}));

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
    '&:not(.Mui-disabled):hover': {
        background: 'linear-gradient(135deg, #e55b1d, #c13576)',
        cursor: 'pointer',
    },
    '&.Mui-disabled': {
        background: '#cccccc',
        color: '#66666',
        cursor: 'not-allowed',
        pointerEvents: 'auto',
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

const LoginCard = styled(Paper)(({ theme }) => ({
    maxWidth: 1000,
    margin: 'auto',
    marginTop: theme.spacing(1),
    padding: theme.spacing(4),
    borderRadius: 10,
    boxShadow: '0px 10px 40px rgba(0, 0, 0, 0.1)',
    [theme.breakpoints.down('sm')]: {
        paddingLeft: theme.spacing(1),
        paddingRight: theme.spacing(1),
    },
}));

// Keep all your existing component definitions (GovMainAppBar, LoginFooter, TopBar)...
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
            mt={{ xs: 4, sm: 3 }}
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

            <Box
                height="60px"
                width="1px"
                bgcolor="#ccc"
                mx={2}
                display={{ xs: 'none', sm: 'block' }}
            />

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
    <>
        <GovMainAppBar />
    </>
);

// Enhanced OTP Dialog Component (keeping your existing OTP dialog)
const EnhancedOtpDialog = ({
    open,
    onClose,
    otpType,
    contact,
    onVerify,
    generatedOtp,
    onResendOtp,
    initialTimers // ✅ Add this prop
}) => {
    const { notification, showNotification, hideNotification } = useNotification();
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [timeLeft, setTimeLeft] = useState(initialTimers?.expiry || 240); // ✅ Use initial expiry
    const [resendTimeLeft, setResendTimeLeft] = useState(initialTimers?.resend || 60); // ✅ Track resend timer
    const [isResending, setIsResending] = useState(false);
    const [verificationStatus, setVerificationStatus] = useState(null);
    const [errorMessage, setErrorMessage] = useState('');

    // References for OTP input fields
    const inputRefs = Array(6).fill(0).map(() => React.createRef());

    // ✅ Update timers when initialTimers prop changes
    useEffect(() => {
        if (open && initialTimers) {
            setTimeLeft(initialTimers.expiry || 240);
            setResendTimeLeft(initialTimers.resend || 60);
        }
    }, [open, initialTimers]);

    // Timer countdown effect for OTP expiry
    useEffect(() => {
        if (open && timeLeft > 0) {
            const timer = setTimeout(() => {
                setTimeLeft(prevTime => prevTime - 1);
            }, 1000);
            return () => clearTimeout(timer);
        }
    }, [timeLeft, open]);

    // ✅ Timer countdown effect for resend
    useEffect(() => {
        if (open && resendTimeLeft > 0) {
            const timer = setTimeout(() => {
                setResendTimeLeft(prevTime => prevTime - 1);
            }, 1000);
            return () => clearTimeout(timer);
        }
    }, [resendTimeLeft, open]);

    // Reset states when dialog opens
    useEffect(() => {
        if (open) {
            setOtp(['', '', '', '', '', '']);
            setVerificationStatus(null);
            setErrorMessage('');
        }
    }, [open]);

    const handleOtpChange = (index, value) => {
        if (value.length > 1) {
            value = value.slice(-1);
        }

        if (/^[0-9]*$/.test(value)) {
            const newOtp = [...otp];
            newOtp[index] = value;
            setOtp(newOtp);

            if (value && index < 5) {
                inputRefs[index + 1].current.focus();
            }
        }
    };

    const handleKeyDown = (index, e) => {
        if ((e.key === 'Backspace' || e.key === 'Delete') && !otp[index] && index > 0) {
            inputRefs[index - 1].current.focus();
        }

        if (e.key === 'ArrowLeft' && index > 0) {
            inputRefs[index - 1].current.focus();
        }

        if (e.key === 'ArrowRight' && index < 5) {
            inputRefs[index + 1].current.focus();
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
            // Timers will be updated by parent component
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

        if (otpType === 'email') {
            let data = {
                email: contact,
                otp: enteredOtp,
            };

            let config = {
                method: "post",
                maxBodyLength: Infinity,
                url: `${API_URL}/api/otp/validate`,
                headers: {
                    "Content-Type": "application/json",
                },
                data: JSON.stringify(data),
            };

            axios
                .request(config)
                .then((response) => {
                    // ✅ Updated to handle new response structure
                    if (response.data && (response.data.data?.valid === true || response.data === true)) {
                        showNotification('Email verified successfully', 'success');
                        setVerificationStatus('success');
                        setTimeout(() => {
                            onVerify();
                        }, 1000);
                    }
                })
                .catch((error) => {
                    const errorMessage = error?.response?.data || "Invalid OTP";
                    setVerificationStatus('error');
                    setErrorMessage(errorMessage);
                    showNotification(errorMessage, 'error');
                });
        } else {
            let data = {
                phoneNumber: contact,
                otp: enteredOtp,
            };

            let config = {
                method: "post",
                maxBodyLength: Infinity,
                url: `${API_URL}/mobileotpvalidate`,
                headers: {
                    "Content-Type": "application/json",
                },
                data: JSON.stringify(data),
            };

            axios
                .request(config)
                .then((response) => {
                    // ✅ Updated to handle new response structure
                    if (response.data && (response.data.data?.valid === true || response.data === true)) {
                        showNotification('Phone number verified successfully', 'success');
                        setVerificationStatus('success');
                        setTimeout(() => {
                            onVerify();
                        }, 1000);
                    }
                })
                .catch((error) => {
                    const errorMessage = error?.response?.data || "Invalid OTP";
                    setVerificationStatus('error');
                    setErrorMessage(errorMessage);
                    showNotification(errorMessage, 'error');
                });
        }
    };

    const renderTimerOrResend = () => {
        if (resendTimeLeft > 0) {
            return (
                <TimerBox>
                    <Typography variant="body2" color="text.secondary">
                        Resend OTP in {resendTimeLeft}s
                    </Typography>
                    <LinearProgress
                        variant="determinate"
                        value={(resendTimeLeft / (initialTimers?.resend || 60)) * 100}
                        sx={{ width: '100%', mt: 1, height: 4, borderRadius: 2 }}
                    />
                </TimerBox>
            );
        }

        return (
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
        );
    };

    // ✅ Add OTP expiry display
    const renderExpiryTimer = () => {
        if (timeLeft > 0) {
            return (
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
                    OTP expires in: {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                </Typography>
            );
        } else {
            return (
                <Typography variant="caption" color="error" sx={{ display: 'block', mt: 1 }}>
                    OTP expired. Please request a new one.
                </Typography>
            );
        }
    };

    return (
        <>
            <StyledDialog
                open={open}
                onClose={() => verificationStatus !== 'verifying' && onClose()}
                TransitionComponent={Zoom}
                TransitionProps={{ timeout: 250 }}
            >
                <StyledDialogTitle>
                    <IconButton
                        edge="start"
                        color="inherit"
                        onClick={onClose}
                        disabled={verificationStatus === 'verifying'}
                        aria-label="close"
                        size="small"
                    >
                        <ArrowBackIcon />
                    </IconButton>
                    <Typography variant="h6" component="div" sx={{ flexGrow: 1, textAlign: 'center' }}>
                        {otpType === 'email' ? 'Email Verification' : 'Phone Verification'}
                    </Typography>
                    <IconButton
                        edge="end"
                        color="inherit"
                        onClick={onClose}
                        disabled={verificationStatus === 'verifying'}
                        aria-label="close"
                        size="small"
                    >
                        <CloseIcon />
                    </IconButton>
                </StyledDialogTitle>

                <DialogContent sx={{ px: 3, pb: 3, pt: 0 }}>
                    <Fade in={true}>
                        <Box sx={{ textAlign: 'center', mb: 3 }}>
                            <StyledAvatar type={otpType}>
                                {otpType === 'email' ? <EmailIcon fontSize="large" /> : <PhoneIcon fontSize="large" />}
                            </StyledAvatar>

                            <DialogContentText sx={{ mb: 2 }}>
                                Enter the 6-digit code sent to
                                <br />
                                <Typography component="span" fontWeight="bold" color="primary">
                                    {contact}
                                </Typography>
                            </DialogContentText>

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
                                        inputProps={{
                                            maxLength: 1,
                                            inputMode: 'numeric',
                                            autoFocus: index === 0,
                                        }}
                                    />
                                ))}
                            </OtpInputBox>

                            {errorMessage && (
                                <Typography variant="body2" color="error" sx={{ mt: 1 }}>
                                    <ErrorOutlineIcon fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
                                    {errorMessage}
                                </Typography>
                            )}

                            {renderExpiryTimer()}
                            {renderTimerOrResend()}
                        </Box>
                    </Fade>
                </DialogContent>

                <DialogActions sx={{ justifyContent: 'center', pb: 3, px: 3 }}>
                    <GradientButton
                        onClick={handleVerify}
                        fullWidth
                        disabled={
                            otp.join('').length !== 6 ||
                            verificationStatus === 'verifying' ||
                            verificationStatus === 'success' ||
                            timeLeft <= 0
                        }
                        startIcon={
                            verificationStatus === 'verifying' ? <CircularProgress size={20} /> :
                                verificationStatus === 'success' ? <CheckCircleOutlineIcon /> :
                                    null
                        }
                    >
                        {verificationStatus === 'verifying' ? 'Verifying...' :
                            verificationStatus === 'success' ? 'Verified!' : 'Verify'}
                    </GradientButton>
                </DialogActions>

            </StyledDialog>

            <NotificationSnackbar
                open={notification.open}
                message={notification.message}
                severity={notification.severity}
                onClose={hideNotification}
            />
        </>
    );
};

const RegistrationForm = () => {

    const [isSubmitting, setIsSubmitting] = useState(false);
    const { notification, showNotification, hideNotification } = useNotification();

    // OTP verification states (keep existing)
    const [emailOtp, setEmailOtp] = useState('');
    const [phoneOtp, setPhoneOtp] = useState('');
    const [emailOtpSent, setEmailOtpSent] = useState(false);
    const [phoneOtpSent, setPhoneOtpSent] = useState(false);
    const [emailOtpDialog, setEmailOtpDialog] = useState(false);
    const [phoneOtpDialog, setPhoneOtpDialog] = useState(false);

    const [sendingEmailOtp, setSendingEmailOtp] = useState(false);
    const [sendingPhoneOtp, setSendingPhoneOtp] = useState(false);

    // Password visibility state (keep existing)
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [showPasscode, setShowPasscode] = useState(false);

    // Show school details only after verification (keep existing)
    const [showSchoolDetails, setShowSchoolDetails] = useState(false);

    // Add state for confirmation dialog
    const [openChangeContactDialog, setOpenChangeContactDialog] = useState(false);

    const [emailOtpTimers, setEmailOtpTimers] = useState({
        expiry: 0,
        resend: 0
    });

    const [phoneOtpTimers, setPhoneOtpTimers] = useState({
        expiry: 0,
        resend: 0
    });

    const [formData, setFormData] = useState({
        // Admin fields
        adminName: '',
        // adminPasscode: '',
        username: '',
        password: '',
        confirmPassword: '',
        adminEmail: '',
        adminContactNumber: '',
        emailVerified: false,
        phoneVerified: false,

        // School fields
        schoolName: '',
        schoolRegNumber: '',
        schoolType: '',
        schoolLandline: '',
        schoolContactNumber: '',
        schoolBuildingNumber: '',
        schoolStreet: '',
        schoolPincode: '',
        schoolCountry: 'India',
        schoolState: '',
        schoolDistrict: '',
        schoolCityOrMandal: '',

        // Logo
        schoolLogo: null,
        adminProfilePic: null,
    });


    // Error state for form validation (update field names)
    const [errors, setErrors] = useState({
        adminName: '', // was adminFullName
        // adminPasscode: '',
        username: '', // was userName
        password: '',
        confirmPassword: '',
        adminEmail: '', // was email
        adminContactNumber: '', // was contactNumber
        // schoolId: '',
        schoolName: '',
        schoolRegNumber: '', // was schoolRegistrationNumber
        schoolType: '',
        schoolLandline: '',
        schoolContactNumber: '',
        schoolBuildingNumber: '', // was buildingNumber
        schoolStreet: '', // was street
        schoolPincode: '', // was pinCode
        schoolCountry: '',
        schoolState: '',
        schoolDistrict: '', // NEW
        schoolCityOrMandal: '', // was belongingTo
        schoolLogo: '',
        adminProfilePic: '',
    });

    // UPDATED Options for dropdowns
    const schoolTypes = [
        { label: 'Inclusive School', value: 'Inclusive School' },
        { label: 'Special School', value: 'Special School' },
        { label: 'Mainstream School', value: 'Mainstream School' },
        { label: 'Government School', value: 'Government School' },
        { label: 'Private School', value: 'Private School' },
        { label: 'NGO-Run School', value: 'NGO-Run School' },
        { label: 'Rehabilitation Center', value: 'Rehabilitation Center' },
        { label: 'Learning Support Center', value: 'Learning Support Center' }
    ];

    const schoolNames = [
        'ABC School',
        'XYZ High School',
        'City Public School',
        'Global Academy'
    ];

    const cityMandalOptions = [
        'Bangalore',
        'Mysore',
        'Hubli',
        'Mangalore',
        'Belgaum'
    ];

    // UPDATED Indian states
    const stateOptions = [
        'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
        'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
        'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
        'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
        'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
        'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Puducherry'
    ];

    const countryOptions = [
        'India',
    ];

    // Effect to check for verification status changes (keep existing)
    useEffect(() => {
        if (formData.emailVerified && formData.phoneVerified) {
            setShowSchoolDetails(true);
        }
    }, [formData.emailVerified, formData.phoneVerified]);

    // UPDATED Validate a specific field
    // Enhanced validateField function with all validations
    const validateField = (name, value) => {
        let errorMessage = '';

        switch (name) {
            case 'adminName':
                if (!value.trim()) {
                    errorMessage = 'Admin name is required';
                } else if (value.trim().length < 3) {
                    errorMessage = 'Name must be at least 3 characters';
                } else if (!/^[a-zA-Z\s]+$/.test(value)) {
                    errorMessage = 'Name should contain only letters and spaces';
                }
                break;

            // case 'adminPasscode':
            //     if (!value.trim()) {
            //         errorMessage = 'Admin passcode is required';
            //     } else if (value.trim().length < 6) {
            //         errorMessage = 'Passcode must be at least 6 characters';
            //     }
            //     break;

            case 'username':
                if (!value.trim()) {
                    errorMessage = 'Username is required';
                } else if (value.trim().length < 5) {
                    errorMessage = 'Username must be at least 5 characters';
                } else if (!/^[a-zA-Z0-9_]+$/.test(value)) {
                    errorMessage = 'Username: only letters, numbers, and underscores';
                }
                break;

            case 'password':
                if (!value) {
                    errorMessage = 'Password is required';
                } else if (value.length < 8) {
                    errorMessage = 'Password must be at least 8 characters';
                } else if (!/(?=.*[a-z])/.test(value)) {
                    errorMessage = 'Must contain at least one lowercase letter';
                } else if (!/(?=.*[A-Z])/.test(value)) {
                    errorMessage = 'Must contain at least one uppercase letter';
                } else if (!/(?=.*\d)/.test(value)) {
                    errorMessage = 'Must contain at least one number';
                } else if (!/(?=.*[!@#$%^&*])/.test(value)) {
                    errorMessage = 'Must contain at least one special character (!@#$%^&*)';
                }
                break;

            case 'confirmPassword':
                if (!value) {
                    errorMessage = 'Please confirm your password';
                } else if (value !== formData.password) {
                    errorMessage = 'Passwords do not match';
                }
                break;

            case 'adminEmail':
                if (!value.trim()) {
                    errorMessage = 'Email is required';
                } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
                    errorMessage = 'Invalid email address';
                }
                break;

            case 'adminContactNumber':
                if (!value.trim()) {
                    errorMessage = 'Contact number is required';
                } else if (!/^\d{10}$/.test(value.replace(/\D/g, ''))) {
                    errorMessage = 'Contact number must be 10 digits';
                }
                break;

            // case 'schoolId':
            //     if (!value.trim()) {
            //         errorMessage = 'School ID is required';
            //     } else if (value.trim().length < 3) {
            //         errorMessage = 'School ID must be at least 3 characters';
            //     } else if (!/^[a-zA-Z0-9-_]+$/.test(value)) {
            //         errorMessage = 'School ID: only letters, numbers, hyphens, underscores';
            //     }
            //     break;

            case 'schoolName':
                if (!value.trim()) {
                    errorMessage = 'School name is required';
                } else if (value.trim().length < 3) {
                    errorMessage = 'School name must be at least 3 characters';
                }
                break;

            case 'schoolRegNumber':
                if (!value.trim()) {
                    errorMessage = 'School registration number is required';
                } else if (value.trim().length < 5) {
                    errorMessage = 'Registration number must be at least 5 characters';
                } else if (!/^[a-zA-Z0-9-/]+$/.test(value)) {
                    errorMessage = 'Registration number: only letters, numbers, hyphens, slashes';
                }
                break;

            case 'schoolType':
                if (!value || value === '') {
                    errorMessage = 'School type is required';
                }
                break;

            case 'schoolLandline':
                if (!value.trim()) {
                    errorMessage = 'School landline is required';
                } else if (!/^[0-9-]+$/.test(value)) {
                    errorMessage = 'Invalid landline format';
                } else if (value.replace(/\D/g, '').length < 8) {
                    errorMessage = 'Landline must be at least 8 digits';
                }
                break;

            case 'schoolContactNumber':
                if (!value.trim()) {
                    errorMessage = 'School contact number is required';
                } else if (!/^\d{10}$/.test(value.replace(/\D/g, ''))) {
                    errorMessage = 'Contact number must be 10 digits';
                }
                break;

            case 'schoolBuildingNumber':
                if (!value.trim()) {
                    errorMessage = 'Building number is required';
                }
                break;

            case 'schoolStreet':
                if (!value.trim()) {
                    errorMessage = 'Street is required';
                } else if (value.trim().length < 3) {
                    errorMessage = 'Street must be at least 3 characters';
                }
                break;

            case 'schoolPincode':
                if (!value.trim()) {
                    errorMessage = 'PIN code is required';
                } else if (!/^\d{6}$/.test(value)) {
                    errorMessage = 'PIN code must be 6 digits';
                }
                break;

            case 'schoolCountry':
                if (!value || value === '') {
                    errorMessage = 'Country is required';
                }
                break;

            case 'schoolState':
                if (!value || value === '') {
                    errorMessage = 'State is required';
                }
                break;

            case 'schoolDistrict':
                if (!value.trim()) {
                    errorMessage = 'District is required';
                }
                break;

            case 'schoolCityOrMandal':
                if (!value.trim()) {
                    errorMessage = 'City or Mandal is required';
                }
                break;

            case 'schoolLogo':
                if (!value && !formData.schoolLogo) {
                    errorMessage = 'School logo is required';
                }
                break;

            default:
                break;
        }

        return errorMessage;
    };

    const handleInputChange = (event) => {

        const { name, value } = event.target;

        setFormData(prev => ({ ...prev, [name]: value }));

        // Validate the current field
        const errorMessage = validateField(name, value);

        // Cross-field validation
        if (name === 'password') {
            // Re-validate confirm password against NEW password
            if (formData.confirmPassword) {
                const confirmError = formData.confirmPassword !== value ? 'Passwords do not match' : '';
                setErrors(prev => ({ ...prev, [name]: errorMessage, confirmPassword: confirmError }));
            } else {
                setErrors(prev => ({ ...prev, [name]: errorMessage }));
            }
        } else if (name === 'confirmPassword') {
            // Validate confirm password against existing password
            const confirmError = value !== formData.password ? 'Passwords do not match' : '';
            setErrors(prev => ({ ...prev, confirmPassword: confirmError }));
        } else {
            setErrors(prev => ({ ...prev, [name]: errorMessage }));
        }

        // Trigger uniqueness checks
        if (!errorMessage) {
            if (name === 'username') debouncedCheckUsername(value);
            else if (name === 'adminEmail') debouncedCheckEmail(value);
            else if (name === 'adminContactNumber') debouncedCheckContact(value);
            else if (name === 'schoolRegNumber') debouncedCheckRegNumber(value);
        }
    };

    // Handle complex input changes with validation (keep existing)
    const handleAutocompleteChange = (name, value) => {
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        const errorMessage = validateField(name, value);
        setErrors(prev => ({
            ...prev,
            [name]: errorMessage
        }));
    };

    // Handle password visibility (keep existing)
    const handleClickShowPassword = () => setShowPassword(prev => !prev);
    const handleClickShowConfirmPassword = () => setShowConfirmPassword(prev => !prev);
    const handleClickShowPasscode = () => setShowPasscode(prev => !prev);

    // Keep all your existing OTP handling functions...
    const handleSendEmailOtp = async () => {
        if (!formData.adminEmail || errors.adminEmail) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }

        setSendingEmailOtp(true);

        try {
            const response = await axios.post(`${API_URL}/api/otp/generate`, {
                email: formData.adminEmail
            });

            // ✅ Updated to handle new response structure
            if (response.data && response.data.data) {
                const { expirySeconds, resendSeconds } = response.data.data;

                setEmailOtpSent(true);
                setEmailOtpDialog(true);

                // Store timer values for the dialog
                setEmailOtpTimers({
                    expiry: expirySeconds,
                    resend: resendSeconds
                });

                showNotification(response.data.message || 'OTP sent to your email', 'success');
            }
        } catch (error) {
            // ✅ Handle both alreadySent and regular errors
            const errorData = error.response?.data;

            if (errorData && errorData.alreadySent) {
                // OTP already sent case
                setEmailOtpSent(true);
                setEmailOtpDialog(true);

                setEmailOtpTimers({
                    expiry: errorData.expirySeconds || 0,
                    resend: errorData.resendSeconds || 0
                });

                showNotification(errorData.message || 'OTP already sent. Please check your email.', 'warning');
            } else {
                // Other errors
                showNotification(errorData || 'Failed to send OTP', 'error');
            }
        } finally {
            setSendingEmailOtp(false);
        }
    };

    const handleSendPhoneOtp = async () => {
        if (!formData.adminContactNumber || errors.adminContactNumber) {
            showNotification('Please enter a valid phone number', 'error');
            return;
        }

        setSendingPhoneOtp(true);

        try {
            const response = await axios.post(`${API_URL}/sendmobileotp`, {
                phoneNumber: formData.adminContactNumber
            });

            // ✅ Updated to handle new response structure
            if (response.data && response.data.data) {
                const { expirySeconds, resendSeconds } = response.data.data;

                setPhoneOtpSent(true);
                setPhoneOtpDialog(true);

                // Store timer values for the dialog
                setPhoneOtpTimers({
                    expiry: expirySeconds,
                    resend: resendSeconds
                });

                showNotification(response.data.message || 'OTP sent to your phone', 'success');
            }
        } catch (error) {
            // ✅ Handle both alreadySent and regular errors
            const errorData = error.response?.data;

            if (errorData && errorData.alreadySent) {
                // OTP already sent case
                setPhoneOtpSent(true);
                setPhoneOtpDialog(true);

                setPhoneOtpTimers({
                    expiry: errorData.expirySeconds || 0,
                    resend: errorData.resendSeconds || 0
                });

                showNotification(errorData.message || 'OTP already sent. Please check your phone.', 'warning');
            } else {
                // Other errors
                showNotification(errorData || 'Failed to send OTP', 'error');
            }
        } finally {
            setSendingPhoneOtp(false);
        }
    };

    const verifyEmailOtp = () => {
        setFormData(prev => ({
            ...prev,
            emailVerified: true
        }));
        setEmailOtpDialog(false);
    };

    const verifyPhoneOtp = () => {
        setFormData(prev => ({
            ...prev,
            phoneVerified: true
        }));
        setPhoneOtpDialog(false);
    };

    const resendEmailOtp = () => {
        return new Promise((resolve, reject) => {
            let data = {
                email: formData.adminEmail,
            };

            let config = {
                method: "post",
                maxBodyLength: Infinity,
                url: `${API_URL}/api/otp/generate`,
                headers: {
                    "Content-Type": "application/json",
                },
                data: JSON.stringify(data),
            };

            axios
                .request(config)
                .then((response) => {
                    // ✅ Handle new response structure
                    if (response.data && response.data.data) {
                        const { expirySeconds, resendSeconds } = response.data.data;

                        setEmailOtpTimers({
                            expiry: expirySeconds,
                            resend: resendSeconds
                        });

                        showNotification(response.data.message || 'OTP resent successfully', 'info');
                        resolve();
                    }
                })
                .catch((error) => {
                    const errorData = error?.response?.data;

                    if (errorData && errorData.alreadySent) {
                        // Update timers even on "already sent" error
                        setEmailOtpTimers({
                            expiry: errorData.expirySeconds || 0,
                            resend: errorData.resendSeconds || 0
                        });
                        showNotification(errorData.message, 'warning');
                        reject(error);
                    } else {
                        const errorMessage = errorData || "Failed to resend OTP";
                        showNotification(errorMessage, 'error');
                        reject(error);
                    }
                });
        });
    };

    const resendPhoneOtp = () => {
        return new Promise((resolve, reject) => {
            let data = {
                phoneNumber: formData.adminContactNumber,
            };

            let config = {
                method: "post",
                maxBodyLength: Infinity,
                url: `${API_URL}/sendmobileotp`,
                headers: {
                    "Content-Type": "application/json",
                },
                data: JSON.stringify(data),
            };

            axios
                .request(config)
                .then((response) => {
                    // ✅ Handle new response structure
                    if (response.data && response.data.data) {
                        const { expirySeconds, resendSeconds } = response.data.data;

                        setPhoneOtpTimers({
                            expiry: expirySeconds,
                            resend: resendSeconds
                        });

                        showNotification(response.data.message || 'OTP resent successfully', 'info');
                        resolve();
                    }
                })
                .catch((error) => {
                    const errorData = error?.response?.data;

                    if (errorData && errorData.alreadySent) {
                        // Update timers even on "already sent" error
                        setPhoneOtpTimers({
                            expiry: errorData.expirySeconds || 0,
                            resend: errorData.resendSeconds || 0
                        });
                        showNotification(errorData.message, 'warning');
                        reject(error);
                    } else {
                        const errorMessage = errorData || "Failed to resend OTP";
                        showNotification(errorMessage, 'error');
                        reject(error);
                    }
                });
        });
    };

    const validateForm = () => {
        const newErrors = {};
        let isValid = true;

        // Validate Admin Name
        if (!formData.adminName?.trim()) {
            newErrors.adminName = 'Admin name is required';
            isValid = false;
        } else if (formData.adminName.trim().length < 3) {
            newErrors.adminName = 'Name must be at least 3 characters';
            isValid = false;
        }

        // Validate Admin Passcode
        // if (!formData.adminPasscode?.trim()) {
        //     newErrors.adminPasscode = 'Admin passcode is required';
        //     isValid = false;
        // } else if (formData.adminPasscode.trim().length < 6) {
        //     newErrors.adminPasscode = 'Passcode must be at least 6 characters';
        //     isValid = false;
        // }

        // Validate Username
        if (!formData.username?.trim()) {
            newErrors.username = 'Username is required';
            isValid = false;
        } else if (formData.username.trim().length < 5) {
            newErrors.username = 'Username must be at least 5 characters';
            isValid = false;
        }

        // Validate Password
        if (!formData.password) {
            newErrors.password = 'Password is required';
            isValid = false;
        } else if (formData.password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters';
            isValid = false;
        }

        // Validate Confirm Password
        if (!formData.confirmPassword) {
            newErrors.confirmPassword = 'Please confirm your password';
            isValid = false;
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
            isValid = false;
        }

        // Validate Email
        if (!formData.adminEmail?.trim()) {
            newErrors.adminEmail = 'Email is required';
            isValid = false;
        } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.adminEmail)) {
            newErrors.adminEmail = 'Invalid email address';
            isValid = false;
        } else if (!formData.emailVerified) {
            newErrors.adminEmail = 'Email must be verified';
            isValid = false;
        }

        // Validate Contact Number
        if (!formData.adminContactNumber?.trim()) {
            newErrors.adminContactNumber = 'Contact number is required';
            isValid = false;
        } else if (!/^\d{10}$/.test(formData.adminContactNumber.replace(/\s/g, ''))) {
            newErrors.adminContactNumber = 'Contact number must be 10 digits';
            isValid = false;
        } else if (!formData.phoneVerified) {
            newErrors.adminContactNumber = 'Contact number must be verified';
            isValid = false;
        }

        // Validate School Name
        if (!formData.schoolName?.trim()) {
            newErrors.schoolName = 'School name is required';
            isValid = false;
        } else if (formData.schoolName.trim().length < 3) {
            newErrors.schoolName = 'School name must be at least 3 characters';
            isValid = false;
        }

        // Validate School Registration Number
        if (!formData.schoolRegNumber?.trim()) {
            newErrors.schoolRegNumber = 'School registration number is required';
            isValid = false;
        } else if (formData.schoolRegNumber.trim().length < 5) {
            newErrors.schoolRegNumber = 'Registration number must be at least 5 characters';
            isValid = false;
        }

        // Validate School Type
        if (!formData.schoolType) {
            newErrors.schoolType = 'School type is required';
            isValid = false;
        }

        // Validate School Landline
        if (!formData.schoolLandline?.trim()) {
            newErrors.schoolLandline = 'School landline is required';
            isValid = false;
        } else if (!/^[0-9\-\s]+$/.test(formData.schoolLandline)) {
            newErrors.schoolLandline = 'Invalid landline format';
            isValid = false;
        } else if (formData.schoolLandline.replace(/[\s\-]/g, '').length < 8) {
            newErrors.schoolLandline = 'Landline must be at least 8 digits';
            isValid = false;
        }

        // Validate School Contact Number
        if (!formData.schoolContactNumber?.trim()) {
            newErrors.schoolContactNumber = 'School contact number is required';
            isValid = false;
        } else if (!/^\d{10}$/.test(formData.schoolContactNumber.replace(/\s/g, ''))) {
            newErrors.schoolContactNumber = 'Contact number must be 10 digits';
            isValid = false;
        }

        // Validate Building Number
        if (!formData.schoolBuildingNumber?.trim()) {
            newErrors.schoolBuildingNumber = 'Building number is required';
            isValid = false;
        }

        // Validate Street
        if (!formData.schoolStreet?.trim()) {
            newErrors.schoolStreet = 'Street is required';
            isValid = false;
        } else if (formData.schoolStreet.trim().length < 3) {
            newErrors.schoolStreet = 'Street must be at least 3 characters';
            isValid = false;
        }

        // Validate PIN Code
        if (!formData.schoolPincode?.trim()) {
            newErrors.schoolPincode = 'PIN code is required';
            isValid = false;
        } else if (!/^\d{6}$/.test(formData.schoolPincode)) {
            newErrors.schoolPincode = 'PIN code must be 6 digits';
            isValid = false;
        }

        // Validate Country
        if (!formData.schoolCountry) {
            newErrors.schoolCountry = 'Country is required';
            isValid = false;
        }

        // Validate State
        if (!formData.schoolState) {
            newErrors.schoolState = 'State is required';
            isValid = false;
        }

        // Validate District
        if (!formData.schoolDistrict?.trim()) {
            newErrors.schoolDistrict = 'District is required';
            isValid = false;
        }

        // Validate City/Mandal
        if (!formData.schoolCityOrMandal?.trim()) {
            newErrors.schoolCityOrMandal = 'City or Mandal is required';
            isValid = false;
        }

        // Validate School Logo
        // if (!formData.schoolLogo) {
        //     newErrors.schoolLogo = 'School logo is required';
        //     isValid = false;
        // }

        // Check if any uniqueness validation is in progress
        if (
            checkingUnique.username ||
            checkingUnique.adminEmail ||
            checkingUnique.adminContactNumber ||
            checkingUnique.schoolRegNumber
        ) {
            showNotification('Please wait for validation to complete', 'warning');
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    const resetForm = () => {

        setFormData({
            // Admin fields
            adminName: '',
            // adminPasscode: '',
            username: '',
            password: '',
            confirmPassword: '',
            adminEmail: '',
            adminContactNumber: '',
            emailVerified: false,
            phoneVerified: false,

            // School fields
            schoolName: '',
            schoolRegNumber: '',
            schoolType: '',
            schoolLandline: '',
            schoolContactNumber: '',
            schoolBuildingNumber: '',
            schoolStreet: '',
            schoolPincode: '',
            schoolCountry: 'India',
            schoolState: '',
            schoolDistrict: '',
            schoolCityOrMandal: '',

            // Files
            schoolLogo: null,
            adminProfilePic: null,
        });

        setErrors({});
        setEmailOtpSent(false);
        setPhoneOtpSent(false);
        setShowSchoolDetails(false);

        // Reset file inputs
        const logoInput = document.getElementById('school-logo-input');
        const profileInput = document.getElementById('admin-profile-pic-input');
        if (logoInput) logoInput.value = '';
        if (profileInput) profileInput.value = '';

        
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        // Validate form and show all errors
        if (!validateForm()) {
            showNotification('Please fill all required fields correctly', 'error');
            // Scroll to first error field
            const firstErrorField = document.querySelector('.Mui-error');
            if (firstErrorField) {
                firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return; // Stop submission
        }

        setIsSubmitting(true);

        try {
            // Create FormData for multipart/form-data
            const apiData = new FormData();

            // Map form fields to API fields
            apiData.append('adminName', formData.adminName);
            // apiData.append('adminPasscode', formData.adminPasscode);
            apiData.append('username', formData.username);
            apiData.append('password', formData.password);
            apiData.append('adminEmail', formData.adminEmail);
            apiData.append('adminContactNumber', formData.adminContactNumber);

            // School details
            apiData.append('schoolName', formData.schoolName);
            apiData.append('schoolRegNumber', formData.schoolRegNumber);
            apiData.append('schoolType', formData.schoolType);
            apiData.append('schoolLandline', formData.schoolLandline);
            apiData.append('schoolContactNumber', formData.schoolContactNumber);

            // School address
            apiData.append('schoolBuildingNumber', formData.schoolBuildingNumber);
            apiData.append('schoolStreet', formData.schoolStreet);
            apiData.append('schoolPincode', formData.schoolPincode);
            apiData.append('schoolCountry', formData.schoolCountry);
            apiData.append('schoolState', formData.schoolState);
            apiData.append('schoolDistrict', formData.schoolDistrict);
            apiData.append('schoolCityOrMandal', formData.schoolCityOrMandal);

            // Add admin profile picture (optional)
            if (formData.adminProfilePic) {
                apiData.append('adminProfilePic', formData.adminProfilePic);
            }

            // Add logo file (required)
            if (formData.schoolLogo) {
                apiData.append('schoolLogo', formData.schoolLogo);
            }

            // API call using axios
            const response = await axios.post(
                `${API_URL}/api/school-registration/register`,
                apiData,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                }
            );

            if (response.status === 200 || response.status === 201) {
                showNotification('School registered successfully!', 'success');

                // Optional: Reset form after 2 seconds
                setTimeout(() => {
                    // Reset form or redirect
                    // window.location.href = '/dashboard'; // OR
                    resetForm(); // if you have a reset function
                }, 2000);
            }

        } catch (error) {
            console.error('Registration error:', error);

            // Handle different error scenarios
            if (error.response) {
                // Server responded with error
                const errorMessage = error.response.data?.message ||
                    error.response.data?.error ||
                    'Registration failed. Please try again.';
                showNotification(errorMessage, 'error');

                // Handle specific field errors from backend
                if (error.response.data?.errors) {
                    const backendErrors = {};
                    Object.keys(error.response.data.errors).forEach(key => {
                        backendErrors[key] = error.response.data.errors[key];
                    });
                    setErrors(prev => ({ ...prev, ...backendErrors }));
                }
            } else if (error.request) {
                // Request made but no response
                showNotification('Network error. Please check your connection.', 'error');
            } else {
                // Something else happened
                showNotification('An unexpected error occurred. Please try again.', 'error');
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    // Common TextField styling (keep existing)
    const textFieldStyle = {
        '& .MuiOutlinedInput-root': {
            borderRadius: '12px',
            paddingRight: '8px',
        },
        '& .MuiInputAdornment-root': {
            marginRight: '4px',
        },
    };

    // Keep all your existing file handling functions...
    const handleFileUpload = (e) => {
        const file = e.target.files?.[0];
        handleFile(file);
    };

    const handleFileRemove = () => {
        setFormData((prev) => ({
            ...prev,
            schoolLogo: null
        }));

        // ✅ Reset BOTH file inputs
        const fileInput1 = document.getElementById('school-logo-input');
        const fileInput2 = document.getElementById('school-logo-button-input');

        if (fileInput1) {
            fileInput1.value = '';
        }
        if (fileInput2) {
            fileInput2.value = '';
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        const file = e.dataTransfer.files?.[0];
        handleFile(file);
    };

    const handleFile = (file) => {
        if (file) {
            if (file.size > 15 * 1024 * 1024) { // Changed to 15MB as per API
                setErrors((prev) => ({ ...prev, schoolLogo: 'File size must be less than 15MB' }));
                setFormData((prev) => ({ ...prev, schoolLogo: null }));
            } else {
                setFormData((prev) => ({ ...prev, schoolLogo: file }));
                setErrors((prev) => ({ ...prev, schoolLogo: '' }));
            }
        }
    };

    const handleProfilePicUpload = (e) => {
        const file = e.target.files?.[0];
        handleProfilePicFile(file);
    };

    const handleProfilePicRemove = () => {
        setFormData((prev) => ({
            ...prev,
            adminProfilePic: null
        }));

        // ✅ IMPORTANT: Reset the file input value to allow re-upload
        const fileInput = document.getElementById('admin-profile-pic-input');
        if (fileInput) {
            fileInput.value = '';
        }
    };

    const handleProfilePicFile = (file) => {
        if (file) {
            // File size validation (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                setErrors((prev) => ({ ...prev, adminProfilePic: 'Profile picture must be less than 5MB' }));
                setFormData((prev) => ({ ...prev, adminProfilePic: null }));
            } else {
                // File type validation
                const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
                if (!allowedTypes.includes(file.type)) {
                    setErrors((prev) => ({ ...prev, adminProfilePic: 'Only JPG, JPEG, and PNG files are allowed' }));
                    setFormData((prev) => ({ ...prev, adminProfilePic: null }));
                } else {
                    setFormData((prev) => ({ ...prev, adminProfilePic: file }));
                    setErrors((prev) => ({ ...prev, adminProfilePic: '' }));
                }
            }
        }
    };

    const handleVerification = (otp) => {
        console.log('Verified with OTP:', otp);
    };

    const handleChangeContactDetails = () => {
        setOpenChangeContactDialog(true);
    };

    // Actual reset handler
    const confirmChangeContactDetails = () => {
        // Reset email and phone fields
        setFormData(prev => ({
            ...prev,
            adminEmail: '',
            adminContactNumber: '',
            emailVerified: false,
            phoneVerified: false,
        }));

        // Clear email and phone errors
        setErrors(prev => ({
            ...prev,
            adminEmail: '',
            adminContactNumber: '',
        }));

        // Close school details section
        setShowSchoolDetails(false);

        // Close dialog
        setOpenChangeContactDialog(false);

        // Show notification
        showNotification('Contact details cleared. Please re-enter and verify.', 'info');
    };

    // Add state for tracking uniqueness checks
    const [checkingUnique, setCheckingUnique] = useState({
        // schoolId: false,
        schoolRegNumber: false,
        username: false,
        adminEmail: false,
        adminContactNumber: false, //  ADD THIS
    });

    // Debounce function to avoid too many API calls
    const debounce = (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    };

    // Check if School ID is unique
    // const checkSchoolIdUnique = async (schoolId) => {
    //     if (!schoolId || schoolId.length < 3) return;

    //     setCheckingUnique(prev => ({ ...prev, schoolId: true }));

    //     try {
    //         const response = await axios.get(
    //             `${API_URL}/api/school-registration/validate/school-id/${encodeURIComponent(schoolId)}`
    //         );

    //         if (response.data === true) {
    //             setErrors(prev => ({
    //                 ...prev,
    //                 schoolId: 'School ID already exists. Please use a unique ID.'
    //             }));
    //         } else {
    //             setErrors(prev => ({
    //                 ...prev,
    //                 schoolId: ''
    //             }));
    //         }
    //     } catch (error) {
    //         console.error('Error checking school ID:', error);
    //     } finally {
    //         setCheckingUnique(prev => ({ ...prev, schoolId: false }));
    //     }
    // };

    // Check if School Registration Number is unique
    const checkSchoolRegNumberUnique = async (regNumber) => {
        if (!regNumber || regNumber.length < 5) return;

        setCheckingUnique(prev => ({ ...prev, schoolRegNumber: true }));

        try {
            const response = await axios.get(
                `${API_URL}/api/school-registration/validate/school-reg-number/${encodeURIComponent(regNumber)}`
            );

            if (response.data === true) {
                setErrors(prev => ({
                    ...prev,
                    schoolRegNumber: 'Registration number already exists. Please use a unique number.'
                }));
            } else {
                setErrors(prev => ({
                    ...prev,
                    schoolRegNumber: ''
                }));
            }
        } catch (error) {
            console.error('Error checking registration number:', error);
        } finally {
            setCheckingUnique(prev => ({ ...prev, schoolRegNumber: false }));
        }
    };

    // Check if Username is unique
    const checkUsernameUnique = async (username) => {
        if (!username || username.length < 5) return;

        setCheckingUnique(prev => ({ ...prev, username: true }));

        try {
            const response = await axios.get(
                `${API_URL}/api/school-registration/validate/username/${encodeURIComponent(username)}`
            );

            if (response.data === true) {
                setErrors(prev => ({
                    ...prev,
                    username: 'Username already taken. Please choose a different username.'
                }));
            } else {
                setErrors(prev => ({
                    ...prev,
                    username: ''
                }));
            }
        } catch (error) {
            console.error('Error checking username:', error);
        } finally {
            setCheckingUnique(prev => ({ ...prev, username: false }));
        }
    };

    // Check if Email is unique
    const checkEmailUnique = async (email) => {
        if (!email || !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)) return;

        setCheckingUnique(prev => ({ ...prev, adminEmail: true }));

        try {
            const response = await axios.get(
                `${API_URL}/api/school-registration/validate/email/${encodeURIComponent(email)}`
            );

            if (response.data === true) {
                setErrors(prev => ({
                    ...prev,
                    adminEmail: 'Email already registered. Please use a different email.'
                }));
            } else {
                setErrors(prev => ({
                    ...prev,
                    adminEmail: ''
                }));
            }
        } catch (error) {
            console.error('Error checking email:', error);
        } finally {
            setCheckingUnique(prev => ({ ...prev, adminEmail: false }));
        }
    };

    // ✅ CORRECTED: Check if Contact Number is unique (School Registration)
    const checkContactUnique = async (contactNumber) => {
        if (!contactNumber || !/^\d{10}$/.test(contactNumber.replace(/\D/g, ''))) return;

        setCheckingUnique(prev => ({ ...prev, adminContactNumber: true }));

        try {
            const response = await axios.get(
                `${API_URL}/api/school-registration/validate/contact/${encodeURIComponent(contactNumber)}`
            );

            console.log('Contact validation response:', response.data); // Debug log

            // ✅ SCHOOL REGISTRATION API returns true/false directly (NOT wrapped in data object)
            const exists = response.data === true;

            if (exists) {
                setErrors(prev => ({
                    ...prev,
                    adminContactNumber: 'Contact number already registered. Please use a different number.'
                }));
            } else {
                setErrors(prev => ({
                    ...prev,
                    adminContactNumber: ''
                }));
            }
        } catch (error) {
            console.error('Error checking contact number:', error);
        } finally {
            setCheckingUnique(prev => ({ ...prev, adminContactNumber: false }));
        }
    };

    // Create debounced versions
    // const debouncedCheckSchoolId = debounce(checkSchoolIdUnique, 800);
    const debouncedCheckRegNumber = debounce(checkSchoolRegNumberUnique, 800);
    const debouncedCheckUsername = debounce(checkUsernameUnique, 800);
    const debouncedCheckEmail = debounce(checkEmailUnique, 800);
    const debouncedCheckContact = debounce(checkContactUnique, 800);

    return (
        <>
            <LoginCard>
                <Typography
                    textAlign="center"
                    variant="h4"
                    fontWeight="bold"
                    gutterBottom
                    sx={{
                        background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        letterSpacing: 1,
                    }}
                >
                    School Registration
                </Typography>

                <Box component="form" noValidate autoComplete="off" onSubmit={handleSubmit}>
                    <Grid container spacing={2}>
                        {/* Section Header - Administrator Details */}
                        <Grid size={{ xs: 12 }}>
                            <Box sx={{ display: "flex", alignItems: "center" }}>
                                <Typography
                                    variant="inherit"
                                    sx={{
                                        background: "linear-gradient(135deg, #f06d24, #d43a82)",
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                        fontStyle: "oblique",
                                        fontWeight: "bold",
                                        whiteSpace: "nowrap",
                                        letterSpacing: 0,
                                    }}
                                >
                                    School Administrator Details
                                </Typography>
                                <Divider
                                    sx={{
                                        flexGrow: 1,
                                        ml: 1,
                                        borderBottom: "1px dashed grey"
                                    }}
                                />
                            </Box>
                        </Grid>

                        {/* UPDATED Admin Name (was Admin Full Name) */}
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <TextField
                                size='small'
                                fullWidth
                                label="School Admin Name"
                                variant="outlined"
                                name="adminName"
                                value={formData.adminName}
                                onChange={handleInputChange}
                                error={!!errors.adminName}
                                helperText={errors.adminName}
                                sx={textFieldStyle}
                                required
                            />
                        </Grid>

                        {/* Admin Passcode (unchanged) */}
                        {/* <Grid size={{ xs: 12, sm: 6 }}>
                            <TextField
                                size='small'
                                fullWidth
                                label="School Admin Passcode"
                                variant="outlined"
                                name="adminPasscode"
                                type={showPasscode ? 'text' : 'password'}
                                value={formData.adminPasscode}
                                onChange={handleInputChange}
                                error={!!errors.adminPasscode}
                                helperText={errors.adminPasscode}
                                required
                                InputProps={{
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton
                                                aria-label="toggle passcode visibility"
                                                onClick={handleClickShowPasscode}
                                                edge="end"
                                            >
                                                {showPasscode ? <VisibilityIcon /> : <VisibilityOffIcon />}
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                }}
                                sx={textFieldStyle}
                            />
                        </Grid> */}

                        {/* Username with loading indicator */}
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <TextField
                                size='small'
                                fullWidth
                                label="Username"
                                variant="outlined"
                                name="username"
                                value={formData.username}
                                onChange={handleInputChange}
                                error={!!errors.username}
                                helperText={errors.username}
                                required
                                InputProps={{
                                    endAdornment: checkingUnique.username && (
                                        <InputAdornment position="end">
                                            <CircularProgress size={20} />
                                        </InputAdornment>
                                    ),
                                }}
                                sx={textFieldStyle}
                            />
                        </Grid>

                        {/* Password (unchanged) */}
                        <Grid size={{ xs: 12, sm: 6 }}>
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
                                            <IconButton
                                                aria-label="toggle password visibility"
                                                onClick={handleClickShowPassword}
                                                edge="end"
                                            >
                                                {showPassword ? <VisibilityIcon /> : <VisibilityOffIcon />}
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                }}
                                sx={textFieldStyle}
                            />
                        </Grid>

                        {/* Confirm Password (unchanged) */}
                        <Grid size={{ xs: 12, sm: 6 }}>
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
                                            <IconButton
                                                aria-label="toggle confirm password visibility"
                                                onClick={handleClickShowConfirmPassword}
                                                edge="end"
                                            >
                                                {showConfirmPassword ? <VisibilityIcon /> : <VisibilityOffIcon />}
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                }}
                                sx={textFieldStyle}
                            />
                        </Grid>

                        {/* Email with loading indicator */}
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <TextField
                                size='small'
                                fullWidth
                                label="Email"
                                variant="outlined"
                                name="adminEmail"
                                value={formData.adminEmail}
                                onChange={handleInputChange}
                                error={!!errors.adminEmail}
                                helperText={errors.adminEmail}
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
                                            {checkingUnique.adminEmail ? (
                                                <CircularProgress size={20} />
                                            ) : formData.emailVerified ? (
                                                <Check className='check-icon' sx={{ color: 'green' }} />
                                            ) : (
                                                <Button
                                                    variant="contained"
                                                    color="primary"
                                                    size="small"
                                                    onClick={handleSendEmailOtp}
                                                    disabled={!formData.adminEmail || !!errors.adminEmail || sendingEmailOtp}
                                                    sx={{ borderRadius: '20px', minWidth: '80px' }}
                                                >
                                                    {sendingEmailOtp ? (
                                                        <CircularProgress size={20} color="inherit" />
                                                    ) : (
                                                        'Verify'
                                                    )}
                                                </Button>
                                            )}
                                        </InputAdornment>
                                    ),
                                }}
                            />
                        </Grid>

                        {/* UPDATED Contact Number (name changed to adminContactNumber) */}
                        <Grid size={{ xs: 12, sm: 6 }}>
                            {/* <TextField
                                size='small'
                                fullWidth
                                label="Contact Number"
                                variant="outlined"
                                name="adminContactNumber"
                                value={formData.adminContactNumber}
                                onChange={handleInputChange}
                                error={!!errors.adminContactNumber}
                                helperText={errors.adminContactNumber}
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
                                            {checkingUnique.adminContactNumber ? (
                                                <CircularProgress size={20} />
                                            ) : formData.phoneVerified ? (
                                                <Check className='check-icon' sx={{ color: 'green' }} />
                                            ) : (
                                                <Button
                                                    variant="contained"
                                                    color="primary"
                                                    size="small"
                                                    onClick={handleSendPhoneOtp}
                                                    disabled={!formData.adminContactNumber || !!errors.adminContactNumber || sendingPhoneOtp}
                                                    sx={{ borderRadius: '20px', minWidth: '80px' }}
                                                >
                                                    {sendingPhoneOtp ? (
                                                        <CircularProgress size={20} color="inherit" />
                                                    ) : (
                                                        'Verify'
                                                    )}
                                                </Button>
                                            )}
                                        </InputAdornment>
                                    ),
                                }}
                            /> */}
                            <TextField
                                size='small'
                                fullWidth
                                label="Contact Number"
                                variant="outlined"
                                name="adminContactNumber"
                                value={formData.adminContactNumber}
                                onChange={handleInputChange}
                                error={!!errors.adminContactNumber}
                                helperText={errors.adminContactNumber}
                                required
                                disabled={formData.phoneVerified}
                                inputProps={{
                                    maxLength: 10,
                                    inputMode: 'numeric',
                                    pattern: '[0-9]*'
                                }}
                                onInput={(e) => {
                                    // Allow only numbers
                                    e.target.value = e.target.value.replace(/[^0-9]/g, '');
                                }}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <PhoneIcon fontSize="small" />
                                        </InputAdornment>
                                    ),
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            {checkingUnique.adminContactNumber ? (
                                                <CircularProgress size={20} />
                                            ) : formData.phoneVerified ? (
                                                <Check className="check-icon" sx={{ color: 'green' }} />
                                            ) : (
                                                <Button
                                                    variant="contained"
                                                    color="primary"
                                                    size="small"
                                                    onClick={handleSendPhoneOtp}
                                                    disabled={
                                                        !formData.adminContactNumber ||
                                                        !!errors.adminContactNumber ||
                                                        sendingPhoneOtp
                                                    }
                                                    sx={{ borderRadius: '20px', minWidth: '80px' }}
                                                >
                                                    {sendingPhoneOtp ? (
                                                        <CircularProgress size={20} color="inherit" />
                                                    ) : (
                                                        'Verify'
                                                    )}
                                                </Button>
                                            )}
                                        </InputAdornment>
                                    ),
                                }}
                                sx={textFieldStyle}
                            />
                        </Grid>

                        {/* Change Contact Details Link */}
                        {(formData.emailVerified || formData.phoneVerified) && (
                            <Grid size={{ xs: 12 }}>
                                <Box sx={{
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    mt: 1,
                                    mb: 1
                                }}>
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            color: 'primary.main',
                                            cursor: 'pointer',
                                            textDecoration: 'underline',
                                            fontWeight: 500,
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 0.5,
                                            '&:hover': {
                                                color: 'secondary.main',
                                            },
                                        }}
                                        onClick={handleChangeContactDetails}
                                    >
                                        <RefreshIcon fontSize="small" />
                                        Change Contact Details
                                    </Typography>
                                </Box>
                            </Grid>
                        )}

                        <EnhancedOtpDialog
                            open={emailOtpDialog}
                            onClose={() => setEmailOtpDialog(false)}
                            otpType="email"
                            contact={formData.adminEmail}
                            onVerify={verifyEmailOtp}
                            onResendOtp={resendEmailOtp}
                            initialTimers={emailOtpTimers} // ✅ Pass timer values
                        />

                        <EnhancedOtpDialog
                            open={phoneOtpDialog}
                            onClose={() => setPhoneOtpDialog(false)}
                            otpType="phone"
                            contact={formData.adminContactNumber}
                            onVerify={verifyPhoneOtp}
                            onResendOtp={resendPhoneOtp}
                            initialTimers={phoneOtpTimers} // ✅ Pass timer values
                        />


                        <Dialog
                            open={openChangeContactDialog}
                            onClose={() => setOpenChangeContactDialog(false)}
                            TransitionComponent={Slide}
                            TransitionProps={{ direction: 'up' }}
                        >
                            <DialogTitle sx={{
                                background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                                color: 'white',
                                fontWeight: 600
                            }}>
                                Change Contact Details?
                            </DialogTitle>
                            <DialogContent sx={{ mt: 2 }}>
                                <DialogContentText>
                                    Are you sure you’d like to update your contact details? Please note that this change will:
                                </DialogContentText>
                                <Box sx={{ mt: 2, ml: 2 }}>
                                    <Typography variant="body2" sx={{ mb: 1 }}>
                                        • Remove your current email and phone number
                                    </Typography>
                                    <Typography variant="body2">
                                        • Require you to verify your new contact information
                                    </Typography>
                                </Box>
                            </DialogContent>
                            <DialogActions sx={{ p: 2 }}>
                                <Button
                                    onClick={() => setOpenChangeContactDialog(false)}
                                    variant="outlined"
                                    sx={{ borderRadius: '20px', textTransform: 'none' }}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    onClick={confirmChangeContactDetails}
                                    variant="contained"
                                    color="warning"
                                    sx={{ borderRadius: '20px', textTransform: 'none' }}
                                >
                                    Yes, Change Details
                                </Button>
                            </DialogActions>
                        </Dialog>

                        {showSchoolDetails && (
                            <>
                                {/* Section Header - School Details */}
                                <Grid size={{ xs: 12 }} sx={{ mt: 2 }}>
                                    <Box sx={{ display: "flex", alignItems: "center" }}>
                                        <Typography
                                            variant="inherit"
                                            sx={{
                                                background: "linear-gradient(135deg, #f06d24, #d43a82)",
                                                WebkitBackgroundClip: "text",
                                                WebkitTextFillColor: "transparent",
                                                fontStyle: "oblique",
                                                fontWeight: "bold",
                                                whiteSpace: "nowrap",
                                            }}
                                        >
                                            School Details
                                        </Typography>
                                        <Divider
                                            sx={{
                                                flexGrow: 1,
                                                ml: 1,
                                                borderBottom: "1px dashed grey"
                                            }}
                                        />
                                    </Box>
                                </Grid>

                                {/* School Name (unchanged) */}
                                <Grid size={{ xs: 12, sm: 6 }}>
                                    {/* <Autocomplete
                                    options={schoolNames}
                                    value={formData.schoolName}
                                    onChange={(e, newValue) => handleAutocompleteChange('schoolName', newValue)}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            label="School Name"
                                            variant="outlined"
                                            size="small"
                                            fullWidth
                                            error={!!errors.schoolName}
                                            helperText={errors.schoolName}
                                            required
                                            sx={textFieldStyle}
                                        />
                                    )}
                                /> */}
                                    <TextField
                                        label="School Name"
                                        variant="outlined"
                                        size="small"
                                        fullWidth
                                        value={formData.schoolName}
                                        onChange={(e) => handleAutocompleteChange('schoolName', e.target.value)}
                                        error={!!errors.schoolName}
                                        helperText={errors.schoolName}
                                        required
                                        sx={textFieldStyle}
                                    />

                                </Grid>

                                {/* School Registration Number with loading indicator */}
                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <TextField
                                        size='small'
                                        fullWidth
                                        label="School Registration Number"
                                        variant="outlined"
                                        name="schoolRegNumber"
                                        value={formData.schoolRegNumber}
                                        onChange={handleInputChange}
                                        error={!!errors.schoolRegNumber}
                                        helperText={errors.schoolRegNumber}
                                        required
                                        InputProps={{
                                            endAdornment: checkingUnique.schoolRegNumber && (
                                                <InputAdornment position="end">
                                                    <CircularProgress size={20} />
                                                </InputAdornment>
                                            ),
                                        }}
                                        sx={textFieldStyle}
                                    />
                                </Grid>

                                {/* UPDATED School Type (using new options) */}
                                <Grid size={{ xs: 12, sm: 4 }}>
                                    <FormControl
                                        fullWidth
                                        size="small"
                                        error={!!errors.schoolType}
                                        required
                                        sx={{
                                            '& .MuiOutlinedInput-root': {
                                                borderRadius: '25px',
                                            }
                                        }}
                                    >
                                        <InputLabel>School Type</InputLabel>
                                        <Select
                                            name="schoolType"
                                            value={formData.schoolType}
                                            onChange={handleInputChange}
                                            label="School Type"
                                        >
                                            {schoolTypes.map((option) => (
                                                <MenuItem key={option.value} value={option.value}>
                                                    {option.label}
                                                </MenuItem>
                                            ))}
                                        </Select>
                                        {errors.schoolType && (
                                            <Typography variant="caption" color="error">
                                                {errors.schoolType}
                                            </Typography>
                                        )}
                                    </FormControl>
                                </Grid>

                                {/* School Landline (unchanged) */}
                                <Grid size={{ xs: 12, sm: 4 }}>
                                    <TextField
                                        size='small'
                                        fullWidth
                                        label="School Landline"
                                        variant="outlined"
                                        name="schoolLandline"
                                        value={formData.schoolLandline}
                                        onChange={handleInputChange}
                                        error={!!errors.schoolLandline}
                                        helperText={errors.schoolLandline}
                                        required
                                        sx={textFieldStyle}
                                    />
                                </Grid>

                                {/* School ID with loading indicator */}
                                {/* <Grid size={{ xs: 12, sm: 3 }}>
                                    <TextField
                                        size='small'
                                        fullWidth
                                        label="School ID"
                                        variant="outlined"
                                        name="schoolId"
                                        value={formData.schoolId}
                                        onChange={handleInputChange}
                                        error={!!errors.schoolId}
                                        helperText={errors.schoolId}
                                        required
                                        InputProps={{
                                            endAdornment: checkingUnique.schoolId && (
                                                <InputAdornment position="end">
                                                    <CircularProgress size={20} />
                                                </InputAdornment>
                                            ),
                                        }}
                                        sx={textFieldStyle}
                                    />
                                </Grid> */}

                                {/* School Contact Number (unchanged) */}
                                <Grid size={{ xs: 12, sm: 4 }}>
                                    <TextField
                                        size='small'
                                        fullWidth
                                        label="School Contact Number"
                                        variant="outlined"
                                        name="schoolContactNumber"
                                        value={formData.schoolContactNumber}
                                        onChange={handleInputChange}
                                        error={!!errors.schoolContactNumber}
                                        helperText={errors.schoolContactNumber}
                                        required
                                        sx={textFieldStyle}
                                    />
                                </Grid>

                                {/* School Address Section Header */}
                                <Grid size={{ xs: 12 }} sx={{ mt: 2 }}>
                                    <Box sx={{ display: "flex", alignItems: "center" }}>
                                        <Typography
                                            variant="inherit"
                                            sx={{
                                                background: "linear-gradient(135deg, #f06d24, #d43a82)",
                                                WebkitBackgroundClip: "text",
                                                WebkitTextFillColor: "transparent",
                                                fontStyle: "oblique",
                                                fontWeight: "bold",
                                                whiteSpace: "nowrap",
                                            }}
                                        >
                                            School Address
                                        </Typography>
                                        <Divider
                                            sx={{
                                                flexGrow: 1,
                                                ml: 1,
                                                borderBottom: "1px dashed grey"
                                            }}
                                        />
                                    </Box>
                                </Grid>

                                {/* UPDATED Building Number (name changed) */}
                                <Grid size={{ xs: 12, sm: 4 }}>
                                    <TextField
                                        size='small'
                                        fullWidth
                                        label="Building Number"
                                        variant="outlined"
                                        name="schoolBuildingNumber"
                                        value={formData.schoolBuildingNumber}
                                        onChange={handleInputChange}
                                        error={!!errors.schoolBuildingNumber}
                                        helperText={errors.schoolBuildingNumber}
                                        required
                                        sx={textFieldStyle}
                                    />
                                </Grid>

                                {/* UPDATED Street (name changed) */}
                                <Grid size={{ xs: 12, sm: 4 }}>
                                    <TextField
                                        size='small'
                                        fullWidth
                                        label="Street"
                                        variant="outlined"
                                        name="schoolStreet"
                                        value={formData.schoolStreet}
                                        onChange={handleInputChange}
                                        error={!!errors.schoolStreet}
                                        helperText={errors.schoolStreet}
                                        required
                                        sx={textFieldStyle}
                                    />
                                </Grid>

                                {/* UPDATED PIN Code (name changed) */}
                                <Grid size={{ xs: 12, sm: 4 }}>
                                    <TextField
                                        size='small'
                                        fullWidth
                                        label="PIN Code"
                                        variant="outlined"
                                        name="schoolPincode"
                                        value={formData.schoolPincode}
                                        onChange={handleInputChange}
                                        error={!!errors.schoolPincode}
                                        helperText={errors.schoolPincode}
                                        required
                                        sx={textFieldStyle}
                                    />
                                </Grid>

                                {/* UPDATED Country (name changed) */}
                                <Grid size={{ xs: 12, sm: 4 }}>
                                    <Autocomplete
                                        options={countryOptions}
                                        value={formData.schoolCountry}
                                        onChange={(e, newValue) => handleAutocompleteChange('schoolCountry', newValue)}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                label="Country"
                                                variant="outlined"
                                                size="small"
                                                fullWidth
                                                error={!!errors.schoolCountry}
                                                helperText={errors.schoolCountry}
                                                required
                                                sx={{ '& .MuiOutlinedInput-root': { borderRadius: '16px' } }}
                                            />
                                        )}
                                    />
                                </Grid>

                                {/* UPDATED State (name changed, using Indian states) */}
                                <Grid size={{ xs: 12, sm: 4 }}>
                                    <Autocomplete
                                        options={stateOptions}
                                        value={formData.schoolState}
                                        onChange={(e, newValue) => handleAutocompleteChange('schoolState', newValue)}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                label="State"
                                                variant="outlined"
                                                size="small"
                                                fullWidth
                                                error={!!errors.schoolState}
                                                helperText={errors.schoolState}
                                                required
                                                sx={{ '& .MuiOutlinedInput-root': { borderRadius: '16px' } }}
                                            />
                                        )}
                                    />
                                </Grid>

                                {/* NEW District Field (required by API) */}
                                <Grid size={{ xs: 12, sm: 4 }}>
                                    <TextField
                                        size='small'
                                        fullWidth
                                        label="District"
                                        variant="outlined"
                                        name="schoolDistrict"
                                        value={formData.schoolDistrict}
                                        onChange={handleInputChange}
                                        error={!!errors.schoolDistrict}
                                        helperText={errors.schoolDistrict}
                                        required
                                        sx={textFieldStyle}
                                    />
                                </Grid>

                                {/* UPDATED City/Mandal (name changed) */}
                                <Grid size={{ xs: 12 }}>
                                    <TextField
                                        size='small'
                                        fullWidth
                                        label="City or Mandal"
                                        variant="outlined"
                                        name="schoolCityOrMandal"
                                        value={formData.schoolCityOrMandal}
                                        onChange={handleInputChange}
                                        error={!!errors.schoolCityOrMandal}
                                        helperText={errors.schoolCityOrMandal}
                                        required
                                        sx={textFieldStyle}
                                    />
                                </Grid>

                                {/* ✅ ADD Admin Profile Picture Upload Section - ADD BEFORE School Logo */}
                                {/* <Grid size={{ xs: 12, sm: 12 }}>
                                    <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600, mb: 1 }}>
                                        Admin Profile Picture (Optional)
                                    </Typography>

                                    <Box
                                        sx={{
                                            border: '2px dashed',
                                            borderColor: errors.adminProfilePic ? 'error.main' : 'grey.400',
                                            borderRadius: 4,
                                            p: 2,
                                            textAlign: 'center',
                                            backgroundColor: '#fafafa',
                                            cursor: 'pointer',
                                            transition: '0.3s',
                                            '&:hover': {
                                                backgroundColor: '#f0f0f0',
                                            },
                                        }}
                                    >
                                        {formData.adminProfilePic ? (
                                            <>
                                                <Avatar
                                                    alt="Admin Profile"
                                                    src={URL.createObjectURL(formData.adminProfilePic)}
                                                    sx={{ width: 120, height: 120, mx: 'auto', mb: 1, border: '3px solid', borderColor: 'primary.main' }}
                                                />
                                                <Typography variant="body2" fontWeight={500}>
                                                    {formData.adminProfilePic.name}
                                                </Typography>

                                                <Button
                                                    variant="text"
                                                    color="error"
                                                    size="small"
                                                    onClick={handleProfilePicRemove}
                                                    sx={{ mt: 1, mb: 2, textTransform: 'none' }}
                                                >
                                                    Remove
                                                </Button>
                                            </>
                                        ) : (
                                            <>
                                                <Avatar
                                                    sx={{
                                                        width: 80,
                                                        height: 80,
                                                        mx: 'auto',
                                                        mb: 1,
                                                        backgroundColor: 'primary.light'
                                                    }}
                                                >
                                                    <PersonIcon sx={{ fontSize: 40 }} />
                                                </Avatar>
                                                <Typography variant="body1" mt={1}>
                                                    Upload your profile picture
                                                </Typography>
                                                <Typography variant="body2" color="text.secondary">
                                                    (Optional)
                                                </Typography>
                                            </>
                                        )}

                                        <Button
                                            component="label"
                                            variant="outlined"
                                            fullWidth
                                            startIcon={<CloudUploadIcon />}
                                            sx={{
                                                borderRadius: '25px',
                                                mt: 2,
                                                textTransform: 'none',
                                                borderColor: errors.adminProfilePic ? 'red' : undefined,
                                                color: errors.adminProfilePic ? 'red' : undefined,
                                            }}
                                        >
                                            {formData.adminProfilePic ? 'Change Profile Picture' : 'Upload Profile Picture'}
                                            <VisuallyHiddenInput
                                                type="file"
                                                accept="image/jpeg,image/jpg,image/png"
                                                onChange={handleProfilePicUpload}
                                            />
                                        </Button>

                                        {errors.adminProfilePic ? (
                                            <Typography variant="caption" color="error" display="block" mt={1}>
                                                {errors.adminProfilePic}
                                            </Typography>
                                        ) : (
                                            <Typography variant="caption" color="text.secondary" display="block" mt={1}>
                                                Supported: JPG, JPEG, PNG (Max size: 5MB)
                                            </Typography>
                                        )}
                                    </Box>
                                </Grid> */}

                                {/* School Logo Upload (keep existing with updated size limit) */}
                                {/* <Grid size={{ xs: 12, sm: 12 }}>
                                    <Box
                                        onDrop={handleDrop}
                                        onDragOver={(e) => e.preventDefault()}
                                        sx={{
                                            border: '2px dashed',
                                            borderColor: errors.schoolLogo ? 'error.main' : 'grey.400',
                                            borderRadius: 4,
                                            p: 2,
                                            textAlign: 'center',
                                            backgroundColor: '#fafafa',
                                            cursor: 'pointer',
                                            transition: '0.3s',
                                            '&:hover': {
                                                backgroundColor: '#f0f0f0',
                                            },
                                        }}
                                    >
                                        {formData.schoolLogo ? (
                                            <>
                                                <Avatar
                                                    alt="School Logo"
                                                    src={URL.createObjectURL(formData.schoolLogo)}
                                                    sx={{ width: 100, height: 100, mx: 'auto', mb: 1 }}
                                                    variant="rounded"
                                                />
                                                <Typography variant="body2" fontWeight={500}>
                                                    {formData.schoolLogo.name}
                                                </Typography>

                                                <Button
                                                    variant="text"
                                                    color="error"
                                                    size="small"
                                                    onClick={() => handleFileRemove()}
                                                    sx={{ mt: 1, mb: 2, textTransform: 'none' }}
                                                >
                                                    Remove
                                                </Button>
                                            </>
                                        ) : (
                                            <>
                                                <CloudUploadIcon fontSize="large" color="action" />
                                                <Typography variant="body1" mt={1}>
                                                    Drag and drop school logo here
                                                </Typography>
                                                <Typography variant="body2" color="text.secondary">
                                                    or
                                                </Typography>
                                            </>
                                        )}

                                        <Button
                                            component="label"
                                            variant="outlined"
                                            fullWidth
                                            startIcon={<CloudUploadIcon />}
                                            sx={{
                                                borderRadius: '25px',
                                                mt: 2,
                                                textTransform: 'none',
                                                borderColor: errors.schoolLogo ? 'red' : undefined,
                                                color: errors.schoolLogo ? 'red' : undefined,
                                            }}
                                        >
                                            {formData.schoolLogo ? 'Change Logo' : 'Upload School Logo'}
                                            <VisuallyHiddenInput onChange={handleFileUpload} />
                                        </Button>

                                        {errors.schoolLogo ? (
                                            <Typography variant="caption" color="error" mt={1}>
                                                {errors.schoolLogo}
                                            </Typography>
                                        ) : (
                                            <Typography variant="caption" color="text.secondary" mt={1}>
                                                Supported: JPG, JPEG, PNG, GIF (Max size: 15MB)
                                            </Typography>
                                        )}
                                    </Box>
                                </Grid> */}

                                {/* School Address Section Header */}
                                <Grid size={{ xs: 12 }} sx={{ mt: 2 }}>
                                    <Box sx={{ display: "flex", alignItems: "center" }}>
                                        <Typography
                                            variant="inherit"
                                            sx={{
                                                background: "linear-gradient(135deg, #f06d24, #d43a82)",
                                                WebkitBackgroundClip: "text",
                                                WebkitTextFillColor: "transparent",
                                                fontStyle: "oblique",
                                                fontWeight: "bold",
                                                whiteSpace: "nowrap",
                                            }}
                                        >
                                            Upload Images
                                        </Typography>
                                        <Divider
                                            sx={{
                                                flexGrow: 1,
                                                ml: 1,
                                                borderBottom: "1px dashed grey"
                                            }}
                                        />
                                    </Box>
                                </Grid>

                                {/* Upload Section Container with 2-column grid */}
                                {/* <Box sx={{ mb: 4 }}> */}

                                {/* <Grid container spacing={3}> */}

                                {/* Left Column - Admin Profile Picture */}
                                <Grid size={{ xs: 12, sm: 4 }}>
                                    <Paper
                                        elevation={2}
                                        sx={{
                                            p: 3,
                                            borderRadius: 3,
                                            height: '100%',
                                            background: 'linear-gradient(135deg, #fff5f0 0%, #fff 100%)',
                                            border: '1px solid',
                                            borderColor: 'divider',
                                        }}
                                    >
                                        <Box sx={{ textAlign: 'center' }}>
                                            <Typography
                                                variant="subtitle1"
                                                gutterBottom
                                                sx={{ fontWeight: 600, color: 'text.primary' }}
                                            >
                                                Admin Profile Picture
                                            </Typography>
                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                                display="block"
                                                sx={{ mb: 2 }}
                                            >
                                                (Optional)
                                            </Typography>

                                            {formData.adminProfilePic ? (
                                                <Box>
                                                    <Avatar
                                                        alt="Admin Profile"
                                                        src={URL.createObjectURL(formData.adminProfilePic)}
                                                        sx={{
                                                            width: 140,
                                                            height: 140,
                                                            mx: 'auto',
                                                            mb: 2,
                                                            border: '4px solid',
                                                            borderColor: 'primary.main',
                                                            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                                                        }}
                                                    />
                                                    <Typography
                                                        variant="body2"
                                                        fontWeight={500}
                                                        sx={{ mb: 1 }}
                                                    >
                                                        {formData.adminProfilePic.name}
                                                    </Typography>
                                                    <Button
                                                        variant="outlined"
                                                        color="error"
                                                        size="small"
                                                        onClick={handleProfilePicRemove}
                                                        startIcon={<DeleteIcon />}
                                                        sx={{
                                                            textTransform: 'none',
                                                            borderRadius: '20px',
                                                        }}
                                                    >
                                                        Remove Picture
                                                    </Button>
                                                </Box>
                                            ) : (
                                                <Box>
                                                    <Avatar
                                                        sx={{
                                                            width: 140,
                                                            height: 140,
                                                            mx: 'auto',
                                                            mb: 2,
                                                            backgroundColor: 'primary.light',
                                                            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                                                        }}
                                                    >
                                                        <PersonIcon sx={{ fontSize: 60 }} />
                                                    </Avatar>
                                                </Box>
                                            )}

                                            <Button
                                                component="label"
                                                variant="contained"
                                                fullWidth
                                                startIcon={<CloudUploadIcon />}
                                                sx={{
                                                    color: 'white',
                                                    mt: 2,
                                                    borderRadius: '25px',
                                                    textTransform: 'none',
                                                    background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                                                    fontWeight: 500,
                                                    py: 1.2,
                                                    '&:hover': {
                                                        background: 'linear-gradient(135deg, #e55b1d, #c13576)',
                                                    }
                                                }}
                                            >
                                                {formData.adminProfilePic ? 'Change Picture' : 'Upload Picture'}
                                                <VisuallyHiddenInput
                                                    id="admin-profile-pic-input"
                                                    type="file"
                                                    accept="image/jpeg,image/jpg,image/png"
                                                    onChange={handleProfilePicUpload}
                                                />
                                            </Button>

                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                                display="block"
                                                sx={{ mt: 1.5 }}
                                            >
                                                JPG, JPEG, PNG • Max 5MB
                                            </Typography>

                                            {errors.adminProfilePic && (
                                                <Alert severity="error" sx={{ mt: 2, borderRadius: 2 }}>
                                                    {errors.adminProfilePic}
                                                </Alert>
                                            )}
                                        </Box>
                                    </Paper>
                                </Grid>

                                {/* Right Column - School Logo */}
                                <Grid size={{ xs: 12, sm: 8 }}>
                                    <Paper
                                        elevation={2}
                                        sx={{
                                            p: 3,
                                            borderRadius: 3,
                                            height: '100%',
                                            background: 'linear-gradient(135deg, #f0f9ff 0%, #fff 100%)',
                                            border: '1px solid',
                                            borderColor: 'divider',
                                        }}
                                    >
                                        <Box>
                                            <Box sx={{ textAlign: "center" }}>
                                                <Typography
                                                    variant="subtitle1"
                                                    gutterBottom
                                                    sx={{ fontWeight: 600, color: 'text.primary' }}
                                                >
                                                    School Logo
                                                </Typography>
                                                <Typography
                                                    variant="caption"
                                                    color="text.secondary"
                                                    display="block"
                                                    sx={{ mb: 2 }}
                                                >
                                                    (Optional)
                                                </Typography>
                                            </Box>

                                            {formData.schoolLogo ? (
                                                <Box sx={{ textAlign: 'center' }}>
                                                    <Box
                                                        component="img"
                                                        src={URL.createObjectURL(formData.schoolLogo)}
                                                        alt="School Logo Preview"
                                                        sx={{
                                                            maxWidth: '100%',
                                                            maxHeight: 180,
                                                            width: 'auto',
                                                            height: 'auto',
                                                            borderRadius: 2,
                                                            mb: 2,
                                                            border: '2px solid',
                                                            borderColor: 'primary.light',
                                                            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                                                        }}
                                                    />
                                                    <Typography
                                                        variant="body2"
                                                        fontWeight={500}
                                                        sx={{ mb: 1 }}
                                                    >
                                                        {formData.schoolLogo.name}
                                                    </Typography>
                                                    <Button
                                                        variant="outlined"
                                                        color="error"
                                                        size="small"
                                                        onClick={handleFileRemove}
                                                        startIcon={<DeleteIcon />}
                                                        sx={{
                                                            textTransform: 'none',
                                                            borderRadius: '20px',
                                                        }}
                                                    >
                                                        Remove Logo
                                                    </Button>
                                                </Box>
                                            ) : (
                                                <Box
                                                    sx={{
                                                        border: '2px dashed',
                                                        borderColor: 'grey.400',
                                                        borderRadius: 3,
                                                        p: 4,
                                                        textAlign: 'center',
                                                        backgroundColor: '#fafafa',
                                                        cursor: 'pointer',
                                                        transition: '0.3s',
                                                        '&:hover': {
                                                            backgroundColor: '#f0f0f0',
                                                            borderColor: 'primary.main',
                                                        },
                                                    }}
                                                    onDrop={handleDrop}
                                                    onDragOver={(e) => e.preventDefault()}
                                                    onClick={() => document.getElementById('school-logo-input').click()}
                                                >
                                                    <CloudUploadIcon
                                                        sx={{
                                                            fontSize: 60,
                                                            color: 'primary.main',
                                                            mb: 1
                                                        }}
                                                    />
                                                    <Typography variant="body1" fontWeight={500}>
                                                        Drag and drop school logo here
                                                    </Typography>
                                                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                                                        or
                                                    </Typography>
                                                </Box>
                                            )}

                                            <input
                                                id="school-logo-input"
                                                type="file"
                                                accept="image/jpeg,image/jpg,image/png,image/gif"
                                                onChange={handleFileUpload}
                                                style={{ display: 'none' }}
                                            />

                                            <Button
                                                component="label"
                                                variant="outlined"
                                                fullWidth
                                                startIcon={<CloudUploadIcon />}
                                                sx={{
                                                    mt: 2,
                                                    borderRadius: '25px',
                                                    textTransform: 'none',
                                                    borderColor: 'primary.main',
                                                    color: 'primary.main',
                                                    fontWeight: 600,
                                                    py: 1.2,
                                                    '&:hover': {
                                                        backgroundColor: 'primary.light',
                                                    }
                                                }}
                                            >
                                                {formData.schoolLogo ? 'Change Logo' : 'Upload Logo'}
                                                <VisuallyHiddenInput
                                                    id="school-logo-button-input"
                                                    type="file"
                                                    accept="image/jpeg,image/jpg,image/png,image/gif"
                                                    onChange={handleFileUpload}
                                                />
                                            </Button>

                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                                display="block"
                                                sx={{ mt: 1.5, textAlign: 'center' }}
                                            >
                                                JPG, JPEG, PNG, GIF • Max 15MB
                                            </Typography>

                                            {errors.schoolLogo && (
                                                <Alert severity="error" sx={{ mt: 2, borderRadius: 2 }}>
                                                    {errors.schoolLogo}
                                                </Alert>
                                            )}
                                        </Box>
                                    </Paper>
                                </Grid>


                                {/* </Grid> */}
                                {/* </Box> */}

                            </>
                        )}

                        {/* Register Button */}
                        <Grid size={{ xs: 12 }} sx={{ mt: 2 }}>
                            <GradientButton
                                fullWidth
                                type="submit"
                                disabled={!showSchoolDetails || isSubmitting || checkingUnique.schoolRegNumber ||
                                    checkingUnique.username || checkingUnique.adminEmail ||
                                    checkingUnique.adminContactNumber}
                                startIcon={
                                    isSubmitting ? (
                                        <CircularProgress size={20} sx={{ color: 'white' }} />
                                    ) : null
                                }
                            >
                                {isSubmitting ? 'Registering School...' : 'Register'}
                            </GradientButton>

                            {!showSchoolDetails && !isSubmitting && (
                                <Typography
                                    variant="caption"
                                    color="text.secondary"
                                    align="center"
                                    sx={{ display: 'block', mt: 1 }}
                                >
                                    Please verify your email and phone number to enable registration
                                </Typography>
                            )}

                            {isSubmitting && (
                                <Typography
                                    variant="caption"
                                    color="primary"
                                    align="center"
                                    sx={{ display: 'block', mt: 1, fontWeight: 500 }}
                                >
                                    Please wait while we register your school...
                                </Typography>
                            )}

                            {/* {(checkingUnique.schoolId || checkingUnique.schoolRegNumber ||
                                checkingUnique.username || checkingUnique.adminEmail) && (
                                    <Typography
                                        variant="caption"
                                        color="info.main"
                                        align="center"
                                        sx={{ display: 'block', mt: 1 }}
                                    >
                                        Validating uniqueness...
                                    </Typography>
                                )} */}
                        </Grid>

                    </Grid>
                </Box>
            </LoginCard>
            <NotificationSnackbar
                open={notification.open}
                message={notification.message}
                severity={notification.severity}
                onClose={hideNotification}
            />
        </>
    );
};

// Keep all your existing SchoolRegisterContent and SchoolRegistration components unchanged...
const SchoolRegisterContent = () => {

    const navigate = useNavigate();
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
    const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));

    const handleLoginClick = () => {
        navigate('/login');
    };

    return (
        <>
            <Container maxWidth="xl" sx={{ py: { xs: 2, sm: 3, md: 4 } }}>
                <Box sx={{
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center'
                }}>
                    <Box sx={{
                        width: '100%',
                        maxWidth: { xs: '100%', sm: '90%', md: '80%', lg: '70%' },
                        px: { xs: 2, sm: 3, md: 4 }
                    }}>
                        <RegistrationForm />

                        <Box
                            mt={3}
                            textAlign="center"
                            px={isMobile ? 2 : 3}
                            width="100%"
                        >
                            <Typography
                                variant={isMobile ? "caption" : isTablet ? "body2" : "body1"}
                                color="text.secondary"
                            >
                                Already registered with{' '}
                                <GradientText sx={{ ml: 0.5 }}>
                                    e-Saadhya
                                </GradientText>{' '}
                                ?{' '}
                                <Typography
                                    component="span"
                                    fontWeight="bold"
                                    color="text.secondary"
                                    sx={{
                                        cursor: 'pointer',
                                        textDecoration: 'underline',
                                        '&:hover': {
                                            color: theme.palette.text.primary,
                                        },
                                        fontSize: 'inherit'
                                    }}
                                    onClick={handleLoginClick}
                                >
                                    Login Here
                                </Typography>
                            </Typography>
                        </Box>
                    </Box>
                </Box>
            </Container>
        </>
    )
}

const SchoolRegistration = () => {
    return (
        <Box display="flex" flexDirection="column" minHeight="100vh">
            <TopBar />
            <Box flexGrow={1}>
                <SchoolRegisterContent />
            </Box>
            <LoginFooter />
        </Box>
    );
};

export default SchoolRegistration;
