import React, { useState } from "react";
import {
    Avatar,
    Box,
    Card,
    CardContent,
    CardHeader,
    Chip,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
    Divider,
    Fab,
    IconButton,
    InputAdornment,
    Menu,
    MenuItem,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Tooltip,
    Typography,
    useMediaQuery,
    useTheme,
    Button,
    Slide,
    Drawer,
    List,
    ListItem,
    Fade,
    ListItemText,
    FormControl,
    InputLabel,
    Select,
    Switch,
    FormControlLabel,
    Collapse,
    Badge,
    Snackbar,
    Alert,
    Zoom,
    Grid,
    Autocomplete,
    Toolbar,
    LinearProgress,
    CircularProgress,
    Container,
} from "@mui/material";

// Icons
import SearchIcon from "@mui/icons-material/Search";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import FilterListIcon from "@mui/icons-material/FilterList";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import SortIcon from "@mui/icons-material/Sort";
import CloseIcon from "@mui/icons-material/Close";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ManIcon from "@mui/icons-material/Man";
import WomanIcon from "@mui/icons-material/Woman";
import CakeIcon from "@mui/icons-material/Cake";
import EmailIcon from "@mui/icons-material/Email";
import BadgeIcon from "@mui/icons-material/Badge";
import PersonIcon from "@mui/icons-material/Person";
import SaveIcon from "@mui/icons-material/Save";
import { styled } from '@mui/system';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useMemo } from "react";
import { useEffect } from "react";
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { Email, Phone, Check, Lock } from '@mui/icons-material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import LockIcon from '@mui/icons-material/Lock';
import { Refresh as RefreshIcon } from '@mui/icons-material';
import {
    ErrorOutline as ErrorOutlineIcon,
    ArrowBack as ArrowBackIcon,
    Phone as PhoneIcon,
} from '@mui/icons-material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import usersData from '../data/UserData';
import dayjs from 'dayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { MobileDatePicker } from '@mui/x-date-pickers/MobileDatePicker';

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
        background: '#cccccc', // Solid grey background
        color: '#66666',       // Dimmed text color
        cursor: 'not-allowed',  // This shows the "disabled" icon
        pointerEvents: 'auto',
    },
});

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

const EnhancedOtpDialog = ({
    open,
    onClose,
    otpType,
    contact,
    onVerify,
    generatedOtp,
    onResendOtp
}) => {
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [timeLeft, setTimeLeft] = useState(60);
    const [isResending, setIsResending] = useState(false);
    const [verificationStatus, setVerificationStatus] = useState(null); // null, 'verifying', 'success', 'error'
    const [errorMessage, setErrorMessage] = useState('');

    // References for OTP input fields
    const inputRefs = Array(6).fill(0).map(() => React.createRef());

    // Timer countdown effect
    useEffect(() => {
        if (open && timeLeft > 0) {
            const timer = setTimeout(() => {
                setTimeLeft(prevTime => prevTime - 1);
            }, 1000);
            return () => clearTimeout(timer);
        }
    }, [timeLeft, open]);

    // Reset states when dialog opens
    useEffect(() => {
        if (open) {
            setOtp(['', '', '', '', '', '']);
            setTimeLeft(60);
            setVerificationStatus(null);
            setErrorMessage('');
        }
    }, [open]);

    const handleOtpChange = (index, value) => {
        if (value.length > 1) {
            value = value.slice(-1); // Only take the last character if multiple are pasted
        }

        if (/^[0-9]*$/.test(value)) { // Only allow digits
            const newOtp = [...otp];
            newOtp[index] = value;
            setOtp(newOtp);

            // Auto-focus to next input
            if (value && index < 5) {
                inputRefs[index + 1].current.focus();
            }
        }
    };

    const handleKeyDown = (index, e) => {
        // Handle backspace and delete
        if ((e.key === 'Backspace' || e.key === 'Delete') && !otp[index] && index > 0) {
            inputRefs[index - 1].current.focus();
        }

        // Handle left arrow
        if (e.key === 'ArrowLeft' && index > 0) {
            inputRefs[index - 1].current.focus();
        }

        // Handle right arrow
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

        // Simulate verification with a slight delay for better UX
        setTimeout(() => {
            if (enteredOtp === generatedOtp) {
                setVerificationStatus('success');
                setTimeout(() => {
                    onVerify();
                }, 1000); // Give user time to see the success state
            } else {
                setVerificationStatus('error');
                setErrorMessage('Invalid OTP. Please check and try again.');
            }
        }, 1500);
    };

    const renderTimerOrResend = () => {
        if (timeLeft > 0) {
            return (
                <TimerBox>
                    <Typography variant="body2" color="text.secondary">
                        Resend OTP in {timeLeft}s
                    </Typography>
                    <LinearProgress
                        variant="determinate"
                        value={(timeLeft / 60) * 100}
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

    return (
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

                        {renderTimerOrResend()}

                        {/* For demo purposes only */}
                        <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
                            For demo: {generatedOtp}
                        </Typography>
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
                        verificationStatus === 'success'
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
    );
};

export const ChildRegistration = () => {

    // Form data state
    const [formData, setFormData] = useState({

        studentFullName: '',
        studentRegistrationNumber: '',
        userName: '',
        password: '',
        confirmPassword: '',
        gender: null,
        dob: null,

        email: '',
        contactNumber: '',
        emailVerified: false,
        phoneVerified: false,

        schoolId: '',
        schoolName: '',
        schoolAdminId: '',
        schoolAddress: '',
        schoolRegistrationNumber: '',
        schoolPasscode: '',
        schoolType: '',
        schoolLandline: '',
        schoolContactNumber: '',

        belongingTo: '',
        state: '',
        district: '',
        country: '',
        pinCode: '',
        street: '',
        buildingNumber: '',

        schoolLogo: null,
    });

    // Error state for form validation
    const [errors, setErrors] = useState({
        studentFullName: '',
        userName: '',
        password: '',
        confirmPassword: '',
        email: '',
        contactNumber: '',
        gender: '',
        dob: '',
        studentRegistrationNumber: '',
        schoolId: '',
        schoolName: '',
        schoolAdminId: '',
        schoolAddress: '',
        belongingTo: '',
        state: '',
        district: '',
        country: '',
        schoolRegistrationNumber: '',
        schoolPasscode: '',
        schoolType: '',
        schoolLandline: '',
        schoolContactNumber: '',
        pinCode: '',
        street: '',
        buildingNumber: '',
        schoolLogo: '',
    });

    // OTP verification states
    const [emailOtp, setEmailOtp] = useState('');
    const [phoneOtp, setPhoneOtp] = useState('');
    const [emailOtpSent, setEmailOtpSent] = useState(false);
    const [phoneOtpSent, setPhoneOtpSent] = useState(false);
    const [emailOtpDialog, setEmailOtpDialog] = useState(false);
    const [phoneOtpDialog, setPhoneOtpDialog] = useState(false);
    // const [generatedEmailOtp, setGeneratedEmailOtp] = useState('');
    const [generatedEmailOtp, setGeneratedEmailOtp] = useState('123456');
    const [generatedPhoneOtp, setGeneratedPhoneOtp] = useState('');

    // Password visibility state
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [showPasscode, setShowPasscode] = useState(false);

    // Show school details only after verification
    const [showSchoolDetails, setShowSchoolDetails] = useState(false);

    // Options for dropdowns
    const schoolTypes = [
        { label: 'Public School', value: 'public' },
        { label: 'Private School', value: 'private' },
        { label: 'International School', value: 'international' },
        { label: 'Charter School', value: 'charter' }
    ];

    const schoolNames = [
        'ABC School',
        'XYZ High School',
        'City Public School',
        'Global Academy'
        // Add more schools as needed
    ];

    const cityMandalOptions = [
        'New York',
        'Los Angeles',
        'Chicago',
        'Houston',
        'Phoenix',
        'Philadelphia',
        'San Antonio',
        'San Diego',
        'Dallas',
        'San Jose'
        // Add more cities as needed
    ];

    const stateOptions = [
        'Alabama',
        'Alaska',
        'Arizona',
        'Arkansas',
        'California',
        'Colorado',
        'Connecticut',
        'Delaware',
        'Florida',
        'Georgia'
        // Add more states as needed
    ];

    const districtOptions = [
        'Alabama',
        'Alaska',
        'Arizona',
        'Arkansas',
        'California',
        'Colorado',
        'Connecticut',
        'Delaware',
        'Florida',
        'Georgia'
        // Add more states as needed
    ];

    const countryOptions = [
        'United States',
        'Canada',
        'India',
        'United Kingdom',
        'Australia',
        'Germany',
        'France',
        'Japan',
        'China',
        'Brazil'
        // Add more countries as needed
    ];

    const classOptions = [
        'Class I',
        'Class II',
        'Class III',
        'Class IV',
        'Class V',
    ];

    const academicYearOptions = [
        '2012',
        '2013',
        '2014',
        '2015',
        '2016',
        '2017',
    ];

    // Options for dropdowns
    const genderOptions = [
        { label: 'Male', value: 'male' },
        { label: 'Female', value: 'female' },
        { label: 'Other', value: 'other' }
    ];

    // Effect to check for verification status changes
    // This useEffect will monitor changes to emailVerified and phoneVerified states
    useEffect(() => {
        if (formData.emailVerified && formData.phoneVerified) {
            setShowSchoolDetails(true);
        }
    }, [formData.emailVerified, formData.phoneVerified]);

    // Validate a specific field
    const validateField = (name, value) => {
        let errorMessage = '';

        switch (name) {
            case 'studentFullName':
                if (!value.trim()) {
                    errorMessage = 'Student full name is required';
                } else if (value.trim().length < 3) {
                    errorMessage = 'Name must be at least 3 characters';
                } else if (!/^[a-zA-Z\s]+$/.test(value)) {
                    errorMessage = 'Name should contain only letters';
                }
                break;

            case 'userName':
                if (!value.trim()) {
                    errorMessage = 'Username is required';
                } else if (value.trim().length < 5) {
                    errorMessage = 'Username must be at least 5 characters';
                } else if (!/^[a-zA-Z0-9_]+$/.test(value)) {
                    errorMessage = 'Username should contain only letters, numbers, and underscores';
                }
                break;

            case 'password':
                if (!value) {
                    errorMessage = 'Password is required';
                } else if (value.length < 8) {
                    errorMessage = 'Password must be at least 8 characters';
                } else if (!/(?=.*[a-z])/.test(value)) {
                    errorMessage = 'Password must contain at least one lowercase letter';
                } else if (!/(?=.*[A-Z])/.test(value)) {
                    errorMessage = 'Password must contain at least one uppercase letter';
                } else if (!/(?=.*\d)/.test(value)) {
                    errorMessage = 'Password must contain at least one number';
                } else if (!/(?=.*[!@#$%^&*])/.test(value)) {
                    errorMessage = 'Password must contain at least one special character (!@#$%^&*)';
                }
                break;

            case 'confirmPassword':
                if (!value) {
                    errorMessage = 'Please confirm your password';
                } else if (value !== formData.password) {
                    errorMessage = 'Passwords do not match';
                }
                break;

            // case 'email':
            //     if (!value.trim()) {
            //         errorMessage = 'Email is required';
            //     } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
            //         errorMessage = 'Invalid email address';
            //     }
            //     break;

            // case 'contactNumber':
            //     if (!value.trim()) {
            //         errorMessage = 'Contact number is required';
            //     } else if (!/^\d{10}$/.test(value.replace(/\D/g, ''))) {
            //         errorMessage = 'Contact number must be 10 digits';
            //     }
            //     break;
            case 'email':
                if (!value.trim()) {
                    errorMessage = 'Email is required';
                } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
                    errorMessage = 'Invalid email address';
                }
                break;

            case 'contactNumber':
                if (!value.trim()) {
                    errorMessage = 'Contact number is required';
                } else if (!/^\d{10}$/.test(value.replace(/\D/g, ''))) {
                    errorMessage = 'Contact number must be 10 digits';
                }
                break;

            case 'gender':
                if (!value) {
                    errorMessage = 'Gender is required';
                }
                break;

            case 'dob':
                if (!value) {
                    errorMessage = 'Date of birth is required';
                } else {
                    const today = dayjs();
                    const age = today.diff(value, 'year');
                    if (age < 5) {
                        errorMessage = 'Minimum age should be 5 years';
                    } else if (age > 100) {
                        errorMessage = 'Please enter a valid date of birth';
                    }
                }
                break;

            case 'studentRegistrationNumber':
                if (!value.trim()) {
                    errorMessage = 'Student registration number is required';
                } else if (!/^[a-zA-Z0-9-]+$/.test(value)) {
                    errorMessage = 'Registration number should contain only letters, numbers, and hyphens';
                }
                break;

            case 'schoolId':
                if (!value.trim()) {
                    errorMessage = 'School ID is required';
                }
                break;

            case 'schoolName':
                if (!value) {
                    errorMessage = 'School name is required';
                }
                break;

            case 'schoolAdminId':
                if (!value.trim()) {
                    errorMessage = 'School admin ID is required';
                }
                break;

            case 'schoolAddress':
                if (!value.trim()) {
                    errorMessage = 'School address is required';
                }
                break;

            case 'cityMandal':
                if (!value) {
                    errorMessage = 'City/Mandal is required';
                }
                break;

            case 'state':
                if (!value) {
                    errorMessage = 'State is required';
                }
                break;

            case 'country':
                if (!value) {
                    errorMessage = 'Country is required';
                }
                break;

            case 'schoolRegistrationNumber':
                if (!value.trim()) {
                    errorMessage = 'School registration number is required';
                } else if (!/^[a-zA-Z0-9-]+$/.test(value)) {
                    errorMessage = 'Registration number should contain only letters, numbers, and hyphens';
                }
                break;

            case 'schoolPasscode':
                if (!value.trim()) {
                    errorMessage = 'School passcode is required';
                }
                break;

            case 'schoolType':
                if (!value) {
                    errorMessage = 'School type is required';
                }
                break;

            case 'schoolLandline':
                if (!value.trim()) {
                    errorMessage = 'School landline is required';
                }
                break;

            case 'schoolContactNumber':
                if (!value.trim()) {
                    errorMessage = 'School contact number is required';
                } else if (!/^\d{10}$/.test(value.replace(/\D/g, ''))) {
                    errorMessage = 'Contact number must be 10 digits';
                }
                break;

            case 'pinCode':
                if (!value.trim()) {
                    errorMessage = 'PIN code is required';
                } else if (!/^\d{5,6}$/.test(value)) {
                    errorMessage = 'Invalid PIN code';
                }
                break;

            case 'street':
                if (!value.trim()) {
                    errorMessage = 'Street is required';
                }
                break;

            case 'buildingNumber':
                if (!value.trim()) {
                    errorMessage = 'Building number is required';
                }
                break;

            case 'schoolLogo':
                if (!value && formData.schoolLogo === null) {
                    errorMessage = 'School logo is required';
                }
                break;

            default:
                break;
        }

        return errorMessage;
    };

    // Handle input changes with validation
    const handleInputChange = (event) => {
        const { name, value } = event.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        // Validate the field
        const errorMessage = validateField(name, value);
        setErrors(prev => ({
            ...prev,
            [name]: errorMessage
        }));
    };

    // Handle complex input changes with validation
    const handleAutocompleteChange = (name, value) => {
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        // Validate the field
        const errorMessage = validateField(name, value);
        setErrors(prev => ({
            ...prev,
            [name]: errorMessage
        }));
    };

    // Handle password visibility
    const handleClickShowPassword = () => setShowPassword(prev => !prev);
    const handleClickShowConfirmPassword = () => setShowConfirmPassword(prev => !prev);
    const handleClickShowPasscode = () => setShowPasscode(prev => !prev);

    // Generate and send OTP for email verification
    // const handleSendEmailOtp = () => {
    //     // Validate email first
    //     const emailError = validateField('email', formData.email);
    //     if (emailError) {
    //         setErrors(prev => ({
    //             ...prev,
    //             email: emailError
    //         }));
    //         return;
    //     }

    //     // Generate a random 6-digit OTP
    //     const otp = Math.floor(100000 + Math.random() * 900000).toString();
    //     setGeneratedEmailOtp(otp);
    //     setEmailOtpSent(true);
    //     setEmailOtpDialog(true);

    //     // In a real application, you would send this OTP to the user's email
    //     console.log(`Email OTP sent to ${formData.email}: ${otp}`);
    // };

    const handleSendEmailOtp = () => {
        // Validate email first
        const emailError = validateField('email', formData.email);
        if (emailError) {
            setErrors(prev => ({
                ...prev,
                email: emailError
            }));
            return;
        }

        // Generate a random 6-digit OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        setGeneratedEmailOtp(otp);
        setEmailOtpDialog(true);

        // In a real application, you would send this OTP to the user's email
        console.log(`Email OTP sent to ${formData.email}: ${otp}`);
    };

    // Generate and send OTP for phone verification
    // const handleSendPhoneOtp = () => {
    //     // Validate phone number first
    //     const phoneError = validateField('contactNumber', formData.contactNumber);
    //     if (phoneError) {
    //         setErrors(prev => ({
    //             ...prev,
    //             contactNumber: phoneError
    //         }));
    //         return;
    //     }

    //     // Generate a random 6-digit OTP
    //     const otp = Math.floor(100000 + Math.random() * 900000).toString();
    //     setGeneratedPhoneOtp(otp);
    //     setPhoneOtpSent(true);
    //     setPhoneOtpDialog(true);

    //     // In a real application, you would send this OTP to the user's phone
    //     console.log(`Phone OTP sent to ${formData.contactNumber}: ${otp}`);
    // };

    // Generate and send OTP for phone verification
    const handleSendPhoneOtp = () => {
        // Validate phone number first
        const phoneError = validateField('contactNumber', formData.contactNumber);
        if (phoneError) {
            setErrors(prev => ({
                ...prev,
                contactNumber: phoneError
            }));
            return;
        }

        // Generate a random 6-digit OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        setGeneratedPhoneOtp(otp);
        setPhoneOtpDialog(true);

        // In a real application, you would send this OTP to the user's phone
        console.log(`Phone OTP sent to ${formData.contactNumber}: ${otp}`);
    };

    // Verify email OTP
    // const verifyEmailOtp = () => {
    //     if (emailOtp === generatedEmailOtp) {
    //         setFormData(prev => ({
    //             ...prev,
    //             emailVerified: true
    //         }));
    //         setEmailOtpDialog(false);
    //         // We don't need to call checkAndShowSchoolDetails() here anymore
    //         // as the useEffect will handle this
    //     } else {
    //         alert('Invalid Email OTP. Please try again.');
    //     }
    // };

    // Verify phone OTP
    // const verifyPhoneOtp = () => {
    //     if (phoneOtp === generatedPhoneOtp) {
    //         setFormData(prev => ({
    //             ...prev,
    //             phoneVerified: true
    //         }));
    //         setPhoneOtpDialog(false);
    //         // We don't need to call checkAndShowSchoolDetails() here anymore
    //         // as the useEffect will handle this
    //     } else {
    //         alert('Invalid Phone OTP. Please try again.');
    //     }
    // };

    // Verify email OTP
    const verifyEmailOtp = () => {
        setFormData(prev => ({
            ...prev,
            emailVerified: true
        }));
        setEmailOtpDialog(false);
    };

    // Verify phone OTP
    const verifyPhoneOtp = () => {
        setFormData(prev => ({
            ...prev,
            phoneVerified: true
        }));
        setPhoneOtpDialog(false);
    };

    // Resend email OTP
    const resendEmailOtp = () => {
        return new Promise((resolve) => {
            // Simulate API call with timeout
            setTimeout(() => {
                const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
                setGeneratedEmailOtp(newOtp);
                console.log(`New Email OTP sent to ${formData.email}: ${newOtp}`);
                resolve();
            }, 1000);
        });
    };

    // Resend phone OTP
    const resendPhoneOtp = () => {
        return new Promise((resolve) => {
            // Simulate API call with timeout
            setTimeout(() => {
                const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
                setGeneratedPhoneOtp(newOtp);
                console.log(`New Phone OTP sent to ${formData.contactNumber}: ${newOtp}`);
                resolve();
            }, 1000);
        });
    };

    // Validate form
    const validateForm = () => {
        const newErrors = {};
        let isValid = true;

        // Only validate visible fields
        const fieldsToValidate = showSchoolDetails
            ? Object.keys(formData)
            : ['studentFullName', 'userName', 'password', 'confirmPassword', 'email', 'contactNumber', 'gender', 'dob', 'studentRegistrationNumber'];

        // Validate each field
        fieldsToValidate.forEach(fieldName => {
            if (fieldName === 'emailVerified' || fieldName === 'phoneVerified' || fieldName === 'schoolLogo') {
                return; // Skip these fields
            }

            const value = formData[fieldName];
            const errorMessage = validateField(fieldName, value);

            newErrors[fieldName] = errorMessage;
            if (errorMessage) {
                isValid = false;
            }
        });

        // Validate school logo if showing school details
        if (showSchoolDetails && !formData.schoolLogo) {
            newErrors.schoolLogo = 'School logo is required';
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    // Handle form submission
    const handleSubmit = (event) => {
        event.preventDefault();

        if (validateForm()) {
            console.log('Form Data:', formData);
            // Process form submission logic here
            alert('Registration successful!');
        } else {
            console.log('Form has validation errors');
            // alert('Please fix the errors in the form before submitting.');
        }
    };

    // Common TextField styling
    const textFieldStyle = {
        '& .MuiOutlinedInput-root': {
            borderRadius: '12px',
            paddingRight: '8px',
        },
        '& .MuiInputAdornment-root': {
            marginRight: '4px',
        },
    };

    const handleFileUpload = (e) => {
        const file = e.target.files?.[0];
        handleFile(file);
    };

    const handleFileRemove = () => {
        setFormData((prev) => ({
            ...prev,
            schoolLogo: null
        }));
    };

    const handleDrop = (e) => {
        e.preventDefault();
        const file = e.dataTransfer.files?.[0];
        handleFile(file);
    };

    const handleFile = (file) => {
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                setErrors((prev) => ({ ...prev, schoolLogo: 'File size must be less than 5MB' }));
                setFormData((prev) => ({ ...prev, schoolLogo: null }));
            } else {
                setFormData((prev) => ({ ...prev, schoolLogo: file }));
                setErrors((prev) => ({ ...prev, schoolLogo: '' }));
            }
        }
    };

    const [openConfirmDialog, setOpenConfirmDialog] = useState(false);
    const handleOpenConfirmDialog = () => setOpenConfirmDialog(true);
    const handleCloseConfirmDialog = () => setOpenConfirmDialog(false);

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));
    const [anchorEl, setAnchorEl] = useState(null);
    const [users, setUsers] = useState(usersData);
    const [filteredUsers, setFilteredUsers] = useState(usersData);
    const [searchTerm, setSearchTerm] = useState("");
    const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
    const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
    const [genderFilter, setGenderFilter] = useState("All");
    const [showActiveFilter, setShowActiveFilter] = useState(false);
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success"
    });

    // Modals state
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [userToDelete, setUserToDelete] = useState(null);
    const [viewDialogOpen, setViewDialogOpen] = useState(false);
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [registerDialogOpen, setRegisterDialogOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [editedUser, setEditedUser] = useState({});

    // Handle search functionality
    const handleSearch = (e) => {
        const term = e.target.value.toLowerCase();
        setSearchTerm(term);

        applyFilters(term, genderFilter);
    };

    // Apply filters and sort
    const applyFilters = (term = searchTerm, gender = genderFilter) => {
        let result = [...users];

        // Apply search filter
        if (term.trim() !== "") {
            result = result.filter(
                (user) =>
                    user.name.toLowerCase().includes(term) ||
                    user.email.toLowerCase().includes(term) ||
                    user.username.toLowerCase().includes(term) ||
                    user.regNumber.toLowerCase().includes(term)
            );
        }

        // Apply gender filter
        if (gender !== "All") {
            result = result.filter((user) => user.gender === gender);
        }

        // Apply sorting
        if (sortConfig.key) {
            result.sort((a, b) => {
                if (a[sortConfig.key] < b[sortConfig.key]) {
                    return sortConfig.direction === "ascending" ? -1 : 1;
                }
                if (a[sortConfig.key] > b[sortConfig.key]) {
                    return sortConfig.direction === "ascending" ? 1 : -1;
                }
                return 0;
            });
        }

        setFilteredUsers(result);
        setShowActiveFilter(term.trim() !== "" || gender !== "All");
    };

    // Handle sorting
    const requestSort = (key) => {
        let direction = "ascending";
        if (sortConfig.key === key && sortConfig.direction === "ascending") {
            direction = "descending";
        }
        setSortConfig({ key, direction });

        // Re-apply filters with new sort
        const newFiltered = [...filteredUsers].sort((a, b) => {
            if (a[key] < b[key]) {
                return direction === "ascending" ? -1 : 1;
            }
            if (a[key] > b[key]) {
                return direction === "ascending" ? 1 : -1;
            }
            return 0;
        });

        setFilteredUsers(newFiltered);
    };

    // Handle register new student
    const handleRegisterNew = () => {
        setSnackbar({
            open: true,
            message: "Registration form would open here",
            severity: "info"
        });
    };

    // Handle delete student click - open confirmation
    const handleDeleteClick = (id) => {
        setUserToDelete(id);
        setDeleteDialogOpen(true);
    };

    // Handle confirm delete
    const handleConfirmDelete = () => {
        const updatedUsers = users.filter((user) => user.id !== userToDelete);
        setUsers(updatedUsers);

        // Re-apply filters
        applyFilters();

        setDeleteDialogOpen(false);
        setSnackbar({
            open: true,
            message: "Student deleted successfully",
            severity: "success"
        });
    };

    // Handle view student details
    const handleViewDetails = (id) => {
        const user = users.find((user) => user.id === id);
        setSelectedUser(user);
        setViewDialogOpen(true);
    };

    // Handle edit student
    const handleEditStudent = (id) => {
        const user = users.find((user) => user.id === id);
        setSelectedUser(user);
        setEditedUser({ ...user });
        setEditDialogOpen(true);
    };

    // Handle save edited student
    const handleSaveEdit = () => {
        const updatedUsers = users.map(user =>
            user.id === editedUser.id ? editedUser : user
        );

        setUsers(updatedUsers);
        applyFilters();
        setEditDialogOpen(false);

        setSnackbar({
            open: true,
            message: "Student updated successfully",
            severity: "success"
        });
    };

    // Handle edit student
    const handleRegisterStudent = () => {
        setRegisterDialogOpen(true);
    };

    // Handle register student
    const handleSaveRegister = () => {
        const updatedUsers = users.map(user =>
            user.id === editedUser.id ? editedUser : user
        );

        setUsers(updatedUsers);
        applyFilters();
        setEditDialogOpen(false);

        setSnackbar({
            open: true,
            message: "Student updated successfully",
            severity: "success"
        });
    };

    // Handle edit form changes
    const handleEditChange = (e) => {
        const { name, value } = e.target;
        setEditedUser(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Handle filter changes
    const handleGenderFilterChange = (event) => {
        const gender = event.target.value;
        setGenderFilter(gender);
        applyFilters(searchTerm, gender);
    };

    // Handle clear all filters
    const handleClearFilters = () => {
        setSearchTerm("");
        setGenderFilter("All");
        setSortConfig({ key: null, direction: null });
        setFilteredUsers(users);
        setShowActiveFilter(false);
    };

    // Handle snackbar close
    const handleCloseSnackbar = () => {
        setSnackbar(prev => ({
            ...prev,
            open: false
        }));
    };

    // Add pagination state and handlers
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);

    // Calculate pagination
    const paginatedUsers = useMemo(() => {
        const startIndex = page * rowsPerPage;
        return filteredUsers.slice(startIndex, startIndex + rowsPerPage);
    }, [filteredUsers, page, rowsPerPage]);

    // Handle page change
    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    // Handle rows per page change
    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    // Reset pagination when filters change
    useEffect(() => {
        setPage(0);
    }, [searchTerm, genderFilter]);

    const [checked, setChecked] = useState(false);

    useEffect(() => {
        setChecked(true); // Trigger zoom on mount
    }, []);

    const handleChangeContactDetails = () => {
        setFormData(prev => ({
            ...prev,
            emailVerified: false,
            phoneVerified: false,
        }));
        setShowSchoolDetails(false);
    };

    const handleConfirmChangeContactDetails = () => {
        setFormData(prev => ({
            ...prev,
            emailVerified: false,
            phoneVerified: false,
        }));
        setShowSchoolDetails(false);
        handleCloseConfirmDialog();
    };

    return (
        // <Container>
        <Card
            sx={{
                borderRadius: "16px",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
                overflow: "hidden",
                backgroundColor: "#fff",
                maxWidth: "100%",
                position: "relative",
            }}
        >
            <CardHeader
                title={
                    <Box sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        width: "100%"
                    }}>
                        <Box sx={{
                            display: "flex",
                            alignItems: "center",
                            flexWrap: "wrap",
                            gap: 1
                        }}>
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
                    <Typography
                        variant="body2"
                        sx={{ color: "#64748b", mt: 0.5 }}
                    >
                        Register a new child in your school
                    </Typography>
                }
                sx={{
                    padding: { xs: "12px", sm: "16px", md: "20px 24px" },
                    borderBottom: "1px solid #f1f5f9",
                    flexDirection: "row", // Keep it horizontal across all screen sizes
                    alignItems: "center", // Ensure items align left
                    ".MuiCardHeader-action": {
                        marginTop: 0,
                        marginRight: 0,
                        alignSelf: "center",
                        width: "auto",
                    },
                    ".MuiCardHeader-content": {
                        mb: 0,
                    },
                }}
            />

            <CardContent>
                <Box sx={{ paddingX: 0 }} component="form" noValidate autoComplete="off" onSubmit={handleSubmit}>
                    <Grid container spacing={2}>
                        {/* Section Header - Administrator Details */}
                        <Grid size={{ xs: 12 }}>
                            <Box
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1.5,
                                    mb: 0,
                                }}
                            >
                                <Typography
                                    variant="subtitle2"
                                    sx={{
                                        fontWeight: 600,
                                        fontSize: 13,
                                        textTransform: "uppercase",
                                        letterSpacing: 1,
                                        color: "#64748B", // slate-500 tone
                                        whiteSpace: "nowrap",
                                    }}
                                >
                                    Student Specific Details
                                </Typography>
                                <Divider
                                    sx={{
                                        flexGrow: 1,
                                        borderBottomWidth: 1,
                                        borderColor: "#E2E8F0", // slate-200 tone
                                        opacity: 1,
                                    }}
                                />
                            </Box>
                        </Grid>

                        {/* Student Full Name */}
                        <Grid size={{ xs: 12, sm: 4 }}>
                            <TextField
                                size='small'
                                fullWidth
                                label="Student Full Name"
                                variant="outlined"
                                name="studentFullName"
                                value={formData.studentFullName}
                                onChange={handleInputChange}
                                error={!!errors.studentFullName}
                                helperText={errors.studentFullName}
                                sx={textFieldStyle}
                                required
                            />
                        </Grid>

                        {/* Student Registration Number */}
                        <Grid size={{ xs: 12, sm: 4 }}>
                            <TextField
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
                                sx={textFieldStyle}
                            />
                        </Grid>

                        {/* Date of Birth */}
                        <Grid size={{ xs: 12, sm: 4 }}>
                            <LocalizationProvider dateAdapter={AdapterDayjs}>
                                <MobileDatePicker
                                    label="Date of Birth"
                                    value={formData.dob}
                                    onChange={(newValue) => {
                                        handleAutocompleteChange('dob', newValue);
                                    }}
                                    format="DD/MM/YY"
                                    slotProps={{
                                        textField: {
                                            size: 'small',
                                            fullWidth: true,
                                            variant: 'outlined',
                                            margin: 'none',
                                            error: !!errors.dob,
                                            helperText: errors.dob,
                                            required: true,
                                            InputProps: {
                                                sx: {
                                                    borderRadius: '25px',
                                                },
                                            },
                                        },
                                    }}
                                />
                            </LocalizationProvider>
                        </Grid>


                        {/* Student Username */}
                        <Grid size={{ xs: 12, sm: 3 }}>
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
                                sx={textFieldStyle}
                            />
                        </Grid>

                        {/* Password */}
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

                        {/* Confirm Password */}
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

                        {/* Gender */}
                        <Grid size={{ xs: 12, sm: 3 }}>
                            <Autocomplete
                                size='small'
                                fullWidth
                                options={genderOptions}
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
                                        sx={textFieldStyle}
                                    />
                                )}
                            />
                        </Grid>

                        <Grid size={{ xs: 12, sm: 12 }}>
                            <Box
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    mb: 1,
                                }}
                            >
                                {/* Left: Contact Details with Divider */}
                                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, flexGrow: 1 }}>
                                    <Typography
                                        variant="subtitle2"
                                        sx={{
                                            fontWeight: 600,
                                            fontSize: 13,
                                            textTransform: "uppercase",
                                            letterSpacing: 1,
                                            color: "#64748B",
                                            whiteSpace: "nowrap",
                                        }}
                                    >
                                        Contact Details
                                    </Typography>
                                    <Divider
                                        sx={{
                                            flexGrow: 1,
                                            borderBottomWidth: 1,
                                            borderColor: "#E2E8F0",
                                            opacity: 1,
                                        }}
                                    />
                                </Box>

                                {/* Right: Change Button */}
                                {
                                    showSchoolDetails && (
                                        <Button
                                            variant="text"
                                            size="small"
                                            onClick={handleOpenConfirmDialog}
                                            startIcon={<EditIcon sx={{ fontSize: 16, color: "#64748B" }} />}
                                            sx={{
                                                ml: 1,
                                                textTransform: "none",
                                                fontWeight: 500,
                                                fontSize: "0.85rem",
                                                color: "#64748B", // Slate-500
                                                "&:hover": {
                                                    textDecoration: "underline",
                                                    backgroundColor: "transparent",
                                                },
                                            }}
                                        >
                                            Change Contact Details
                                        </Button>
                                    )
                                }

                            </Box>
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
                                                <InputAdornment position="end">
                                                    <Check className='check-icon' sx={{ color: 'green' }} />
                                                </InputAdornment>
                                            ) : (
                                                <Button
                                                    variant="contained"
                                                    color="primary"
                                                    size="small"
                                                    onClick={handleSendEmailOtp}
                                                    disabled={!formData.email || !!errors.email}
                                                    sx={{ borderRadius: '20px', minWidth: '80px' }}
                                                >
                                                    Verify
                                                </Button>
                                            )}
                                        </InputAdornment>
                                    ),
                                }}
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
                                                <InputAdornment position="end">
                                                    <Check className='check-icon' sx={{ color: 'green' }} />
                                                </InputAdornment>
                                            ) : (
                                                <Button
                                                    variant="contained"
                                                    color="primary"
                                                    size="small"
                                                    onClick={handleSendPhoneOtp}
                                                    disabled={!formData.contactNumber || !!errors.contactNumber}
                                                    sx={{ borderRadius: '20px', minWidth: '80px' }}
                                                >
                                                    Verify
                                                </Button>
                                            )}
                                        </InputAdornment>
                                    ),
                                }}
                            />
                        </Grid>

                        <Dialog
                            open={openConfirmDialog}
                            onClose={handleCloseConfirmDialog}
                            maxWidth="xs"
                            fullWidth
                            TransitionComponent={Zoom}
                            transitionDuration={300}
                            PaperProps={{
                                sx: {
                                    borderRadius: 3,
                                    px: 2,
                                    py: 3,
                                    boxShadow: '0px 8px 24px rgba(0, 0, 0, 0.1)',
                                }
                            }}
                        >
                            <DialogTitle
                                sx={{
                                    fontSize: '1.125rem',
                                    fontWeight: 600,
                                    color: '#344767',
                                    pb: 1,
                                }}
                            >
                                Confirm Change
                            </DialogTitle>

                            <DialogContent>
                                <Typography variant="body2" sx={{ color: '#64748b' }}>
                                    Are you sure you want to change your contact details? This will require re-verification of your email and phone number.
                                </Typography>
                            </DialogContent>

                            <DialogActions sx={{ justifyContent: 'flex-end', pr: 2 }}>
                                <Button onClick={handleCloseConfirmDialog} variant="text" color="inherit">
                                    Cancel
                                </Button>
                                <Button
                                    onClick={handleConfirmChangeContactDetails}
                                    variant="contained"
                                    color="primary"
                                    sx={{ borderRadius: '20px', px: 3 }}
                                >
                                    Confirm
                                </Button>
                            </DialogActions>
                        </Dialog>


                        <EnhancedOtpDialog
                            open={emailOtpDialog}
                            onClose={() => setEmailOtpDialog(false)}
                            otpType="email"
                            contact={formData.email}
                            onVerify={verifyEmailOtp}
                            generatedOtp={generatedEmailOtp}
                            onResendOtp={resendEmailOtp}
                        />

                        <EnhancedOtpDialog
                            open={phoneOtpDialog}
                            onClose={() => setPhoneOtpDialog(false)}
                            otpType="phone"
                            contact={formData.contactNumber}
                            onVerify={verifyPhoneOtp}
                            generatedOtp={generatedPhoneOtp}
                            onResendOtp={resendPhoneOtp}
                        />

                        {showSchoolDetails && (
                            <>
                                <Grid size={{ xs: 12 }}>
                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 1.5,
                                            mb: 0,
                                        }}
                                    >
                                        <Typography
                                            variant="subtitle2"
                                            sx={{
                                                fontWeight: 600,
                                                fontSize: 13,
                                                textTransform: "uppercase",
                                                letterSpacing: 1,
                                                color: "#64748B", // slate-500 tone
                                                whiteSpace: "nowrap",
                                            }}
                                        >
                                            Address
                                        </Typography>
                                        <Divider
                                            sx={{
                                                flexGrow: 1,
                                                borderBottomWidth: 1,
                                                borderColor: "#E2E8F0", // slate-200 tone
                                                opacity: 1,
                                            }}
                                        />
                                    </Box>
                                </Grid>

                                {/* Country */}
                                <Grid size={{ xs: 12, sm: 4 }}>
                                    <Autocomplete
                                        options={countryOptions}
                                        value={formData.country}
                                        onChange={(e, newValue) => handleAutocompleteChange('country', newValue)}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                label="Country"
                                                variant="outlined"
                                                size="small"
                                                fullWidth
                                                error={!!errors.country}
                                                helperText={errors.country}
                                                required
                                                sx={{ '& .MuiOutlinedInput-root': { borderRadius: '16px' } }}
                                            />
                                        )}
                                    />
                                </Grid>
                                {/* State */}
                                <Grid size={{ xs: 12, sm: 4 }}>
                                    <Autocomplete
                                        options={stateOptions}
                                        value={formData.state}
                                        onChange={(e, newValue) => handleAutocompleteChange('state', newValue)}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                label="State"
                                                variant="outlined"
                                                size="small"
                                                fullWidth
                                                error={!!errors.state}
                                                helperText={errors.state}
                                                required
                                                sx={{ '& .MuiOutlinedInput-root': { borderRadius: '16px' } }}
                                            />
                                        )}
                                    />
                                </Grid>
                                {/* District */}
                                <Grid size={{ xs: 12, sm: 4 }}>
                                    <Autocomplete
                                        options={districtOptions}
                                        value={formData.state}
                                        onChange={(e, newValue) => handleAutocompleteChange('district', newValue)}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                label="District"
                                                variant="outlined"
                                                size="small"
                                                fullWidth
                                                error={!!errors.district}
                                                helperText={errors.district}
                                                required
                                                sx={{ '& .MuiOutlinedInput-root': { borderRadius: '16px' } }}
                                            />
                                        )}
                                    />
                                </Grid>

                                {/* Belonging To */}
                                <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                                    <Autocomplete
                                        options={['Mandal', 'City']}
                                        value={formData.belongingTo}
                                        onChange={(e, newValue) => handleAutocompleteChange('belongingTo', newValue)}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                label="Belonging to?"
                                                fullWidth
                                                size="small"
                                                variant="outlined"
                                                error={!!errors.belongingTo}
                                                helperText={errors.belongingTo}
                                                required
                                                sx={textFieldStyle}
                                            />
                                        )}
                                    />
                                </Grid>

                                {/* Location */}
                                <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                                    <TextField
                                        size="small"
                                        fullWidth
                                        label={formData.belongingTo ? `Enter your ${formData.belongingTo.toLowerCase()}` : 'Location'}
                                        variant="outlined"
                                        name="location"
                                        value={formData.location}
                                        onChange={handleInputChange}
                                        error={!!errors.location}
                                        helperText={errors.location}
                                        required
                                        sx={textFieldStyle}
                                    />
                                </Grid>

                                {/* School Address - takes 8/12 */}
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
                                        required
                                        multiline
                                        rows={4}
                                        sx={{
                                            '& .MuiOutlinedInput-root': {
                                                borderRadius: '16px',
                                            },
                                            height: '100%',
                                        }}
                                    />
                                </Grid>

                                {/* Right side - stacked State & Country in remaining 4/12 */}
                                <Grid size={{ xs: 12, sm: 4 }}>
                                    <Grid container direction="column" spacing={2} sx={{ height: '100%' }}>

                                        {/* House Number */}
                                        <Grid>
                                            <TextField
                                                fullWidth
                                                size="small"
                                                label="House Number"
                                                variant="outlined"
                                                name="houseNumber"
                                                value={formData.houseNumber}
                                                onChange={handleInputChange}
                                                error={!!errors.houseNumber}
                                                helperText={errors.houseNumber}
                                                required
                                                sx={textFieldStyle}
                                            />
                                        </Grid>

                                        {/* PIN Code */}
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
                                                sx={textFieldStyle}
                                            />
                                        </Grid>

                                    </Grid>
                                </Grid>

                                <Grid size={{ xs: 12 }}>
                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 1.5,
                                            mb: 0,
                                        }}
                                    >
                                        <Typography
                                            variant="subtitle2"
                                            sx={{
                                                fontWeight: 600,
                                                fontSize: 13,
                                                textTransform: "uppercase",
                                                letterSpacing: 1,
                                                color: "#64748B", // slate-500 tone
                                                whiteSpace: "nowrap",
                                            }}
                                        >
                                            Placement Details
                                        </Typography>
                                        <Divider
                                            sx={{
                                                flexGrow: 1,
                                                borderBottomWidth: 1,
                                                borderColor: "#E2E8F0", // slate-200 tone
                                                opacity: 1,
                                            }}
                                        />
                                    </Box>
                                </Grid>

                                {/* Class */}
                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <Autocomplete
                                        options={classOptions}
                                        value={formData.class}
                                        onChange={(e, newValue) => handleAutocompleteChange('class', newValue)}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                label="Select Class"
                                                variant="outlined"
                                                size="small"
                                                fullWidth
                                                error={!!errors.class}
                                                helperText={errors.class}
                                                required
                                                sx={{ '& .MuiOutlinedInput-root': { borderRadius: '16px' } }}
                                            />
                                        )}
                                    />
                                </Grid>
                                {/* Academic Year */}
                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <Autocomplete
                                        options={academicYearOptions}
                                        value={formData.country}
                                        onChange={(e, newValue) => handleAutocompleteChange('academicYear', newValue)}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                label="Academic Year"
                                                variant="outlined"
                                                size="small"
                                                fullWidth
                                                error={!!errors.academicYear}
                                                helperText={errors.academicYear}
                                                required
                                                sx={{ '& .MuiOutlinedInput-root': { borderRadius: '16px' } }}
                                            />
                                        )}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, sm: 12 }}>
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

                                                {/* Remove Button */}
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
                                                    Drag and drop child picture
                                                </Typography>
                                                <Typography variant="body2" color="text.secondary">
                                                    or
                                                </Typography>
                                            </>
                                        )}

                                        {/* Upload button */}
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
                                            {formData.schoolLogo ? 'Change Logo' : 'Upload Child Picture'}
                                            <VisuallyHiddenInput onChange={handleFileUpload} />
                                        </Button>

                                        {/* Error or hint */}
                                        {errors.schoolLogo ? (
                                            <Typography variant="caption" color="error" mt={1}>
                                                {errors.schoolLogo}
                                            </Typography>
                                        ) : (
                                            <Typography variant="caption" color="text.secondary" mt={1}>
                                                Max size: 5MB
                                            </Typography>
                                        )}
                                    </Box>
                                </Grid>
                            </>
                        )}

                        {/* Register Button */}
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
                                    To proceed with registration, please verify the child’s OR parent’s email addresses and phone numbers
                                </Typography>
                            )}
                        </Grid>

                    </Grid>
                </Box>
            </CardContent>
        </Card>
        // </Container>
    )
}
