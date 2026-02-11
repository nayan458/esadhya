import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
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
  FormHelperText,
  Chip,
  Card,
  CardContent,
  Alert,
  CircularProgress,
} from "@mui/material";
import { API_URL } from "../../config";
import {
  FormControl,
  FormControlLabel,
  InputLabel,
  Radio,
  RadioGroup,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { Grid, styled } from "@mui/system";
import FacebookIcon from "@mui/icons-material/Facebook";
import GoogleIcon from "@mui/icons-material/Google";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/Twitter";
import GitHubIcon from "@mui/icons-material/GitHub";
import MailOutlineRoundedIcon from "@mui/icons-material/MailOutlineRounded";
import PasswordRoundedIcon from "@mui/icons-material/PasswordRounded";
import { ExpandMore, Search } from "@mui/icons-material";
import ShieldIcon from "@mui/icons-material/Shield";
import LockIcon from "@mui/icons-material/Lock";
import { useNavigate } from "react-router-dom";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { MobileDatePicker } from "@mui/x-date-pickers/MobileDatePicker";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import dayjs from "dayjs";
import { Accordion, AccordionSummary, AccordionDetails } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ArrowForwardIosSharpIcon from "@mui/icons-material/ArrowForwardIosSharp";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import { Email, Phone, Check, Lock } from "@mui/icons-material";
import {
  CloudUpload as UploadIcon,
  Delete as DeleteIcon,
  Visibility as PreviewIcon,
} from "@mui/icons-material";
import "../../../src/styles/ContactVerificationForm.css";
import Emblem from "../../assets/images/landing-page/emblem.png";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Slide,
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import { useNotification } from '../../hooks/notification/useNotification';
import NotificationSnackbar from '../../hooks/notification/NotificationSnackbar';
import ErrorIcon from '@mui/icons-material/Error';

import PersonIcon from '@mui/icons-material/Person';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

import {
  Zoom,
  LinearProgress,
} from '@mui/material';
import {
  Close as CloseIcon,
  ArrowBack as ArrowBackIcon,
  ErrorOutline as ErrorOutlineIcon,
} from '@mui/icons-material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';

const indianStates = [
  { state: "Andhra Pradesh", districts: ["Visakhapatnam", "Vijayawada", "Guntur", "Nellore", "Kurnool", "Rajahmundry", "Kakinada", "Tirupati", "Anantapur", "Kadapa"] },
  { state: "Arunachal Pradesh", districts: ["Itanagar", "Tawang", "Pasighat", "Ziro", "Bomdila"] },
  { state: "Assam", districts: ["Guwahati", "Silchar", "Dibrugarh", "Jorhat", "Nagaon", "Tezpur", "Tinsukia", "Bongaigaon"] },
  { state: "Bihar", districts: ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Darbhanga", "Purnia", "Arrah", "Begusarai"] },
  { state: "Chhattisgarh", districts: ["Raipur", "Bhilai", "Bilaspur", "Korba", "Durg", "Rajnandgaon"] },
  { state: "Goa", districts: ["Panaji", "Margao", "Vasco da Gama", "Mapusa", "Ponda"] },
  { state: "Gujarat", districts: ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar", "Jamnagar", "Junagadh", "Gandhinagar"] },
  { state: "Haryana", districts: ["Faridabad", "Gurgaon", "Hisar", "Rohtak", "Panipat", "Karnal", "Sonipat", "Ambala"] },
  { state: "Himachal Pradesh", districts: ["Shimla", "Mandi", "Dharamshala", "Solan", "Kullu", "Hamirpur"] },
  { state: "Jharkhand", districts: ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro", "Deoghar", "Hazaribagh"] },
  { state: "Karnataka", districts: ["Bengaluru", "Mysuru", "Hubballi", "Mangaluru", "Belagavi", "Kalaburagi", "Davanagere", "Ballari"] },
  { state: "Kerala", districts: ["Thiruvananthapuram", "Kochi", "Kozhikode", "Thrissur", "Kollam", "Palakkad", "Alappuzha", "Kannur"] },
  { state: "Madhya Pradesh", districts: ["Bhopal", "Indore", "Gwalior", "Jabalpur", "Ujjain", "Sagar", "Dewas", "Satna"] },
  { state: "Maharashtra", districts: ["Mumbai", "Pune", "Nagpur", "Thane", "Nashik", "Aurangabad", "Solapur", "Kolhapur"] },
  { state: "Manipur", districts: ["Imphal", "Thoubal", "Bishnupur", "Churachandpur"] },
  { state: "Meghalaya", districts: ["Shillong", "Tura", "Jowai", "Nongstoin"] },
  { state: "Mizoram", districts: ["Aizawl", "Lunglei", "Champhai", "Serchhip"] },
  { state: "Nagaland", districts: ["Kohima", "Dimapur", "Mokokchung", "Tuensang"] },
  { state: "Odisha", districts: ["Bhubaneswar", "Cuttack", "Rourkela", "Berhampur", "Sambalpur", "Puri", "Balasore"] },
  { state: "Punjab", districts: ["Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Bathinda", "Mohali", "Hoshiarpur"] },
  { state: "Rajasthan", districts: ["Jaipur", "Jodhpur", "Kota", "Bikaner", "Udaipur", "Ajmer", "Bhilwara", "Alwar"] },
  { state: "Sikkim", districts: ["Gangtok", "Namchi", "Gyalshing", "Mangan"] },
  { state: "Tamil Nadu", districts: ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem", "Tirunelveli", "Erode", "Vellore"] },
  { state: "Telangana", districts: ["Hyderabad", "Warangal", "Nizamabad", "Khammam", "Karimnagar", "Ramagundam", "Mahbubnagar"] },
  { state: "Tripura", districts: ["Agartala", "Dharmanagar", "Udaipur", "Kailashahar"] },
  { state: "Uttar Pradesh", districts: ["Lucknow", "Kanpur", "Ghaziabad", "Agra", "Varanasi", "Meerut", "Allahabad", "Bareilly"] },
  { state: "Uttarakhand", districts: ["Dehradun", "Haridwar", "Roorkee", "Haldwani", "Rudrapur", "Kashipur"] },
  { state: "West Bengal", districts: ["Kolkata", "Howrah", "Durgapur", "Asansol", "Siliguri", "Bardhaman", "Malda"] },
  { state: "Andaman and Nicobar Islands", districts: ["Port Blair"] },
  { state: "Chandigarh", districts: ["Chandigarh"] },
  { state: "Dadra and Nagar Haveli and Daman and Diu", districts: ["Daman", "Diu", "Silvassa"] },
  { state: "Delhi", districts: ["New Delhi", "North Delhi", "South Delhi", "East Delhi", "West Delhi", "Central Delhi"] },
  { state: "Jammu and Kashmir", districts: ["Srinagar", "Jammu", "Anantnag", "Baramulla", "Udhampur"] },
  { state: "Ladakh", districts: ["Leh", "Kargil"] },
  { state: "Lakshadweep", districts: ["Kavaratti"] },
  { state: "Puducherry", districts: ["Puducherry", "Karaikal", "Mahe", "Yanam"] }
];

const TimerBox = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  marginTop: theme.spacing(2),
}));

const StyledAvatar = styled(Avatar)(({ theme }) => ({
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

const VisuallyHiddenInput = styled('input')({
  clip: 'rect(0 0 0 0)',
  clipPath: 'inset(50%)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  bottom: 0,
  left: 0,
  whiteSpace: 'nowrap',
  width: 1,
});

//  Signature Upload Component
const SignatureUpload = ({ onSignatureChange, error, signatureData }) => {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const MAX_FILE_SIZE = 10 * 1024 * 1024;
  const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/bmp', 'image/webp'];

  const VisuallyHiddenInput = styled('input')({
    clip: 'rect(0 0 0 0)',
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    bottom: 0,
    left: 0,
    whiteSpace: 'nowrap',
    width: 1,
  });

  const PreviewContainer = styled(Box)({
    border: '2px dashed #e0e0e0',
    borderRadius: '8px',
    padding: '20px',
    textAlign: 'center',
    backgroundColor: '#fafafa',
    minHeight: '150px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  });

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setUploading(true);
    setUploadError('');

    if (!ALLOWED_TYPES.includes(file.type)) {
      setUploadError('Invalid file type. Please upload an image file (JPEG, PNG, GIF, BMP, WebP).');
      setUploading(false);
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setUploadError('File size exceeds 10MB limit. Please choose a smaller file.');
      setUploading(false);
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const base64Result = e.target.result;

      const signatureInfo = {
        signatureBase64: base64Result,
        signatureFilename: file.name,
        signatureFileSize: file.size,
      };

      if (onSignatureChange) {
        onSignatureChange(signatureInfo);
      }

      setUploading(false);
    };

    reader.onerror = () => {
      setUploadError('Error reading file. Please try again.');
      setUploading(false);
    };

    reader.readAsDataURL(file);
  };

  const handleRemoveSignature = () => {
    setUploadError('');

    if (onSignatureChange) {
      onSignatureChange(null);
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <Box sx={{ mt: 2 }}>

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column', // stack Typography vertically
          alignItems: 'center',    // horizontal centering
          textAlign: 'center',     // center text inside Typography
        }}
      >
        <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600 }}>
          Upload Signature (Optional)
        </Typography>
        <Typography variant="caption" color="text.secondary" gutterBottom display="block">
          Max: 10MB, Formats: JPG, JPEG, PNG, GIF, BMP, WebP
        </Typography>
      </Box>


      {!signatureData ? (
        <PreviewContainer>
          {uploading ? (
            <Box>
              <CircularProgress />
              <Typography variant="body2" sx={{ mt: 2 }}>
                Processing signature...
              </Typography>
            </Box>
          ) : (
            <Box>
              <UploadIcon sx={{ fontSize: 48, color: '#ccc', mb: 2 }} />
              <Typography variant="body2" gutterBottom>
                Choose your signature image
              </Typography>
              <Button
                component="label"
                variant="outlined"
                startIcon={<UploadIcon />}
                sx={{ mt: 1 }}
                size="small"
              >
                Browse File
                <VisuallyHiddenInput
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                />
              </Button>
            </Box>
          )}
        </PreviewContainer>
      ) : (
        <Box sx={{ mt: 1 }}>
          <Paper variant="outlined" sx={{ p: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <img
                src={signatureData.signatureBase64}
                alt="Signature Preview"
                style={{
                  maxWidth: '120px',
                  maxHeight: '60px',
                  objectFit: 'contain',
                  border: '1px solid #e0e0e0',
                  borderRadius: '4px',
                }}
              />
              <Box sx={{ flex: 1 }}>
                <Typography variant="body2" fontWeight={600}>
                  {signatureData.signatureFilename}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Size: {formatFileSize(signatureData.signatureFileSize)}
                </Typography>
              </Box>
              <IconButton
                color="error"
                onClick={handleRemoveSignature}
                title="Remove signature"
                size="small"
              >
                <DeleteIcon />
              </IconButton>
            </Box>
          </Paper>
        </Box>
      )}

      {(uploadError || error) && (
        <Alert severity="error" sx={{ mt: 1 }}>
          {uploadError || error}
        </Alert>
      )}
    </Box>
  );
};

// Styled components
const AccordionContainer = styled(Box)(({ theme }) => ({
  margin: "8px 0",
  width: "100%",
  borderRadius: "8px",
  overflow: "hidden",
}));

const AccordionHeader = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  padding: "12px 16px",
  cursor: "pointer",
  background: "linear-gradient(135deg, #f37c31, #c04689)",
  color: "white",
  borderRadius: "8px",
  transition: "all 0.2s ease",
  "&:hover": {
    opacity: 0.9,
  },
}));

const IconContainer = styled(Box)(({ expanded }) => ({
  marginRight: "12px",
  display: "flex",
  transform: expanded ? "rotate(90deg)" : "rotate(0deg)",
  transition: "transform 150ms ease",
}));

const AccordionContent = styled(Box)(({ theme }) => ({
  padding: "16px",
  background: "transparent",
}));

const AccordionItem = ({ title, children, expanded, onToggle, disabled = false }) => (
  <AccordionContainer>
    <AccordionHeader
      onClick={!disabled ? onToggle : undefined}
      sx={{
        background: disabled
          ? "linear-gradient(135deg, #9e9e9e, #bdbdbd)"
          : "linear-gradient(135deg, #f37c31, #c04689)",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.6 : 1,
      }}
    >
      <IconContainer expanded={expanded}>
        <ChevronRightRoundedIcon style={{ color: "white" }} />
      </IconContainer>
      <Typography
        sx={{
          fontSize: { xs: "0.9rem", sm: "1rem", md: "1.1rem" },
          fontWeight: 500,
        }}
      >
        {title}
      </Typography>
    </AccordionHeader>

    <Collapse in={expanded && !disabled} timeout="auto" unmountOnExit>
      <AccordionContent>{children}</AccordionContent>
    </Collapse>
  </AccordionContainer>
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
  justifyContent: "space-between",
  backgroundColor: "#fff",
  padding: theme.spacing(1.5, 3),
  [theme.breakpoints.down("sm")]: {
    flexDirection: "column",
    alignItems: "flex-start",
    gap: theme.spacing(1),
  },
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
  "&:hover": {
    background: "linear-gradient(135deg, #e55b1d, #c13576)",
  },
});

const GradientText = styled(Typography)({
  fontFamily: '"Happy Monkey", sans-serif',
  fontWeight: "bold",
  fontSize: "18px",
  lineHeight: "1.5",
  background: "linear-gradient(90deg, #00f260, #0575e6, #ff3cac, #ff5e62)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  display: "inline",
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

// Header Component
const GovMainAppBar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const navigate = useNavigate();

  return (
    <AppBar
      position="sticky"
      sx={{
        background: "#fff",
        borderBottom: "1px solid #eee",
        zIndex: (theme) => theme.zIndex.drawer + 1,
        boxShadow: "0 2px 10px rgba(0, 0, 0, 0.2)",
      }}
    >
      <Container maxWidth="xl">
        <LogoBar
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: { xs: "column", sm: "row" },
            py: { xs: 1, sm: 2 },
            gap: { xs: 1, sm: 2 },
            textAlign: "center",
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
              style={{ display: "block" }}
            />
            <Divider
              orientation="vertical"
              flexItem
              sx={{
                mx: 1,
                display: { xs: "none", sm: "block" },
                borderColor: "#eee",
                borderRightWidth: 3,
              }}
            />

            <GradientText
              onClick={() => navigate("/")}
              sx={{
                fontSize: { xs: "22px", sm: "30px" },
                ml: { xs: 0, sm: 0.5 },
                cursor: "pointer",
                userSelect: "none",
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
                <ShieldIcon
                  sx={{ fontSize: isMobile ? 24 : 28, color: "grey" }}
                />
                <LockInsideShield sx={{ fontSize: isMobile ? 12 : 14 }} />
              </ShieldWithLock>

              <Typography
                variant="h6"
                sx={{
                  fontFamily: "cursive",
                  fontWeight: 500,
                  color: "grey",
                  lineHeight: 1,
                  transform: "rotate(-5deg)",
                  transformOrigin: "left bottom",
                  fontSize: { xs: "16px", sm: "18px" },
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

// Footer Component
const LoginFooter = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box
      mt={{ xs: 4, sm: 3 }}
      py={2}
      borderTop="1px solid #ddd"
      display="flex"
      justifyContent="center"
      alignItems="center"
      flexDirection={{ xs: "column", sm: "row" }}
      gap={1}
      textAlign={{ xs: "center", sm: "left" }}
      sx={{ backgroundColor: "#f9f9f9" }}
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
        display={{ xs: "none", sm: "block" }}
      />

      <Box maxWidth={800} px={isMobile ? 2 : 0}>
        <Typography
          fontSize="12px"
          variant="body2"
          color="textSecondary"
          lineHeight={1.6}
        >
          © Content owned, updated and maintained by the{" "}
          <Box component="span" fontWeight="500" color="black">
            CDAC Bengaluru
          </Box>
          . This website belongs to{" "}
          <Box component="span" fontWeight="500" color="black">
            CDAC, Ministry of Electronics & Information Technology, Government
            of India
          </Box>
          .
          <br />
          Platform is designed, developed and hosted by{" "}
          <Box component="span" fontWeight="500" color="black">
            NIC
          </Box>
          .
        </Typography>
      </Box>
    </Box>
  );
};

const EnhancedOtpDialog = ({
  open,
  onClose,
  otpType,
  contact,
  onVerify,
  onResendOtp,
  initialTimers
}) => {
  const { notification, showNotification, hideNotification } = useNotification();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timeLeft, setTimeLeft] = useState(initialTimers?.expiry || 240);
  const [resendTimeLeft, setResendTimeLeft] = useState(initialTimers?.resend || 60);
  const [isResending, setIsResending] = useState(false);
  const [verificationStatus, setVerificationStatus] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const inputRefs = Array(6).fill(0).map(() => React.createRef());

  // Update timers when initialTimers prop changes
  useEffect(() => {
    if (open && initialTimers) {
      setTimeLeft(initialTimers.expiry || 240);
      setResendTimeLeft(initialTimers.resend || 60);
    }
  }, [open, initialTimers]);

  // Timer countdown for OTP expiry
  useEffect(() => {
    if (open && timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(prevTime => prevTime - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft, open]);

  // Timer countdown for resend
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
              <StyledAvatar>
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

//  Original OTP Verification Component (Restored)
const VerifyContact = (props) => {

  const {
    email,
    setEmail,
    phone,
    setPhone,
    emailVerifying,
    setEmailVerifying,
    phoneVerifying,
    setPhoneVerifying,
    emailVerified,
    setEmailVerified,
    phoneVerified,
    setPhoneVerified,
    emailOtp,
    setEmailOtp,
    phoneOtp,
    setPhoneOtp,
    emailError,
    setEmailError,
    phoneError,
    setPhoneError,
    emailOtpError,
    setEmailOtpError,
    phoneOtpError,
    setPhoneOtpError,
    emailResendTimer,
    setEmailResendTimer,
    phoneResendTimer,
    setPhoneResendTimer,
    sentEmailOtp,
    setSentEmailOtp,
    sentOtpSMS,
    setSentOtpSMS,
    setAccordionStates,
    setExpandedItem,
    setFormData,
  } = props;

  const [emailSending, setEmailSending] = useState(false);
  const [phoneSending, setPhoneSending] = useState(false);

  const { notification, showNotification, hideNotification } = useNotification();

  const [openChangeContactDialog, setOpenChangeContactDialog] = useState(false);

  // ✅ NEW: OTP Dialog States
  const [emailOtpDialog, setEmailOtpDialog] = useState(false);
  const [phoneOtpDialog, setPhoneOtpDialog] = useState(false);

  // ✅ NEW: Timer states for dialogs
  const [emailOtpTimers, setEmailOtpTimers] = useState({
    expiry: 0,
    resend: 0
  });

  const [phoneOtpTimers, setPhoneOtpTimers] = useState({
    expiry: 0,
    resend: 0
  });

  //  Real-time validation states
  const [emailValidation, setEmailValidation] = useState({
    checking: false,
    available: null,
    message: ''
  });
  const [phoneValidation, setPhoneValidation] = useState({
    checking: false,
    available: null,
    message: ''
  });

  const emailTimeout = useRef(null);
  const phoneTimeout = useRef(null);

  //  NEW: Real-time email validation function
  const validateEmailAvailability = (emailValue) => {
    // Clear existing timeout
    if (emailTimeout.current) {
      clearTimeout(emailTimeout.current);
    }

    // If empty, clear validation
    if (!emailValue || emailValue.trim() === "") {
      setEmailValidation({ checking: false, available: null, message: "" });
      return;
    }

    // Basic email format validation
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(emailValue)) {
      setEmailValidation({
        checking: false,
        available: false,
        message: "Invalid email format"
      });
      setEmailError("Please enter a valid email address");
      return;
    }

    // Set checking status
    setEmailValidation({ checking: true, available: null, message: "Checking availability..." });
    setEmailError(""); // Clear format error while checking

    // Set new timeout (800ms debounce)
    emailTimeout.current = setTimeout(async () => {
      try {
        const response = await axios.get(
          `${API_URL}/api/user/validate/email/${encodeURIComponent(emailValue)}`
        );

        //  CORRECT: API returns data: true = already registered, data: false = available
        const exists = response.data?.data === true;  // Changed from || to ===

        if (exists) {
          setEmailValidation({
            checking: false,
            available: false,
            message: "Email already registered"
          });
          setEmailError("This email is already registered");
        } else {
          setEmailValidation({
            checking: false,
            available: true,
            message: "Email is available ✓"
          });
          setEmailError(""); // Clear error
        }
      } catch (error) {
        console.error("Error validating email:", error);
        setEmailValidation({
          checking: false,
          available: null,
          message: "Error checking email"
        });
      }
    }, 800);
  };

  //  CORRECTED: Real-time phone validation function
  const validatePhoneAvailability = (phoneValue) => {
    // Clear existing timeout
    if (phoneTimeout.current) {
      clearTimeout(phoneTimeout.current);
    }

    // If empty, clear validation
    if (!phoneValue || phoneValue.trim() === "") {
      setPhoneValidation({ checking: false, available: null, message: "" });
      return;
    }

    // Basic phone format validation (10 digits)
    const digitsOnly = phoneValue.replace(/\D/g, "");
    if (digitsOnly.length !== 10) {
      setPhoneValidation({
        checking: false,
        available: false,
        message: "Invalid phone number"
      });
      setPhoneError("Please enter a valid 10-digit phone number");
      return;
    }

    // Set checking status
    setPhoneValidation({ checking: true, available: null, message: "Checking availability..." });
    setPhoneError(""); // Clear format error while checking

    // Set new timeout (800ms debounce)
    phoneTimeout.current = setTimeout(async () => {
      try {
        const response = await axios.get(
          `${API_URL}/api/user/validate/contact/${encodeURIComponent(phoneValue)}`
        );

        //  CORRECT: API returns data: true = already registered, data: false = available
        const exists = response.data?.data === true;  // Changed from || to ===

        if (exists) {
          setPhoneValidation({
            checking: false,
            available: false,
            message: "Phone number already registered"
          });
          setPhoneError("This phone number is already registered");
        } else {
          setPhoneValidation({
            checking: false,
            available: true,
            message: "Phone number is available ✓"
          });
          setPhoneError(""); // Clear error
        }
      } catch (error) {
        console.error("Error validating phone:", error);
        setPhoneValidation({
          checking: false,
          available: null,
          message: "Error checking phone number"
        });
      }
    }, 800);
  };

  // UPDATED: Send Email OTP with new API response handling
  // const startEmailVerification = async () => {
  //   if (!validateEmail(email)) {
  //     return;
  //   }

  //   try {
  //     const response = await axios.post(`${API_URL}/api/otp/generate`, {
  //       email: email
  //     });

  //     // Handle new response structure
  //     if (response.data && response.data.data) {
  //       const { expirySeconds, resendSeconds } = response.data.data;

  //       setSentEmailOtp(true);
  //       setEmailOtpDialog(true);

  //       setEmailOtpTimers({
  //         expiry: expirySeconds,
  //         resend: resendSeconds
  //       });

  //       showNotification(response.data.message || 'OTP sent to your email', 'success');
  //     }
  //   } catch (error) {
  //     const errorData = error.response?.data;

  //     if (errorData && errorData.alreadySent) {
  //       setSentEmailOtp(true);
  //       setEmailOtpDialog(true);

  //       setEmailOtpTimers({
  //         expiry: errorData.expirySeconds || 0,
  //         resend: errorData.resendSeconds || 0
  //       });

  //       showNotification(errorData.message || 'OTP already sent. Please check your email.', 'warning');
  //     } else {
  //       showNotification(errorData || 'Failed to send OTP', 'error');
  //     }
  //   }
  // };

  const startEmailVerification = async () => {
    if (!validateEmail(email)) {
      return;
    }

    setEmailSending(true); // ✅ Start loading

    try {
      const response = await axios.post(`${API_URL}/api/otp/generate`, {
        email: email
      });

      if (response.data && response.data.data) {
        const { expirySeconds, resendSeconds } = response.data.data;

        setSentEmailOtp(true);
        setEmailOtpDialog(true);

        setEmailOtpTimers({
          expiry: expirySeconds,
          resend: resendSeconds
        });

        showNotification(response.data.message || 'OTP sent to your email', 'success');
      }
    } catch (error) {
      const errorData = error.response?.data;

      if (errorData && errorData.alreadySent) {
        setSentEmailOtp(true);
        setEmailOtpDialog(true);

        setEmailOtpTimers({
          expiry: errorData.expirySeconds || 0,
          resend: errorData.resendSeconds || 0
        });

        showNotification(errorData.message || 'OTP already sent. Please check your email.', 'warning');
      } else {
        showNotification(errorData || 'Failed to send OTP', 'error');
      }
    } finally {
      setEmailSending(false); // ✅ Stop loading
    }
  };


  // ✅ UPDATED: Send Phone OTP with new API response handling
  // const startPhoneVerification = async () => {
  //   if (!validatePhone(phone)) {
  //     return;
  //   }

  //   try {
  //     const response = await axios.post(`${API_URL}/sendmobileotp`, {
  //       phoneNumber: phone
  //     });

  //     // Handle new response structure
  //     if (response.data && response.data.data) {
  //       const { expirySeconds, resendSeconds } = response.data.data;

  //       setSentOtpSMS(true);
  //       setPhoneOtpDialog(true);

  //       setPhoneOtpTimers({
  //         expiry: expirySeconds,
  //         resend: resendSeconds
  //       });

  //       showNotification(response.data.message || 'OTP sent to your phone', 'success');
  //     }
  //   } catch (error) {
  //     const errorData = error.response?.data;

  //     if (errorData && errorData.alreadySent) {
  //       setSentOtpSMS(true);
  //       setPhoneOtpDialog(true);

  //       setPhoneOtpTimers({
  //         expiry: errorData.expirySeconds || 0,
  //         resend: errorData.resendSeconds || 0
  //       });

  //       showNotification(errorData.message || 'OTP already sent. Please check your phone.', 'warning');
  //     } else {
  //       showNotification(errorData || 'Failed to send OTP', 'error');
  //     }
  //   }
  // };

  const startPhoneVerification = async () => {
    if (!validatePhone(phone)) {
      return;
    }

    setPhoneSending(true); // ✅ Start loading

    try {
      const response = await axios.post(`${API_URL}/sendmobileotp`, {
        phoneNumber: phone
      });

      if (response.data && response.data.data) {
        const { expirySeconds, resendSeconds } = response.data.data;

        setSentOtpSMS(true);
        setPhoneOtpDialog(true);

        setPhoneOtpTimers({
          expiry: expirySeconds,
          resend: resendSeconds
        });

        showNotification(response.data.message || 'OTP sent to your phone', 'success');
      }
    } catch (error) {
      const errorData = error.response?.data;

      if (errorData && errorData.alreadySent) {
        setSentOtpSMS(true);
        setPhoneOtpDialog(true);

        setPhoneOtpTimers({
          expiry: errorData.expirySeconds || 0,
          resend: errorData.resendSeconds || 0
        });

        showNotification(errorData.message || 'OTP already sent. Please check your phone.', 'warning');
      } else {
        showNotification(errorData || 'Failed to send OTP', 'error');
      }
    } finally {
      setPhoneSending(false); // ✅ Stop loading
    }
  };


  // UPDATED: Resend Email OTP
  const resendEmailOtp = () => {
    return new Promise((resolve, reject) => {
      let data = {
        email: email,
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

  // UPDATED: Resend Phone OTP
  const resendPhoneOtp = () => {
    return new Promise((resolve, reject) => {
      let data = {
        phoneNumber: phone,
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

  // NEW: Verify handlers for dialogs
  const verifyEmailOtp = () => {
    setEmailVerified(true);
    setEmailVerifying(false);
    setEmailOtpDialog(false);
  };

  const verifyPhoneOtp = () => {
    setPhoneVerified(true);
    setPhoneVerifying(false);
    setPhoneOtpDialog(false);
  };

  //  Cleanup timeouts on unmount
  useEffect(() => {
    return () => {
      if (emailTimeout.current) clearTimeout(emailTimeout.current);
      if (phoneTimeout.current) clearTimeout(phoneTimeout.current);
    };
  }, []);

  // Handle email validation
  const validateEmail = (value) => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!value) {
      setEmailError("Email is required");
      return false;
    } else if (!emailRegex.test(value)) {
      setEmailError("Please enter a valid email address");
      return false;
    } else if (emailValidation.available === false) {
      setEmailError("This email is already registered");
      return false;
    } else {
      setEmailError("");
      return true;
    }
  };

  // Handle phone validation
  const validatePhone = (value) => {
    const digitsOnly = value.replace(/\D/g, "");

    if (!value) {
      setPhoneError("Phone number is required");
      return false;
    } else if (digitsOnly.length !== 10) {
      setPhoneError("Please enter a valid 10-digit phone number");
      return false;
    } else if (phoneValidation.available === false) {
      setPhoneError("This phone number is already registered");
      return false;
    } else {
      setPhoneError("");
      return true;
    }
  };

  // Handle phone input change - only allow digits
  const handlePhoneChange = (e) => {
    const input = e.target.value;
    // Only allow digits (0-9)
    const digitsOnly = input.replace(/\D/g, "");
    // Limit to 10 digits
    const limitedInput = digitsOnly.slice(0, 10);

    setPhone(limitedInput);
    setFormData((prevData) => ({
      ...prevData,
      contactNumber: limitedInput,
    }));

    //  Trigger real-time validation
    validatePhoneAvailability(limitedInput);
  };

  //  Handlers for verification (Your original working logic)
  const startVerification = (type) => {
    if (type === "email") {
      if (validateEmail(email)) {
        setEmailVerifying(true);
        // Start resend timer (60 seconds)
        setEmailResendTimer(60);

        // Mock server verification here
        console.log("Sending verification code to email:", email);

        let data = {
          email: email,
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
            console.log("Response received:", response);
            if (response.data === true) {
              // ❌ Remove toast.success
              //  Replace with:
              showNotification("Verification code sent to your email", 'success');
              setSentEmailOtp(true);
            }
          })
          .catch((error) => {
            const errorMessage = error?.response?.data || "Failed to send verification code";
            // ❌ Remove toast.error
            //  Replace with:
            showNotification(errorMessage, 'error');
          });
      }
    } else if (type === "phone") {
      if (validatePhone(phone)) {
        setPhoneVerifying(true);
        // Start resend timer (60 seconds)
        setPhoneResendTimer(60);

        // Mock server verification here
        console.log("Sending verification code to phone:", phone);

        let data = {
          phoneNumber: phone,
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
            if (response.data === true) {
              // ❌ Remove toast.success
              //  Replace with:
              showNotification("Verification code sent to your phone", 'success');
              setSentOtpSMS(true);
            }
          })
          .catch((error) => {
            const errorMessage = error?.response?.data || "Failed to send verification code";
            // ❌ Remove toast.error
            //  Replace with:
            showNotification(errorMessage, 'error');
          });
      }
    }
  };

  // Handle OTP input change
  const handleOtpChange = (index, value, type) => {
    // Only allow numeric input
    if (!/^\d*$/.test(value)) return;

    if (value.length > 1) {
      // Handle paste of multiple digits
      const digits = value.split("");

      if (type === "email") {
        const newOtp = [...emailOtp];
        // Fill as many inputs as we can with the pasted digits
        for (let i = 0; i < Math.min(6 - index, digits.length); i++) {
          newOtp[index + i] = digits[i];
        }
        setEmailOtp(newOtp);
        setEmailOtpError("");

        // Focus the next empty input or the last one
        const nextEmptyIndex = newOtp.findIndex((val, idx) => idx > index && !val);
        if (nextEmptyIndex !== -1 && nextEmptyIndex < 6) {
          document.getElementById(`email-otp-${nextEmptyIndex}`).focus();
        } else if (index + digits.length < 6) {
          document.getElementById(`email-otp-${index + digits.length}`).focus();
        }
      } else {
        const newOtp = [...phoneOtp];
        for (let i = 0; i < Math.min(6 - index, digits.length); i++) {
          newOtp[index + i] = digits[i];
        }
        setPhoneOtp(newOtp);
        setPhoneOtpError("");

        const nextEmptyIndex = newOtp.findIndex((val, idx) => idx > index && !val);
        if (nextEmptyIndex !== -1 && nextEmptyIndex < 6) {
          document.getElementById(`phone-otp-${nextEmptyIndex}`).focus();
        } else if (index + digits.length < 6) {
          document.getElementById(`phone-otp-${index + digits.length}`).focus();
        }
      }
    } else {
      // Normal single-digit input
      if (type === "email") {
        const newOtp = [...emailOtp];
        newOtp[index] = value;
        setEmailOtp(newOtp);
        setEmailOtpError("");
        // Auto-focus next input
        if (value && index < 5) {
          document.getElementById(`email-otp-${index + 1}`).focus();
        }
      } else {
        const newOtp = [...phoneOtp];
        newOtp[index] = value;
        setPhoneOtp(newOtp);
        setPhoneOtpError("");
        // Auto-focus next input
        if (value && index < 5) {
          document.getElementById(`phone-otp-${index + 1}`).focus();
        }
      }
    }
  };

  // Handle OTP verification
  const verifyOtp = (type) => {
    if (type === "email") {
      const otp = emailOtp.join("");

      let data = {
        email: email,
        otp: otp,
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

      console.log("otp is:", otp);

      axios
        .request(config)
        .then((response) => {
          if (response.data === true) {
            showNotification("Email verified successfully", 'success');
            setEmailVerified(true);
            setEmailVerifying(false);
            setEmailOtpError("");
          }
        })
        .catch((error) => {
          const errorMessage = error?.response?.data || "Invalid verification code";
          showNotification(errorMessage, 'error');
        });
    } else {
      const otp = phoneOtp.join("");

      let data = {
        phoneNumber: phone,
        otp: otp,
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
          if (response.data === true) {
            showNotification("Phone number verified successfully", 'success');
            setPhoneVerified(true);
            setPhoneVerifying(false);
            setPhoneOtpError("");
          }
        })
        .catch((error) => {
          const errorMessage = error?.response?.data || "Invalid verification code";
          showNotification(errorMessage, 'error');
        });
    }
  };

  // Handle keyboard navigation in OTP inputs
  const handleOtpKeyDown = (e, index, type) => {
    if (e.key === "Backspace") {
      if (type === "email") {
        const newOtp = [...emailOtp];
        if (newOtp[index]) {
          newOtp[index] = "";
          setEmailOtp(newOtp);
        } else if (index > 0) {
          document.getElementById(`email-otp-${index - 1}`).focus();
        }
      } else {
        const newOtp = [...phoneOtp];
        if (newOtp[index]) {
          newOtp[index] = "";
          setPhoneOtp(newOtp);
        } else if (index > 0) {
          document.getElementById(`phone-otp-${index - 1}`).focus();
        }
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      document.getElementById(`${type}-otp-${index - 1}`).focus();
    } else if (e.key === "ArrowRight" && index < 5) {
      document.getElementById(`${type}-otp-${index + 1}`).focus();
    }
  };

  // Handle resend verification code
  const handleResendCode = (type) => {
    if (type === "email") {
      // Reset OTP and errors
      setEmailOtp(["", "", "", "", "", ""]);
      setEmailOtpError("");
      setEmailResendTimer(60); // Reset timer

      // Mock server request
      console.log("Resending verification code to email:", email);
    } else {
      setPhoneOtp(["", "", "", "", "", ""]);
      setPhoneOtpError("");
      setPhoneResendTimer(60); // Reset timer
      console.log("Resending verification code to phone:", phone);
    }
  };

  // Timer effects for resend cooldown
  useEffect(() => {
    let interval;
    if (emailResendTimer > 0) {
      interval = setInterval(() => {
        setEmailResendTimer((prevTimer) => prevTimer - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [emailResendTimer]);

  useEffect(() => {
    let interval;
    if (phoneResendTimer > 0) {
      interval = setInterval(() => {
        setPhoneResendTimer((prevTimer) => prevTimer - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [phoneResendTimer]);

  // Render OTP inputs
  const renderOtpInputs = (type) => {

    const otpArray = type === "email" ? emailOtp : phoneOtp;
    const error = type === "email" ? emailOtpError : phoneOtpError;

    return (
      <>
        <Box
          className="otp-container"
          sx={{ display: "flex", justifyContent: "center", gap: 1, mb: 1 }}
        >
          {otpArray.map((digit, index) => (
            <input
              key={index}
              id={`${type}-otp-${index}`}
              value={digit}
              onChange={(e) => handleOtpChange(index, e.target.value, type)}
              onKeyDown={(e) => handleOtpKeyDown(e, index, type)}
              onPaste={(e) => {
                e.preventDefault();
                const pasteData = e.clipboardData.getData("text/plain");
                handleOtpChange(index, pasteData, type);
              }}
              maxLength="6" // Allow pasting multiple digits
              className="otp-input"
              style={{
                width: "40px",
                height: "40px",
                textAlign: "center",
                fontSize: "1rem",
                border: error ? "1px solid #d32f2f" : "1px solid #ccc",
                borderRadius: "4px",
              }}
              type="text"
              pattern="[0-9]*"
              inputMode="numeric"
              autoComplete="one-time-code"
            />
          ))}
        </Box>
        {error && (
          <Typography
            color="error"
            variant="caption"
            sx={{ display: "block", textAlign: "center", mb: 1 }}
          >
            {error}
          </Typography>
        )}
      </>
    );
  };

  // Function to open confirmation dialog
  const handleChangeContactClick = () => {
    setOpenChangeContactDialog(true);
  };

  // Function to actually reset contact details after confirmation
  const confirmChangeContactDetails = () => {
    // Reset all states to allow changing contacts
    setEmail("");
    setPhone("");
    setEmailVerified(false);
    setPhoneVerified(false);
    setEmailVerifying(false);
    setPhoneVerifying(false);
    setEmailOtp(["", "", "", "", "", ""]);
    setPhoneOtp(["", "", "", "", "", ""]);
    setEmailError("");
    setPhoneError("");
    setEmailOtpError("");
    setPhoneOtpError("");
    setSentEmailOtp(false);
    setSentOtpSMS(false);
    setEmailOtpDialog(false);
    setPhoneOtpDialog(false);

    // Update formData
    setFormData((prevData) => ({
      ...prevData,
      email: "",
      contactNumber: "",
    }));

    setOpenChangeContactDialog(false);
    showNotification('Contact details cleared. Please re-enter and verify.', 'info');
  };

  return (
    <>
      <LoginCard>
        <Typography
          textAlign="center"
          variant="h5"
          fontWeight="bold"
          gutterBottom
          sx={{
            background: "linear-gradient(135deg, #f06d24, #d43a82)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: 1,
          }}
        >
          Verify Contact
        </Typography>

        <Container maxWidth="xs" sx={{ mb: 2 }}>
          {/* Email Field */}
          {/* <Box mt={3}> */}
          <Box mt={3}>
            <Box className="form-group">
              <Box className="input-container">
                <TextField
                  label="Email Address"
                  fullWidth
                  required
                  type="email"
                  placeholder="example@email.com"
                  value={email}
                  onChange={(e) => {
                    const newEmail = e.target.value;
                    setEmail(newEmail);
                    setFormData((prevData) => ({
                      ...prevData,
                      email: newEmail,
                    }));
                    validateEmailAvailability(newEmail);
                  }}
                  onBlur={(e) => validateEmail(e.target.value)}
                  disabled={emailVerified}
                  error={!!emailError || emailValidation.available === false}
                  helperText={
                    emailValidation.checking
                      ? emailValidation.message
                      : emailError || emailValidation.message
                  }
                  color={emailValidation.available === true ? "success" : undefined}
                  className={emailVerified ? "verified-input" : ""}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Email fontSize="small" />
                      </InputAdornment>
                    ),
                    endAdornment: emailVerified ? (
                      <InputAdornment position="end">
                        <Check className="check-icon" sx={{ color: "green" }} />
                      </InputAdornment>
                    ) : emailValidation.checking ? (
                      <InputAdornment position="end">
                        <CircularProgress size={20} />
                      </InputAdornment>
                    ) : emailValidation.available === true ? (
                      // <InputAdornment position="end">
                      //   <Check sx={{ color: "success.main", mr: 1 }} />
                      //   <Button
                      //     variant="text"
                      //     className="verify-button"
                      //     disabled={!email || !!emailError}
                      //     onClick={startEmailVerification}
                      //   >
                      //     Verify
                      //   </Button>
                      // </InputAdornment>
                      <InputAdornment position="end">
                        <Check sx={{ color: "success.main", mr: 1 }} />
                        <Button
                          variant="text"
                          className="verify-button"
                          disabled={!email || !!emailError || emailSending}  // ✅ Add emailSending
                          onClick={startEmailVerification}
                          startIcon={emailSending ? <CircularProgress size={16} color="inherit" /> : null}  // ✅ Add spinner
                        >
                          {emailSending ? 'Sending...' : 'Verify'}  {/* ✅ Change text */}
                        </Button>
                      </InputAdornment>
                    ) : emailValidation.available === false ? (
                      <InputAdornment position="end">
                        <ErrorIcon sx={{ color: "error.main" }} />
                      </InputAdornment>
                    ) : (
                      // <InputAdornment position="end">
                      //   <Button
                      //     variant="text"
                      //     className="verify-button"
                      //     disabled={!email || !!emailError}
                      //     onClick={startEmailVerification}
                      //   >
                      //     Verify
                      //   </Button>
                      // </InputAdornment>

                      <InputAdornment position="end">
                        <Button
                          variant="text"
                          className="verify-button"
                          disabled={!email || !!emailError || emailSending} // ✅ Disable while sending
                          onClick={startEmailVerification}
                          startIcon={emailSending ? <CircularProgress size={16} /> : null} // ✅ Show spinner
                        >
                          {emailSending ? 'Sending...' : 'Verify'}
                        </Button>
                      </InputAdornment>

                    ),
                  }}
                />
              </Box>
            </Box>
          </Box>

          {/* Email OTP */}
          {/* {emailVerifying && (
              <Box mt={2} className="form-group">
                <Typography textAlign="center" variant="body2" className="otp-instruction">
                  Enter the 6-digit verification code sent to your email
                </Typography>

                {renderOtpInputs("email")}

                <Box
                  className="otp-actions"
                  sx={{ display: "flex", justifyContent: "space-between", mt: 1 }}
                >
                  <Button
                    variant="text"
                    color="inherit"
                    onClick={() => {
                      setEmailVerifying(false);
                      setEmailOtp(["", "", "", "", "", ""]);
                      setEmailOtpError("");
                    }}
                    className="cancel-button"
                  >
                    Cancel
                  </Button>

                  {emailResendTimer > 0 ? (
                    <Typography
                      variant="body2"
                      sx={{ alignSelf: "center", color: "text.secondary" }}
                    >
                      Resend in {emailResendTimer}s
                    </Typography>
                  ) : (
                    <Button
                      variant="text"
                      color="primary"
                      onClick={() => handleResendCode("email")}
                    >
                      Resend Code
                    </Button>
                  )}

                  <Button
                    variant="text"
                    color="primary"
                    onClick={() => verifyOtp("email")}
                    disabled={!emailOtp.every((digit) => digit !== "")}
                    className="submit-button"
                  >
                    Submit
                  </Button>
                </Box>
              </Box>
            )} */}
          {/* </Box> */}

          {/* Phone Field */}
          {/* <Box mt={3}> */}

          <Box mt={3}>
            <Box className="form-group">
              <Box className="input-container">
                <TextField
                  label="Contact Number"
                  fullWidth
                  required
                  type="tel"
                  placeholder="9876543210"
                  value={phone}
                  onChange={handlePhoneChange}
                  onBlur={() => validatePhone(phone)}
                  disabled={phoneVerified}
                  error={!!phoneError || phoneValidation.available === false}
                  helperText={
                    phoneValidation.checking
                      ? phoneValidation.message
                      : phoneError || phoneValidation.message
                  }
                  color={phoneValidation.available === true ? "success" : undefined}
                  className={phoneVerified ? "verified-input" : ""}
                  inputProps={{
                    maxLength: 10,
                    inputMode: "numeric",
                    pattern: "[0-9]*",
                  }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Phone fontSize="small" />
                      </InputAdornment>
                    ),
                    endAdornment: phoneVerified ? (
                      <InputAdornment position="end">
                        <Check className="check-icon" sx={{ color: "green" }} />
                      </InputAdornment>
                    ) : phoneValidation.checking ? (
                      <InputAdornment position="end">
                        <CircularProgress size={20} />
                      </InputAdornment>
                    ) : phoneValidation.available === true ? (
                      // <InputAdornment position="end">
                      //   <Check sx={{ color: "success.main", mr: 1 }} />
                      //   <Button
                      //     variant="text"
                      //     className="verify-button"
                      //     disabled={
                      //       !phone ||
                      //       phone.length !== 10 ||
                      //       !!phoneError
                      //     }
                      //     onClick={startPhoneVerification}
                      //   >
                      //     Verify
                      //   </Button>
                      // </InputAdornment>
                      <InputAdornment position="end">
                        <Check sx={{ color: "success.main", mr: 1 }} />
                        <Button
                          variant="text"
                          className="verify-button"
                          disabled={!phone || phone.length !== 10 || !!phoneError || phoneSending}  // ✅ Add phoneSending
                          onClick={startPhoneVerification}
                          startIcon={phoneSending ? <CircularProgress size={16} color="inherit" /> : null}  // ✅ Add spinner
                        >
                          {phoneSending ? 'Sending...' : 'Verify'}  {/* ✅ Change text */}
                        </Button>
                      </InputAdornment>
                    ) : phoneValidation.available === false ? (
                      <InputAdornment position="end">
                        <ErrorIcon sx={{ color: "error.main" }} />
                      </InputAdornment>
                    ) : (
                      // <InputAdornment position="end">
                      //   <Button
                      //     variant="text"
                      //     className="verify-button"
                      //     disabled={
                      //       !phone ||
                      //       phone.length !== 10 ||
                      //       !!phoneError
                      //     }
                      //     onClick={startPhoneVerification}
                      //   >
                      //     Verify
                      //   </Button>
                      // </InputAdornment>
                      <InputAdornment position="end">
                        <Button
                          variant="text"
                          className="verify-button"
                          disabled={!phone || phone.length !== 10 || !!phoneError || phoneSending}  // ✅ Add phoneSending
                          onClick={startPhoneVerification}
                          startIcon={phoneSending ? <CircularProgress size={16} color="inherit" /> : null}  // ✅ Add spinner
                        >
                          {phoneSending ? 'Sending...' : 'Verify'}  {/* ✅ Change text */}
                        </Button>
                      </InputAdornment>
                    ),
                  }}
                />
              </Box>
            </Box>
          </Box>

          {/* Phone OTP */}
          {/* {phoneVerifying && (
              <Box mt={2} className="form-group">
                <Typography textAlign="center" variant="body2" className="otp-instruction">
                  Enter the 6-digit verification code sent to your phone
                </Typography>

                {renderOtpInputs("phone")}

                <Box
                  className="otp-actions"
                  sx={{ display: "flex", justifyContent: "space-between", mt: 1 }}
                >
                  <Button
                    variant="text"
                    color="inherit"
                    onClick={() => {
                      setPhoneVerifying(false);
                      setPhoneOtp(["", "", "", "", "", ""]);
                      setPhoneOtpError("");
                    }}
                    className="cancel-button"
                  >
                    Cancel
                  </Button>

                  {phoneResendTimer > 0 ? (
                    <Typography
                      variant="body2"
                      sx={{ alignSelf: "center", color: "text.secondary" }}
                    >
                      Resend in {phoneResendTimer}s
                    </Typography>
                  ) : (
                    <Button
                      variant="text"
                      color="primary"
                      onClick={() => handleResendCode("phone")}
                    >
                      Resend Code
                    </Button>
                  )}

                  <Button
                    variant="text"
                    color="primary"
                    onClick={() => verifyOtp("phone")}
                    disabled={!phoneOtp.every((digit) => digit !== "")}
                    className="submit-button"
                  >
                    Submit
                  </Button>
                </Box>
              </Box>
            )} */}
          {/* </Box> */}

          {/* Continue Button */}
          <Button
            variant="contained"
            fullWidth
            disabled={!emailVerified || !phoneVerified}
            className={
              !emailVerified || !phoneVerified
                ? "continue-button disabled"
                : "continue-button"
            }
            startIcon={<Lock />}
            onClick={() => {
              setAccordionStates((prev) => ({
                ...prev,
                registrationForm: true,
              }));
              setExpandedItem("registrationForm");
            }}
            sx={{
              mt: 3,
              background: "linear-gradient(135deg, #f06d24, #d43a82)",
              "&:hover": {
                background: "linear-gradient(135deg, #e55b1d, #c13576)",
              },
            }}
          >
            Continue
          </Button>

          <Box textAlign="center" mt={3}>
            <Typography
              onClick={() => setOpenChangeContactDialog(true)}
              component="span"
              variant="subtitle1"
              sx={{
                cursor: "pointer",
                background: "linear-gradient(135deg, #f06d24, #d43a82)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                letterSpacing: 0.5,
                fontWeight: 500,
                transition: "font-weight 0.2s ease",
                "&:hover, &:active": {
                  fontWeight: 700,
                },
              }}
            >
              Change Contact Details
            </Typography>
          </Box>
        </Container>
      </LoginCard>

      {/* ✅ Enhanced OTP Dialogs */}
      <EnhancedOtpDialog
        open={emailOtpDialog}
        onClose={() => setEmailOtpDialog(false)}
        otpType="email"
        contact={email}
        onVerify={verifyEmailOtp}
        onResendOtp={resendEmailOtp}
        initialTimers={emailOtpTimers}
      />

      <EnhancedOtpDialog
        open={phoneOtpDialog}
        onClose={() => setPhoneOtpDialog(false)}
        otpType="phone"
        contact={phone}
        onVerify={verifyPhoneOtp}
        onResendOtp={resendPhoneOtp}
        initialTimers={phoneOtpTimers}
      />

      {/* Change Contact Dialog */}
      <Dialog
        open={openChangeContactDialog}
        onClose={() => setOpenChangeContactDialog(false)}
        TransitionComponent={Slide}
        TransitionProps={{ direction: 'up' }}
        PaperProps={{
          sx: {
            borderRadius: '12px',
            minWidth: { xs: '90%', sm: '400px' },
          }
        }}
      >
        <DialogTitle
          sx={{
            background: 'linear-gradient(135deg, #f06d24, #d43a82)',
            color: 'white',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: 1,
          }}
        >
          <RefreshIcon />
          Change Contact Details?
        </DialogTitle>

        <DialogContent sx={{ mt: 2 }}>
          <DialogContentText sx={{ mb: 2 }}>
            Are you sure you want to change your contact details? This action will:
          </DialogContentText>

          <Box sx={{ ml: 2 }}>
            <Typography variant="body2" sx={{ mb: 1 }}>
              • Clear your email address ({email})
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              • Clear your phone number ({phone})
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              • Reset all verification status
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600, color: 'warning.main' }}>
              • Require re-verification for both
            </Typography>
          </Box>
        </DialogContent>

        <DialogActions sx={{ p: 2, gap: 1 }}>
          <Button
            onClick={() => setOpenChangeContactDialog(false)}
            variant="outlined"
            sx={{
              borderRadius: '20px',
              textTransform: 'none',
              minWidth: '100px',
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={confirmChangeContactDetails}
            variant="contained"
            color="warning"
            sx={{
              borderRadius: '20px',
              textTransform: 'none',
              minWidth: '100px',
              fontWeight: 600,
            }}
          >
            Yes, Change
          </Button>
        </DialogActions>
      </Dialog>

      <NotificationSnackbar
        open={notification.open}
        message={notification.message}
        severity={notification.severity}
        onClose={hideNotification}
      />
    </>
  );
};

// Registration Form Component with ALL Required Fields
// const RegistrationForm = (props) => {

const RegistrationForm = (props) => {

  const {
    formData,
    setFormData,
    errors,
    setErrors,
    emailVerified,
    phoneVerified,
    setExpandedItem,
    navigate,
    setAccordionStates
  } = props;

  // const { formData, setFormData, errors, setErrors } = props;

  const [availableRoles, setAvailableRoles] = useState([]);
  const [selectedRoles, setSelectedRoles] = useState([]);
  const [signatureData, setSignatureData] = useState(null);
  const [signatureError, setSignatureError] = useState('');

  const [profilePicData, setProfilePicData] = useState(null);
  const [profilePicError, setProfilePicError] = useState('');

  const { notification, showNotification, hideNotification } = useNotification();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [checkingUnique, setCheckingUnique] = useState({
    username: false,
    email: false,
    contactNumber: false,
  });

  const [availableSchools, setAvailableSchools] = useState([]);
  const [loadingSchools, setLoadingSchools] = useState(false);
  const [selectedSchool, setSelectedSchool] = useState(null);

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

  // ADD uniqueness check functions
  const checkUsernameUnique = async (username) => {
    if (!username || username.length < 5) return;

    setCheckingUnique(prev => ({ ...prev, username: true }));

    try {
      const response = await axios.get(
        `${API_URL}/api/user/validate/username/${encodeURIComponent(username)}`
      );

      if (response.data.data === true) {
        setErrors(prev => ({
          ...prev,
          username: 'Username already taken. Please choose a different username.'
        }));
      } else {
        // Clear error if username is available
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

  const checkEmailUnique = async (email) => {
    if (!email || !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)) return;

    setCheckingUnique(prev => ({ ...prev, email: true }));

    try {
      const response = await axios.get(
        `${API_URL}/api/user/validate/email/${encodeURIComponent(email)}`
      );

      if (response.data.data === true) {
        setErrors(prev => ({
          ...prev,
          email: 'Email already registered. Please use a different email.'
        }));
      } else {
        setErrors(prev => ({
          ...prev,
          email: ''
        }));
      }
    } catch (error) {
      console.error('Error checking email:', error);
    } finally {
      setCheckingUnique(prev => ({ ...prev, email: false }));
    }
  };

  const checkContactUnique = async (contactNumber) => {
    if (!contactNumber || contactNumber.replace(/\D/g, '').length !== 10) return;

    setCheckingUnique(prev => ({ ...prev, contactNumber: true }));

    try {
      const response = await axios.get(
        `${API_URL}/api/user/validate/contact/${encodeURIComponent(contactNumber)}`
      );

      if (response.data.data === true) {
        setErrors(prev => ({
          ...prev,
          contactNumber: 'Contact number already registered. Please use a different number.'
        }));
      } else {
        setErrors(prev => ({
          ...prev,
          contactNumber: ''
        }));
      }
    } catch (error) {
      console.error('Error checking contact:', error);
    } finally {
      setCheckingUnique(prev => ({ ...prev, contactNumber: false }));
    }
  };

  // ADD debounced versions
  const debouncedCheckUsername = debounce(checkUsernameUnique, 800);
  const debouncedCheckEmail = debounce(checkEmailUnique, 800);
  const debouncedCheckContact = debounce(checkContactUnique, 800);

  // NEW: Load roles on component mount
  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/user/roles`);

        // Check the new response format
        if (response.data['http-status'] === 'OK' && response.data.data) {
          setAvailableRoles(response.data.data.map(role => ({
            label: role.roleName,
            value: role.roleCode
          })));
        }
      } catch (error) {
        console.error('Error fetching roles:', error);
        showNotification('Failed to load roles', 'error');
      }
    };

    fetchRoles();
  }, []);

  useEffect(() => {
    const fetchActiveSchools = async () => {
      setLoadingSchools(true);
      try {
        const response = await axios.get(
          `${API_URL}/api/school-registration/active-schools-for-registration`
        );

        console.log('Schools response:', response.data);

        if (response.data['http-status'] === 'OK' && response.data.data) {
          setAvailableSchools(response.data.data.map(school => ({
            label: school.schoolName,
            value: school.schoolName,
            regNumber: school.schoolRegNumber,
            schoolId: school.schoolId
          })));
        }
      } catch (error) {
        console.error('Error fetching schools:', error);
        showNotification('Failed to load schools', 'error');
      } finally {
        setLoadingSchools(false);
      }
    };

    fetchActiveSchools();
  }, []);

  // countries and states data
  const [locations, setLocations] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);

  // useEffect(() => {
  //   axios
  //     .get(`${API_URL}/countries`)
  //     .then((response) => {
  //       setLocations(response.data);
  //     })
  //     .catch((error) => console.error("error fetching data:", error));
  // }, []);

  const handleCountryChange = (country) => {
    setSelectedCountry(country);
    setFormData((prevData) => ({
      ...prevData,
      country: country,
    }));
    errors.country = "";

    const countrydata = locations.find((loc) => loc.country === country);
    setStates(countrydata?.states || []);
    setSelectedState("");
    setDistricts([]);
    setSelectedDistrict("");
  };

  // REPLACE handler functions
  const handleStateChange = (state) => {
    setSelectedState(state);
    setFormData((prevData) => ({
      ...prevData,
      state: state,
      country: "India", // Auto-set India
    }));
    setErrors(prev => ({
      ...prev,
      state: "",
      country: "",
    }));

    const stateData = indianStates.find((st) => st.state === state);
    setDistricts(stateData?.districts || []);
    setSelectedDistrict("");
    setFormData((prevData) => ({
      ...prevData,
      district: "",
    }));
  };

  const handleDistrictChange = (district) => {
    setSelectedDistrict(district);
    setFormData((prevData) => ({
      ...prevData,
      district: district,
    }));
    setErrors(prev => ({
      ...prev,
      district: "",
    }));
  };

  // Password visibility state
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Options for dropdowns
  const genderOptions = [
    { label: "Male", value: "male" },
    { label: "Female", value: "female" },
    { label: "Other", value: "other" },
  ];

  // const schoolNames = [
  //   "ABC School",
  //   "XYZ High School",
  //   "City Public School",
  //   "Global Academy",
  // ];

  // Handle signature upload
  const handleSignatureChange = (signatureInfo) => {
    setSignatureData(signatureInfo);
    setSignatureError('');

    if (signatureInfo) {
      setFormData(prev => ({
        ...prev,
        signatureBase64: signatureInfo.signatureBase64,
        signatureFilename: signatureInfo.signatureFilename,
        signatureFileSize: signatureInfo.signatureFileSize,
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        signatureBase64: '',
        signatureFilename: '',
        signatureFileSize: 0,
      }));
    }
  };

  const handleProfilePicChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Validate file size (5MB)
      if (file.size > 5 * 1024 * 1024) {
        setProfilePicError('Profile picture must be less than 5MB');
        return;
      }

      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
      if (!allowedTypes.includes(file.type)) {
        setProfilePicError('Only JPG, JPEG, and PNG files are allowed');
        return;
      }

      // Convert to base64
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        setProfilePicData({
          file: file,
          preview: base64String,
          base64: base64String,
          filename: file.name,
          contentType: file.type,
          size: file.size
        });
        setProfilePicError('');

        // Update formData
        setFormData(prev => ({
          ...prev,
          profilePicBase64: base64String,
          profilePicFilename: file.name,
          profilePicContentType: file.type,
          profilePicFileSize: file.size
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveProfilePic = () => {
    setProfilePicData(null);
    setProfilePicError('');
    setFormData(prev => ({
      ...prev,
      profilePicBase64: '',
      profilePicFilename: '',
      profilePicContentType: '',
      profilePicFileSize: 0
    }));

    // Reset file input
    const fileInput = document.getElementById('profile-pic-input');
    if (fileInput) {
      fileInput.value = '';
    }
  };

  // Handle roles selection
  const handleRolesChange = (event, newValue) => {
    setSelectedRoles(newValue);
    setFormData(prev => ({
      ...prev,
      roles: newValue.map(role => role.value),
    }));
  };

  const handleSchoolChange = (event, newValue) => {

    setSelectedSchool(newValue);

    if (newValue) {
      // Auto-fill school name and registration number
      setFormData(prev => ({
        ...prev,
        schoolSelected: newValue.value,
        schoolRegNumber: newValue.regNumber,
        schoolId: newValue.schoolId,
      }));

      // Clear errors
      setErrors(prev => ({
        ...prev,
        schoolSelected: '',
        schoolRegNumber: '',
        schoolId: '',
      }));
    } else {
      // Clear fields if school is deselected
      setFormData(prev => ({
        ...prev,
        schoolSelected: '',
        schoolRegNumber: '',
        schoolId: '',
      }));
    }
  };

  // Validate a specific field
  const validateField = (name, value) => {
    let errorMessage = "";

    switch (name) {
      case "fullName":
        if (!value.trim()) {
          errorMessage = "Full name is required";
        } else if (value.trim().length < 3) {
          errorMessage = "Name must be at least 3 characters";
        } else if (!/^[a-zA-Z\s]+$/.test(value)) {
          errorMessage = "Name should contain only letters";
        }
        break;

      case "dateOfBirth":
        if (!value) {
          errorMessage = "Date of birth is required";
        } else {
          const today = dayjs();
          const age = today.diff(value, "year");
          if (age < 5) {
            errorMessage = "Minimum age should be 5 years";
          } else if (age > 100) {
            errorMessage = "Please enter a valid date of birth";
          }
        }
        break;

      case "gender":
        if (!value) {
          errorMessage = "Gender is required";
        }
        break;

      case "occupation":
        if (!value.trim()) {
          errorMessage = "Occupation is required";
        }
        break;

      case "username":
        if (!value.trim()) {
          errorMessage = "Username is required";
        } else if (value.trim().length < 5) {
          errorMessage = "Username must be at least 5 characters";
        } else if (!/^[a-zA-Z0-9_]+$/.test(value)) {
          errorMessage = "Username should contain only letters, numbers, and underscores";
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
          errorMessage = "Password must contain at least one special character (!@#$%^&*)";
        }
        break;

      case "confirmPassword":
        if (!value) {
          errorMessage = "Please confirm your password";
        } else if (value !== formData.password) {
          errorMessage = "Passwords do not match";
        }
        break;

      case "schoolSelected":
        if (!value) {
          errorMessage = "School name is required";
        }
        break;

      case "schoolRegNumber":
        if (!value.trim()) {
          errorMessage = "School registration number is required";
        } else if (!/^[a-zA-Z0-9-]+$/.test(value)) {
          errorMessage = "Registration number should contain only letters, numbers, and hyphens";
        }
        break;

      case "schoolPasscode":
        if (!value.trim()) {
          errorMessage = "School passcode is required";
        }
        break;

      case "belonging":
        if (!value) {
          errorMessage = "This field is required";
        }
        break;

      case "cityOrMandal":
        if (!value.trim()) {
          errorMessage = "Location is required";
        }
        break;

      case "street":
        if (!value.trim()) {
          errorMessage = "Street is required";
        }
        break;

      case "houseNumber":
        if (!value.trim()) {
          errorMessage = "House number is required";
        }
        break;

      case "district":
        if (!value.trim()) {
          errorMessage = "District is required";
        }
        break;

      case "state":
        if (!value.trim()) {
          errorMessage = "State is required";
        }
        break;

      case "country":
        if (!value.trim()) {
          errorMessage = "Country is required";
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

    //  ADD uniqueness checks for specific fields (only if no validation error)
    if (!errorMessage) {
      if (name === 'username') {
        debouncedCheckUsername(value);
      } else if (name === 'email') {
        debouncedCheckEmail(value);
      } else if (name === 'contactNumber') {
        debouncedCheckContact(value);
      }
    }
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

  // const handleSubmit = async (event) => {

  //   event.preventDefault();

  //   // STEP 1: Validate ALL required fields before submitting
  //   const requiredFields = [
  //     'fullName',
  //     'dateOfBirth',
  //     'gender',
  //     'occupation',
  //     'username',
  //     'password',
  //     'confirmPassword',
  //     'email',
  //     'contactNumber',
  //     'schoolSelected',
  //     'schoolRegNumber',
  //     'schoolPasscode',
  //     'belonging',
  //     'cityOrMandal',
  //     'street',
  //     'houseNumber',
  //     'district',
  //     'state',
  //     'country'
  //   ];

  //   // Validate each required field
  //   let hasErrors = false;
  //   const newErrors = { ...errors };

  //   requiredFields.forEach(field => {
  //     const errorMessage = validateField(field, formData[field]);
  //     if (errorMessage) {
  //       newErrors[field] = errorMessage;
  //       hasErrors = true;
  //     }
  //   });

  //   // Update errors state
  //   setErrors(newErrors);

  //   // Check if email and phone are verified (NOW THESE WILL WORK)
  //   if (!emailVerified) {
  //     showNotification('Please verify your email address', 'warning');
  //     setExpandedItem('contactVerification');
  //     return;
  //   }

  //   if (!phoneVerified) {
  //     showNotification('Please verify your phone number', 'warning');
  //     setExpandedItem('contactVerification');
  //     return;
  //   }

  //   // Validate roles
  //   if (!selectedRoles || selectedRoles.length === 0) {
  //     showNotification('Please select at least one role', 'warning');
  //     return;
  //   }

  //   // If there are validation errors, stop submission
  //   if (hasErrors) {
  //     showNotification('Please fill in all required fields correctly', 'error');
  //     return;
  //   }

  //   setIsSubmitting(true);

  //   // Complete API data with ALL required fields
  //   const apiData = {
  //     fullName: formData.fullName || '',
  //     username: formData.username || '',
  //     password: formData.password || '',
  //     gender: formData.gender?.value || formData.gender || '',
  //     dateOfBirth: formData.dateOfBirth ? dayjs(formData.dateOfBirth).format('YYYY-MM-DD') : '',
  //     roles: formData.roles || selectedRoles.map(role => role.value),
  //     occupation: formData.occupation || '',
  //     email: formData.email || '',
  //     contactNumber: formData.contactNumber || '',
  //     schoolSelected: formData.schoolSelected || '',
  //     schoolId: formData.schoolId || '',
  //     schoolRegNumber: formData.schoolRegNumber || '',
  //     schoolPasscode: formData.schoolPasscode || '',
  //     country: formData.country || 'India',
  //     state: formData.state || '',
  //     district: formData.district || '',
  //     belonging: formData.belonging || '',
  //     cityOrMandal: formData.cityOrMandal || '',
  //     street: formData.street || '',
  //     houseNumber: formData.houseNumber || '',
  //     address: formData.address || '',
  //     signatureBase64: formData.signatureBase64 || '',
  //     signatureFilename: formData.signatureFilename || '',
  //     signatureFileSize: formData.signatureFileSize || 0,
  //     profilePicBase64: formData.profilePicBase64 || '',
  //     profilePicFilename: formData.profilePicFilename || '',
  //     profilePicContentType: formData.profilePicContentType || '',
  //     profilePicFileSize: formData.profilePicFileSize || 0,
  //   };

  //   console.log('Submitting to API:', apiData);

  //   try {
  //     const response = await axios.post(`${API_URL}/api/user/register`, apiData, {
  //       headers: {
  //         'Content-Type': 'application/json',
  //       },
  //     });

  //     console.log('Registration Response:', response.data);

  //     // Handle success based on http-status
  //     if (response.data["http-status"] === "CREATED" || response.data["http-status"] === "OK") {
  //       showNotification(
  //         response.data.message || 'Registration successful! Awaiting admin approval.',
  //         'success'
  //       );

  //       // Optional: Reset form or redirect after delay (NOW navigate WILL WORK)
  //       setTimeout(() => {
  //         navigate('/login');
  //       }, 3000);
  //     } else {
  //       showNotification(response.data.message || 'Registration failed', 'error');
  //     }
  //   } catch (error) {
  //     console.error('Registration Error:', error);

  //     // FIX: Safely extract error message (handle both string and object)
  //     let errorMessage = 'Registration failed. Please try again.';

  //     if (error.response?.data) {
  //       if (typeof error.response.data === 'string') {
  //         errorMessage = error.response.data;
  //       } else if (error.response.data.error_message) {
  //         errorMessage = error.response.data.error_message;
  //       } else if (error.response.data.message) {
  //         errorMessage = error.response.data.message;
  //       }
  //     }

  //     // Determine severity based on status code
  //     let severity = 'error';
  //     if (error.response?.status === 409) { // Conflict (duplicate)
  //       severity = 'warning';
  //     }

  //     // FIX: Check if errorMessage is a string before using .includes()
  //     if (typeof errorMessage === 'string' && errorMessage.includes('signature')) {
  //       setSignatureError(errorMessage);
  //     }

  //     showNotification(errorMessage, severity);
  //   } finally {
  //     setIsSubmitting(false);
  //   }
  // };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // ✅ STEP 1: Validate ALL required fields before submitting
    const requiredFields = [
      'fullName',
      'dateOfBirth',
      'gender',
      'occupation',
      'username',
      'password',
      'confirmPassword',
      'email',
      'contactNumber',
      'schoolSelected',
      'schoolRegNumber',
      'schoolPasscode',
      'belonging',
      'cityOrMandal',
      'street',
      'houseNumber',
      'district',
      'state',
      'country'
    ];

    // ✅ Validate each required field
    let hasErrors = false;
    const newErrors = { ...errors };

    requiredFields.forEach((field) => {
      const errorMessage = validateField(field, formData[field]);
      if (errorMessage) {
        newErrors[field] = errorMessage;
        hasErrors = true;
      }
    });

    // ✅ Update errors state
    setErrors(newErrors);

    // ✅ Check if email and phone are verified
    if (!emailVerified) {
      showNotification('Please verify your email address', 'warning');
      setExpandedItem('contactVerification');
      return;
    }

    if (!phoneVerified) {
      showNotification('Please verify your phone number', 'warning');
      setExpandedItem('contactVerification');
      return;
    }

    // ✅ Validate roles
    if (!selectedRoles || selectedRoles.length === 0) {
      showNotification('Please select at least one role', 'warning');
      return;
    }

    // ✅ If there are validation errors, stop submission
    if (hasErrors) {
      showNotification('Please fill in all required fields correctly', 'error');
      return;
    }

    setIsSubmitting(true);

    // ✅ Complete API data with ALL required fields
    const apiData = {
      fullName: formData.fullName || '',
      username: formData.username || '',
      password: formData.password || '',
      gender: formData.gender?.value || formData.gender || '',
      dateOfBirth: formData.dateOfBirth
        ? dayjs(formData.dateOfBirth).format('YYYY-MM-DD')
        : '',
      roles: formData.roles || selectedRoles.map((role) => role.value),
      occupation: formData.occupation || '',
      email: formData.email || '',
      contactNumber: formData.contactNumber || '',
      schoolSelected: formData.schoolSelected || '',
      schoolId: formData.schoolId || '',
      schoolRegNumber: formData.schoolRegNumber || '',
      schoolPasscode: formData.schoolPasscode || '',
      country: formData.country || 'India',
      state: formData.state || '',
      district: formData.district || '',
      belonging: formData.belonging || '',
      cityOrMandal: formData.cityOrMandal || '',
      street: formData.street || '',
      houseNumber: formData.houseNumber || '',
      address: formData.address || '',
      signatureBase64: formData.signatureBase64 || '',
      signatureFilename: formData.signatureFilename || '',
      signatureFileSize: formData.signatureFileSize || 0,
      profilePicBase64: formData.profilePicBase64 || '',
      profilePicFilename: formData.profilePicFilename || '',
      profilePicContentType: formData.profilePicContentType || '',
      profilePicFileSize: formData.profilePicFileSize || 0,
    };

    console.log('Submitting to API:', apiData);

    try {
      const response = await axios.post(`${API_URL}/api/user/register`, apiData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      console.log('Registration Response:', response.data);

      // Handle success based on http-status
      if (
        response.data['http-status'] === 'CREATED' ||
        response.data['http-status'] === 'OK'
      ) {
        showNotification(
          response.data.message || 'Registration successful! Awaiting admin approval.',
          'success'
        );

        // ✅ Reset form data to initial default state
        setFormData({
          fullName: '',
          dateOfBirth: null,
          gender: null,
          roles: [],
          occupation: '',
          username: '',
          password: '',
          confirmPassword: '',
          email: '',
          contactNumber: '',
          schoolSelected: '',
          schoolId: '',
          schoolRegNumber: '',
          schoolPasscode: '',
          country: '',
          state: '',
          district: '',
          belonging: '',
          cityOrMandal: '',
          street: '',
          houseNumber: '',
          address: '',
          signatureBase64: '',
          signatureFilename: '',
          signatureFileSize: 0,
          profilePicBase64: '',
          profilePicFilename: '',
          profilePicContentType: '',
          profilePicFileSize: 0,
        });

        // ✅ Reset field errors
        setErrors({});

        // ✅ Reset roles and uploads (if these states live here)
        setSelectedRoles([]);
        setSignatureData(null);
        setSignatureError('');
        setProfilePicData(null);
        setProfilePicError('');

        // ✅ Reset accordions to default state
        setAccordionStates({
          contactVerification: true,
          registrationForm: false,
        });
        setExpandedItem('contactVerification');

        // ✅ Optionally reset verification flags (if passed via props)
        // setEmailVerified(false);
        // setPhoneVerified(false);

        // ✅ Redirect to login after short delay
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      } else {
        showNotification(
          response.data.message || 'Registration failed',
          'error'
        );
      }
    } catch (error) {
      console.error('Registration Error:', error);

      // ✅ Safely extract error message
      let errorMessage = 'Registration failed. Please try again.';

      if (error.response?.data) {
        if (typeof error.response.data === 'string') {
          errorMessage = error.response.data;
        } else if (error.response.data.error_message) {
          errorMessage = error.response.data.error_message;
        } else if (error.response.data.message) {
          errorMessage = error.response.data.message;
        }
      }

      // Determine severity based on status code
      let severity = 'error';
      if (error.response?.status === 409) {
        // Conflict (duplicate)
        severity = 'warning';
      }

      // ✅ Check if errorMessage is a string before using .includes()
      if (
        typeof errorMessage === 'string' &&
        errorMessage.toLowerCase().includes('signature')
      ) {
        setSignatureError(errorMessage);
      }

      showNotification(errorMessage, severity);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Common TextField styling
  const textFieldStyle = {
    "& .MuiOutlinedInput-root": {
      borderRadius: "25px",
      paddingLeft: "6px",
    },
  };

  return (
    <>
      <LoginCard>
        <Typography
          textAlign="center"
          variant="h5"
          fontWeight="bold"
          gutterBottom
          sx={{
            background: "linear-gradient(135deg, #f06d24, #d43a82)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: 1,
          }}
        >
          Register Yourself
        </Typography>

        <Box
          component="form"
          noValidate
          autoComplete="off"
          onSubmit={handleSubmit}
        >
          <Grid container spacing={2}>
            {/* Section Header - Personal Details */}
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
                  }}
                >
                  Personal Details
                </Typography>
                <Divider
                  sx={{
                    flexGrow: 1,
                    ml: 1,
                    borderBottom: "1px dashed grey",
                  }}
                />
              </Box>
            </Grid>

            {/* Full Name */}
            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField
                size="small"
                fullWidth
                label="Full Name"
                variant="outlined"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                error={!!errors.fullName}
                helperText={errors.fullName}
                sx={textFieldStyle}
                required
              />
            </Grid>

            {/* Date of Birth */}
            <Grid size={{ xs: 12, sm: 4 }}>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <MobileDatePicker
                  label="Date of Birth"
                  value={formData.dateOfBirth}
                  onChange={(newValue) => {
                    handleAutocompleteChange("dateOfBirth", newValue);
                  }}
                  format="DD/MM/YY"
                  slotProps={{
                    textField: {
                      size: "small",
                      fullWidth: true,
                      variant: "outlined",
                      margin: "none",
                      error: !!errors.dateOfBirth,
                      helperText: errors.dateOfBirth,
                      required: true,
                      InputProps: {
                        sx: {
                          borderRadius: "25px",
                        },
                      },
                    },
                  }}
                />
              </LocalizationProvider>
            </Grid>

            {/* Gender */}
            <Grid size={{ xs: 12, sm: 4 }}>
              <Autocomplete
                size="small"
                fullWidth
                options={genderOptions}
                getOptionLabel={(option) => option.label}
                value={formData.gender}
                onChange={(event, newValue) =>
                  handleAutocompleteChange("gender", newValue)
                }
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

            {/*  Multiple Roles Selection */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <Autocomplete
                multiple
                size="small"
                fullWidth
                options={availableRoles}
                getOptionLabel={(option) => option.label}
                value={selectedRoles}
                onChange={handleRolesChange}
                renderTags={(value, getTagProps) =>
                  value.map((option, index) => (
                    <Chip
                      variant="outlined"
                      label={option.label}
                      {...getTagProps({ index })}
                      key={option.value}
                      sx={{
                        background: "linear-gradient(135deg, #f06d24, #d43a82)",
                        color: "white",
                        "& .MuiChip-deleteIcon": {
                          color: "white",
                        },
                      }}
                    />
                  ))
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Select Roles"
                    variant="outlined"
                    required
                    sx={textFieldStyle}
                    helperText="Select one or more roles"
                  />
                )}
              />
            </Grid>

            {/* Occupation */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                size="small"
                fullWidth
                label="Occupation"
                variant="outlined"
                name="occupation"
                value={formData.occupation}
                onChange={handleInputChange}
                error={!!errors.occupation}
                helperText={errors.occupation}
                required
                sx={textFieldStyle}
              />
            </Grid>

            {/* Username with loading indicator */}
            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField
                size="small"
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
                    borderBottom: "1px dashed grey",
                  }}
                />
              </Box>
            </Grid>

            {/* School Name - UPDATED with dynamic data */}
            <Grid size={{ xs: 12, sm: 4 }}>
              <Autocomplete
                size="small"
                fullWidth
                options={availableSchools}
                getOptionLabel={(option) => option.label || ''}
                value={selectedSchool}
                onChange={handleSchoolChange}
                loading={loadingSchools}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="School Name"
                    variant="outlined"
                    error={!!errors.schoolSelected}
                    helperText={errors.schoolSelected}
                    required
                    sx={textFieldStyle}
                    InputProps={{
                      ...params.InputProps,
                      endAdornment: (
                        <>
                          {loadingSchools ? <CircularProgress size={20} /> : null}
                          {params.InputProps.endAdornment}
                        </>
                      ),
                    }}
                  />
                )}
              />
            </Grid>

            {/* School Registration Number - UPDATED: Auto-populated and disabled */}
            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField
                size="small"
                fullWidth
                label="School Registration Number"
                variant="outlined"
                name="schoolRegNumber"
                value={formData.schoolRegNumber}
                disabled={true}
                error={!!errors.schoolRegNumber}
                helperText={
                  selectedSchool
                    ? "Auto-populated from selected school"
                    : errors.schoolRegNumber || "Select a school first"
                }
                required
                sx={{
                  ...textFieldStyle,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '25px',
                    paddingLeft: '6px',
                    backgroundColor: '#f5f5f5',
                  },
                }}
                InputProps={{
                  startAdornment: selectedSchool && (
                    <InputAdornment position="start">
                      <Check sx={{ color: 'green', fontSize: 20 }} />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            {/* School Passcode */}
            <Grid size={{ xs: 12, sm: 4 }}>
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

            {/*  Signature Upload Section */}
            {/* <Grid size={{ xs: 12 }}>
              <SignatureUpload
                onSignatureChange={handleSignatureChange}
                error={signatureError}
                signatureData={signatureData}
              />
            </Grid> */}

            {/* Section Header - Address Details */}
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
                  Address Details
                </Typography>
                <Divider
                  sx={{
                    flexGrow: 1,
                    ml: 1,
                    borderBottom: "1px dashed grey",
                  }}
                />
              </Box>
            </Grid>

            {/*  Belonging To */}
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Autocomplete
                options={["Mandal", "City"]}
                value={formData.belonging}
                onChange={(e, newValue) =>
                  handleAutocompleteChange("belonging", newValue)
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Belonging to?"
                    fullWidth
                    size="small"
                    variant="outlined"
                    error={!!errors.belonging}
                    helperText={errors.belonging}
                    required
                    sx={textFieldStyle}
                  />
                )}
              />
            </Grid>

            {/*  City or Mandal */}
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <TextField
                size="small"
                fullWidth
                label={
                  formData.belonging
                    ? `Enter your ${formData.belonging.toLowerCase()}`
                    : "Location"
                }
                variant="outlined"
                name="cityOrMandal"
                value={formData.cityOrMandal}
                onChange={handleInputChange}
                error={!!errors.cityOrMandal}
                helperText={errors.cityOrMandal}
                required
                sx={textFieldStyle}
              />
            </Grid>

            {/*  Street */}
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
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

            {/*  House Number */}
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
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

            {/*  Extra Address Info */}
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <TextField
                fullWidth
                size="small"
                label="Extra Address Info"
                variant="outlined"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                sx={textFieldStyle}
              />
            </Grid>

            {/* District */}
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Autocomplete
                size="small"
                fullWidth
                disabled={!districts.length}
                options={districts}
                getOptionLabel={(option) => option}
                value={selectedDistrict}
                onChange={(event, newValue) => handleDistrictChange(newValue)}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="District"
                    variant="outlined"
                    error={!!errors.district}
                    helperText={errors.district}
                    required
                    sx={textFieldStyle}
                  />
                )}
              />
            </Grid>

            {/* State - UPDATED: Direct Indian states */}
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Autocomplete
                size="small"
                fullWidth
                options={indianStates}
                getOptionLabel={(option) => option.state}
                value={indianStates.find(s => s.state === selectedState) || null}
                onChange={(event, newValue) => handleStateChange(newValue?.state || "")}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="State"
                    variant="outlined"
                    error={!!errors.state}
                    helperText={errors.state}
                    required
                    sx={textFieldStyle}
                  />
                )}
              />
            </Grid>

            {/* Country - UPDATED: Fixed to India */}
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <TextField
                size="small"
                fullWidth
                label="Country"
                variant="outlined"
                name="country"
                value="India"
                disabled={true}
                helperText="Fixed to India"
                required
                sx={{
                  ...textFieldStyle,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '25px',
                    paddingLeft: '6px',
                    backgroundColor: '#f5f5f5',
                  },
                }}
              />
            </Grid>


            {/*  Modern 2-Column Upload Section - Profile Picture + Signature */}
            {/* <Box sx={{ mb: 4 }}> */}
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

            {/* <Grid container spacing={3}> */}
            {/* Left Column - Profile Picture */}
            <Grid size={{ xs: 12, md: 4 }}>
              <Paper
                elevation={2}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  background: 'linear-gradient(135deg, #fff5f0 0%, #fff 100%)',
                  border: '1px solid',
                  borderColor: 'divider',
                }}
              >
                <Box sx={{ textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography
                      variant="subtitle1"
                      gutterBottom
                      sx={{ fontWeight: 600, color: 'text.primary' }}
                    >
                      Profile Picture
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

                  {profilePicData ? (
                    <Box sx={{ my: 'auto' }}>
                      <Avatar
                        alt="Profile Preview"
                        src={profilePicData.preview}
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
                      <Typography variant="body2" fontWeight={500} sx={{ mb: 1 }}>
                        {profilePicData.filename}
                      </Typography>
                      <Button
                        variant="outlined"
                        color="error"
                        size="small"
                        onClick={handleRemoveProfilePic}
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
                    <Box sx={{ my: 'auto' }}>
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

                  <Box>
                    <Button
                      component="label"
                      variant="contained"
                      fullWidth
                      startIcon={<CloudUploadIcon />}
                      sx={{
                        mt: 2,
                        borderRadius: '25px',
                        textTransform: 'none',
                        background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                        fontWeight: 500,
                        color: 'white',
                        py: 1.2,
                        '&:hover': {
                          background: 'linear-gradient(135deg, #e55b1d, #c13576)',
                        }
                      }}
                    >
                      {profilePicData ? 'Change Picture' : 'Upload Picture'}
                      <VisuallyHiddenInput
                        id="profile-pic-input"
                        type="file"
                        accept="image/jpeg,image/jpg,image/png"
                        onChange={handleProfilePicChange}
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

                    {profilePicError && (
                      <Alert severity="error" sx={{ mt: 2, borderRadius: 2 }}>
                        {profilePicError}
                      </Alert>
                    )}
                  </Box>
                </Box>
              </Paper>
            </Grid>

            {/* Right Column - Signature */}
            <Grid size={{ xs: 12, md: 8 }}>
              <Paper
                elevation={2}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  background: 'linear-gradient(135deg, #f0f9ff 0%, #fff 100%)',
                  border: '1px solid',
                  borderColor: 'divider',
                }}
              >
                <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'column', // stack Typography vertically
                      justifyContent: 'center', // vertical alignment (if Box has height)
                      alignItems: 'center',     // horizontal alignment
                      textAlign: 'center',      // center text inside Typography
                      height: '100%',           // optional, if you want vertical centering
                    }}
                  >
                    <Typography
                      variant="subtitle1"
                      gutterBottom
                      sx={{ fontWeight: 600, color: 'text.primary' }}
                    >
                      Signature
                    </Typography>
                    <Typography
                      variant="caption"
                      color="error"
                      display="block"
                      sx={{ mb: 2 }}
                    >
                      (Required)
                    </Typography>
                  </Box>


                  <Box sx={{ flex: 1 }}>
                    <SignatureUpload
                      onSignatureChange={handleSignatureChange}
                      error={signatureError}
                      signatureData={signatureData}
                    />
                  </Box>
                </Box>
              </Paper>
            </Grid>
            {/* </Grid> */}
            {/* </Box> */}

            {/* Register Button with validation status */}
            <Grid size={{ xs: 12 }} sx={{ mt: 3 }}>
              <GradientButton
                fullWidth
                type="submit"
                disabled={
                  isSubmitting ||
                  checkingUnique.username ||
                  checkingUnique.email ||
                  checkingUnique.contactNumber
                }
                startIcon={
                  isSubmitting ? (
                    <CircularProgress size={20} sx={{ color: 'white' }} />
                  ) : null
                }
              >
                {isSubmitting ? 'Registering...' : 'Register User'}
              </GradientButton>

              {/* {(checkingUnique.username || checkingUnique.email || checkingUnique.contactNumber) && (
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
      {/* Add Notification Snackbar */}
      <NotificationSnackbar
        open={notification.open}
        message={notification.message}
        severity={notification.severity}
        onClose={hideNotification}
      />
    </>
  );
};

// Main Content Component
const RegisterContent = () => {

  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  // Verification states
  const [emailVerifying, setEmailVerifying] = useState(false);
  const [phoneVerifying, setPhoneVerifying] = useState(false);
  const [emailVerified, setEmailVerified] = useState(false);
  const [phoneVerified, setPhoneVerified] = useState(false);

  // OTP values
  const [emailOtp, setEmailOtp] = useState(["", "", "", "", "", ""]);
  const [phoneOtp, setPhoneOtp] = useState(["", "", "", "", "", ""]);

  // Validation states
  const [emailError, setEmailError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [emailOtpError, setEmailOtpError] = useState("");
  const [phoneOtpError, setPhoneOtpError] = useState("");

  // Resend timers
  const [emailResendTimer, setEmailResendTimer] = useState(0);
  const [phoneResendTimer, setPhoneResendTimer] = useState(0);

  // State to track if OTP was sent
  const [sentEmailOtp, setSentEmailOtp] = useState(false);
  const [sentOtpSMS, setSentOtpSMS] = useState(false);

  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));

  const [expandedItem, setExpandedItem] = useState("contactVerification");

  // Control enabled/disabled state
  const [accordionStates, setAccordionStates] = useState({
    contactVerification: true,
    registrationForm: false,
  });

  //  Form data with ALL required fields for API
  const [formData, setFormData] = useState({
    // Personal Details
    fullName: "",
    dateOfBirth: null,
    gender: null,
    roles: [],
    occupation: "",
    username: "",
    password: "",
    confirmPassword: "",

    // Contact Details
    email: email,
    contactNumber: phone,

    // School Details
    schoolId: "",
    schoolSelected: "",
    schoolRegNumber: "",
    schoolPasscode: "",

    // Address Details
    belonging: "",
    cityOrMandal: "",
    street: "",
    houseNumber: "",
    address: "",
    district: "",
    state: "",
    country: "",

    // Signature Details
    signatureBase64: "",
    signatureFilename: "",
    signatureFileSize: 0,
  });

  // Error state for form validation
  const [errors, setErrors] = useState({
    fullName: "",
    dateOfBirth: "",
    gender: "",
    roles: "",
    occupation: "",
    username: "",
    password: "",
    confirmPassword: "",
    schoolSelected: "",
    schoolId: "",
    schoolRegNumber: "",
    schoolPasscode: "",
    belonging: "",
    cityOrMandal: "",
    street: "",
    houseNumber: "",
    district: "",
    state: "",
    country: "",
  });

  //  Update formData when email/phone changes
  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      email: email,
      contactNumber: phone,
    }));
  }, [email, phone]);

  // Toggle accordion expansion
  const handleToggle = (item) => {
    setExpandedItem((prev) => (prev === item ? null : item));
  };

  const handleLoginClick = () => {
    navigate("/login");
  };

  return (
    <>
      <Container maxWidth="xl" sx={{ py: { xs: 2, sm: 3, md: 4 } }}>
        <Box
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Box
            sx={{
              width: "100%",
              maxWidth: { xs: "100%", sm: "90%", md: "80%", lg: "70%" },
              px: { xs: 2, sm: 3, md: 4 },
            }}
          >
            <Typography
              textAlign="center"
              variant="h4"
              fontWeight="bold"
              gutterBottom
              sx={{
                background: "linear-gradient(135deg, #f06d24, #d43a82)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                letterSpacing: 1,
              }}
            >
              User Registration
            </Typography>

            <AccordionItem
              title="Contact Verification"
              expanded={expandedItem === "contactVerification"}
              onToggle={() => handleToggle("contactVerification")}
              disabled={!accordionStates.contactVerification}
            >
              <VerifyContact
                email={email}
                setEmail={setEmail}
                phone={phone}
                setPhone={setPhone}
                emailVerifying={emailVerifying}
                setEmailVerifying={setEmailVerifying}
                phoneVerifying={phoneVerifying}
                setPhoneVerifying={setPhoneVerifying}
                emailVerified={emailVerified}
                setEmailVerified={setEmailVerified}
                phoneVerified={phoneVerified}
                setPhoneVerified={setPhoneVerified}
                emailOtp={emailOtp}
                setEmailOtp={setEmailOtp}
                phoneOtp={phoneOtp}
                setPhoneOtp={setPhoneOtp}
                emailError={emailError}
                setEmailError={setEmailError}
                phoneError={phoneError}
                setPhoneError={setPhoneError}
                emailOtpError={emailOtpError}
                setEmailOtpError={setEmailOtpError}
                phoneOtpError={phoneOtpError}
                setPhoneOtpError={setPhoneOtpError}
                emailResendTimer={emailResendTimer}
                setEmailResendTimer={setEmailResendTimer}
                phoneResendTimer={phoneResendTimer}
                setPhoneResendTimer={setPhoneResendTimer}
                sentEmailOtp={sentEmailOtp}
                setSentEmailOtp={setSentEmailOtp}
                sentOtpSMS={sentOtpSMS}
                setSentOtpSMS={setSentOtpSMS}
                setAccordionStates={setAccordionStates}
                setExpandedItem={setExpandedItem}
                setFormData={setFormData}
              />
            </AccordionItem>

            <AccordionItem
              title="User Registration Form"
              expanded={expandedItem === "registrationForm"}
              onToggle={() => handleToggle("registrationForm")}
              disabled={!accordionStates.registrationForm}
            >
              {/* <RegistrationForm
                formData={formData}
                setFormData={setFormData}
                errors={errors}
                setErrors={setErrors}
              /> */}
              <RegistrationForm
                formData={formData}
                setFormData={setFormData}
                errors={errors}
                setErrors={setErrors}
                emailVerified={emailVerified}
                phoneVerified={phoneVerified}
                setExpandedItem={setExpandedItem}
                navigate={navigate}
                setAccordionStates={setAccordionStates}
              />
            </AccordionItem>

            {/* Login Link */}
            <Box mt={3} textAlign="center" px={isMobile ? 2 : 3} width="100%">
              <Typography
                variant={isMobile ? "caption" : isTablet ? "body2" : "body1"}
                color="text.secondary"
              >
                Already registered with{" "}
                <GradientText sx={{ ml: 0.5 }}>e-Saadhya</GradientText> ?{" "}
                <Typography
                  component="span"
                  fontWeight="bold"
                  color="text.secondary"
                  sx={{
                    cursor: "pointer",
                    textDecoration: "underline",
                    "&:hover": {
                      color: theme.palette.text.primary,
                    },
                    fontSize: "inherit",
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
  );
};

// Main Page Component
const RegisterPage = () => {
  return (
    <Box display="flex" flexDirection="column" minHeight="100vh">
      <GovMainAppBar />
      <Box flexGrow={1}>
        <RegisterContent />
      </Box>
      <LoginFooter />
    </Box>
  );
};

export default RegisterPage;
