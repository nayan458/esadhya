import React, { useState } from "react";
import axios from "axios";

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
} from "@mui/material";
import { format } from "date-fns";
import { API_URL } from "../config";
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
import { styled } from "@mui/system";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useMemo } from "react";
import { useEffect } from "react";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { Email, Phone, Check, Lock } from "@mui/icons-material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import LockIcon from "@mui/icons-material/Lock";
import { useNavigate } from "react-router-dom";
import { Refresh as RefreshIcon } from "@mui/icons-material";
import {
  ErrorOutline as ErrorOutlineIcon,
  ArrowBack as ArrowBackIcon,
  Phone as PhoneIcon,
} from "@mui/icons-material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { useUser } from "../contexts/UserContext";
import axiosInstance from "../services/axiosInterceptor";
import { useAuth } from "../contexts/AuthContext";
import authService from "../services/authService";

const VisuallyHiddenInput = (props) => (
  <input type="file" accept="image/*" style={{ display: "none" }} {...props} />
);

const ShieldWithLock = styled(Box)(({ theme }) => ({
  position: "relative",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  marginLeft: theme.spacing(1),
  marginRight: theme.spacing(1),
}));

const LogoBar = styled(Toolbar)(({ theme }) => ({
  // justifyContent: 'space-between',
  // backgroundColor: '#fff',
  // padding: theme.spacing(1.5, 3),
  // [theme.breakpoints.down('sm')]: {
  //     flexDirection: 'column',
  //     alignItems: 'flex-start',
  //     gap: theme.spacing(1),
  // },
}));

const LockInsideShield = styled(LockIcon)({
  position: "absolute",
  fontSize: "14px",
  color: "#fff",
});

const GradientButton = styled(Button)({
  background: "linear-gradient(135deg, #f06d24, #d43a82)",
  color: "#fff",
  fontWeight: "bold",
  textTransform: "none",
  padding: "10px 20px",
  fontSize: "14px",
  borderRadius: 25,

  "&:not(.Mui-disabled):hover": {
    background: "linear-gradient(135deg, #e55b1d, #c13576)",
    cursor: "pointer",
  },

  "&.Mui-disabled": {
    background: "#cccccc",
    color: "#66666",
    cursor: "not-allowed",
    pointerEvents: "auto",
  },
});

const LoginCard = styled(Paper)(({ theme }) => ({
  maxWidth: 1000,
  margin: "auto",
  marginTop: theme.spacing(1),
  padding: theme.spacing(4),
  borderRadius: 10,
  boxShadow: "0px 10px 40px rgba(0, 0, 0, 0.1)",
  [theme.breakpoints.down("sm")]: {
    paddingLeft: theme.spacing(1),
    paddingRight: theme.spacing(1),
  },
}));

const cardColors = [
  "linear-gradient(135deg, #e0f7fa, #ffffff)",
  "linear-gradient(135deg, #fce4ec, #ffffff)",
  "linear-gradient(135deg, #f3e5f5, #ffffff)",
  "linear-gradient(135deg, #e8f5e9, #ffffff)",
];

const StyledDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialog-paper": {
    borderRadius: 16,
    padding: theme.spacing(1),
    maxWidth: 400,
    width: "100%",
  },
}));

const StyledDialogTitle = styled(DialogTitle)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: theme.spacing(2),
}));

const OtpInputBox = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  margin: theme.spacing(2, 0),
}));

const OtpDigitInput = styled(TextField)(({ theme }) => ({
  width: 50,
  textAlign: "center",
  "& input": {
    textAlign: "center",
    fontSize: "1.5rem",
    padding: theme.spacing(1),
  },
  "& .MuiOutlinedInput-root": {
    borderRadius: 8,
  },
}));

const TimerBox = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginTop: theme.spacing(2),
}));

const StyledAvatar = styled(Avatar)(({ theme, type }) => ({
  width: 50,
  height: 50,
  background: "linear-gradient(135deg, #f06d24, #d43a82)",
  color: "#fff",
  margin: "0 auto",
  marginBottom: theme.spacing(2),
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
}));

// Common TextField styling
const textFieldStyle = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    paddingRight: "8px",
  },
  "& .MuiInputAdornment-root": {
    marginRight: "4px",
  },
};

const EnhancedOtpDialog = ({
  open,
  onClose,
  otpType,
  contact,
  onVerify,
  generatedOtp,
  onResendOtp,
  status,
  resendTime,
  expiryTime,
}) => {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [resendTimeLeft, setResendTimeLeft] = useState(60);
  const [expiryTimeLeft, setExpiryTimeLeft] = useState(120);
  const [isResending, setIsResending] = useState(false);
  const [verificationStatus, setVerificationStatus] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  const inputRefs = Array(6)
    .fill(0)
    .map(() => React.createRef());

  useEffect(() => {
    if (open && resendTimeLeft > 0) {
      const timer = setTimeout(() => {
        setResendTimeLeft((prevTime) => prevTime - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimeLeft, open]);

  useEffect(() => {
    if (open && expiryTimeLeft > 0) {
      const timer = setTimeout(() => {
        setExpiryTimeLeft((prevTime) => prevTime - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [expiryTimeLeft, open]);

  useEffect(() => {
    if (open) {
      setOtp(["", "", "", "", "", ""]);
      setResendTimeLeft(resendTime || 60);
      setExpiryTimeLeft(expiryTime || 120);
      setVerificationStatus(null);
      setErrorMessage("");
    }
  }, [open, resendTime, expiryTime]);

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
    if (
      (e.key === "Backspace" || e.key === "Delete") &&
      !otp[index] &&
      index > 0
    ) {
      inputRefs[index - 1].current.focus();
    }

    if (e.key === "ArrowLeft" && index > 0) {
      inputRefs[index - 1].current.focus();
    }

    if (e.key === "ArrowRight" && index < 5) {
      inputRefs[index + 1].current.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").trim();

    if (/^\d{6}$/.test(pastedData)) {
      const newOtp = pastedData.split("");
      setOtp(newOtp);
      inputRefs[5].current.focus();
    }
  };

  const handleResendOtp = async () => {
    setIsResending(true);
    try {
      await onResendOtp();
      setResendTimeLeft(60);
      setExpiryTimeLeft(120);
      setErrorMessage("");
    } catch (error) {
      setErrorMessage("Failed to resend OTP. Please try again.");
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

        console.log('✅ Email Validation Response:', response.data);

        if (response.data?.data?.valid === true || response.data?.valid === true || response.data === true) {
          setVerificationStatus('success');
          setTimeout(() => onVerify(), 1000);
        } else {
          setVerificationStatus('error');
          setErrorMessage('Invalid OTP. Please check and try again.');
        }
      } else {
        const response = await axios.post(`${API_URL}/mobileotpvalidate`, {
          phoneNumber: contact,
          otp: enteredOtp
        });

        console.log('✅ Phone Validation Response:', response.data);

        if (response.data?.data?.valid === true || response.data?.valid === true || response.data === true) {
          setVerificationStatus('success');
          setTimeout(() => onVerify(), 1000);
        } else {
          setVerificationStatus('error');
          setErrorMessage('Invalid OTP. Please check and try again.');
        }
      }
    } catch (error) {
      console.error('❌ OTP Validation Error:', error);
      setVerificationStatus('error');
      setErrorMessage(error?.response?.data?.message || 'Invalid OTP');
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
  };

  const renderTimerOrResend = () => {
    if (resendTimeLeft > 0) {
      return (
        <TimerBox>
          <Typography variant="body2" color="text.secondary">
            Resend OTP in {formatTime(resendTimeLeft)}
          </Typography>
          <LinearProgress
            variant="determinate"
            value={(resendTimeLeft / 60) * 100}
            sx={{ width: "100%", mt: 1, height: 4, borderRadius: 2 }}
          />
        </TimerBox>
      );
    }

    return (
      <Box sx={{ textAlign: "center", mt: 2 }}>
        <Button
          startIcon={
            isResending ? <CircularProgress size={16} /> : <RefreshIcon />
          }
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
      onClose={() => verificationStatus !== "verifying" && onClose()}
      TransitionComponent={Zoom}
      TransitionProps={{ timeout: 250 }}
    >
      <StyledDialogTitle>
        <IconButton
          edge="start"
          color="inherit"
          onClick={onClose}
          disabled={verificationStatus === "verifying"}
          aria-label="close"
          size="small"
        >
          <ArrowBackIcon />
        </IconButton>
        <Typography
          variant="h6"
          component="div"
          sx={{ flexGrow: 1, textAlign: "center" }}
        >
          {otpType === "email" ? "Email Verification" : "Phone Verification"}
        </Typography>
        <IconButton
          edge="end"
          color="inherit"
          onClick={onClose}
          disabled={verificationStatus === "verifying"}
          aria-label="close"
          size="small"
        >
          <CloseIcon />
        </IconButton>
      </StyledDialogTitle>

      <DialogContent sx={{ px: 3, pb: 3, pt: 0 }}>
        <Fade in={true}>
          <Box sx={{ textAlign: "center", mb: 3 }}>
            <StyledAvatar type={otpType}>
              {otpType === "email" ? (
                <EmailIcon fontSize="large" />
              ) : (
                <PhoneIcon fontSize="large" />
              )}
            </StyledAvatar>

            <DialogContentText sx={{ mb: 2 }}>
              {status === 'already_sent' ? (
                <>
                  An OTP was already sent to
                  <br />
                  <Typography component="span" fontWeight="bold" color="primary">
                    {contact}
                  </Typography>
                  <br />
                  <Typography variant="caption" color="text.secondary">
                    Please use the existing OTP or wait to resend
                  </Typography>
                </>
              ) : (
                <>
                  Enter the 6-digit code sent to
                  <br />
                  <Typography component="span" fontWeight="bold" color="primary">
                    {contact}
                  </Typography>
                </>
              )}
            </DialogContentText>

            {/* ✅ Show OTP Expiry Timer */}
            {expiryTimeLeft > 0 && (
              <Box sx={{ mb: 2, p: 1, bgcolor: '#fff3cd', borderRadius: 1 }}>
                <Typography variant="caption" color="warning.dark" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5 }}>
                  <LockIcon fontSize="small" />
                  OTP expires in {formatTime(expiryTimeLeft)}
                </Typography>
              </Box>
            )}

            {expiryTimeLeft === 0 && (
              <Box sx={{ mb: 2, p: 1, bgcolor: '#f8d7da', borderRadius: 1 }}>
                <Typography variant="caption" color="error.dark">
                  ⚠️ OTP has expired. Please request a new one.
                </Typography>
              </Box>
            )}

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
                  disabled={expiryTimeLeft === 0} // ✅ Disable when expired
                  inputProps={{
                    maxLength: 1,
                    inputMode: "numeric",
                    autoFocus: index === 0,
                  }}
                />
              ))}
            </OtpInputBox>

            {errorMessage && (
              <Typography variant="body2" color="error" sx={{ mt: 1 }}>
                <ErrorOutlineIcon
                  fontSize="small"
                  sx={{ verticalAlign: "middle", mr: 0.5 }}
                />
                {errorMessage}
              </Typography>
            )}

            {renderTimerOrResend()}

            {/* For demo purposes only - remove in production */}
            {generatedOtp && (
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ mt: 2, display: "block" }}
              >
                For demo: {generatedOtp}
              </Typography>
            )}
          </Box>
        </Fade>
      </DialogContent>

      <DialogActions sx={{ justifyContent: "center", pb: 3, px: 3 }}>
        <GradientButton
          onClick={handleVerify}
          fullWidth
          disabled={
            otp.join("").length !== 6 ||
            verificationStatus === "verifying" ||
            verificationStatus === "success" ||
            expiryTimeLeft === 0  // ✅ Disable when OTP expired
          }
          startIcon={
            verificationStatus === "verifying" ? (
              <CircularProgress size={20} />
            ) : verificationStatus === "success" ? (
              <CheckCircleOutlineIcon />
            ) : null
          }
        >
          {verificationStatus === "verifying"
            ? "Verifying..."
            : verificationStatus === "success"
              ? "Verified!"
              : expiryTimeLeft === 0
                ? "OTP Expired"
                : "Verify"}
        </GradientButton>
      </DialogActions>
    </StyledDialog>
  );
};

const UserTable = () => {

  const { profileData } = useAuth();
  const schoolId = profileData?.schoolId || '';

  // Class/Group/Section data states
  const [classData, setClassData] = useState([]); // Store API response
  const [groupOptions, setGroupOptions] = useState([]); // Available groups
  const [loadingClassData, setLoadingClassData] = useState(false);

  const [editClassOptions, setEditClassOptions] = useState([]);
  const [editSectionOptions, setEditSectionOptions] = useState([]);

  const [errors, setErrors] = useState({});

  // Fetch class-group data when component mounts
  useEffect(() => {
    const fetchClassData = async () => {
      if (!schoolId) {
        console.warn('School ID not available');
        return;
      }

      setLoadingClassData(true);
      try {
        const response = await axiosInstance.post('/class-creation/fetch-classes', {
          schoolId: schoolId,
        }, {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          }
        });

        console.log('Class Data loaded:', response.data);

        if (response.data && response.data.data) {
          const classDataArray = response.data.data;
          setClassData(classDataArray);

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
          console.log('Groups loaded:', groups);
        }
      } catch (error) {
        console.error('Failed to load class data:', error);
        showSnackbar('Failed to load class/group data', 'error');
      } finally {
        setLoadingClassData(false);
      }
    };

    fetchClassData();
  }, [schoolId]); // Re-fetch when schoolId changes


  const validateEditField = (name, value) => {
    let errorMessage = '';

    switch (name) {
      case 'fullname':
        if (!value?.trim()) {
          errorMessage = 'Student full name is required';
        } else if (value.trim().length < 3) {
          errorMessage = 'Name must be at least 3 characters';
        } else if (!/^[a-zA-Z\s]+$/.test(value)) {
          errorMessage = 'Name should contain only letters';
        }
        break;

      case 'username':
        if (!value?.trim()) {
          errorMessage = 'Username is required';
        } else if (value.trim().length < 5) {
          errorMessage = 'Username must be at least 5 characters';
        } else if (!/^[a-zA-Z0-9_]+$/.test(value)) {
          errorMessage = 'Username should contain only letters, numbers, and underscores';
        }
        break;

      case 'password':
        // Only validate if user is changing password
        if (value && value !== originalPassword) {
          if (value.length < 8) {
            errorMessage = 'Password must be at least 8 characters';
          } else if (!/(?=.*[a-z])/.test(value)) {
            errorMessage = 'Password must contain at least one lowercase letter';
          } else if (!/(?=.*[A-Z])/.test(value)) {
            errorMessage = 'Password must contain at least one uppercase letter';
          } else if (!/(?=.*\d)/.test(value)) {
            errorMessage = 'Password must contain at least one number';
          } else if (!/(?=.*[!@#$%^&*])/.test(value)) {
            errorMessage = 'Password must contain at least one special character';
          }
        }
        break;

      case 'email':
        if (!value?.trim()) {
          errorMessage = 'Email is required';
        } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
          errorMessage = 'Invalid email address';
        }
        break;

      case 'contactNo':
        if (!value?.trim()) {
          errorMessage = 'Contact number is required';
        } else if (!/^\d{10}$/.test(value.replace(/\D/g, ''))) {
          errorMessage = 'Contact number must be 10 digits';
        }
        break;

      case 'gender':
      case 'country':
      case 'state':
      case 'district':
      case 'belonging':
      case 'class_s':
      case 'academicYear':
        if (!value?.trim()) {
          errorMessage = `${name} is required`;
        }
        break;

      case 'registrationNo':
        if (!value?.trim()) {
          errorMessage = 'Registration number is required';
        } else if (!/^[a-zA-Z0-9-]+$/.test(value)) {
          errorMessage = 'Registration number should contain only letters, numbers, and hyphens';
        }
        break;

      case 'dateOfBirth':
        if (!value) {
          errorMessage = 'Date of birth is required';
        }
        break;

      case 'houseNo':
      case 'street':
      case 'cityOrMandal':
        if (!value?.trim()) {
          errorMessage = `${name.replace(/([A-Z])/g, ' $1').trim()} is required`;
        }
        break;

      default:
        break;
    }

    return errorMessage;
  };

  const countryOptions = [
    'United States', 'Canada', 'India', 'United Kingdom', 'Australia',
    'Germany', 'France', 'Japan', 'China', 'Brazil'
  ];

  const stateOptions = [
    'Andhra Pradesh', 'Karnataka', 'Maharashtra', 'Tamil Nadu', 'Telangana',
    'Kerala', 'Gujarat', 'Rajasthan', 'West Bengal', 'Delhi'
  ];

  const districtOptions = [
    'Bangalore Urban', 'Bangalore Rural', 'Mysore', 'Mandya',
    'Hassan', 'Tumkur', 'Kolar', 'Chikkaballapur', 'Ramanagara'
  ];

  const cityOptions = [
    'Bangalore', 'Mumbai', 'Delhi', 'Chennai', 'Kolkata',
    'Hyderabad', 'Pune', 'Ahmedabad', 'Surat', 'Jaipur'
  ];

  const mandalOptions = [
    'Ameerpet', 'Begumpet', 'Charminar', 'Golconda', 'Himayatnagar',
    'Jubilee Hills', 'Kachiguda', 'Musheerabad', 'Nampally', 'Secunderabad'
  ];

  const classOptions = [
    'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'
  ];

  const academicYearOptions = [
    '2015-16',
    '2016-17',
    '2017-18',
    '2018-19',
    '2019-20',
    '2020-21',
    '2021-22',
    '2022-23',
    '2023-24',
    '2024-25',
    '2025-26',
  ];

  const genderOptions = [
    { label: 'Male', value: 'male' },
    { label: 'Female', value: 'female' },
    { label: 'Other', value: 'other' }
  ];

  const belongingOptions = ['City', 'Mandal'];

  const [originalPassword, setOriginalPassword] = useState('');

  const [editEmailOtpResendTime, setEditEmailOtpResendTime] = useState(60);
  const [editEmailOtpExpiryTime, setEditEmailOtpExpiryTime] = useState(120);
  const [editPhoneOtpResendTime, setEditPhoneOtpResendTime] = useState(60);
  const [editPhoneOtpExpiryTime, setEditPhoneOtpExpiryTime] = useState(120);

  const [editEmailOtpExpiry, setEditEmailOtpExpiry] = useState(0);
  const [editPhoneOtpExpiry, setEditPhoneOtpExpiry] = useState(0);

  // Add these new states for edit dialog OTP verification
  const [editEmailVerified, setEditEmailVerified] = useState(false);
  const [editPhoneVerified, setEditPhoneVerified] = useState(false);
  const [originalEmail, setOriginalEmail] = useState('');
  const [originalPhone, setOriginalPhone] = useState('');
  const [editEmailOtpDialog, setEditEmailOtpDialog] = useState(false);
  const [editPhoneOtpDialog, setEditPhoneOtpDialog] = useState(false);
  const [editGeneratedEmailOtp, setEditGeneratedEmailOtp] = useState('');
  const [editGeneratedPhoneOtp, setEditGeneratedPhoneOtp] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showConfirmPasswordEdit, setShowConfirmPasswordEdit] = useState(false);

  // Add these state variables
  const [editEmailOtpStatus, setEditEmailOtpStatus] = useState(null); // 'sent' | 'already_sent'
  const [editPhoneOtpStatus, setEditPhoneOtpStatus] = useState(null);

  const [hasChanges, setHasChanges] = useState(false);

  const navigate = useNavigate();

  // Form data state
  const [formData, setFormData] = useState({
    adminFullName: "",
    adminPasscode: "",
    userName: "",
    password: "",
    confirmPassword: "",
    email: "",
    contactNumber: "",
    emailVerified: false,
    phoneVerified: false,
    schoolId: "",
    schoolName: "",
    schoolAdminId: "",
    schoolAddress: "",
    belongingTo: "",
    state: "",
    country: "",
    schoolRegistrationNumber: "",
    schoolPasscode: "",
    schoolType: "",
    schoolLandline: "",
    schoolContactNumber: "",
    pinCode: "",
    street: "",
    buildingNumber: "",
    schoolLogo: null,
  });

  // Error state for form validation
  // const [errors, setErrors] = useState({
  //   adminFullName: "",
  //   adminPasscode: "",
  //   userName: "",
  //   password: "",
  //   confirmPassword: "",
  //   email: "",
  //   contactNumber: "",
  //   schoolId: "",
  //   schoolName: "",
  //   schoolAdminId: "",
  //   schoolAddress: "",
  //   belongingTo: "",
  //   state: "",
  //   country: "",
  //   schoolRegistrationNumber: "",
  //   schoolPasscode: "",
  //   schoolType: "",
  //   schoolLandline: "",
  //   schoolContactNumber: "",
  //   pinCode: "",
  //   street: "",
  //   buildingNumber: "",
  //   schoolLogo: "",
  // });

  // OTP verification states
  const [emailOtp, setEmailOtp] = useState("");
  const [phoneOtp, setPhoneOtp] = useState("");
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [phoneOtpSent, setPhoneOtpSent] = useState(false);
  const [emailOtpDialog, setEmailOtpDialog] = useState(false);
  const [phoneOtpDialog, setPhoneOtpDialog] = useState(false);
  // const [generatedEmailOtp, setGeneratedEmailOtp] = useState('');
  const [generatedEmailOtp, setGeneratedEmailOtp] = useState("123456");
  const [generatedPhoneOtp, setGeneratedPhoneOtp] = useState("");

  // Password visibility state
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showPasscode, setShowPasscode] = useState(false);

  // Show school details only after verification
  const [showSchoolDetails, setShowSchoolDetails] = useState(true);

  // Options for dropdowns
  const schoolTypes = [
    { label: "Public School", value: "public" },
    { label: "Private School", value: "private" },
    { label: "International School", value: "international" },
    { label: "Charter School", value: "charter" },
  ];

  const schoolNames = [
    "ABC School",
    "XYZ High School",
    "City Public School",
    "Global Academy",
    // Add more schools as needed
  ];

  const cityMandalOptions = [
    "New York",
    "Los Angeles",
    "Chicago",
    "Houston",
    "Phoenix",
    "Philadelphia",
    "San Antonio",
    "San Diego",
    "Dallas",
    "San Jose",
    // Add more cities as needed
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
    let errorMessage = "";

    switch (name) {
      case "adminFullName":
        if (!value.trim()) {
          errorMessage = "Admin full name is required";
        } else if (value.trim().length < 3) {
          errorMessage = "Name must be at least 3 characters";
        } else if (!/^[a-zA-Z\s]+$/.test(value)) {
          errorMessage = "Name should contain only letters";
        }
        break;

      case "adminPasscode":
        if (!value.trim()) {
          errorMessage = "Admin passcode is required";
        } else if (value.trim().length < 6) {
          errorMessage = "Passcode must be at least 6 characters";
        }
        break;

      case "userName":
        if (!value.trim()) {
          errorMessage = "Username is required";
        } else if (value.trim().length < 5) {
          errorMessage = "Username must be at least 5 characters";
        } else if (!/^[a-zA-Z0-9_]+$/.test(value)) {
          errorMessage =
            "Username should contain only letters, numbers, and underscores";
        }
        break;

      case "password":
        if (!value) {
          errorMessage = "Password is required";
        } else if (value.length < 8) {
          errorMessage = "Password must be at least 8 characters";
        } else if (!/(?=.*[a-z])/.test(value)) {
          errorMessage = "Password must contain at least one lowercase letter";
        } else if (!/(?=.*[A-Z])/.test(value)) {
          errorMessage = "Password must contain at least one uppercase letter";
        } else if (!/(?=.*\d)/.test(value)) {
          errorMessage = "Password must contain at least one number";
        } else if (!/(?=.*[!@#$%^&*])/.test(value)) {
          errorMessage =
            "Password must contain at least one special character (!@#$%^&*)";
        }
        break;

      case "confirmPassword":
        if (!value) {
          errorMessage = "Please confirm your password";
        } else if (value !== formData.password) {
          errorMessage = "Passwords do not match";
        }
        break;

      case "email":
        if (!value.trim()) {
          errorMessage = "Email is required";
        } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
          errorMessage = "Invalid email address";
        }
        break;

      case "contactNumber":
        if (!value.trim()) {
          errorMessage = "Contact number is required";
        } else if (!/^\d{10}$/.test(value.replace(/\D/g, ""))) {
          errorMessage = "Contact number must be 10 digits";
        }
        break;

      case "schoolId":
        if (!value.trim()) {
          errorMessage = "School ID is required";
        }
        break;

      case "schoolName":
        if (!value) {
          errorMessage = "School name is required";
        }
        break;

      case "schoolAdminId":
        if (!value.trim()) {
          errorMessage = "School admin ID is required";
        }
        break;

      case "schoolAddress":
        if (!value.trim()) {
          errorMessage = "School address is required";
        }
        break;

      case "cityMandal":
        if (!value) {
          errorMessage = "City/Mandal is required";
        }
        break;

      case "state":
        if (!value) {
          errorMessage = "State is required";
        }
        break;

      case "country":
        if (!value) {
          errorMessage = "Country is required";
        }
        break;

      case "schoolRegistrationNumber":
        if (!value.trim()) {
          errorMessage = "School registration number is required";
        } else if (!/^[a-zA-Z0-9-]+$/.test(value)) {
          errorMessage =
            "Registration number should contain only letters, numbers, and hyphens";
        }
        break;

      case "schoolPasscode":
        if (!value.trim()) {
          errorMessage = "School passcode is required";
        }
        break;

      case "schoolType":
        if (!value) {
          errorMessage = "School type is required";
        }
        break;

      case "schoolLandline":
        if (!value.trim()) {
          errorMessage = "School landline is required";
        }
        break;

      case "schoolContactNumber":
        if (!value.trim()) {
          errorMessage = "School contact number is required";
        } else if (!/^\d{10}$/.test(value.replace(/\D/g, ""))) {
          errorMessage = "Contact number must be 10 digits";
        }
        break;

      case "pinCode":
        if (!value.trim()) {
          errorMessage = "PIN code is required";
        } else if (!/^\d{5,6}$/.test(value)) {
          errorMessage = "Invalid PIN code";
        }
        break;

      case "street":
        if (!value.trim()) {
          errorMessage = "Street is required";
        }
        break;

      case "buildingNumber":
        if (!value.trim()) {
          errorMessage = "Building number is required";
        }
        break;

      case "schoolLogo":
        if (!value && formData.schoolLogo === null) {
          errorMessage = "School logo is required";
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

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Validate the field
    const errorMessage = validateField(name, value);
    setErrors((prev) => ({
      ...prev,
      [name]: errorMessage,
    }));
  };

  // Handle complex input changes with validation
  const handleAutocompleteChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Validate the field
    const errorMessage = validateField(name, value);
    setErrors((prev) => ({
      ...prev,
      [name]: errorMessage,
    }));
  };

  // Handle password visibility
  const handleClickShowPassword = () => setShowPassword((prev) => !prev);
  const handleClickShowConfirmPassword = () =>
    setShowConfirmPassword((prev) => !prev);
  const handleClickShowPasscode = () => setShowPasscode((prev) => !prev);

  const handleSendEmailOtp = () => {
    // Validate email first
    const emailError = validateField("email", formData.email);
    if (emailError) {
      setErrors((prev) => ({
        ...prev,
        email: emailError,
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
  const handleSendPhoneOtp = () => {
    // Validate phone number first
    const phoneError = validateField("contactNumber", formData.contactNumber);
    if (phoneError) {
      setErrors((prev) => ({
        ...prev,
        contactNumber: phoneError,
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
  const verifyEmailOtp = () => {
    setFormData((prev) => ({
      ...prev,
      emailVerified: true,
    }));
    setEmailOtpDialog(false);
  };

  // Verify phone OTP
  const verifyPhoneOtp = () => {
    setFormData((prev) => ({
      ...prev,
      phoneVerified: true,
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
        console.log(
          `New Phone OTP sent to ${formData.contactNumber}: ${newOtp}`
        );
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
      : [
        "adminFullName",
        "adminPasscode",
        "userName",
        "password",
        "confirmPassword",
        "email",
        "contactNumber",
      ];

    // Validate each field
    fieldsToValidate.forEach((fieldName) => {
      if (
        fieldName === "emailVerified" ||
        fieldName === "phoneVerified" ||
        fieldName === "schoolLogo"
      ) {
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
      newErrors.schoolLogo = "School logo is required";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  // Handle form submission
  const handleSubmit = (event) => {
    event.preventDefault();

    if (validateForm()) {
      console.log("Form Data:", formData);
      // Process form submission logic here
      alert("Registration successful!");
    } else {
      console.log("Form has validation errors");
      // alert('Please fix the errors in the form before submitting.');
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    handleFile(file);
  };

  const handleFileRemove = () => {
    setFormData((prev) => ({
      ...prev,
      schoolLogo: null,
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
        setErrors((prev) => ({
          ...prev,
          schoolLogo: "File size must be less than 5MB",
        }));
        setFormData((prev) => ({ ...prev, schoolLogo: null }));
      } else {
        setFormData((prev) => ({ ...prev, schoolLogo: file }));
        setErrors((prev) => ({ ...prev, schoolLogo: "" }));
      }
    }
  };

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [anchorEl, setAnchorEl] = useState(null);
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [genderFilter, setGenderFilter] = useState("All");
  const [showActiveFilter, setShowActiveFilter] = useState(false);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const fetchAllChildren = async () => {
    try {
      if (!schoolId) {
        console.warn('School ID not found in profile');
        setSnackbar({
          open: true,
          message: 'School information not available',
          severity: 'warning'
        });
        return;
      }

      console.log('Fetching children for schoolId:', schoolId);
      const response = await axiosInstance.post(`/api/getallchilddetails`, { schoolId: schoolId });

      // Map children data and add group names
      const childrenData = (response.data.data || response.data).map(child => {
        // Find group name from classData
        const group = classData.find(g => g.id === child.group);
        return {
          ...child,
          groupName: group ? group.groupName : 'N/A'
        };
      });

      setUsers(childrenData);
      setFilteredUsers(childrenData);
      console.log('Children fetched successfully:', childrenData);
    } catch (error) {
      console.error('Error fetching children:', error);
      setSnackbar({
        open: true,
        message: error.response?.data?.message || 'Failed to fetch children records',
        severity: 'error'
      });
    }
  };

  useEffect(() => {
    // Only fetch children if we have both schoolId and classData
    if (schoolId && classData.length > 0) {
      fetchAllChildren();
    }
  }, [schoolId, classData]); // Add classData as dependency

  // Modals state
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [registerDialogOpen, setRegisterDialogOpen] = useState(false);
  // const [selectedUser, setSelectedUser] = useState(null);
  const { selectedUser, setSelectedUser } = useUser();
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
          user.fullname.toLowerCase().includes(term) ||
          //   user.email.toLowerCase().includes(term) ||
          user.username.toLowerCase().includes(term) ||
          user.registrationNo.toLowerCase().includes(term)
      );
    }
    // Apply gender filter
    if (gender !== "All") {
      result = result.filter(
        (user) => user.gender === gender.toLocaleLowerCase()
      );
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
      severity: "info",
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
    // setSnackbar({
    //   open: true,
    //   message: "Student deleted successfully",
    //   severity: "success",
    // });
  };

  // Handle view student details
  const handleViewDetails = (id) => {
    const user = users.find((user) => user.id === id);
    setSelectedUser(user);
    setViewDialogOpen(true);
  };

  // const handleEditStudent = (userId) => {
  //   const student = users.find((user) => user.id === userId);
  //   if (student) {
  //     setEditedUser(student);
  //     setOriginalEmail(student.email);
  //     setOriginalPhone(student.contactNo);
  //     setOriginalPassword(student.password || ''); // ✅ Store original password
  //     setEditEmailVerified(true);
  //     setEditPhoneVerified(true);
  //     setHasChanges(false);
  //     setConfirmPassword(student.password || ''); // ✅ Pre-fill confirm password
  //     setEditDialogOpen(true);
  //   }
  // };

  const handleEditStudent = (userId) => {
    const student = users.find(user => user.id === userId);
    if (student) {
      setEditedUser({
        ...student,
        belonging: student.belonging ? student.belonging.charAt(0).toUpperCase() + student.belonging.slice(1).toLowerCase() : ''
      });
      setOriginalEmail(student.email);
      setOriginalPhone(student.contactNo);
      setOriginalPassword(student.password);
      setEditEmailVerified(true);
      setEditPhoneVerified(true);
      setHasChanges(false);
      setConfirmPassword(student.password);
      setErrors({}); // Clear errors when opening

      // Populate class/group/section dropdowns based on student's current data
      if (student.group && classData.length > 0) {
        const selectedGroup = classData.find(item => item.id === student.group);
        if (selectedGroup && selectedGroup.classDetails) {
          const classes = selectedGroup.classDetails.map(cls => ({
            label: cls.className,
            value: cls.className,
            sections: cls.sections
          }));
          setEditClassOptions(classes);

          // If student has a class, find and set sections
          if (student.currentClass) {
            const selectedClass = selectedGroup.classDetails.find(cls => cls.className === student.currentClass);
            if (selectedClass && selectedClass.sections) {
              setEditSectionOptions(selectedClass.sections);
            }
          }
        }
      }

      setEditDialogOpen(true);
    }
  };

  // Handle group selection in edit dialog
  const handleEditGroupChange = (event, newValue) => {
    console.log('Edit - Group selected:', newValue);

    setEditedUser(prev => ({
      ...prev,
      group: newValue ? newValue.id : '',
      currentClass: '', // Reset class
      section: ''  // Reset section
    }));

    setEditClassOptions([]);
    setEditSectionOptions([]);
    setHasChanges(true);

    if (newValue) {
      // Find selected group's class details
      const selectedGroup = classData.find(item => item.id === newValue.id);
      if (selectedGroup && selectedGroup.classDetails && selectedGroup.classDetails.length > 0) {
        const classes = selectedGroup.classDetails.map(cls => ({
          label: cls.className,
          value: cls.className,
          sections: cls.sections
        }));
        setEditClassOptions(classes);
      } else {
        setEditClassOptions([]);
        showSnackbar('No classes available for this group', 'info');
      }
    }
  };

  // Handle class selection in edit dialog
  const handleEditClassChange = (event, newValue) => {
    console.log('Edit - Class selected:', newValue);

    setEditedUser(prev => ({
      ...prev,
      currentClass: newValue ? newValue.value : '',
      section: '' // Reset section
    }));

    setEditSectionOptions([]);
    setHasChanges(true);

    if (newValue && newValue.sections) {
      setEditSectionOptions(newValue.sections);
    }
  };

  // Handle section selection in edit dialog
  const handleEditSectionChange = (event, newValue) => {
    console.log('Edit - Section selected:', newValue);

    setEditedUser(prev => ({
      ...prev,
      section: newValue
    }));

    setHasChanges(true);
  };

  // Handle edit student
  const handleRegisterStudent = () => {
    // setRegisterDialogOpen(true);
    navigate("/dashboard/child-register");
  };

  // Handle register student
  const handleSaveRegister = () => {
    const updatedUsers = users.map((user) =>
      user.id === editedUser.id ? editedUser : user
    );

    setUsers(updatedUsers);
    applyFilters();
    setEditDialogOpen(false);

    setSnackbar({
      open: true,
      message: "Student updated successfully",
      severity: "success",
    });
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

  // Handle edit email change - trigger verification if changed
  const handleEditEmailChange = (e) => {
    const newEmail = e.target.value;
    setEditedUser((prev) => ({ ...prev, email: newEmail }));
    setHasChanges(true); // ✅ ADD THIS LINE

    // If email changed from original, require verification
    if (newEmail !== originalEmail) {
      setEditEmailVerified(false);
    } else {
      setEditEmailVerified(true);
    }
  };

  // Handle edit phone change - trigger verification if changed
  const handleEditPhoneChange = (e) => {
    const newPhone = e.target.value;
    setEditedUser((prev) => ({ ...prev, contactNo: newPhone }));
    setHasChanges(true); // ✅ ADD THIS LINE

    // If phone changed from original, require verification
    if (newPhone !== originalPhone) {
      setEditPhoneVerified(false);
    } else {
      setEditPhoneVerified(true);
    }
  };

  // Add loading states
  const [sendingEmailOtp, setSendingEmailOtp] = useState(false);
  const [sendingPhoneOtp, setSendingPhoneOtp] = useState(false);

  const handleEditSendEmailOtp = async () => {
    if (!editedUser?.email || !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(editedUser.email)) {
      showSnackbar('Please enter a valid email address', 'error');
      return;
    }

    try {
      setSendingEmailOtp(true);
      const response = await axios.post(`${API_URL}/api/otp/generate`, {
        email: editedUser.email
      });

      console.log('✅ Email OTP Full Response:', response.data);

      if (response.data?.data?.success === true || response.data?.data?.alreadySent === true ||
        response.data?.success === true || response.data?.alreadySent === true) {
        setEditEmailOtpDialog(true);

        // ✅ Store both timers
        const resendSeconds = response.data?.data?.resendSeconds || response.data?.resendSeconds || 60;
        const expirySeconds = response.data?.data?.expirySeconds || response.data?.expirySeconds || 120;
        setEditEmailOtpResendTime(resendSeconds);
        setEditEmailOtpExpiryTime(expirySeconds);

        const alreadySent = response.data?.data?.alreadySent || response.data?.alreadySent;

        if (alreadySent) {
          setEditEmailOtpStatus('already_sent');
          showSnackbar(
            `OTP already sent. Please wait ${resendSeconds}s or use existing OTP`,
            'info'
          );
        } else {
          setEditEmailOtpStatus('sent');
          showSnackbar('OTP sent to email', 'success');
        }
      } else {
        showSnackbar('Failed to send OTP', 'error');
      }
    } catch (error) {
      console.error('❌ Email OTP Error:', error);

      if (error.response?.data?.alreadySent === true) {
        setEditEmailOtpDialog(true);
        setEditEmailOtpResendTime(error.response.data.resendSeconds || 60);
        setEditEmailOtpExpiryTime(error.response.data.expirySeconds || 120);
        setEditEmailOtpStatus('already_sent');
        showSnackbar(
          error.response.data.message || 'OTP already sent. Please use existing OTP',
          'info'
        );
      } else {
        showSnackbar(error.response?.data?.message || 'Failed to send OTP', 'error');
      }
    } finally {
      setSendingEmailOtp(false);
    }
  };

  // Send OTP for phone verification in edit dialog
  const handleEditSendPhoneOtp = async () => {
    if (!editedUser?.contactNo || !/^\d{10}$/.test(editedUser.contactNo)) {
      showSnackbar('Please enter a valid 10-digit phone number', 'error');
      return;
    }

    try {
      setSendingPhoneOtp(true);
      const response = await axios.post(`${API_URL}/sendmobileotp`, {
        phoneNumber: editedUser.contactNo
      });

      console.log('✅ Phone OTP Full Response:', response.data);

      if (response.data?.data?.success === true || response.data?.data?.alreadySent === true) {
        setEditPhoneOtpDialog(true);

        // ✅ Store both timers
        setEditPhoneOtpResendTime(response.data.data.resendSeconds || 60);
        setEditPhoneOtpExpiryTime(response.data.data.expirySeconds || 120);

        if (response.data.data.alreadySent) {
          setEditPhoneOtpStatus('already_sent');
          showSnackbar(
            `OTP already sent. Please wait ${response.data.data.resendSeconds}s or use existing OTP`,
            'info'
          );
        } else {
          setEditPhoneOtpStatus('sent');
          showSnackbar('OTP sent to phone', 'success');
        }
      } else {
        showSnackbar('Failed to send OTP', 'error');
      }
    } catch (error) {
      console.error('❌ Phone OTP Error:', error);

      if (error.response?.data?.alreadySent === true) {
        setEditPhoneOtpDialog(true);
        setEditPhoneOtpResendTime(error.response.data.resendSeconds || 60);
        setEditPhoneOtpExpiryTime(error.response.data.expirySeconds || 120);
        setEditPhoneOtpStatus('already_sent');
        showSnackbar(
          error.response.data.message || 'OTP already sent. Please use existing OTP',
          'info'
        );
      } else {
        showSnackbar(error.response?.data?.message || 'Failed to send OTP', 'error');
      }
    } finally {
      setSendingPhoneOtp(false);
    }
  };

  // Verify email OTP in edit dialog
  const verifyEditEmailOtp = () => {
    setEditEmailVerified(true);
    setEditEmailOtpDialog(false);
    showSnackbar('Email verified successfully', 'success');
  };

  // Verify phone OTP in edit dialog
  const verifyEditPhoneOtp = () => {
    setEditPhoneVerified(true);
    setEditPhoneOtpDialog(false);
    showSnackbar('Phone verified successfully', 'success');
  };

  const resendEditEmailOtp = async () => {
    try {
      const response = await axios.post(`${API_URL}/api/otp/generate`, {
        email: editedUser.email
      });

      // ✅ Handle both possible structures
      if (response.data?.data?.success === true || response.data?.success === true || response.data === true) {
        showSnackbar('OTP resent successfully', 'success');
      }
    } catch (error) {
      console.error('Failed to resend email OTP:', error);
      throw error;
    }
  };

  const resendEditPhoneOtp = async () => {
    try {
      const response = await axios.post(`${API_URL}/sendmobileotp`, {
        phoneNumber: editedUser.contactNo
      });

      // ✅ Check correct nested path
      if (response.data?.data?.success === true) {
        showSnackbar('OTP resent successfully', 'success');
      }
    } catch (error) {
      console.error('Failed to resend phone OTP:', error);
      throw error;
    }
  };

  const isSaveEnabled = () => {
    const emailChanged = editedUser?.email !== originalEmail;
    const phoneChanged = editedUser?.contactNo !== originalPhone;

    // ✅ Password changed only if it's different from original
    const passwordChanged = editedUser?.password !== originalPassword;
    const passwordsMatch = !passwordChanged || (confirmPassword === editedUser.password);

    const emailVerificationRequired = emailChanged ? editEmailVerified : true;
    const phoneVerificationRequired = phoneChanged ? editPhoneVerified : true;

    console.log('🔍 Save Button Check:', {
      emailChanged,
      phoneChanged,
      passwordChanged,
      passwordsMatch,
      canSave: emailVerificationRequired && phoneVerificationRequired && passwordsMatch
    });

    return emailVerificationRequired && phoneVerificationRequired && passwordsMatch;
  };

  // Handle snackbar close
  const handleCloseSnackbar = () => {
    setSnackbar((prev) => ({
      ...prev,
      open: false,
    }));
  };

  // Add pagination state and handlers
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // Calculate pagination
  const paginatedUsers = useMemo(() => {
    const startIndex = page * rowsPerPage;
    return filteredUsers.slice(startIndex, startIndex + rowsPerPage);
    // return users;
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

  // Handle row click
  const handleRowClick = (user, event) => {
    // Prevent row click when clicking on action buttons
    console.log(user);
    if (event.target.closest(".action-buttons")) {
      return;
    }
    setSelectedUser(user);
  };

  // Check if a user is selected
  const isUserSelected = (userId) => {
    return selectedUser && selectedUser.id === userId;
  };

  // Modify handleEditChange to track changes
  // const handleEditChange = (e) => {
  //   const { name, value } = e.target;
  //   setEditedUser(prev => ({
  //     ...prev,
  //     [name]: value
  //   }));
  //   setHasChanges(true); // Already present, keep it
  // };

  const handleEditChange = (e) => {
    const { name, value } = e.target;

    setEditedUser(prev => ({
      ...prev,
      [name]: value
    }));

    // ✅ Validate field on change
    const error = validateEditField(name, value);
    setErrors(prev => ({
      ...prev,
      [name]: error
    }));

    setHasChanges(true);
  };

  // Add this function after your state declarations
  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({
      open: true,
      message,
      severity,
    });
  };

  // Handle picture change for edit
  const handleEditPictureChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        showSnackbar('File size must be less than 5MB', 'error');
        return;
      }

      // Store the actual file for upload
      setEditedUser(prev => ({
        ...prev,
        pictureFile: file,
        pictureFileName: file.name,
        pictureContentType: file.type,
      }));

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditedUser(prev => ({
          ...prev,
          childPicture: reader.result.split(',')[1], // Base64 for preview
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveEdit = async () => {
    try {
      const formDataToSend = new FormData();

      const childData = {
        id: editedUser.id,
        // Registration number to identify the child
        registrationNo: editedUser.registrationNo,

        // Student Details
        fullname: editedUser.fullname,
        username: editedUser.username,
        password: editedUser.password,
        gender: editedUser.gender,
        dateOfBirth: editedUser.dateOfBirth,

        // Contact Details
        email: editedUser.email,
        contactNo: editedUser.contactNo,

        // Address Details
        country: editedUser.country,
        state: editedUser.state,
        district: editedUser.district,
        belonging: editedUser.belonging?.toLowerCase(),
        cityOrMandal: editedUser.cityOrMandal,
        houseNo: editedUser.houseNo,
        street: editedUser.street,
        address: editedUser.address,

        // Academic Details
        classs: editedUser.currentClass,  // Changed from classs
        group: editedUser.group,           // NEW
        section: editedUser.section,       // NEW
        academicYear: editedUser.academicYear,

        // Parent Details
        parentId: editedUser.parentId || null,

        // Metadata
        lastmodifiedBy: 'admin'
      };

      console.log('Updating child:', childData);
      formDataToSend.append('childData', JSON.stringify(childData));

      // Handle picture if changed
      if (editedUser.pictureFile) {
        formDataToSend.append('childPicture', editedUser.pictureFile);
      }

      showSnackbar('Updating child details...', 'info');

      const response = await axiosInstance.put(`/api/updatechild`, formDataToSend, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      console.log('Update successful:', response.data);
      showSnackbar('Child details updated successfully!', 'success');
      setEditDialogOpen(false);
      setErrors({});
      fetchAllChildren();
    } catch (error) {
      console.error('Error updating child:', error);
      showSnackbar(error.response?.data?.message || 'Failed to update child details', 'error');
    }
  };

  useEffect(() => {
    console.log('🔄 Edit Email OTP Dialog State Changed:', editEmailOtpDialog);
  }, [editEmailOtpDialog]);

  useEffect(() => {
    console.log('🔄 Edit Phone OTP Dialog State Changed:', editPhoneOtpDialog);
  }, [editPhoneOtpDialog]);

  return (
    // <Zoom in={checked} timeout={150}>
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
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", sm: "center" },
              width: "100%",
            }}
          >
            {/* Mobile Layout */}
            <Box
              sx={{
                display: { xs: "flex", sm: "none" },
                justifyContent: "space-between",
                alignItems: "flex-start",
                width: "100%",
                gap: 2,
              }}
            >
              {/* Left side: Header content for mobile */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  flex: 1,
                  minWidth: 0,
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 1,
                    mb: 0.5,
                  }}
                >
                  <Typography
                    variant="h6"
                    fontWeight={700}
                    fontSize="1rem"
                    color="#344767"
                    letterSpacing="0.3px"
                    sx={{
                      lineHeight: 1.2,
                      wordBreak: "break-word",
                    }}
                  >
                    Children Records
                  </Typography>
                  <Chip
                    label={`${filteredUsers.length} children`}
                    size="small"
                    sx={{
                      bgcolor: "#f1f5f9",
                      color: "#64748b",
                      fontWeight: 600,
                      borderRadius: "6px",
                      fontSize: "0.7rem",
                      height: "20px",
                    }}
                  />
                </Box>

                {/* Subheader for mobile */}
                <Typography
                  variant="body2"
                  sx={{
                    color: "#64748b",
                    fontSize: "0.75rem",
                    lineHeight: 1.2,
                    mt: 0.25,
                  }}
                >
                  Manage children with advance features
                </Typography>
              </Box>

              {/* Right side: FAB button for mobile */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "flex-end",
                  flexShrink: 0,
                }}
              >
                <Tooltip title="Register New Student">
                  <Fab
                    color="primary"
                    size="small"
                    onClick={handleRegisterStudent}
                    sx={{
                      background: "linear-gradient(135deg, #f06d24, #d43a82)",
                      "&:hover": {
                        background: "linear-gradient(135deg, #d43a82, #f06d24)",
                      },
                      boxShadow: "0 4px 10px rgba(244, 78, 124, 0.25)",
                      width: "40px",
                      height: "40px",
                      minHeight: "40px",
                    }}
                  >
                    <PersonAddIcon
                      sx={{
                        color: "white",
                        fontSize: "1rem",
                      }}
                    />
                  </Fab>
                </Tooltip>
              </Box>
            </Box>

            {/* Desktop/Tablet Layout - Original structure */}
            <Box
              sx={{
                display: { xs: "none", sm: "flex" },
                alignItems: "center",
                flexWrap: "wrap",
                gap: 1,
                width: "100%",
              }}
            >
              <Typography
                variant="h6"
                fontWeight={700}
                fontSize={{ sm: "1.1rem", md: "1.2rem" }}
                color="#344767"
                letterSpacing="0.3px"
              >
                Children Records
              </Typography>
              <Chip
                label={`${filteredUsers.length} children`}
                size="small"
                sx={{
                  bgcolor: "#f1f5f9",
                  color: "#64748b",
                  fontWeight: 600,
                  borderRadius: "6px",
                }}
              />
            </Box>
          </Box>
        }
        subheader={
          <Typography
            variant="body2"
            sx={{
              color: "#64748b",
              mt: 0.5,
              display: { xs: "none", sm: "block" }, // Hidden on mobile, shown on larger screens
            }}
          >
            Manage children with advance features
          </Typography>
        }
        action={
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              flexDirection: { xs: "column", sm: "row" },
              gap: { xs: 1.5, sm: 2 },
              width: { xs: "100%", sm: "auto" },
              mt: { xs: 2, sm: 0 },
            }}
          >
            {/* Active filters chip */}
            {showActiveFilter && (
              <Chip
                label="Filters Active"
                size="small"
                color="primary"
                variant="outlined"
                onDelete={handleClearFilters}
                sx={{
                  alignSelf: { xs: "flex-start", sm: "auto" },
                }}
              />
            )}

            {/* Search field */}
            <TextField
              placeholder="Search students..."
              variant="outlined"
              size="small"
              value={searchTerm}
              onChange={handleSearch}
              fullWidth
              sx={{
                minWidth: {
                  xs: "100%",
                  sm: "200px",
                  md: "250px",
                },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" sx={{ color: "#94a3b8" }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      size="small"
                      onClick={() => setFilterDrawerOpen(true)}
                      sx={{
                        color:
                          filterDrawerOpen || showActiveFilter
                            ? "primary.main"
                            : "#94a3b8",
                      }}
                    >
                      <FilterListIcon fontSize="small" />
                    </IconButton>
                  </InputAdornment>
                ),
                sx: {
                  borderRadius: "10px",
                  fontSize: { xs: "13px", sm: "14px" },
                  height: { xs: "38px", sm: "42px" },
                },
              }}
            />

            {/* FAB for desktop/tablet - Only shown on sm and up */}
            <Box sx={{ display: { xs: "none", sm: "block" } }}>
              <Tooltip title="Register New Child">
                <Fab
                  color="primary"
                  size="medium"
                  onClick={handleRegisterStudent}
                  sx={{
                    background: "linear-gradient(135deg, #f06d24, #d43a82)",
                    "&:hover": {
                      background: "linear-gradient(135deg, #d43a82, #f06d24)",
                    },
                    boxShadow: "0 4px 10px rgba(244, 78, 124, 0.25)",
                  }}
                >
                  <PersonAddIcon sx={{ color: "white" }} />
                </Fab>
              </Tooltip>
            </Box>

          </Box>
        }
        sx={{
          padding: { xs: "12px", sm: "16px", md: "20px 24px" },
          borderBottom: "1px solid #f1f5f9",
          flexDirection: { xs: "column", sm: "row" },
          ".MuiCardHeader-action": {
            marginTop: { xs: 0, sm: "initial" },
            marginRight: { xs: 0, sm: "initial" },
            alignSelf: { xs: "stretch", sm: "initial" },
            width: { xs: "100%", sm: "auto" },
          },
          ".MuiCardHeader-content": {
            mb: { xs: 1, sm: 0 },
          },
        }}
      />

      <CardContent sx={{ padding: "0", "&:last-child": { paddingBottom: 0 } }}>
        <TableContainer sx={{ overflowX: "auto" }}>
          <Table>
            <TableHead sx={{ backgroundColor: "#f8fafc" }}>
              <TableRow>
                <TableCell
                  align="center"
                  sx={{
                    fontWeight: 600,
                    color: "#64748b",
                    fontSize: "13px",
                    py: 2,
                    pl: 3,
                    width: "60px",
                    borderRight: "1px solid #e2e8f0",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                    }}
                  // onClick={() => requestSort("id")}
                  >
                    S.NO
                    {/* {sortConfig.key === "id" &&
                      (sortConfig.direction === "ascending" ? (
                        <ArrowUpwardIcon
                          fontSize="small"
                          sx={{ ml: 0.5, fontSize: 16 }}
                        />
                      ) : (
                        <ArrowDownwardIcon
                          fontSize="small"
                          sx={{ ml: 0.5, fontSize: 16 }}
                        />
                      ))} */}
                  </Box>
                </TableCell>
                <TableCell
                  align="center"
                  sx={{
                    fontWeight: 600,
                    color: "#64748b",
                    fontSize: "13px",
                    py: 2,
                    minWidth: "180px",
                    borderRight: "1px solid #e2e8f0",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                    }}
                    onClick={() => requestSort("fullname")}
                  >
                    STUDENT
                    {sortConfig.key === "fullname" &&
                      (sortConfig.direction === "ascending" ? (
                        <ArrowUpwardIcon
                          fontSize="small"
                          sx={{ ml: 0.5, fontSize: 16 }}
                        />
                      ) : (
                        <ArrowDownwardIcon
                          fontSize="small"
                          sx={{ ml: 0.5, fontSize: 16 }}
                        />
                      ))}
                  </Box>
                </TableCell>
                {!isMobile && (
                  <TableCell
                    align="center"
                    sx={{
                      fontWeight: 600,
                      color: "#64748b",
                      fontSize: "13px",
                      py: 2,
                      minWidth: "150px",
                      borderRight: "1px solid #e2e8f0",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                      }}
                      onClick={() => requestSort("registrationNo")}
                    >
                      REG NUMBER
                      {sortConfig.key === "registrationNo" &&
                        (sortConfig.direction === "ascending" ? (
                          <ArrowUpwardIcon
                            fontSize="small"
                            sx={{ ml: 0.5, fontSize: 16 }}
                          />
                        ) : (
                          <ArrowDownwardIcon
                            fontSize="small"
                            sx={{ ml: 0.5, fontSize: 16 }}
                          />
                        ))}
                    </Box>
                  </TableCell>
                )}
                <TableCell
                  align="center"
                  sx={{
                    fontWeight: 600,
                    color: "#64748b",
                    fontSize: "13px",
                    py: 2,
                    minWidth: "120px",
                    borderRight: "1px solid #e2e8f0",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                    }}
                    onClick={() => requestSort("username")}
                  >
                    USERNAME
                    {sortConfig.key === "username" &&
                      (sortConfig.direction === "ascending" ? (
                        <ArrowUpwardIcon
                          fontSize="small"
                          sx={{ ml: 0.5, fontSize: 16 }}
                        />
                      ) : (
                        <ArrowDownwardIcon
                          fontSize="small"
                          sx={{ ml: 0.5, fontSize: 16 }}
                        />
                      ))}
                  </Box>
                </TableCell>
                <TableCell
                  align="center"
                  sx={{
                    fontWeight: 600,
                    color: "#64748b",
                    fontSize: "13px",
                    py: 2,
                    minWidth: "100px",
                    borderRight: "1px solid #e2e8f0",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                    }}
                    onClick={() => requestSort("gender")}
                  >
                    GENDER
                    {sortConfig.key === "gender" &&
                      (sortConfig.direction === "ascending" ? (
                        <ArrowUpwardIcon
                          fontSize="small"
                          sx={{ ml: 0.5, fontSize: 16 }}
                        />
                      ) : (
                        <ArrowDownwardIcon
                          fontSize="small"
                          sx={{ ml: 0.5, fontSize: 16 }}
                        />
                      ))}
                  </Box>
                </TableCell>
                <TableCell
                  align="center"
                  sx={{
                    fontWeight: 600,
                    color: "#64748b",
                    fontSize: "13px",
                    py: 2,
                    minWidth: "100px",
                    borderRight: "1px solid #e2e8f0",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                    }}
                    onClick={() => requestSort("dateOfBirth")}
                  >
                    DOB
                    {sortConfig.key === "dateOfBirth" &&
                      (sortConfig.direction === "ascending" ? (
                        <ArrowUpwardIcon
                          fontSize="small"
                          sx={{ ml: 0.5, fontSize: 16 }}
                        />
                      ) : (
                        <ArrowDownwardIcon
                          fontSize="small"
                          sx={{ ml: 0.5, fontSize: 16 }}
                        />
                      ))}
                  </Box>
                </TableCell>
                <TableCell
                  align="center"
                  sx={{
                    fontWeight: 600,
                    color: "#64748b",
                    fontSize: "13px",
                    py: 2,
                    pr: 3,
                    width: "140px",
                  }}
                >
                  ACTIONS
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {paginatedUsers.map((user, index) => (
                <TableRow
                  key={user.id}
                  hover
                  onClick={(e) => handleRowClick(user, e)}
                  sx={{
                    background: isUserSelected(user.id)
                      ? "linear-gradient(135deg, rgba(240, 109, 36, 0.16), rgba(212, 58, 130, 0.16)) !important"
                      : "transparent",
                    transition: "all 0.2s ease",
                    position: "relative",
                    cursor: "pointer",

                    "&:hover": {
                      background: isUserSelected(user.id)
                        ? "linear-gradient(135deg, rgba(240, 109, 36, 0.24), rgba(212, 58, 130, 0.24)) !important"
                        : "#fdecea !important", // darker alternative to #fef2f2
                    },

                    "&::after": {
                      content: '""',
                      position: "absolute",
                      bottom: 0,
                      left: "24px",
                      right: "24px",
                      height: "1px",
                      backgroundColor: "#f1f5f9",
                    },

                    "&:last-child::after": {
                      display: "none",
                    },

                    ...(isUserSelected(user.id) && {
                      //   borderLeft: "4px solid transparent",
                      borderImage:
                        "linear-gradient(135deg, #f06d24, #d43a82) 1",
                    }),
                  }}
                >
                  <TableCell
                    align="center"
                    sx={{
                      fontSize: "14px",
                      color: "#334155",
                      py: 2,
                      pl: 3,
                      borderRight: "1px solid #e2e8f0",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "36px",
                        height: "36px",
                        borderRadius: "8px",
                        background: isUserSelected(user.id)
                          ? "linear-gradient(135deg, #f06d24, #d43a82)"
                          : "#f1f5f9",
                        color: isUserSelected(user.id) ? "#fff" : "#64748b",
                        fontWeight: 600,
                        fontSize: "14px",
                        mx: "auto",
                      }}
                    >
                      {index + 1 + page * rowsPerPage}
                    </Box>
                  </TableCell>
                  <TableCell
                    sx={{
                      py: 2,
                      borderRight: "1px solid #e2e8f0",
                    }}
                  >
                    <Box display="flex" alignItems="center" gap={2}>
                      <Avatar
                        sx={{
                          width: 42,
                          height: 42,
                          borderRadius: "10px",
                          fontWeight: 600,
                          fontSize: "16px",
                          bgcolor:
                            user.gender === "male" ? "#e0f2fe" : "#fce7f3",
                          color: user.gender === "male" ? "#0284c7" : "#be185d",
                          position: "relative",
                          zIndex: 0,
                          ...(isUserSelected(user.id) && {
                            background:
                              "linear-gradient(135deg, #f06d24, #d43a82)",
                            padding: "2px",
                            "&::before": {
                              content: '""',
                              position: "absolute",
                              top: "2px",
                              left: "2px",
                              right: "2px",
                              bottom: "2px",
                              borderRadius: "8px", // inner radius = outer - padding
                              background:
                                user.gender === "male" ? "#e0f2fe" : "#fce7f3",
                              zIndex: -1,
                            },
                          }),
                        }}
                      >
                        {user.fullname[0].toUpperCase()}
                      </Avatar>
                      <Box>
                        <Typography
                          sx={{
                            ...(isUserSelected(user.id)
                              ? {
                                background:
                                  "linear-gradient(135deg, #f06d24, #d43a82)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                fontWeight: 600, // Bold when selected
                              }
                              : {
                                color: "#334155",
                                fontWeight: 400,
                              }),
                          }}
                        >
                          {user.fullname}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "13px",
                            lineHeight: 1.4,
                            ...(isUserSelected(user.id)
                              ? {
                                background:
                                  "linear-gradient(135deg, #f06d24, #d43a82)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                // fontWeight: 600, // Bold when selected
                              }
                              : {
                                color: "#64748b", // Default color
                                fontWeight: 400, // Normal when not selected
                              }),
                          }}
                        >
                          {user.email}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  {!isMobile && (
                    <TableCell
                      align="center"
                      sx={{
                        fontSize: "14px",
                        py: 2,
                        borderRight: "1px solid #e2e8f0",
                        ...(isUserSelected(user.id)
                          ? {
                            background:
                              "linear-gradient(135deg, #f06d24, #d43a82)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            fontWeight: 600, // Slightly bold when selected
                          }
                          : {
                            color: "#334155",
                            fontWeight: 400, // Normal when not selected
                          }),
                      }}
                    >
                      {user.registrationNo}
                    </TableCell>
                  )}
                  <TableCell
                    align="center"
                    sx={{
                      fontSize: "14px",
                      py: 2,
                      borderRight: "1px solid #e2e8f0",
                      ...(isUserSelected(user.id)
                        ? {
                          background:
                            "linear-gradient(135deg, #f06d24, #d43a82)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          fontWeight: 600, // Slightly bold when selected
                        }
                        : {
                          color: "#334155",
                          fontWeight: 400, // Normal when not selected
                        }),
                    }}
                  >
                    {user.username}
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{
                      py: 2,
                      borderRight: "1px solid #e2e8f0",
                    }}
                  >
                    <Chip
                      label={user.gender}
                      icon={
                        user.gender.toLocaleLowerCase() === "male" ? (
                          <ManIcon sx={{ fontSize: "20px" }} />
                        ) : (
                          <WomanIcon sx={{ fontSize: "20px" }} />
                        )
                      }
                      size="small"
                      sx={{
                        backgroundColor:
                          user.gender === "male" ? "#e0f2fe" : "#fce7f3",
                        color: user.gender === "male" ? "#0284c7" : "#be185d",
                        fontSize: "13px",
                        fontWeight: 600,
                        height: "28px",
                        borderRadius: "6px",
                        "& .MuiChip-icon": {
                          fontSize: "20px",
                          marginLeft: "4px",
                        },
                      }}
                    />
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{
                      fontSize: "14px",
                      py: 2,
                      borderRight: "1px solid #e2e8f0",
                      ...(isUserSelected(user.id)
                        ? {
                          background:
                            "linear-gradient(135deg, #f06d24, #d43a82)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          fontWeight: 600, // Slightly bold when selected
                        }
                        : {
                          color: "#334155",
                          fontWeight: 400, // Normal when not selected
                        }),
                    }}
                  >
                    {format(user.dateOfBirth, "dd/MM/yyyy")}
                  </TableCell>
                  <TableCell align="center" sx={{ py: 2, pr: 3 }}>
                    <Box
                      className="action-buttons"
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        gap: 1.5,
                      }}
                    >
                      <Tooltip title="View Details" arrow>
                        <IconButton
                          size="small"
                          onClick={() => handleViewDetails(user.id)}
                          sx={{
                            color: "#1E88E5",
                            backgroundColor: "#E3F2FD",
                            width: 40,
                            height: 40,
                            borderRadius: "12px",
                            boxShadow: "0 2px 6px rgba(30, 136, 229, 0.15)",
                            transition: "all 0.2s ease-in-out",
                            "&:hover": {
                              backgroundColor: "#BBDEFB",
                              transform: "translateY(-2px)",
                              boxShadow: "0 4px 10px rgba(30, 136, 229, 0.25)",
                            },
                          }}
                        >
                          <VisibilityOutlinedIcon sx={{ fontSize: "20px" }} />
                        </IconButton>
                      </Tooltip>

                      <Tooltip title="Edit Child" arrow>
                        <IconButton
                          size="small"
                          onClick={() => handleEditStudent(user.id)}
                          sx={{
                            color: "#F57C00",
                            backgroundColor: "#FFF3E0",
                            width: 40,
                            height: 40,
                            borderRadius: "12px",
                            boxShadow: "0 2px 6px rgba(245, 124, 0, 0.15)",
                            transition: "all 0.2s ease-in-out",
                            "&:hover": {
                              backgroundColor: "#FFE0B2",
                              transform: "translateY(-2px)",
                              boxShadow: "0 4px 10px rgba(245, 124, 0, 0.25)",
                            },
                          }}
                        >
                          <EditOutlinedIcon sx={{ fontSize: "20px" }} />
                        </IconButton>
                      </Tooltip>

                      {/* <Tooltip title="Delete Child" arrow>
                        <IconButton
                          size="small"
                          onClick={() => handleDeleteClick(user.id)}
                          sx={{
                            color: "#D32F2F",
                            backgroundColor: "#FFEBEE",
                            width: 40,
                            height: 40,
                            borderRadius: "12px",
                            boxShadow: "0 2px 6px rgba(211, 47, 47, 0.15)",
                            transition: "all 0.2s ease-in-out",
                            "&:hover": {
                              backgroundColor: "#FFCDD2",
                              transform: "translateY(-2px)",
                              boxShadow: "0 4px 10px rgba(211, 47, 47, 0.25)",
                            },
                          }}
                        >
                          <DeleteOutlineIcon sx={{ fontSize: "20px" }} />
                        </IconButton>
                      </Tooltip> */}

                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {filteredUsers.length === 0 ? (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              py: 5,
            }}
          >
            <PersonIcon sx={{ fontSize: 48, color: "#94a3b8", mb: 2 }} />
            <Typography variant="h6" sx={{ color: "#64748b", fontWeight: 600 }}>
              No students found
            </Typography>
            <Typography variant="body2" sx={{ color: "#94a3b8", mt: 1 }}>
              Try adjusting your search or filter criteria
            </Typography>
            <Button
              variant="outlined"
              onClick={handleClearFilters}
              sx={{
                mt: 2,
                borderRadius: "8px",
                textTransform: "none",
                fontWeight: 600,
              }}
            >
              Clear Filters
            </Button>
          </Box>
        ) : (
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              px: 3,
              py: 2,
              borderTop: "1px solid #e2e8f0",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Typography variant="body2" sx={{ color: "#64748b", mr: 2 }}>
                Rows per page:
              </Typography>
              <Select
                value={rowsPerPage}
                onChange={handleChangeRowsPerPage}
                size="small"
                sx={{
                  height: "32px",
                  minWidth: "80px",
                  fontSize: "14px",
                  "& .MuiSelect-select": { py: 0.5 },
                  borderRadius: "6px",
                }}
              >
                {[5, 10, 25, 50].map((option) => (
                  <MenuItem
                    key={option}
                    value={option}
                    sx={{ fontSize: "14px" }}
                  >
                    {option}
                  </MenuItem>
                ))}
              </Select>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Typography variant="body2" sx={{ color: "#64748b", mr: 2 }}>
                {page * rowsPerPage + 1}-
                {Math.min((page + 1) * rowsPerPage, filteredUsers.length)} of{" "}
                {filteredUsers.length}
              </Typography>
              <IconButton
                disabled={page === 0}
                onClick={(e) => handleChangePage(e, page - 1)}
                size="small"
                sx={{
                  color: page === 0 ? "#cbd5e1" : "#64748b",
                  "&:hover": {
                    backgroundColor: page === 0 ? "transparent" : "#f1f5f9",
                  },
                  mr: 1,
                }}
              >
                <ChevronLeftIcon />
              </IconButton>
              <IconButton
                disabled={
                  page >= Math.ceil(filteredUsers.length / rowsPerPage) - 1
                }
                onClick={(e) => handleChangePage(e, page + 1)}
                size="small"
                sx={{
                  color:
                    page >= Math.ceil(filteredUsers.length / rowsPerPage) - 1
                      ? "#cbd5e1"
                      : "#64748b",
                  "&:hover": {
                    backgroundColor:
                      page >= Math.ceil(filteredUsers.length / rowsPerPage) - 1
                        ? "transparent"
                        : "#f1f5f9",
                  },
                }}
              >
                <ChevronRightIcon />
              </IconButton>
            </Box>
          </Box>
        )}
      </CardContent>

      {/* View Student Details Dialog */}
      {/* <Dialog
        open={viewDialogOpen}
        onClose={() => setViewDialogOpen(false)}
        TransitionComponent={Zoom}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: (theme) => ({
            borderRadius: "20px",
            p: {
              xs: 2,
              sm: 3,
            },
            mx: {
              xs: 2,
              sm: "auto",
            },
            boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
            border: "1px solid rgba(0, 0, 0, 0.05)",
            backgroundColor: "rgba(255,255,255,0.98)",
            backdropFilter: "blur(6px)",
          }),
        }}
      >
        {selectedUser && (
          <>
            <DialogTitle
              sx={{
                pb: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Typography
                variant="h6"
                component="span"
                fontWeight={700}
                color="#1e293b"
                sx={{
                  textAlign: "center",
                  mb: 2,
                  fontSize: "1.1rem",
                }}
              >
                Child Details
              </Typography>

              <IconButton
                size="small"
                onClick={() => setViewDialogOpen(false)}
                sx={{
                  color: "#94a3b8",
                  "&:hover": {
                    backgroundColor: "rgba(148, 163, 184, 0.08)",
                  },
                }}
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            </DialogTitle>

            <DialogContent sx={{ pt: 4, overflowY: "auto" }}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  mt: 2,
                  mb: 4,
                  textAlign: "center",
                }}
              >
                <Avatar
                  sx={{
                    width: 90,
                    height: 90,
                    mb: 2.5,
                    borderRadius: "50%",
                    bgcolor:
                      selectedUser.gender === "male"
                        ? "rgba(56, 189, 248, 0.15)"
                        : "rgba(216, 80, 152, 0.15)",
                    color:
                      selectedUser.gender === "male" ? "#0284c7" : "#be185d",
                    fontWeight: 700,
                    fontSize: "32px",
                    boxShadow:
                      selectedUser.gender === "male"
                        ? "0 0 0 4px rgba(56, 189, 248, 0.1)"
                        : "0 0 0 4px rgba(244, 114, 182, 0.1)",
                  }}
                >
                  {selectedUser.initial}
                </Avatar>

                <Typography
                  variant="h5"
                  fontWeight={700}
                  color="#1e293b"
                  sx={{ fontSize: { xs: "1.2rem", sm: "1.5rem" } }}
                >
                  {selectedUser.fullname}
                </Typography>

                <Chip
                  label={selectedUser.gender}
                  icon={
                    selectedUser.gender === "male" ? (
                      <ManIcon fontSize="small" />
                    ) : (
                      <WomanIcon fontSize="small" />
                    )
                  }
                  size="small"
                  sx={{
                    mt: 1.5,
                    backgroundColor:
                      selectedUser.gender === "male"
                        ? "rgba(56, 189, 248, 0.12)"
                        : "rgba(244, 114, 182, 0.12)",
                    color:
                      selectedUser.gender === "male" ? "#0284c7" : "#be185d",
                    fontSize: "12px",
                    fontWeight: 600,
                    height: "28px",
                    borderRadius: "14px",
                    px: 1.5,
                    "& .MuiChip-icon": {
                      fontSize: "16px",
                      marginLeft: "4px",
                    },
                  }}
                />
              </Box>

              <Divider sx={{ mb: 3, opacity: 0.6 }} />

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "1fr 1fr",
                  },
                  gap: 2.5,
                }}
              >
                {[
                  {
                    icon: <BadgeIcon sx={{ fontSize: "28px" }} />,
                    label: "Registration Number",
                    value: selectedUser.registrationNo,
                  },
                  {
                    icon: <PersonIcon sx={{ fontSize: "28px" }} />,
                    label: "Username",
                    value: selectedUser.username,
                  },
                  {
                    icon: <EmailIcon sx={{ fontSize: "28px" }} />,
                    label: "Email Address",
                    value: selectedUser.email,
                  },
                  {
                    icon: <CakeIcon sx={{ fontSize: "28px" }} />,
                    label: "Date of Birth",
                    value: format(
                      new Date(selectedUser.dateOfBirth),
                      "dd/MM/yyyy"
                    ),
                  },
                ].map((item, index) => (
                  <Paper
                    key={index}
                    sx={{
                      p: 3,
                      borderRadius: "20px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      background: cardColors[index % cardColors.length],
                      border: "1px solid rgba(226, 232, 240, 0.6)",
                      boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: "0 12px 28px rgba(0, 0, 0, 0.12)",
                      },
                    }}
                  >
                    <Box sx={{ color: "#4b5563", mb: 1.5 }}>{item.icon}</Box>
                    <Typography
                      variant="body2"
                      color="#475569"
                      fontWeight={500}
                      gutterBottom
                    >
                      {item.label}
                    </Typography>
                    <Typography
                      variant="body1"
                      color="#0f172a"
                      fontWeight={600}
                      sx={{
                        wordWrap: "break-word",
                        overflowWrap: "anywhere",
                        textAlign: "center",
                      }}
                    >
                      {item.value}
                    </Typography>
                  </Paper>
                ))}
              </Box>
            </DialogContent>

            <DialogActions
              sx={{
                px: 3,
                pb: 2,
                display: "flex",
                justifyContent: "center",
                flexWrap: "wrap",
                gap: 2,
              }}
            >
              <Button
                variant="outlined"
                onClick={() => setViewDialogOpen(false)}
                sx={{
                  borderRadius: "10px",
                  textTransform: "none",
                  fontWeight: 600,
                  px: 3,
                  py: 1.1,
                  minWidth: 140,
                  borderColor: "#e2e8f0",
                  color: "#475569",
                  boxShadow: "0 1px 2px rgba(0,0,0,0.06)",
                  "&:hover": {
                    backgroundColor: "#f8fafc",
                    borderColor: "#cbd5e1",
                    boxShadow: "0 2px 4px rgba(0,0,0,0.08)",
                  },
                }}
              >
                Close
              </Button>

              <Button
                variant="contained"
                onClick={() => {
                  setViewDialogOpen(false);
                  handleEditStudent(selectedUser.id);
                }}
                startIcon={<EditIcon fontSize="small" />}
                sx={{
                  borderRadius: "10px",
                  textTransform: "none",
                  fontWeight: 600,
                  px: 3,
                  py: 1.1,
                  minWidth: 140,
                  background: "linear-gradient(135deg, #f06d24, #d43a82)",
                  color: "#fff",
                  boxShadow: "0 4px 10px rgba(244, 78, 124, 0.2)",
                  transition: "all 0.25s ease-in-out",
                  "&:hover": {
                    background: "linear-gradient(135deg, #d43a82, #f06d24)",
                    boxShadow: "0 6px 14px rgba(244, 78, 124, 0.3)",
                  },
                }}
              >
                Edit Child
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog> */}

      {/* View Student Details Dialog - Enhanced with Headers and Proper Spacing */}
      <Dialog
        open={viewDialogOpen}
        onClose={() => setViewDialogOpen(false)}
        TransitionComponent={Zoom}
        maxWidth="lg" // Changed from 'md' to 'lg' for wider dialog
        fullWidth
        PaperProps={{
          sx: (theme) => ({
            borderRadius: '20px',
            p: { xs: 2, sm: 4 }, // Increased padding
            mx: { xs: 2, sm: 'auto' },
            boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
            border: '1px solid rgba(0, 0, 0, 0.05)',
            backgroundColor: 'rgba(255,255,255,0.98)',
            backdropFilter: 'blur(6px)',
          }),
        }}
      >
        {selectedUser && (
          <>
            <DialogTitle sx={{ pb: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Typography
                variant="h6"
                component="span"
                fontWeight={700}
                color="#1e293b"
                sx={{
                  textAlign: 'center',
                  mb: 2,
                  fontSize: '1.25rem',
                }}
              >
                Child Details
              </Typography>
              <IconButton
                size="small"
                onClick={() => setViewDialogOpen(false)}
                sx={{
                  color: '#94a3b8',
                  '&:hover': {
                    backgroundColor: 'rgba(148, 163, 184, 0.08)',
                  },
                }}
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            </DialogTitle>

            <DialogContent sx={{ pt: 4, pb: 3, overflowY: 'auto' }}>
              {/* Child Photo and Basic Info */}
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  mb: 5,
                  textAlign: 'center',
                }}
              >
                {/* Display Child Picture if available */}
                {selectedUser.childPicture ? (
                  <Avatar
                    src={`data:${selectedUser.pictureContentType};base64,${selectedUser.childPicture}`}
                    sx={{
                      width: 100,
                      height: 100,
                      mb: 2.5,
                      borderRadius: '50%',
                      boxShadow:
                        selectedUser.gender === 'male'
                          ? '0 0 0 4px rgba(56, 189, 248, 0.15)'
                          : '0 0 0 4px rgba(244, 114, 182, 0.15)',
                    }}
                  />
                ) : (
                  <Avatar
                    sx={{
                      width: 100,
                      height: 100,
                      mb: 2.5,
                      borderRadius: '50%',
                      bgcolor:
                        selectedUser.gender === 'male'
                          ? 'rgba(56, 189, 248, 0.15)'
                          : 'rgba(216, 80, 152, 0.15)',
                      color: selectedUser.gender === 'male' ? '#0284c7' : '#be185d',
                      fontWeight: 700,
                      fontSize: '36px',
                      boxShadow:
                        selectedUser.gender === 'male'
                          ? '0 0 0 4px rgba(56, 189, 248, 0.15)'
                          : '0 0 0 4px rgba(244, 114, 182, 0.15)',
                    }}
                  >
                    {selectedUser.fullname?.charAt(0)?.toUpperCase()}
                  </Avatar>
                )}

                <Typography variant="h5" fontWeight={700} color="#1e293b" sx={{ fontSize: { xs: '1.3rem', sm: '1.6rem' }, mb: 1 }}>
                  {selectedUser.fullname}
                </Typography>

                <Chip
                  label={selectedUser.gender?.charAt(0).toUpperCase() + selectedUser.gender?.slice(1)}
                  icon={selectedUser.gender === 'male' ? <ManIcon fontSize="small" /> : <WomanIcon fontSize="small" />}
                  size="small"
                  sx={{
                    backgroundColor:
                      selectedUser.gender === 'male' ? 'rgba(56, 189, 248, 0.12)' : 'rgba(244, 114, 182, 0.12)',
                    color: selectedUser.gender === 'male' ? '#0284c7' : '#be185d',
                    fontSize: '13px',
                    fontWeight: 600,
                    height: '30px',
                    borderRadius: '15px',
                    px: 2,
                    '& .MuiChip-icon': {
                      fontSize: '18px',
                      marginLeft: '4px',
                    },
                  }}
                />
              </Box>

              {/* PERSONAL INFORMATION SECTION */}
              <Box sx={{ mb: 5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                  <Typography
                    variant="subtitle2"
                    sx={{
                      fontWeight: 600,
                      fontSize: 13,
                      textTransform: 'uppercase',
                      letterSpacing: 1,
                      color: '#64748B',
                    }}
                  >
                    <PersonIcon fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
                    Personal Information
                  </Typography>
                  <Divider sx={{ flexGrow: 1 }} />
                </Box>

                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }, // 3 cards per row
                    gap: 3, // Increased gap
                  }}
                >
                  {[
                    {
                      icon: <BadgeIcon sx={{ fontSize: 28 }} />,
                      label: 'Registration Number',
                      value: selectedUser.registrationNo,
                    },
                    {
                      icon: <PersonIcon sx={{ fontSize: 28 }} />,
                      label: 'Username',
                      value: selectedUser.username,
                    },
                    {
                      icon: <CakeIcon sx={{ fontSize: 28 }} />,
                      label: 'Date of Birth',
                      value: format(new Date(selectedUser.dateOfBirth), 'dd/MM/yyyy'),
                    },
                  ]
                    .filter((item) => item.value)
                    .map((item, index) => (
                      <Paper
                        key={index}
                        sx={{
                          p: 3,
                          borderRadius: '20px',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          background: cardColors[index % cardColors.length],
                          border: '1px solid rgba(226, 232, 240, 0.6)',
                          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            transform: 'translateY(-4px)',
                            boxShadow: '0 12px 28px rgba(0, 0, 0, 0.12)',
                          },
                        }}
                      >
                        <Box sx={{ color: '#4b5563', mb: 1.5 }}>{item.icon}</Box>
                        <Typography variant="body2" color="#475569" fontWeight={500} gutterBottom>
                          {item.label}
                        </Typography>
                        <Typography
                          variant="body1"
                          color="#0f172a"
                          fontWeight={600}
                          sx={{
                            wordWrap: 'break-word',
                            overflowWrap: 'anywhere',
                            textAlign: 'center',
                          }}
                        >
                          {item.value}
                        </Typography>
                      </Paper>
                    ))}
                </Box>
              </Box>

              {/* CONTACT DETAILS SECTION */}
              <Box sx={{ mb: 5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                  <Typography
                    variant="subtitle2"
                    sx={{
                      fontWeight: 600,
                      fontSize: 13,
                      textTransform: 'uppercase',
                      letterSpacing: 1,
                      color: '#64748B',
                    }}
                  >
                    <PhoneIcon fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
                    Contact Details
                  </Typography>
                  <Divider sx={{ flexGrow: 1 }} />
                </Box>

                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
                    gap: 3,
                  }}
                >
                  {[
                    {
                      icon: <EmailIcon sx={{ fontSize: 28 }} />,
                      label: 'Email Address',
                      value: selectedUser.email,
                    },
                    {
                      icon: <PhoneIcon sx={{ fontSize: 28 }} />,
                      label: 'Contact Number',
                      value: selectedUser.contactNo,
                    },
                  ]
                    .filter((item) => item.value)
                    .map((item, index) => (
                      <Paper
                        key={index}
                        sx={{
                          p: 3,
                          borderRadius: '20px',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          background: cardColors[(index + 2) % cardColors.length],
                          border: '1px solid rgba(226, 232, 240, 0.6)',
                          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            transform: 'translateY(-4px)',
                            boxShadow: '0 12px 28px rgba(0, 0, 0, 0.12)',
                          },
                        }}
                      >
                        <Box sx={{ color: '#4b5563', mb: 1.5 }}>{item.icon}</Box>
                        <Typography variant="body2" color="#475569" fontWeight={500} gutterBottom>
                          {item.label}
                        </Typography>
                        <Typography
                          variant="body1"
                          color="#0f172a"
                          fontWeight={600}
                          sx={{
                            wordWrap: 'break-word',
                            overflowWrap: 'anywhere',
                            textAlign: 'center',
                          }}
                        >
                          {item.value}
                        </Typography>
                      </Paper>
                    ))}
                </Box>
              </Box>

              {/* ADDRESS DETAILS SECTION */}
              {/* <Box sx={{ mb: 5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                  <Typography
                    variant="subtitle2"
                    sx={{
                      fontWeight: 600,
                      fontSize: 13,
                      textTransform: 'uppercase',
                      letterSpacing: 1,
                      color: '#64748B',
                    }}
                  >
                    <PersonIcon fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
                    Address Details
                  </Typography>
                  <Divider sx={{ flexGrow: 1 }} />
                </Box>

                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
                    gap: 3,
                  }}
                >
                  {[
                    {
                      icon: <PersonIcon sx={{ fontSize: 28 }} />,
                      label: 'Country',
                      value: selectedUser.country,
                    },
                    {
                      icon: <PersonIcon sx={{ fontSize: 28 }} />,
                      label: 'State',
                      value: selectedUser.state,
                    },
                    {
                      icon: <PersonIcon sx={{ fontSize: 28 }} />,
                      label: 'District',
                      value: selectedUser.district,
                    },
                    {
                      icon: <PersonIcon sx={{ fontSize: 28 }} />,
                      label: 'Belonging',
                      value: selectedUser.belonging?.charAt(0).toUpperCase() + selectedUser.belonging?.slice(1),
                    },
                    {
                      icon: <PersonIcon sx={{ fontSize: 28 }} />,
                      label: selectedUser.belonging === 'city' ? 'City' : 'Mandal',
                      value: selectedUser.cityOrMandal,
                    },
                    {
                      icon: <PersonIcon sx={{ fontSize: 28 }} />,
                      label: 'House Number',
                      value: selectedUser.houseNo,
                    },
                    {
                      icon: <PersonIcon sx={{ fontSize: 28 }} />,
                      label: 'Street',
                      value: selectedUser.street,
                    },
                  ]
                    .filter((item) => item.value)
                    .map((item, index) => (
                      <Paper
                        key={index}
                        sx={{
                          p: 3,
                          borderRadius: '20px',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          background: cardColors[index % cardColors.length],
                          border: '1px solid rgba(226, 232, 240, 0.6)',
                          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            transform: 'translateY(-4px)',
                            boxShadow: '0 12px 28px rgba(0, 0, 0, 0.12)',
                          },
                        }}
                      >
                        <Box sx={{ color: '#4b5563', mb: 1.5 }}>{item.icon}</Box>
                        <Typography variant="body2" color="#475569" fontWeight={500} gutterBottom>
                          {item.label}
                        </Typography>
                        <Typography
                          variant="body1"
                          color="#0f172a"
                          fontWeight={600}
                          sx={{
                            wordWrap: 'break-word',
                            overflowWrap: 'anywhere',
                            textAlign: 'center',
                          }}
                        >
                          {item.value}
                        </Typography>
                      </Paper>
                    ))}

                  {selectedUser.address && (
                    <Paper
                      sx={{
                        p: 3,
                        borderRadius: '20px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        background: cardColors[0],
                        border: '1px solid rgba(226, 232, 240, 0.6)',
                        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
                        transition: 'all 0.3s ease',
                        gridColumn: { xs: '1', sm: '1 / -1' }, // Full width
                        '&:hover': {
                          transform: 'translateY(-4px)',
                          boxShadow: '0 12px 28px rgba(0, 0, 0, 0.12)',
                        },
                      }}
                    >
                      <Box sx={{ color: '#4b5563', mb: 1.5 }}>
                        <PersonIcon sx={{ fontSize: 28 }} />
                      </Box>
                      <Typography variant="body2" color="#475569" fontWeight={500} gutterBottom>
                        Full Address
                      </Typography>
                      <Typography
                        variant="body1"
                        color="#0f172a"
                        fontWeight={600}
                        sx={{
                          wordWrap: 'break-word',
                          overflowWrap: 'anywhere',
                          textAlign: 'center',
                        }}
                      >
                        {selectedUser.address}
                      </Typography>
                    </Paper>
                  )}
                </Box>
              </Box> */}

              {/* ADDRESS DETAILS SECTION */}
              <Box sx={{ mb: 5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                  <Typography
                    variant="subtitle2"
                    sx={{
                      fontWeight: 600,
                      fontSize: 13,
                      textTransform: 'uppercase',
                      letterSpacing: 1,
                      color: '#64748B',
                    }}
                  >
                    <PersonIcon fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
                    Address Details
                  </Typography>
                  <Divider sx={{ flexGrow: 1 }} />
                </Box>

                {/* First Row - 3 Cards: Country, State, District */}
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }, // 3 cards per row
                    gap: 3,
                    mb: 3,
                  }}
                >
                  {[
                    {
                      icon: <PersonIcon sx={{ fontSize: 28 }} />,
                      label: 'Country',
                      value: selectedUser.country,
                    },
                    {
                      icon: <PersonIcon sx={{ fontSize: 28 }} />,
                      label: 'State',
                      value: selectedUser.state,
                    },
                    {
                      icon: <PersonIcon sx={{ fontSize: 28 }} />,
                      label: 'District',
                      value: selectedUser.district,
                    },
                  ]
                    .filter((item) => item.value)
                    .map((item, index) => (
                      <Paper
                        key={index}
                        sx={{
                          p: 3,
                          borderRadius: '20px',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          background: cardColors[index % cardColors.length],
                          border: '1px solid rgba(226, 232, 240, 0.6)',
                          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            transform: 'translateY(-4px)',
                            boxShadow: '0 12px 28px rgba(0, 0, 0, 0.12)',
                          },
                        }}
                      >
                        <Box sx={{ color: '#4b5563', mb: 1.5 }}>{item.icon}</Box>
                        <Typography variant="body2" color="#475569" fontWeight={500} gutterBottom>
                          {item.label}
                        </Typography>
                        <Typography
                          variant="body1"
                          color="#0f172a"
                          fontWeight={600}
                          sx={{
                            wordWrap: 'break-word',
                            overflowWrap: 'anywhere',
                            textAlign: 'center',
                          }}
                        >
                          {item.value}
                        </Typography>
                      </Paper>
                    ))}
                </Box>

                {/* Second Row - 4 Cards: Belonging, City, House Number, Street */}
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, // 4 cards per row
                    gap: 3,
                    mb: 3,
                  }}
                >
                  {[
                    {
                      icon: <PersonIcon sx={{ fontSize: 28 }} />,
                      label: 'Belonging',
                      value: selectedUser.belonging?.charAt(0).toUpperCase() + selectedUser.belonging?.slice(1),
                    },
                    {
                      icon: <PersonIcon sx={{ fontSize: 28 }} />,
                      label: selectedUser.belonging === 'city' ? 'City' : 'Mandal',
                      value: selectedUser.cityOrMandal,
                    },
                    {
                      icon: <PersonIcon sx={{ fontSize: 28 }} />,
                      label: 'House Number',
                      value: selectedUser.houseNo,
                    },
                    {
                      icon: <PersonIcon sx={{ fontSize: 28 }} />,
                      label: 'Street',
                      value: selectedUser.street,
                    },
                  ]
                    .filter((item) => item.value)
                    .map((item, index) => (
                      <Paper
                        key={index}
                        sx={{
                          p: 3,
                          borderRadius: '20px',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          background: cardColors[index % cardColors.length],
                          border: '1px solid rgba(226, 232, 240, 0.6)',
                          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            transform: 'translateY(-4px)',
                            boxShadow: '0 12px 28px rgba(0, 0, 0, 0.12)',
                          },
                        }}
                      >
                        <Box sx={{ color: '#4b5563', mb: 1.5 }}>{item.icon}</Box>
                        <Typography variant="body2" color="#475569" fontWeight={500} gutterBottom>
                          {item.label}
                        </Typography>
                        <Typography
                          variant="body1"
                          color="#0f172a"
                          fontWeight={600}
                          sx={{
                            wordWrap: 'break-word',
                            overflowWrap: 'anywhere',
                            textAlign: 'center',
                          }}
                        >
                          {item.value}
                        </Typography>
                      </Paper>
                    ))}
                </Box>

                {/* Third Row - Full Address (Full Width) */}
                {selectedUser.address && (
                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: '1fr',
                      gap: 3,
                    }}
                  >
                    <Paper
                      sx={{
                        p: 3,
                        borderRadius: '20px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        background: cardColors[0],
                        border: '1px solid rgba(226, 232, 240, 0.6)',
                        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          transform: 'translateY(-4px)',
                          boxShadow: '0 12px 28px rgba(0, 0, 0, 0.12)',
                        },
                      }}
                    >
                      <Box sx={{ color: '#4b5563', mb: 1.5 }}>
                        <PersonIcon sx={{ fontSize: 28 }} />
                      </Box>
                      <Typography variant="body2" color="#475569" fontWeight={500} gutterBottom>
                        Full Address
                      </Typography>
                      <Typography
                        variant="body1"
                        color="#0f172a"
                        fontWeight={600}
                        sx={{
                          wordWrap: 'break-word',
                          overflowWrap: 'anywhere',
                          textAlign: 'center',
                        }}
                      >
                        {selectedUser.address}
                      </Typography>
                    </Paper>
                  </Box>
                )}
              </Box>

              {/* ACADEMIC DETAILS SECTION */}
              {/* ACADEMIC DETAILS SECTION */}
              <Box sx={{ mb: 5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                  <Typography variant="subtitle2" sx={{
                    fontWeight: 600,
                    fontSize: 13,
                    textTransform: 'uppercase',
                    letterSpacing: 1,
                    color: '#64748B',
                  }}>
                    <BadgeIcon fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
                    Academic Details
                  </Typography>
                  <Divider sx={{ flexGrow: 1 }} />
                </Box>

                <Box sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
                  gap: 3
                }}>
                  {[
                    { icon: <BadgeIcon sx={{ fontSize: 28 }} />, label: 'Group', value: selectedUser.groupName || 'N/A' },
                    { icon: <BadgeIcon sx={{ fontSize: 28 }} />, label: 'Class', value: selectedUser.classs || 'N/A' },
                    { icon: <BadgeIcon sx={{ fontSize: 28 }} />, label: 'Section', value: selectedUser.section || 'N/A' },
                    { icon: <BadgeIcon sx={{ fontSize: 28 }} />, label: 'Academic Year', value: selectedUser.academicYear || 'N/A' },
                  ].filter(item => item.value && item.value !== 'N/A').map((item, index) => (
                    <Paper key={index} sx={{
                      p: 3,
                      borderRadius: '20px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      background: cardColors[index % cardColors.length],
                      border: '1px solid rgba(226, 232, 240, 0.6)',
                      boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: '0 12px 28px rgba(0, 0, 0, 0.12)',
                      }
                    }}>
                      <Box sx={{ color: '#4b5563', mb: 1.5 }}>
                        {item.icon}
                      </Box>
                      <Typography variant="body2" color="#475569" fontWeight={500} gutterBottom>
                        {item.label}
                      </Typography>
                      <Typography variant="body1" color="#0f172a" fontWeight={600} sx={{
                        wordWrap: 'break-word',
                        overflowWrap: 'anywhere',
                        textAlign: 'center',
                      }}>
                        {item.value}
                      </Typography>
                    </Paper>
                  ))}
                </Box>
              </Box>

              {/* PARENT DETAILS SECTION - Only show if parentId exists */}
              {selectedUser.parentId && (
                <Box sx={{ mb: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                    <Typography
                      variant="subtitle2"
                      sx={{
                        fontWeight: 600,
                        fontSize: 13,
                        textTransform: 'uppercase',
                        letterSpacing: 1,
                        color: '#64748B',
                      }}
                    >
                      <PersonIcon fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
                      Parent Details
                    </Typography>
                    <Divider sx={{ flexGrow: 1 }} />
                  </Box>

                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
                      gap: 3,
                    }}
                  >
                    <Paper
                      sx={{
                        p: 3,
                        borderRadius: '20px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        background: cardColors[3],
                        border: '1px solid rgba(226, 232, 240, 0.6)',
                        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          transform: 'translateY(-4px)',
                          boxShadow: '0 12px 28px rgba(0, 0, 0, 0.12)',
                        },
                      }}
                    >
                      <Box sx={{ color: '#4b5563', mb: 1.5 }}>
                        <PersonIcon sx={{ fontSize: 28 }} />
                      </Box>
                      <Typography variant="body2" color="#475569" fontWeight={500} gutterBottom>
                        Parent ID
                      </Typography>
                      <Typography
                        variant="body1"
                        color="#0f172a"
                        fontWeight={600}
                        sx={{
                          wordWrap: 'break-word',
                          overflowWrap: 'anywhere',
                          textAlign: 'center',
                        }}
                      >
                        {selectedUser.parentId}
                      </Typography>
                    </Paper>
                  </Box>
                </Box>
              )}
            </DialogContent>

            <DialogActions sx={{ px: 4, pb: 3, display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 2 }}>
              <Button
                variant="outlined"
                onClick={() => setViewDialogOpen(false)}
                sx={{
                  borderRadius: '10px',
                  textTransform: 'none',
                  fontWeight: 600,
                  px: 4,
                  py: 1.2,
                  minWidth: 140,
                  borderColor: '#e2e8f0',
                  color: '#475569',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
                  '&:hover': {
                    backgroundColor: '#f8fafc',
                    borderColor: '#cbd5e1',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.08)',
                  },
                }}
              >
                Close
              </Button>

              <Button
                variant="contained"
                onClick={() => {
                  setViewDialogOpen(false);
                  handleEditStudent(selectedUser.id);
                }}
                startIcon={<EditIcon fontSize="small" />}
                sx={{
                  borderRadius: '10px',
                  textTransform: 'none',
                  fontWeight: 600,
                  px: 4,
                  py: 1.2,
                  minWidth: 140,
                  background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                  color: '#fff',
                  boxShadow: '0 4px 10px rgba(244, 78, 124, 0.2)',
                  transition: 'all 0.25s ease-in-out',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #d43a82, #f06d24)',
                    boxShadow: '0 6px 14px rgba(244, 78, 124, 0.3)',
                  },
                }}
              >
                Edit Child
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>


      {/* Edit Child Dialog - Full Registration-like Form */}
      <Dialog
        open={editDialogOpen}
        onClose={() => setEditDialogOpen(false)}
        TransitionComponent={Zoom}
        maxWidth="lg"
        fullWidth
        PaperProps={{
          sx: (theme) => ({
            borderRadius: '20px',
            p: { xs: 2, sm: 3 },
            mx: { xs: 2, sm: 'auto' },
            boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
            border: '1px solid rgba(0, 0, 0, 0.05)',
            backgroundColor: 'rgba(255,255,255,0.98)',
            backdropFilter: 'blur(6px)',
          }),
        }}
      >
        <DialogTitle
          sx={{
            pb: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Typography variant="h6" fontWeight={700} color="#334155">
            Edit Child Details
          </Typography>
          <IconButton
            size="small"
            onClick={() => setEditDialogOpen(false)}
            sx={{ color: '#64748b' }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ pt: 2, overflowY: 'auto' }}>
          {editedUser && (
            <Box component="form" noValidate autoComplete="off">
              <Grid container spacing={2}>
                {/* Student Details Section */}
                <Grid size={{ xs: 12 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                    <Typography
                      variant="subtitle2"
                      sx={{
                        fontWeight: 600,
                        fontSize: 13,
                        textTransform: 'uppercase',
                        letterSpacing: 1,
                        color: '#64748B',
                      }}
                    >
                      Student Details
                    </Typography>
                    <Divider sx={{ flexGrow: 1 }} />
                  </Box>
                </Grid>

                {/* Full Name */}
                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Student Full Name"
                    name="fullname"
                    value={editedUser.fullname || ''}
                    onChange={handleEditChange}
                    variant="outlined"
                    required
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}
                  />
                </Grid>

                {/* Registration Number - Now Editable */}
                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Registration Number"
                    name="registrationNo"
                    value={editedUser.registrationNo || ''}
                    onChange={handleEditChange}
                    variant="outlined"
                    required
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}
                  />
                </Grid>

                {/* Date of Birth */}
                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Date of Birth"
                    name="dateOfBirth"
                    type="date"
                    value={editedUser.dateOfBirth ? editedUser.dateOfBirth.split('T')[0] : ''}
                    onChange={handleEditChange}
                    variant="outlined"
                    required
                    InputLabelProps={{ shrink: true }}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}
                  />
                </Grid>

                {/* Username - Now Editable */}
                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Username"
                    name="username"
                    value={editedUser.username || ''}
                    onChange={handleEditChange}
                    variant="outlined"
                    required
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}
                  />
                </Grid>

                {/* Gender */}
                <Grid size={{ xs: 12, sm: 4 }}>
                  <FormControl fullWidth size="small">
                    <InputLabel id="gender-label">Gender</InputLabel>
                    <Select
                      labelId="gender-label"
                      id="gender"
                      name="gender"
                      value={editedUser.gender || ''}
                      label="Gender"
                      onChange={handleEditChange}
                      sx={{ borderRadius: '10px' }}
                    >
                      <MenuItem value="male">Male</MenuItem>
                      <MenuItem value="female">Female</MenuItem>
                      <MenuItem value="other">Other</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                {/* Password & Confirm Password Section */}
                <Grid size={{ xs: 12 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2, mt: 2 }}>
                    <Typography
                      variant="subtitle2"
                      sx={{
                        fontWeight: 600,
                        fontSize: 13,
                        textTransform: 'uppercase',
                        letterSpacing: 1,
                        color: '#64748B',
                      }}
                    >
                      Password (Leave blank to keep current)
                    </Typography>
                    <Divider sx={{ flexGrow: 1 }} />
                  </Box>
                </Grid>

                {/* Password */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    size="small"
                    label="New Password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={editedUser.password || ''}
                    onChange={handleEditChange}
                    variant="outlined"
                    placeholder="Enter new password (optional)"
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword(!showPassword)}
                            edge="end"
                          >
                            {showPassword ? <VisibilityIcon /> : <VisibilityOffIcon />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}
                  />
                </Grid>

                {/* Confirm Password */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Confirm Password"
                    name="confirmPassword"
                    type={showConfirmPasswordEdit ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    variant="outlined"
                    placeholder="Confirm new password"
                    error={editedUser.password && confirmPassword && editedUser.password !== confirmPassword}
                    helperText={
                      editedUser.password && confirmPassword && editedUser.password !== confirmPassword
                        ? 'Passwords do not match'
                        : ''
                    }
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowConfirmPasswordEdit(!showConfirmPasswordEdit)}
                            edge="end"
                          >
                            {showConfirmPasswordEdit ? <VisibilityIcon /> : <VisibilityOffIcon />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}
                  />
                </Grid>

                {/* Contact Details Section */}
                <Grid size={{ xs: 12 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2, mt: 2 }}>
                    <Typography
                      variant="subtitle2"
                      sx={{
                        fontWeight: 600,
                        fontSize: 13,
                        textTransform: 'uppercase',
                        letterSpacing: 1,
                        color: '#64748B',
                      }}
                    >
                      Contact Details (Verify if changed)
                    </Typography>
                    <Divider sx={{ flexGrow: 1 }} />
                  </Box>
                </Grid>

                {/* Email with Verification */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    label="Email"
                    name="email"
                    type="email"
                    value={editedUser?.email || ''}
                    onChange={handleEditEmailChange}
                    variant="outlined"
                    required
                    sx={textFieldStyle}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Email color="action" />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          {editEmailVerified ? (
                            <Tooltip title="Email Verified">
                              <Check sx={{ color: '#4caf50' }} />
                            </Tooltip>
                          ) : (
                            <Button
                              variant="contained"
                              size="small"
                              onClick={handleEditSendEmailOtp}
                              disabled={
                                sendingEmailOtp ||
                                !editedUser?.email ||
                                !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(editedUser.email)
                              }
                              sx={{
                                background: sendingEmailOtp
                                  ? '#cccccc'
                                  // : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                  : "linear-gradient(135deg, #f06d24, #d43a82)",
                                color: '#fff',
                                fontWeight: 600,
                                textTransform: 'none',
                                fontSize: '0.75rem',
                                padding: '4px 12px',
                                minWidth: '80px',
                                borderRadius: '6px',
                                boxShadow: '0 2px 8px rgba(102, 126, 234, 0.3)',
                                '&:hover': {
                                  // background: 'linear-gradient(135deg, #5568d3 0%, #6a3f92 100%)',
                                  background: "linear-gradient(135deg, #f06d24, #d43a82)",
                                  boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)',
                                },
                                '&:disabled': {
                                  background: '#e0e0e0',
                                  color: '#9e9e9e',
                                  boxShadow: 'none',
                                },
                              }}
                              startIcon={
                                sendingEmailOtp ? (
                                  <CircularProgress size={14} sx={{ color: '#fff' }} />
                                ) : null
                              }
                            >
                              {sendingEmailOtp ? 'Sending...' : 'Verify'}
                            </Button>
                          )}
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>

                {/* Contact Number with Verification */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    label="Contact Number"
                    name="contactNo"
                    type="tel"
                    value={editedUser?.contactNo || ''}
                    onChange={handleEditPhoneChange}
                    variant="outlined"
                    required
                    inputProps={{ maxLength: 10 }}
                    sx={textFieldStyle}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Phone color="action" />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          {editPhoneVerified ? (
                            <Tooltip title="Phone Verified">
                              <Check sx={{ color: '#4caf50' }} />
                            </Tooltip>
                          ) : (
                            <Button
                              variant="contained"
                              size="small"
                              onClick={handleEditSendPhoneOtp}
                              disabled={
                                sendingPhoneOtp ||
                                !editedUser?.contactNo ||
                                !/^\d{10}$/.test(editedUser.contactNo)
                              }
                              sx={{
                                background: sendingPhoneOtp
                                  ? '#cccccc'
                                  // : 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                                  : "linear-gradient(135deg, #f06d24, #d43a82)",
                                color: '#fff',
                                fontWeight: 600,
                                textTransform: 'none',
                                fontSize: '0.75rem',
                                padding: '4px 12px',
                                minWidth: '80px',
                                borderRadius: '6px',
                                boxShadow: '0 2px 8px rgba(245, 87, 108, 0.3)',
                                '&:hover': {
                                  // background: 'linear-gradient(135deg, #e082ea 0%, #e4465b 100%)',
                                  background: "linear-gradient(135deg, #f06d24, #d43a82)",
                                  boxShadow: '0 4px 12px rgba(245, 87, 108, 0.4)',
                                },
                                '&:disabled': {
                                  background: '#e0e0e0',
                                  color: '#9e9e9e',
                                  boxShadow: 'none',
                                },
                              }}
                              startIcon={
                                sendingPhoneOtp ? (
                                  <CircularProgress size={14} sx={{ color: '#fff' }} />
                                ) : null
                              }
                            >
                              {sendingPhoneOtp ? 'Sending...' : 'Verify'}
                            </Button>
                          )}
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>

                {/* Address Section */}
                <Grid size={{ xs: 12 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2, mt: 2 }}>
                    <Typography
                      variant="subtitle2"
                      sx={{
                        fontWeight: 600,
                        fontSize: 13,
                        textTransform: 'uppercase',
                        letterSpacing: 1,
                        color: '#64748B',
                      }}
                    >
                      Address
                    </Typography>
                    <Divider sx={{ flexGrow: 1 }} />
                  </Box>
                </Grid>

                {/* Country - Autocomplete */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Autocomplete
                    options={countryOptions}
                    value={editedUser.country || ''}
                    onChange={(e, newValue) => {
                      handleEditChange({ target: { name: 'country', value: newValue || '' } });
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Country"
                        required
                        error={!!errors.country}
                        helperText={errors.country}
                        size="small"
                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}
                      />
                    )}
                  />
                </Grid>

                {/* State - Autocomplete */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Autocomplete
                    options={stateOptions}
                    value={editedUser.state || ''}
                    onChange={(e, newValue) => {
                      handleEditChange({ target: { name: 'state', value: newValue || '' } });
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="State"
                        required
                        error={!!errors.state}
                        helperText={errors.state}
                        size="small"
                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}
                      />
                    )}
                  />
                </Grid>

                {/* District - Autocomplete */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Autocomplete
                    options={districtOptions}
                    value={editedUser.district || ''}
                    onChange={(e, newValue) => {
                      handleEditChange({ target: { name: 'district', value: newValue || '' } });
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="District"
                        required
                        error={!!errors.district}
                        helperText={errors.district}
                        size="small"
                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}
                      />
                    )}
                  />
                </Grid>

                {/* Belonging - Select */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <FormControl fullWidth size="small" error={!!errors.belonging}>
                    <InputLabel>Belonging *</InputLabel>
                    <Select
                      name="belonging"
                      value={editedUser.belonging || ''}
                      label="Belonging *"
                      onChange={handleEditChange}
                      sx={{ borderRadius: '10px' }}
                    >
                      {belongingOptions.map((option) => (
                        <MenuItem key={option} value={option}>
                          {option}
                        </MenuItem>
                      ))}
                    </Select>
                    {errors.belonging && (
                      <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 2 }}>
                        {errors.belonging}
                      </Typography>
                    )}
                  </FormControl>
                </Grid>

                {/* City/Mandal - Dynamic Autocomplete based on Belonging */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Autocomplete
                    options={editedUser.belonging === 'City' ? cityOptions : mandalOptions}
                    value={editedUser.cityOrMandal || ''}
                    onChange={(e, newValue) => {
                      handleEditChange({ target: { name: 'cityOrMandal', value: newValue || '' } });
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label={editedUser.belonging === 'City' ? 'City' : 'Mandal'}
                        required
                        error={!!errors.cityOrMandal}
                        helperText={errors.cityOrMandal}
                        size="small"
                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}
                      />
                    )}
                  />
                </Grid>

                {/* House Number */}
                <Grid size={{ xs: 12, sm: 3 }}>
                  <TextField
                    fullWidth
                    size="small"
                    label="House Number"
                    name="houseNo"
                    value={editedUser.houseNo || ''}
                    onChange={handleEditChange}
                    variant="outlined"
                    required
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}
                  />
                </Grid>

                {/* Street */}
                <Grid size={{ xs: 12, sm: 3 }}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Street"
                    name="street"
                    value={editedUser.street || ''}
                    onChange={handleEditChange}
                    variant="outlined"
                    required
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}
                  />
                </Grid>

                {/* Additional Address */}
                <Grid size={{ xs: 12 }}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Additional Address Details"
                    name="address"
                    value={editedUser.address || ''}
                    onChange={handleEditChange}
                    variant="outlined"
                    multiline
                    rows={2}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}
                  />
                </Grid>

                {/* Academic Details Section */}
                {/* Academic Details Section */}
                <Grid size={{ xs: 12 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2, mt: 2 }}>
                    <Typography variant="subtitle2" sx={{
                      fontWeight: 600,
                      fontSize: 13,
                      textTransform: 'uppercase',
                      letterSpacing: 1,
                      color: '#64748B',
                    }}>
                      Academic Details
                    </Typography>
                    <Divider sx={{ flexGrow: 1 }} />
                  </Box>
                </Grid>

                {/* Group Dropdown */}
                <Grid size={{ xs: 12, sm: 4 }}>
                  <Autocomplete
                    size="small"
                    options={groupOptions}
                    value={groupOptions.find(g => g.id === editedUser.group) || null}
                    onChange={handleEditGroupChange}
                    getOptionLabel={(option) => option.label}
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
                        sx={{ '.MuiOutlinedInput-root': { borderRadius: '10px' } }}
                      />
                    )}
                  />
                </Grid>

                {/* Class Dropdown */}
                <Grid size={{ xs: 12, sm: 4 }}>
                  <Autocomplete
                    size="small"
                    options={editClassOptions}
                    value={editClassOptions.find(c => c.value === editedUser.currentClass) || null}
                    onChange={handleEditClassChange}
                    getOptionLabel={(option) => option.label}
                    isOptionEqualToValue={(option, value) => option.value === value.value}
                    disabled={!editedUser.group || editClassOptions.length === 0}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Class"
                        variant="outlined"
                        fullWidth
                        error={!!errors.currentClass}
                        helperText={errors.currentClass || (!editedUser.group ? 'Please select group first' : '')}
                        required
                        sx={{ '.MuiOutlinedInput-root': { borderRadius: '10px' } }}
                      />
                    )}
                  />
                </Grid>

                {/* Section Dropdown */}
                <Grid size={{ xs: 12, sm: 4 }}>
                  <Autocomplete
                    size="small"
                    options={editSectionOptions}
                    value={editedUser.section || null}
                    onChange={handleEditSectionChange}
                    disabled={!editedUser.currentClass || editSectionOptions.length === 0}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Section"
                        variant="outlined"
                        fullWidth
                        error={!!errors.section}
                        helperText={errors.section || (!editedUser.currentClass ? 'Please select class first' : '')}
                        required
                        sx={{ '.MuiOutlinedInput-root': { borderRadius: '10px' } }}
                      />
                    )}
                  />
                </Grid>

                {/* Academic Year */}
                <Grid size={{ xs: 12, sm: 12 }}>
                  <Autocomplete
                    options={academicYearOptions}
                    value={editedUser.academicYear}
                    onChange={(e, newValue) => handleEditChange({ target: { name: 'academicYear', value: newValue } })}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Academic Year"
                        required
                        error={!!errors.academicYear}
                        helperText={errors.academicYear}
                        size="small"
                        sx={{ '.MuiOutlinedInput-root': { borderRadius: '10px' } }}
                      />
                    )}
                  />
                </Grid>

                {/* Parent Details Section */}
                <Grid size={{ xs: 12 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2, mt: 2 }}>
                    <Typography
                      variant="subtitle2"
                      sx={{
                        fontWeight: 600,
                        fontSize: 13,
                        textTransform: 'uppercase',
                        letterSpacing: 1,
                        color: '#64748B',
                      }}
                    >
                      Parent Details
                    </Typography>
                    <Divider sx={{ flexGrow: 1 }} />
                  </Box>
                </Grid>

                {/* Parent ID */}
                <Grid size={{ xs: 12 }}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Parent ID (Optional)"
                    name="parentId"
                    value={editedUser.parentId || ''}
                    onChange={handleEditChange}
                    variant="outlined"
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}
                  />
                </Grid>

                {/* Child Picture Section */}
                <Grid size={{ xs: 12 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2, mt: 2 }}>
                    <Typography
                      variant="subtitle2"
                      sx={{
                        fontWeight: 600,
                        fontSize: 13,
                        textTransform: 'uppercase',
                        letterSpacing: 1,
                        color: '#64748B',
                      }}
                    >
                      Child Picture (Optional)
                    </Typography>
                    <Divider sx={{ flexGrow: 1 }} />
                  </Box>
                </Grid>

                {/* Picture Preview and Upload */}
                <Grid size={{ xs: 12 }}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                    {editedUser.childPicture && (
                      <Avatar
                        src={`data:${editedUser.pictureContentType};base64,${editedUser.childPicture}`}
                        sx={{ width: 120, height: 120, borderRadius: '10px' }}
                      />
                    )}
                    <Button
                      variant="outlined"
                      startIcon={<CloudUploadIcon />}
                      component="label"
                      sx={{
                        borderRadius: '10px',
                        textTransform: 'none',
                      }}
                    >
                      {editedUser.childPicture ? 'Change Picture' : 'Upload Picture'}
                      <VisuallyHiddenInput
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleEditPictureChange(e)}
                      />
                    </Button>
                    <Typography variant="caption" color="text.secondary">
                      Max size: 5MB (PNG, JPG, JPEG)
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </Box>
          )}
        </DialogContent>

        <DialogActions
          sx={{
            px: 3,
            pb: 2,
            display: 'flex',
            justifyContent: 'center',
            gap: 2,
          }}
        >
          <Button
            variant="outlined"
            onClick={() => setEditDialogOpen(false)}
            sx={{
              borderRadius: '10px',
              textTransform: 'none',
              fontWeight: 600,
              px: 3,
              py: 1.1,
              minWidth: 140,
              borderColor: '#e2e8f0',
              color: '#475569',
            }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSaveEdit}
            startIcon={<SaveIcon fontSize="small" />}
            disabled={!isSaveEnabled()}
            sx={{
              borderRadius: '10px',
              textTransform: 'none',
              fontWeight: 600,
              px: 3,
              py: 1.1,
              minWidth: 140,
              background: 'linear-gradient(135deg, #f06d24, #d43a82)',
              color: '#fff',
              boxShadow: '0 4px 10px rgba(244, 78, 124, 0.2)',
              '&:hover': {
                background: 'linear-gradient(135deg, #d43a82, #f06d24)',
                boxShadow: '0 6px 14px rgba(244, 78, 124, 0.3)',
              },
              '&:disabled': {
                background: '#cccccc',
                color: '#666666',
              },
            }}
          >
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>

      {/* Email OTP Dialog for Edit */}
      <EnhancedOtpDialog
        open={editEmailOtpDialog}
        onClose={() => setEditEmailOtpDialog(false)}
        otpType="email"
        contact={editedUser?.email}
        onVerify={verifyEditEmailOtp}
        generatedOtp={editGeneratedEmailOtp}
        status={editEmailOtpStatus}
        resendTime={editEmailOtpResendTime}    // ✅ Pass resend time
        expiryTime={editEmailOtpExpiryTime}    // ✅ Pass expiry time
        onResendOtp={resendEditEmailOtp}
      />

      {/* Phone OTP Dialog for Edit */}
      <EnhancedOtpDialog
        open={editPhoneOtpDialog}
        onClose={() => setEditPhoneOtpDialog(false)}
        otpType="phone"
        contact={editedUser?.contactNo}
        onVerify={verifyEditPhoneOtp}
        generatedOtp={editGeneratedPhoneOtp}
        status={editPhoneOtpStatus}
        resendTime={editPhoneOtpResendTime}    // ✅ Pass resend time
        expiryTime={editPhoneOtpExpiryTime}    // ✅ Pass expiry time
        onResendOtp={resendEditPhoneOtp}
      />

      {/* Register Student Dialog */}
      <Dialog
        open={registerDialogOpen}
        onClose={() => setRegisterDialogOpen(false)}
        TransitionComponent={Zoom}
        maxWidth="lg"
        fullWidth
        PaperProps={{
          sx: (theme) => ({
            borderRadius: "20px",
            p: {
              xs: 2,
              sm: 3,
            },
            mx: {
              xs: 2,
              sm: "auto",
            },
            boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
            border: "1px solid rgba(0, 0, 0, 0.05)",
            backgroundColor: "rgba(255,255,255,0.98)",
            backdropFilter: "blur(6px)",
          }),
        }}
      >
        <DialogTitle
          sx={{
            pb: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography variant="h6" fontWeight={700} color="#334155">
            Register New Child
          </Typography>
          <IconButton
            size="small"
            onClick={() => setRegisterDialogOpen(false)}
            sx={{ color: "#64748b" }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </DialogTitle>

        <DialogContent>
          {/* <LoginCard> */}

          <Box
            component="form"
            noValidate
            autoComplete="off"
            onSubmit={handleSubmit}
          >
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
                    School Administrator Details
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

              {/* Admin Full Name */}
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  size="small"
                  fullWidth
                  label="School Admin Name"
                  variant="outlined"
                  name="adminFullName"
                  value={formData.adminFullName}
                  onChange={handleInputChange}
                  error={!!errors.adminFullName}
                  helperText={errors.adminFullName}
                  sx={textFieldStyle}
                  required
                />
              </Grid>

              {/* Admin Passcode */}
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  size="small"
                  fullWidth
                  label="School Admin Passcode"
                  variant="outlined"
                  name="adminPasscode"
                  type={showPasscode ? "text" : "password"}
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
                          {showPasscode ? (
                            <VisibilityIcon />
                          ) : (
                            <VisibilityOffIcon />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={textFieldStyle}
                />
              </Grid>

              {/* Username */}
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                  size="small"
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
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                  size="small"
                  fullWidth
                  label="Password"
                  variant="outlined"
                  name="password"
                  type={showPassword ? "text" : "password"}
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
                          {showPassword ? (
                            <VisibilityIcon />
                          ) : (
                            <VisibilityOffIcon />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={textFieldStyle}
                />
              </Grid>

              {/* Confirm Password */}
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                  size="small"
                  fullWidth
                  label="Confirm Password"
                  variant="outlined"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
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
                          {showConfirmPassword ? (
                            <VisibilityIcon />
                          ) : (
                            <VisibilityOffIcon />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={textFieldStyle}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  size="small"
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
                            <Check
                              className="check-icon"
                              sx={{ color: "green" }}
                            />
                          </InputAdornment>
                        ) : (
                          <Button
                            variant="contained"
                            color="primary"
                            size="small"
                            onClick={handleSendEmailOtp}
                            disabled={!formData.email || !!errors.email}
                            sx={{ borderRadius: "20px", minWidth: "80px" }}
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
                  size="small"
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
                            <Check
                              className="check-icon"
                              sx={{ color: "green" }}
                            />
                          </InputAdornment>
                        ) : (
                          <Button
                            variant="contained"
                            color="primary"
                            size="small"
                            onClick={handleSendPhoneOtp}
                            disabled={
                              !formData.contactNumber || !!errors.contactNumber
                            }
                            sx={{ borderRadius: "20px", minWidth: "80px" }}
                          >
                            Verify
                          </Button>
                        )}
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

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
                  {/* Section Header - School Details */}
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
                        School Details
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

                  {/* School Name */}
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Autocomplete
                      options={schoolNames}
                      value={formData.schoolName}
                      onChange={(e, newValue) =>
                        handleAutocompleteChange("schoolName", newValue)
                      }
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
                    />
                  </Grid>

                  {/* School Registration Number */}
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      size="small"
                      fullWidth
                      label="School Registration Number"
                      variant="outlined"
                      name="schoolRegistrationNumber"
                      value={formData.schoolRegistrationNumber}
                      onChange={handleInputChange}
                      error={!!errors.schoolRegistrationNumber}
                      helperText={errors.schoolRegistrationNumber}
                      required
                      sx={textFieldStyle}
                    />
                  </Grid>

                  {/* School Type */}
                  <Grid size={{ xs: 12, sm: 3 }}>
                    <FormControl
                      fullWidth
                      size="small"
                      error={!!errors.schoolType}
                      required
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: "25px",
                        },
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

                  {/* School Passcode */}
                  <Grid size={{ xs: 12, sm: 3 }}>
                    <TextField
                      size="small"
                      fullWidth
                      label="School Passcode"
                      variant="outlined"
                      name="schoolPasscode"
                      value={formData.schoolPasscode}
                      onChange={handleInputChange}
                      error={!!errors.schoolPasscode}
                      helperText={errors.schoolPasscode}
                      required
                      sx={textFieldStyle}
                    />
                  </Grid>

                  {/* School ID */}
                  <Grid size={{ xs: 12, sm: 3 }}>
                    <TextField
                      size="small"
                      fullWidth
                      label="School ID"
                      variant="outlined"
                      name="schoolId"
                      value={formData.schoolId}
                      onChange={handleInputChange}
                      error={!!errors.schoolId}
                      helperText={errors.schoolId}
                      required
                      sx={textFieldStyle}
                    />
                  </Grid>

                  {/* School Admin ID */}
                  <Grid size={{ xs: 12, sm: 3 }}>
                    <TextField
                      size="small"
                      fullWidth
                      label="School Admin ID"
                      variant="outlined"
                      name="schoolAdminId"
                      value={formData.schoolAdminId}
                      onChange={handleInputChange}
                      error={!!errors.schoolAdminId}
                      helperText={errors.schoolAdminId}
                      required
                      sx={textFieldStyle}
                    />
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
                        School Address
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

                  {/* City/Mandal */}
                  <Grid size={{ xs: 12, sm: 4 }}>
                    <Autocomplete
                      options={["Mandal", "City"]}
                      value={formData.belongingTo}
                      onChange={(e, newValue) =>
                        handleAutocompleteChange("belongingTo", newValue)
                      }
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

                  {/* Building Number */}
                  <Grid size={{ xs: 12, sm: 4 }}>
                    <TextField
                      size="small"
                      fullWidth
                      label="Building Number"
                      variant="outlined"
                      name="buildingNumber"
                      value={formData.buildingNumber}
                      onChange={handleInputChange}
                      error={!!errors.buildingNumber}
                      helperText={errors.buildingNumber}
                      required
                      sx={textFieldStyle}
                    />
                  </Grid>

                  {/* Street */}
                  <Grid size={{ xs: 12, sm: 4 }}>
                    <TextField
                      size="small"
                      fullWidth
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

                  {/* School Address - takes 8/12 */}
                  <Grid size={{ xs: 12, sm: 8 }}>
                    <TextField
                      size="small"
                      fullWidth
                      label="School Address"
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
                        "& .MuiOutlinedInput-root": {
                          borderRadius: "16px",
                        },
                        height: "100%",
                      }}
                    />
                  </Grid>

                  {/* Right side - stacked State & Country in remaining 4/12 */}
                  <Grid size={{ xs: 12, sm: 4 }}>
                    <Grid
                      container
                      direction="column"
                      spacing={2}
                      sx={{ height: "100%" }}
                    >
                      {/* State */}
                      <Grid>
                        <Autocomplete
                          options={stateOptions}
                          value={formData.state}
                          onChange={(e, newValue) =>
                            handleAutocompleteChange("state", newValue)
                          }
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
                              sx={{
                                "& .MuiOutlinedInput-root": {
                                  borderRadius: "16px",
                                },
                              }}
                            />
                          )}
                        />
                      </Grid>

                      {/* PIN Code */}
                      <Grid>
                        <TextField
                          size="small"
                          fullWidth
                          label="PIN Code"
                          variant="outlined"
                          name="pinCode"
                          value={formData.pinCode}
                          onChange={handleInputChange}
                          error={!!errors.pinCode}
                          helperText={errors.pinCode}
                          required
                          sx={textFieldStyle}
                        />
                      </Grid>
                    </Grid>
                  </Grid>

                  {/* Country */}
                  <Grid size={{ xs: 12, sm: 4 }}>
                    <Autocomplete
                      options={countryOptions}
                      value={formData.country}
                      onChange={(e, newValue) =>
                        handleAutocompleteChange("country", newValue)
                      }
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
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              borderRadius: "16px",
                            },
                          }}
                        />
                      )}
                    />
                  </Grid>
                  {/* School Landline */}
                  <Grid size={{ xs: 12, sm: 4 }}>
                    <TextField
                      size="small"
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
                  {/* School Contact Number */}
                  <Grid size={{ xs: 12, sm: 4 }}>
                    <TextField
                      size="small"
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

                  <Grid size={{ xs: 12, sm: 12 }}>
                    <Box
                      onDrop={handleDrop}
                      onDragOver={(e) => e.preventDefault()}
                      sx={{
                        border: "2px dashed",
                        borderColor: errors.schoolLogo
                          ? "error.main"
                          : "grey.400",
                        borderRadius: 4,
                        p: 2,
                        textAlign: "center",
                        backgroundColor: "#fafafa",
                        cursor: "pointer",
                        transition: "0.3s",
                        "&:hover": {
                          backgroundColor: "#f0f0f0",
                        },
                      }}
                    >
                      {formData.schoolLogo ? (
                        <>
                          <Avatar
                            alt="School Logo"
                            src={URL.createObjectURL(formData.schoolLogo)}
                            sx={{ width: 100, height: 100, mx: "auto", mb: 1 }}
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
                            sx={{ mt: 1, mb: 2, textTransform: "none" }}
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

                      {/* Upload button */}
                      <Button
                        component="label"
                        variant="outlined"
                        fullWidth
                        startIcon={<CloudUploadIcon />}
                        sx={{
                          borderRadius: "25px",
                          mt: 2,
                          textTransform: "none",
                          borderColor: errors.schoolLogo ? "red" : undefined,
                          color: errors.schoolLogo ? "red" : undefined,
                        }}
                      >
                        {formData.schoolLogo
                          ? "Change Logo"
                          : "Upload School Logo"}
                        <VisuallyHiddenInput onChange={handleFileUpload} />
                      </Button>

                      {/* Error or hint */}
                      {errors.schoolLogo ? (
                        <Typography variant="caption" color="error" mt={1}>
                          {errors.schoolLogo}
                        </Typography>
                      ) : (
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          mt={1}
                        >
                          Max size: 5MB
                        </Typography>
                      )}
                    </Box>
                  </Grid>
                </>
              )}
            </Grid>
          </Box>
          {/* </LoginCard> */}
        </DialogContent>

        <DialogActions
          sx={{
            px: 3,
            pb: 2,
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Button
            variant="outlined"
            onClick={() => setRegisterDialogOpen(false)}
            sx={{
              borderRadius: "10px",
              textTransform: "none",
              fontWeight: 600,
              px: 3,
              py: 1.1,
              minWidth: 160,
              borderColor: "#e2e8f0",
              color: "#475569",
              boxShadow: "0 1px 2px rgba(0,0,0,0.06)",
              "&:hover": {
                backgroundColor: "#f8fafc",
                borderColor: "#cbd5e1",
                boxShadow: "0 2px 4px rgba(0,0,0,0.08)",
              },
            }}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={() => {
              setViewDialogOpen(false);
              handleSaveRegister();
            }}
            startIcon={<SaveIcon fontSize="small" />}
            sx={{
              borderRadius: "10px",
              textTransform: "none",
              fontWeight: 600,
              px: 3,
              py: 1.1,
              minWidth: 140,
              background: "linear-gradient(135deg, #f06d24, #d43a82)",
              color: "#fff",
              boxShadow: "0 4px 10px rgba(244, 78, 124, 0.2)",
              transition: "all 0.25s ease-in-out",
              "&:hover": {
                background: "linear-gradient(135deg, #d43a82, #f06d24)",
                boxShadow: "0 6px 14px rgba(244, 78, 124, 0.3)",
              },
            }}
          >
            Register
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        TransitionComponent={Zoom}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: (theme) => ({
            borderRadius: "20px",
            p: {
              xs: 2,
              sm: 3,
            },
            mx: {
              xs: 2,
              sm: "auto",
            },
            boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
            border: "1px solid rgba(0, 0, 0, 0.05)",
            backgroundColor: "rgba(255,255,255,0.98)",
            backdropFilter: "blur(6px)",
          }),
        }}
      >
        <DialogTitle
          sx={{
            pb: 1,
            textAlign: "center",
            fontWeight: 700,
            fontSize: "1.1rem",
            color: "#334155",
          }}
        >
          Confirm Deletion
        </DialogTitle>

        <DialogContent>
          <DialogContentText
            sx={{
              color: "#64748b",
              textAlign: "center",
              fontSize: {
                xs: "14px",
                sm: "15px",
              },
            }}
          >
            Are you sure you want to delete this child? This action cannot be
            undone.
          </DialogContentText>
        </DialogContent>

        <DialogActions
          sx={{
            px: 2,
            pb: 2,
            pt: 1,
            display: "flex",
            flexDirection: {
              xs: "column",
              sm: "row",
            },
            justifyContent: "center",
            gap: 2,
          }}
        >
          <Button
            variant="outlined"
            onClick={() => setDeleteDialogOpen(false)}
            sx={{
              borderRadius: "10px",
              textTransform: "none",
              fontWeight: 600,
              px: 3,
              py: 1.1,
              width: {
                xs: "100%",
                sm: "auto",
              },
              borderColor: "#e2e8f0",
              color: "#475569",
              boxShadow: "0 1px 2px rgba(0,0,0,0.06)",
              "&:hover": {
                backgroundColor: "#f8fafc",
                borderColor: "#cbd5e1",
                boxShadow: "0 2px 4px rgba(0,0,0,0.08)",
              },
            }}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={() => {
              setViewDialogOpen(false);
              handleConfirmDelete();
            }}
            startIcon={<DeleteIcon fontSize="small" />}
            sx={{
              borderRadius: "10px",
              textTransform: "none",
              fontWeight: 600,
              px: 3,
              py: 1.1,
              width: {
                xs: "100%",
                sm: "auto",
              },
              background: "linear-gradient(135deg, #f06d24, #d43a82)",
              color: "#fff",
              boxShadow: "0 4px 10px rgba(244, 78, 124, 0.2)",
              transition: "all 0.25s ease-in-out",
              "&:hover": {
                background: "linear-gradient(135deg, #d43a82, #f06d24)",
                boxShadow: "0 6px 14px rgba(244, 78, 124, 0.3)",
              },
            }}
          >
            Delete Child
          </Button>
        </DialogActions>
      </Dialog>
      <Drawer
        anchor="right"
        open={filterDrawerOpen}
        onClose={() => setFilterDrawerOpen(false)}
        sx={{
          "& .MuiDrawer-paper": {
            width: 320,
            borderRadius: "16px 0 0 16px",
            padding: "24px",
            boxShadow: "-5px 0 20px rgba(0, 0, 0, 0.08)",
          },
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
          <Typography variant="h6" fontWeight={700} color="#334155">
            Filters
          </Typography>
          <IconButton
            size="small"
            onClick={() => setFilterDrawerOpen(false)}
            sx={{ color: "#64748b" }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>

        <Divider sx={{ mb: 3 }} />

        <Box sx={{ mb: 3 }}>
          <Typography
            variant="subtitle2"
            sx={{ fontWeight: 600, color: "#334155", mb: 1.5 }}
          >
            Sort By
          </Typography>
          <FormControl fullWidth size="small" sx={{ mb: 2 }}>
            <InputLabel id="sort-field-label">Field</InputLabel>
            <Select
              labelId="sort-field-label"
              id="sort-field"
              value={sortConfig.key || ""}
              label="Field"
              onChange={(e) => requestSort(e.target.value)}
              sx={{ borderRadius: "8px" }}
            >
              <MenuItem value="">None</MenuItem>
              {/* <MenuItem value="id">ID</MenuItem> */}
              <MenuItem value="fullname">Name</MenuItem>
              <MenuItem value="registrationNo">Registration Number</MenuItem>
              <MenuItem value="username">Username</MenuItem>
              <MenuItem value="gender">Gender</MenuItem>
              <MenuItem value="dateOfBirth">Date of Birth</MenuItem>
            </Select>
          </FormControl>

          <FormControl fullWidth size="small" sx={{ mb: 2 }}>
            <InputLabel id="sort-direction-label">Direction</InputLabel>
            <Select
              labelId="sort-direction-label"
              id="sort-direction"
              value={sortConfig.direction || ""}
              label="Direction"
              onChange={(e) => {
                if (sortConfig.key) {
                  setSortConfig({
                    key: sortConfig.key,
                    direction: e.target.value,
                  });
                  applyFilters();
                }
              }}
              disabled={!sortConfig.key}
              sx={{ borderRadius: "8px" }}
            >
              <MenuItem value="ascending">Ascending</MenuItem>
              <MenuItem value="descending">Descending</MenuItem>
            </Select>
          </FormControl>
        </Box>

        <Divider sx={{ mb: 3 }} />

        <Box sx={{ mb: 3 }}>
          <Typography
            variant="subtitle2"
            sx={{ fontWeight: 600, color: "#334155", mb: 1.5 }}
          >
            Filter By
          </Typography>
          <FormControl fullWidth size="small" sx={{ mb: 2 }}>
            <InputLabel id="gender-filter-label">Gender</InputLabel>
            <Select
              labelId="gender-filter-label"
              id="gender-filter"
              value={genderFilter}
              label="Gender"
              onChange={handleGenderFilterChange}
              sx={{ borderRadius: "8px" }}
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Male">Male</MenuItem>
              <MenuItem value="Female">Female</MenuItem>
            </Select>
          </FormControl>
        </Box>

        <Box
          sx={{ mt: "auto", pt: 3, display: "flex", justifyContent: "center" }}
        >
          <Button
            variant="contained"
            onClick={handleClearFilters}
            startIcon={<FilterListIcon />}
            sx={{
              borderRadius: "10px",
              textTransform: "none",
              fontWeight: 600,
              px: 3,
              py: 1.1,
              width: "100%",
              background: "linear-gradient(135deg, #f06d24, #d43a82)",
              color: "#fff",
              boxShadow: "0 4px 10px rgba(244, 78, 124, 0.2)",
              transition: "all 0.25s ease-in-out",
              "&:hover": {
                background: "linear-gradient(135deg, #d43a82, #f06d24)",
                boxShadow: "0 6px 14px rgba(244, 78, 124, 0.3)",
              },
            }}
          >
            Clear All Filters
          </Button>
        </Box>
      </Drawer>
      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={5000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{
            width: "100%",
            borderRadius: "8px",
            fontWeight: 500,
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Card >
    // </Zoom>
  );
};

export default UserTable;
