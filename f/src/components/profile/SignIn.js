import React, { useState, useRef, useEffect } from "react";
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  IconButton,
  InputAdornment,
  Divider,
  Tabs,
  Tab,
  CircularProgress,
  Alert,
  Fade,
  Zoom,
  AppBar,
  Toolbar,
  Dialog,
  DialogTitle,
  DialogContent,
  Card,
  CardContent,
  CardActionArea
} from "@mui/material";
import { styled, useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import {
  MailOutlineRounded as MailOutlineRoundedIcon,
  Lock as PasswordRoundedIcon,
  Visibility,
  VisibilityOff,
  Facebook as FacebookIcon,
  Google as GoogleIcon,
  LinkedIn as LinkedInIcon,
  Twitter as TwitterIcon,
  FaceRetouchingNatural as FaceIcon,
  CameraAlt as CameraIcon,
  Security as SecurityIcon,
  CheckCircle as CheckCircleIcon,
  ErrorOutline as ErrorIcon,
  School as SchoolIcon,
  PersonAdd as PersonAddIcon,
  ArrowForward as ArrowForwardIcon
} from "@mui/icons-material";
import ShieldIcon from "@mui/icons-material/Shield";
import { useNavigate } from "react-router-dom";
import Emblem from "../../assets/images/landing-page/emblem.png";
import { jwtDecode } from "jwt-decode";
import axios from "axios";
import { API_URL } from "../../config";
import { useAuth } from '../../contexts/AuthContext';
import OTPDialog from "../OTPDialog";

const LogoBar = styled(Toolbar)(({ theme }) => ({}));

const ShieldWithLock = styled(Box)(({ theme }) => ({
  position: "relative",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  marginLeft: theme.spacing(1),
  marginRight: theme.spacing(1),
}));

const LockInsideShield = styled(SecurityIcon)({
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
  marginTop: "5px",
  "&:hover": {
    background: "linear-gradient(135deg, #e55b1d, #c13576)",
  },
  "&:disabled": {
    background: "#ccc",
    color: "#999",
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
  width: "100%",
  maxWidth: 500,
  minHeight: 710,
  margin: "auto",
  padding: theme.spacing(4),
  borderRadius: 16,
  boxShadow: "0px 10px 40px rgba(0, 0, 0, 0.1)",

  [theme.breakpoints.down("md")]: {
    minHeight: 600,
    padding: theme.spacing(3),
    margin: theme.spacing(2, "auto"),
  },

  [theme.breakpoints.down("sm")]: {
    minHeight: 620,
    padding: theme.spacing(2),
    margin: theme.spacing(2, "auto"),
    boxShadow: "0px 6px 20px rgba(0, 0, 0, 0.08)",
  },
}));

const SocialIconsContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  marginTop: theme.spacing(2),
  gap: theme.spacing(2),
  [theme.breakpoints.down("sm")]: {
    gap: theme.spacing(1),
  },
}));

const SocialIcon = styled(IconButton)(({ theme, bgcolor, iconcolor }) => ({
  backgroundColor: bgcolor,
  color: iconcolor,
  borderRadius: "50%",
  padding: theme.spacing(1.5),
  boxShadow: `0 2px 8px rgba(0, 0, 0, 0.15)`,
  transition: "transform 0.2s ease, box-shadow 0.2s ease",
  "&:hover": {
    transform: "scale(1.1)",
    boxShadow: `0 4px 12px rgba(0, 0, 0, 0.3)`,
  },
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(1),
  },
}));

const FaceLoginContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  padding: theme.spacing(3, 0),
  minHeight: "400px",
}));

const CameraPreview = styled(Box, {
  shouldForwardProp: (prop) => prop !== "isActive",
})(({ theme, isActive }) => ({
  position: "relative",
  width: 280,
  height: 210,
  borderRadius: 20,
  overflow: "hidden",
  border: `3px solid ${isActive ? "#00f260" : "transparent"}`,
  background: isActive
    ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    : "#f5f5f5",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: theme.spacing(3),
  transition: "all 0.3s ease",
  boxShadow: isActive
    ? "0 0 30px rgba(0, 242, 96, 0.3)"
    : "0 4px 20px rgba(0, 0, 0, 0.1)",
  [theme.breakpoints.down("sm")]: {
    width: 250,
    height: 180,
  },
}));

const FaceDetectionOverlay = styled(Box)(({ theme }) => ({
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "80%",
  height: "80%",
  border: "2px solid #00f260",
  borderRadius: "50%",
  opacity: 0.8,
  animation: "pulse 2s infinite",
  "@keyframes pulse": {
    "0%": {
      transform: "translate(-50%, -50%) scale(1)",
      opacity: 0.8,
    },
    "50%": {
      transform: "translate(-50%, -50%) scale(1.05)",
      opacity: 0.6,
    },
    "100%": {
      transform: "translate(-50%, -50%) scale(1)",
      opacity: 0.8,
    },
  },
}));

const StyledTabs = styled(Tabs)(({ theme }) => ({
  width: "100%",
  "& .MuiTabs-flexContainer": {
    gap: theme.spacing(1),
    flexWrap: "wrap",
  },
  "& .MuiTabs-indicator": {
    background: "linear-gradient(135deg, #f06d24, #d43a82)",
    height: 3,
    borderRadius: 2,
  },
}));

const StyledTab = styled(Tab)(({ theme }) => ({
  flex: 1,
  textTransform: "none",
  fontWeight: 600,
  fontSize: "16px",
  color: "#666",
  borderRadius: 8,
  minHeight: 48,
  minWidth: 0,
  transition: "all 0.3s ease",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",

  "&.Mui-selected": {
    backgroundImage: "linear-gradient(135deg, #f06d24, #d43a82)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    fontWeight: 700,
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "14px",
    padding: theme.spacing(1),
  },
}));

const FaceLoginStatus = styled(Box)(({ theme, status }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: theme.spacing(1),
  padding: theme.spacing(1, 2),
  borderRadius: 20,
  marginBottom: theme.spacing(2),
  backgroundColor:
    status === "success"
      ? "#e8f5e8"
      : status === "error"
        ? "#ffeaea"
        : status === "scanning"
          ? "#e3f2fd"
          : "transparent",
  color:
    status === "success"
      ? "#2e7d32"
      : status === "error"
        ? "#d32f2f"
        : status === "scanning"
          ? "#1976d2"
          : "#666",
}));

const FaceLoginContent = ({ isMobile }) => {
  const [faceLoginStatus, setFaceLoginStatus] = useState("idle"); 
  const [isScanning, setIsScanning] = useState(false);
  const videoRef = useRef(null);
  const [stream, setStream] = useState(null);

  const startFaceLogin = async () => {
    try {
      setFaceLoginStatus("scanning");
      setIsScanning(true);

      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });
      setStream(mediaStream);

      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }

      // Simulate face recognition process
      setTimeout(() => {
        const success = Math.random() > 0.3; // 70% success rate for demo
        setFaceLoginStatus(success ? "success" : "error");
        setIsScanning(false);

        if (success) {
          setTimeout(() => {
            // Navigate to dashboard
            console.log("Face login successful - navigating to dashboard");
          }, 1500);
        }
      }, 3000);
    } catch (error) {
      console.error("Error accessing camera:", error);
      setFaceLoginStatus("error");
      setIsScanning(false);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
    setFaceLoginStatus("idle");
    setIsScanning(false);
  };

  const retry = () => {
    stopCamera();
    startFaceLogin();
  };

  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [stream]);

  const getStatusIcon = () => {
    switch (faceLoginStatus) {
      case "success":
        return <CheckCircleIcon />;
      case "error":
        return <ErrorIcon />;
      case "scanning":
        return <CircularProgress size={20} />;
      default:
        return <FaceIcon />;
    }
  };

  const getStatusText = () => {
    switch (faceLoginStatus) {
      case "scanning":
        return "Scanning your face...";
      case "success":
        return "Face recognized successfully!";
      case "error":
        return "Face recognition failed";
      default:
        return "Ready for face login";
    }
  };

  return (
    <FaceLoginContainer>
      <Typography
        variant="h6"
        textAlign="center"
        color="text.secondary"
        gutterBottom
        sx={{ mb: 3 }}
      >
        Secure Face Recognition Login
      </Typography>

      <FaceLoginStatus status={faceLoginStatus}>
        {getStatusIcon()}
        <Typography variant="body2" fontWeight="medium">
          {getStatusText()}
        </Typography>
      </FaceLoginStatus>

      <CameraPreview isActive={isScanning || faceLoginStatus === "success"}>
        {stream ? (
          <>
            <video
              ref={videoRef}
              autoPlay
              muted
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
            {isScanning && <FaceDetectionOverlay />}
          </>
        ) : (
          <Box textAlign="center">
            <FaceIcon sx={{ fontSize: 60, color: "#ccc", mb: 2 }} />
            <Typography variant="body2" color="text.secondary">
              Camera preview will appear here
            </Typography>
          </Box>
        )}
      </CameraPreview>

      {faceLoginStatus === "idle" && (
        <GradientButton
          onClick={startFaceLogin}
          size={isMobile ? "medium" : "large"}
          startIcon={<CameraIcon />}
        >
          Start Face Login
        </GradientButton>
      )}

      {faceLoginStatus === "scanning" && (
        <GradientButton
          onClick={stopCamera}
          size={isMobile ? "medium" : "large"}
          sx={{ background: "#f44336", "&:hover": { background: "#d32f2f" } }}
        >
          Cancel
        </GradientButton>
      )}

      {faceLoginStatus === "error" && (
        <Box sx={{ display: "flex", gap: 2 }}>
          <GradientButton
            onClick={retry}
            size={isMobile ? "medium" : "large"}
            startIcon={<CameraIcon />}
          >
            Try Again
          </GradientButton>
        </Box>
      )}

      {faceLoginStatus === "success" && (
        <Zoom in={true}>
          <Alert severity="success" sx={{ mt: 2, borderRadius: 2 }}>
            Login successful! Redirecting to dashboard...
          </Alert>
        </Zoom>
      )}

      <Typography
        variant="caption"
        color="text.secondary"
        textAlign="center"
        sx={{ mt: 3, maxWidth: 300 }}
      >
        Your face data is processed locally and never stored on our servers.
        This ensures your privacy and security.
      </Typography>
    </FaceLoginContainer>
  );
};

// Email/Password Login Content
const EmailPasswordLoginContent = ({
  showPassword,
  togglePasswordVisibility,
  isMobile,
}) => {

  const navigate = useNavigate();
  const { login, otpLogin } = useAuth(); // Add otpLogin here
  const [formdata, setFormData] = useState({
    username: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // OTP related states
  const [otpDialogOpen, setOtpDialogOpen] = useState(false);
  const [otpIdentifier, setOtpIdentifier] = useState('');
  const [otpLoading, setOtpLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [otpInfoMessage, setOtpInfoMessage] = useState('');

  const [otpTimingData, setOtpTimingData] = useState(null);

  // Add state for registration dialog
  const [registrationDialogOpen, setRegistrationDialogOpen] = useState(false);

  // Password login - existing code
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await login(formdata.username, formdata.password);

      if (result.success) {
        navigate('/dashboard', { replace: true });
      } else {
        // Show backend error message directly
        setError(result.message || 'Login failed. Please try again.');
      }
    } catch (err) {
      setError('An error occurred during login. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Send OTP
  // Handle OTP Login - Smart Flow
  // Handle OTP Login
  const handleOtpLogin = async (e) => {
    e.preventDefault();

    const identifier = document.getElementById('email_mobile_field').value;

    if (!identifier || identifier.trim() === '') {
      setError('Please enter email or mobile number');
      setSuccessMessage('');
      return;
    }

    setOtpLoading(true);
    setError('');
    setSuccessMessage('');
    setOtpInfoMessage('');
    setOtpTimingData(null); // Clear previous timing data

    try {
      const response = await axios.post(`${API_URL}/api/auth/otp/send`, {
        identifier: identifier,
      });

      if (response.data.data && response.data.data.success) {
        setOtpIdentifier(identifier);

        // Store timing data from backend
        setOtpTimingData({
          expirySeconds: response.data.data.expirySeconds || 240,
          resendSeconds: response.data.data.resendSeconds || 60
        });

        setSuccessMessage('OTP sent successfully');

        setTimeout(() => {
          setOtpDialogOpen(true);
        }, 500);
      } else {
        setError(response.data.message || 'Failed to send OTP');
      }
    } catch (err) {
      const errorData = err.response?.data;

      // Check if it's a "OTP already sent" error with timing data
      if (errorData && typeof errorData === 'object' && errorData.alreadySent) {
        setOtpIdentifier(identifier);
        setOtpInfoMessage(errorData.message);

        // Store timing data from error response
        setOtpTimingData({
          expirySeconds: errorData.expirySeconds || 240,
          resendSeconds: errorData.resendSeconds || 60
        });

        setSuccessMessage('Opening OTP verification dialog...');

        setTimeout(() => {
          setOtpDialogOpen(true);
          setSuccessMessage('');
        }, 500);
      } else {
        const errorMessage = typeof errorData === 'string' ? errorData : 'Failed to send OTP. Please try again.';
        setError(errorMessage);
      }
    } finally {
      setOtpLoading(false);
    }
  };

  // Verify OTP and Login - EXACTLY like handleSubmit for password
  const handleOtpSuccess = async (otp) => {
    console.log('handleOtpSuccess called with OTP:', otp); // Debug log
    console.log('Identifier:', otpIdentifier); // Debug log

    try {
      setLoading(true);
      setError('');

      // Call otpLogin from AuthContext (same as password login)
      const result = await otpLogin(otpIdentifier, otp);

      console.log('OTP Login Result:', result); // Debug log

      if (result.success) {
        // Close dialog
        setOtpDialogOpen(false);

        // Show success message
        setSuccessMessage('Login successful! Redirecting...');

        // Navigate to dashboard (same as password login)
        setTimeout(() => {
          console.log('Navigating to dashboard...'); // Debug log
          navigate('/dashboard', { replace: true });
        }, 1000);
      } else {
        setError(result.message || 'OTP verification failed.');
        console.error('Login failed:', result.message); // Debug log
      }
    } catch (err) {
      console.error('Error in handleOtpSuccess:', err); // Debug log
      setError('An error occurred during OTP verification. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Update handleRegisterClick
  const handleRegisterClick = () => {
    setRegistrationDialogOpen(true);
  };

  const RegistrationTypeDialog = () => {

    const handleUserRegistration = () => {
      setRegistrationDialogOpen(false);
      navigate('/register');
    };

    const handleSchoolRegistration = () => {
      setRegistrationDialogOpen(false);
      navigate('/school-register');
    };

    return (
      <Dialog
        open={registrationDialogOpen}
        onClose={() => setRegistrationDialogOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 4,
            padding: 2
          }
        }}
      >
        <DialogTitle>
          <Box sx={{ textAlign: 'center' }}>
            <Typography
              variant="h5"
              fontWeight="bold"
              sx={{
                background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 1
              }}
            >
              Choose Registration Type
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Select the type of account you want to create
            </Typography>
          </Box>
        </DialogTitle>

        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>

            {/* User Registration Card */}
            <Card
              elevation={0}
              sx={{
                borderRadius: 3,
                transition: 'all 0.3s ease',
                border: '2px solid transparent',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
                '&:hover': {
                  transform: 'scale(1.02)',
                  boxShadow: '0 8px 24px rgba(240, 109, 36, 0.15)',
                  borderColor: '#f06d24',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
                  transformOrigin: 'center'
                }
              }}
            >
              <CardActionArea onClick={handleUserRegistration}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box
                      sx={{
                        width: 60,
                        height: 60,
                        borderRadius: 2,
                        background: 'linear-gradient(135deg, #667eea, #764ba2)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}
                    >
                      <PersonAddIcon sx={{ fontSize: 30, color: '#fff' }} />
                    </Box>

                    <Box sx={{ flex: 1 }}>
                      <Typography variant="h6" fontWeight="bold" gutterBottom>
                        Individual User
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Register as a teacher, therapist, parent, or professional
                      </Typography>
                    </Box>

                    <ArrowForwardIcon sx={{ color: '#f06d24', fontSize: 28 }} />
                  </Box>
                </CardContent>
              </CardActionArea>
            </Card>

            {/* School Registration Card */}
            <Card
              elevation={0}
              sx={{
                borderRadius: 3,
                transition: 'all 0.3s ease',
                border: '2px solid transparent',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
                '&:hover': {
                  transform: 'scale(1.02)',
                  boxShadow: '0 8px 24px rgba(212, 58, 130, 0.15)',
                  borderColor: '#d43a82',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease'
                }
              }}
            >
              <CardActionArea onClick={handleSchoolRegistration}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box
                      sx={{
                        width: 60,
                        height: 60,
                        borderRadius: 2,
                        background: 'linear-gradient(135deg, #f093fb, #f5576c)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}
                    >
                      <SchoolIcon sx={{ fontSize: 30, color: '#fff' }} />
                    </Box>

                    <Box sx={{ flex: 1 }}>
                      <Typography variant="h6" fontWeight="bold" gutterBottom>
                        School / Institution
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Register your school or educational institution
                      </Typography>
                    </Box>

                    <ArrowForwardIcon sx={{ color: '#d43a82', fontSize: 28 }} />
                  </Box>
                </CardContent>
              </CardActionArea>
            </Card>

          </Box>

          {/* Optional: Cancel button */}
          <Box sx={{ mt: 3, textAlign: 'center' }}>
            <Button
              onClick={() => setRegistrationDialogOpen(false)}
              sx={{
                color: '#666',
                textTransform: 'none',
                '&:hover': {
                  backgroundColor: '#f5f5f5'
                }
              }}
            >
              Cancel
            </Button>
          </Box>
        </DialogContent>
      </Dialog>
    );
  };

  // const handleRegisterClick = () => {
  //   navigate("/register");
  // };

  return (
    <Box sx={{ py: 2 }}>
      {successMessage && (
        <Alert severity="success" sx={{ mb: 2, borderRadius: 2 }}>
          {successMessage}
        </Alert>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
          {error}
        </Alert>
      )}

      {/* ✅ FIXED: OTP Login Form with onSubmit */}
      <form onSubmit={handleOtpLogin} autoComplete="off">
        <TextField
          fullWidth
          placeholder="E-mail/Mobile"
          variant="outlined"
          margin="normal"
          autoComplete="off"
          name="email_phone"
          id="email_mobile_field"
          size={isMobile ? "small" : "medium"}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "25px",
              paddingLeft: "6px",
            },
            "& .MuiInputAdornment-root": {
              paddingRight: "8px",
              paddingLeft: "10px",
              borderRight: "1px solid #ccc",
              height: "100%",
              display: "flex",
              alignItems: "center",
            },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <MailOutlineRoundedIcon
                  color="action"
                  fontSize={isMobile ? "small" : "medium"}
                />
              </InputAdornment>
            ),
          }}
        />

        <GradientButton
          fullWidth
          size={isMobile ? "medium" : "large"}
          type="submit" // ✅ CHANGED: Added type="submit"
          disabled={otpLoading}
        >
          {otpLoading ? <CircularProgress size={24} color="inherit" /> : 'Log In with OTP'}
        </GradientButton>
      </form>

      <Divider sx={{ my: isMobile ? 2 : 3 }}>or</Divider>

      {/* ✅ FIXED: Password Login Form with onSubmit */}
      <form onSubmit={handleSubmit} autoComplete="off">
        <TextField
          fullWidth
          placeholder="E-mail/Mobile/Username"
          variant="outlined"
          margin="normal"
          autoComplete="off"
          name="email_phone"
          value={formdata.username}
          onChange={(e) =>
            setFormData({ ...formdata, username: e.target.value })
          }
          id="email_mobile_field_2"
          size={isMobile ? "small" : "medium"}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "25px",
              paddingLeft: "6px",
            },
            "& .MuiInputAdornment-root": {
              paddingRight: "8px",
              paddingLeft: "10px",
              borderRight: "1px solid #ccc",
              height: "100%",
              display: "flex",
              alignItems: "center",
            },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <MailOutlineRoundedIcon
                  color="action"
                  fontSize={isMobile ? "small" : "medium"}
                />
              </InputAdornment>
            ),
          }}
        />

        <TextField
          fullWidth
          placeholder="Password"
          variant="outlined"
          type={showPassword ? "text" : "password"}
          autoComplete="off"
          name="pass"
          value={formdata.password}
          onChange={(e) =>
            setFormData({ ...formdata, password: e.target.value })
          }
          margin="normal"
          size={isMobile ? "small" : "medium"}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "25px",
              paddingLeft: "6px",
            },
            "& .MuiInputAdornment-positionStart": {
              paddingRight: "8px",
              paddingLeft: "10px",
              borderRight: "1px solid #ccc",
              height: "100%",
              display: "flex",
              alignItems: "center",
            },
            "& .MuiInputAdornment-positionEnd": {
              paddingRight: "4px",
            },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <PasswordRoundedIcon
                  color="action"
                  fontSize={isMobile ? "small" : "medium"}
                />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={togglePasswordVisibility}
                  edge="end"
                  size={isMobile ? "small" : "medium"}
                >
                  {showPassword ? (
                    <Visibility fontSize={isMobile ? "small" : "medium"} />
                  ) : (
                    <VisibilityOff fontSize={isMobile ? "small" : "medium"} />
                  )}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        <Box textAlign="right" mt={1} mb={2}>
          <Typography
            component="span"
            fontWeight="bold"
            fontSize={isMobile ? "12px" : "14px"}
            color="text.secondary"
            sx={{ cursor: "pointer", textDecoration: "underline" }}
            onClick={() => navigate("/forgot-password")}
          >
            Forgot your password?
          </Typography>
        </Box>

        <GradientButton
          fullWidth
          size={isMobile ? "medium" : "large"}
          type="submit" 
          disabled={loading}
        >
          {loading ? <CircularProgress size={24} color="inherit" /> : 'Log In With Password'}
        </GradientButton>
      </form>

      <Box mt={2} textAlign="center">
        <Typography variant="body2" fontSize={isMobile ? "12px" : "14px"}>
          Not registered with{" "}
          <GradientText
            component="span"
            sx={{ ml: 0.5, fontSize: isMobile ? "14px" : "16px" }}
          >
            e-Saadhya
          </GradientText>{" "}
          ?{" "}
          <Typography
            component="span"
            fontWeight="bold"
            color="text.secondary"
            fontSize={isMobile ? "12px" : "14px"}
            sx={{ cursor: "pointer", textDecoration: "underline" }}
            onClick={handleRegisterClick}
          >
            Register Now
          </Typography>
        </Typography>
      </Box>

      <OTPDialog
        open={otpDialogOpen}
        onClose={() => {
          setOtpDialogOpen(false);
          setSuccessMessage('');
          setOtpInfoMessage('');
          setOtpTimingData(null);
        }}
        identifier={otpIdentifier}
        onSuccess={handleOtpSuccess}
        infoMessage={otpInfoMessage}
        timingData={otpTimingData} // Pass timing data
      />

      <RegistrationTypeDialog />
    </Box>
  );
};

// Main Login Content Component
const LoginContent = ({ showPassword, togglePasswordVisibility }) => {
  
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  return (
    <Container maxWidth="md" sx={{ py: { xs: 2, sm: 2 } }}>
      <LoginCard elevation={isMobile ? 2 : 6}>
        {/* Title */}
        <Typography
          textAlign="center"
          variant={isMobile ? "h5" : "h4"}
          fontWeight="bold"
          gutterBottom
          sx={{
            background: "linear-gradient(135deg, #f06d24, #d43a82)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: 1,
            mb: 1,
          }}
        >
          Sign In
        </Typography>

        {/* <StyledTabs
          value={tabValue}
          onChange={handleTabChange}
          centered
          sx={{ mb: 2 }}
        >
          <StyledTab
            label="Email & Password"
            icon={<MailOutlineRoundedIcon />}
            iconPosition="start"
          />
          <StyledTab
            label="Face Login"
            icon={<FaceIcon />}
            iconPosition="start"
          />
        </StyledTabs> */}

        {/* Tab Content */}
        <Fade in={tabValue === 0} timeout={300}>
          <Box sx={{ display: tabValue === 0 ? "block" : "none" }}>
            <EmailPasswordLoginContent
              showPassword={showPassword}
              togglePasswordVisibility={togglePasswordVisibility}
              isMobile={isMobile}
            />
          </Box>
        </Fade>

        <Fade in={tabValue === 1} timeout={300}>
          <Box sx={{ display: tabValue === 1 ? "block" : "none" }}>
            <FaceLoginContent isMobile={isMobile} />
          </Box>
        </Fade>
      </LoginCard>
    </Container>
  );
};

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

const LoginFooter = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box
      mt={{ xs: 2, sm: 0 }}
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
        display={{ xs: "none", sm: "block" }}
      />

      {/* Text Section */}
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

// Main SignIn Component
const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);
  const togglePasswordVisibility = () => setShowPassword((prev) => !prev);

  return (
    <Box
      display="flex"
      flexDirection="column"
      minHeight="100vh"
      sx={{ backgroundColor: "#fafafa" }}
    >
      {/* Topbar */}
      <GovMainAppBar />

      {/* Main Content */}
      <Box flexGrow={1} display="flex" alignItems="center">
        <LoginContent
          showPassword={showPassword}
          togglePasswordVisibility={togglePasswordVisibility}
        />
      </Box>

      {/* Footer */}
      <LoginFooter />
    </Box>
  );
};

export default SignIn;
