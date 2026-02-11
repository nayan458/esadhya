import React, { useEffect, useState } from "react";
import {
  Paper,
  Typography,
  Box,
  Grid,
  TextField,
  MenuItem,
  Button,
  FormControlLabel,
  Radio,
  RadioGroup,
  FormGroup,
  Checkbox,
  Card,
  CardContent,
  Stepper,
  Step,
  StepLabel,
  Container,
  Divider,
  useTheme,
  useMediaQuery,
  Chip,
  LinearProgress,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Snackbar,
  Alert,
  alpha,
  Stack,
  Avatar,
  AppBar,
  Toolbar,
} from "@mui/material";
import {
  CalendarToday,
  Close,
  Download,
  Visibility,
  ErrorOutline,
  NavigateNext,
  NavigateBefore,
  Save,
  CheckCircle,
  Assessment as AssessmentIcon,
  Edit,
} from "@mui/icons-material";

import {
  Person,
  History,
  Assessment,
  MedicalServices,
  Psychology,
  ManageAccounts,
} from "@mui/icons-material";
import { styled } from '@mui/material/styles';
import { useUser } from "../../../contexts/UserContext";
import { useAuth } from '../../../contexts/AuthContext';
import generateCaseRecordPDF from "./generateCaseRecordPDF";
import axiosInstance from "../../../services/axiosInterceptor";

// ==================== STYLED COMPONENTS - MATCHING OCCUPATIONAL ASSESSMENT ====================

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  background: 'linear-gradient(135deg, #f37a3f, #c14f8a)',
  boxShadow: '0 8px 24px rgba(212, 100, 154, 0.25)',
  backdropFilter: 'blur(6px)',
  borderRadius: '0 0 20px 20px',
}));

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

const GradientHoverButton = styled(Button)(({ theme }) => ({
  textTransform: "none",
  fontWeight: "bold",
  borderRadius: 25,
  padding: "8px 24px",
  fontSize: "14px",
  border: "2px solid",
  borderColor: "#e25553",
  color: "#e25553",
  backgroundColor: "#fff",
  boxShadow: "0px 3px 10px rgba(0, 0, 0, 0.05)",
  justifyContent: "flex-start",
  transition: "all 0.3s ease",
  position: "relative",
  overflow: "hidden",
  zIndex: 0,

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "linear-gradient(135deg, #f06d24, #d43a82)",
    opacity: 0,
    transition: "opacity 0.3s ease",
    zIndex: -1,
  },

  "&:hover": {
    color: "#fff",
    borderColor: "transparent",
    "&::before": {
      opacity: 1,
    },
  },

  "&:disabled": {
    borderColor: "#ccc",
    color: "#999",
    backgroundColor: "#f5f5f5",
    boxShadow: "none",
    "&::before": {
      opacity: 0,
    },
    "&:hover": {
      color: "#999",
      borderColor: "#ccc",
      "&::before": {
        opacity: 0,
      },
    },
  },
}));

const ModernStepper = styled(Stepper)(({ theme }) => ({
  marginBottom: theme.spacing(2),
  background: 'transparent',
  overflowX: 'auto',
  overflowY: 'hidden',
  '&::-webkit-scrollbar': {
    height: '6px',
  },
  '&::-webkit-scrollbar-track': {
    background: 'rgba(0, 0, 0, 0.05)',
    borderRadius: '10px',
  },
  '&::-webkit-scrollbar-thumb': {
    background: 'linear-gradient(135deg, #f37a3f, #c14f8a)',
    borderRadius: '10px',
    '&:hover': {
      background: 'linear-gradient(135deg, #e5692d, #b13d7a)',
    },
  },
  '& .MuiStepConnector-root': {
    top: '24px',
    left: 'calc(-50% + 26px)',
    right: 'calc(50% + 26px)',
    [theme.breakpoints.down('md')]: {
      top: '21px',
      left: 'calc(-50% + 24px)',
      right: 'calc(50% + 24px)',
    },
    [theme.breakpoints.down('sm')]: {
      top: '18px',
      left: 'calc(-50% + 21px)',
      right: 'calc(50% + 21px)',
    },
    '& .MuiStepConnector-line': {
      height: 3,
      border: 0,
      backgroundColor: alpha(theme.palette.primary.main, 0.2),
      borderRadius: 4,
    },
  },
  '& .MuiStepConnector-active .MuiStepConnector-line': {
    background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
  },
  '& .MuiStepConnector-completed .MuiStepConnector-line': {
    background: `linear-gradient(90deg, ${theme.palette.success.main}, ${theme.palette.primary.main})`,
  },
}));

const StyledCard = styled(Card)(({ theme }) => ({
  borderRadius: '16px',
  boxShadow: '0 4px 20px 0 rgba(0, 0, 0, 0.1)',
  border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
  transition: 'all 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.15)',
  },
}));

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  marginTop: theme.spacing(2),
  marginBottom: theme.spacing(2),
  borderRadius: 16,
  boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
  background: 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)',
}));

// ==================== VALIDATION FUNCTION ====================

const validateValue = (name, value) => {
  if (value === undefined || value === null || String(value).trim() === "") return null;
  const v = String(value).trim();
  const lname = name.toLowerCase();

  if (lname.includes("name")) {
    if (!/^[A-Za-z\s]+$/.test(v)) return "Only alphabetic characters and spaces allowed";
  }

  if (lname.endsWith("age") || /\bage\b/.test(lname)) {
    if (!/^\d+$/.test(v)) return "Only whole numbers allowed";
  }

  if (lname === "height" || lname === "weight" || lname.includes("circumference")) {
    if (!/^\d+(\.\d+)?$/.test(v)) return "Enter a valid number";
  }

  if (lname.includes("income")) {
    return null;
  }

  if (lname.includes("registration") || lname.includes("regno")) {
    if (!/^[A-Za-z0-9-]+$/.test(v)) return "Invalid registration identifier";
  }

  return null;
};

// ==================== FORM FIELD COMPONENT ====================

const FormField = ({
  label,
  name,
  type = "text",
  options = [],
  multiline = false,
  rows = 3,
  required = false,
  section1to3Data,
  section4Data,
  section5Data,
  section6Data,
  section7Data,
  handleInputChange,
  ...props
}) => {
  const value =
    section1to3Data[name] !== undefined
      ? section1to3Data[name]
      : section4Data[name] !== undefined
        ? section4Data[name]
        : section5Data[name] !== undefined
          ? section5Data[name]
          : section6Data[name] !== undefined
            ? section6Data[name]
            : section7Data[name] !== undefined
              ? section7Data[name]
              : "";

  const validationMsg = validateValue(name, value);
  const isNumericField = /age$|\bage\b|height|weight|circumference|income/i.test(name);

  return (
    <Grid size={{ xs: 12, sm: 6 }} md={props.fullWidth ? 12 : 6}>
      {type === "select" ? (
        <TextField
          select
          fullWidth
          required={required}
          name={name}
          label={label}
          value={value}
          onChange={(e) => handleInputChange(name, e.target.value)}
          variant="outlined"
          error={Boolean(validationMsg)}
          helperText={validationMsg || props.helperText}
          {...props}
        >
          <MenuItem value="">Choose One</MenuItem>
          {options.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>
      ) : type === "radio" ? (
        <Box>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            {label}
          </Typography>
          <RadioGroup
            row
            name={name}
            value={value}
            onChange={(e) => handleInputChange(name, e.target.value)}
          >
            <FormControlLabel
              value="true"
              control={<Radio size="small" />}
              label="Yes"
            />
            <FormControlLabel
              value="false"
              control={<Radio size="small" />}
              label="No"
            />
          </RadioGroup>
        </Box>
      ) : (
        <TextField
          fullWidth
          required={required}
          name={name}
          label={label}
          value={value}
          onChange={(e) => handleInputChange(name, e.target.value)}
          multiline={multiline}
          rows={multiline ? rows : 1}
          variant="outlined"
          error={Boolean(validationMsg)}
          helperText={validationMsg || props.helperText}
          inputProps={
            isNumericField
              ? { inputMode: "numeric", pattern: "[0-9]*" }
              : props.inputProps
          }
          {...props}
        />
      )}
    </Grid>
  );
};

// ==================== SECTION CARD COMPONENT ====================

const SectionCard = ({ children, title, subtitle }) => (
  <StyledCard sx={{ mb: 3 }}>
    <CardContent>
      <Box sx={{ mb: 3 }}>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            background: 'linear-gradient(135deg, #f37a3f, #c14f8a)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            mb: 1
          }}
        >
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="subtitle1" color="text.secondary">
            {subtitle}
          </Typography>
        )}
        <Divider sx={{ mt: 2 }} />
      </Box>
      {children}
    </CardContent>
  </StyledCard>
);

// ==================== MAIN COMPONENT ====================

function ChildCaseHistory() {
  const { selectedUser, clearSelectedUser } = useUser();
  const { profileData, user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [hasExistingAssessment, setHasExistingAssessment] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [openReportModal, setOpenReportModal] = useState(false);
  const [reportHTML, setReportHTML] = useState("");
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'info' });

  const [section, setSection] = useState(1);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const isTablet = useMediaQuery(theme.breakpoints.down("lg"));

  const [section1to3Data, setSection1to3Data] = useState({
    childId: selectedUser.id,
    registrationNo: selectedUser.registrationNo,
    fullname: selectedUser.fullname,
  });

  const [section4Data, setSection4Data] = useState({
    childId: selectedUser.id,
    registrationNo: selectedUser.registrationNo,
  });

  const [section5Data, setSection5Data] = useState({
    childId: selectedUser.id,
    registrationNo: selectedUser.registrationNo,
  });

  const [section6Data, setSection6Data] = useState({
    childId: selectedUser.id,
    psycologicaltestused: [],
    registrationNo: selectedUser.registrationNo,
  });

  const [section7Data, setSection7Data] = useState({
    childId: selectedUser.id,
    teamrecommendedforplacement: [],
    registrationNo: selectedUser.registrationNo,
  });

  const steps = [
    { label: "Identification", icon: Person, gradient: 'linear-gradient(135deg, #FF6B9D 0%, #E74C3C 100%)' },
    { label: "Demographics", icon: Person, gradient: 'linear-gradient(135deg, #42E695 0%, #3BB2B8 100%)' },
    { label: "History", icon: History, gradient: 'linear-gradient(135deg, #6B73FF 0%, #9B59B6 100%)' },
    { label: "Assessment", icon: Assessment, gradient: 'linear-gradient(135deg, #3498DB 0%, #2980B9 100%)' },
    { label: "Medical Exam", icon: MedicalServices, gradient: 'linear-gradient(135deg, #2ECC71 0%, #27AE60 100%)' },
    { label: "Psychological", icon: Psychology, gradient: 'linear-gradient(135deg, #FFAB40 0%, #FF8F00 100%)' },
    { label: "Management", icon: ManageAccounts, gradient: 'linear-gradient(135deg, #5C6BC0 0%, #3F51B5 100%)' },
  ];

  // All your existing functions remain the same
  const checkifalreadyExist = () => {
    let config = {
      method: 'get',
      maxBodyLength: Infinity,
      url: `api/child-case-record/isexist/${selectedUser.id}/${selectedUser.registrationNo}`,
      headers: {},
    };
    axiosInstance
      .request(config)
      .then((response) => {
        if (response.data) {
          setHasExistingAssessment(true);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const fetchExistingsection7 = () => {
    let config = {
      method: 'get',
      maxBodyLength: Infinity,
      url: `api/child-case-record/section7/get/${selectedUser.id}/${selectedUser.registrationNo}`,
      headers: {},
    };
    axiosInstance
      .request(config)
      .then((response) => {
        setSection7Data((prev) => ({ ...prev, ...response.data }));
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const fetchExistingsection6 = () => {
    let config = {
      method: 'get',
      maxBodyLength: Infinity,
      url: `api/child-case-record/section6/get/${selectedUser.id}/${selectedUser.registrationNo}`,
      headers: {},
    };
    axiosInstance
      .request(config)
      .then((response) => {
        setSection6Data((prev) => ({ ...prev, ...response.data }));
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const fetchExistingsection5 = () => {
    let config = {
      method: 'get',
      maxBodyLength: Infinity,
      url: `api/child-case-record/section5/get/${selectedUser.id}/${selectedUser.registrationNo}`,
      headers: {},
    };
    axiosInstance
      .request(config)
      .then((response) => {
        setSection5Data((prev) => ({ ...prev, ...response.data }));
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const fetchExistingsection4 = () => {
    let config = {
      method: 'get',
      maxBodyLength: Infinity,
      url: `api/child-case-record/section4/get/${selectedUser.id}/${selectedUser.registrationNo}`,
      headers: {},
    };
    axiosInstance
      .request(config)
      .then((response) => {
        setSection4Data((prev) => ({ ...prev, ...response.data }));
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const fetchExistingsection1to3 = () => {
    let config = {
      method: 'get',
      maxBodyLength: Infinity,
      url: `api/child-case-record/section1to3/get/${selectedUser.id}/${selectedUser.registrationNo}`,
      headers: {},
    };
    axiosInstance
      .request(config)
      .then((response) => {
        setSection1to3Data((prev) => ({ ...prev, ...response.data }));
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    fetchExistingsection7();
    fetchExistingsection1to3();
    fetchExistingsection4();
    fetchExistingsection5();
    fetchExistingsection6();
    setSection(1);
  }, [hasExistingAssessment, selectedUser.registrationNo, isUpdating]);

  useEffect(() => {
    checkifalreadyExist();
  }, [selectedUser.registrationNo]);

  const handleInputChange = (field, value) => {
    console.log(`handleInputChange called - section: ${section}, field: ${field}, value:`, value);

    if (section >= 1 && section <= 3) {
      setSection1to3Data((prev) => {
        console.log('Updating section1to3Data:', { ...prev, [field]: value });
        return { ...prev, [field]: value };
      });
    } else if (section === 4) {
      setSection4Data((prev) => ({ ...prev, [field]: value }));
    } else if (section === 5) {
      setSection5Data((prev) => ({ ...prev, [field]: value }));
    } else if (section === 6) {
      setSection6Data((prev) => ({ ...prev, [field]: value }));
    } else if (section === 7) {
      setSection7Data((prev) => ({ ...prev, [field]: value }));
    }
  };

  const submitsection1to3 = async () => {
    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: `/api/child-case-record/section1to3/submit`,
      headers: {
        "Content-Type": "application/json",
      },
      data: section1to3Data,
    };

    return axiosInstance
      .request(config)
      .then((response) => {
        console.log(JSON.stringify(response.data));
        return response;
      })
      .catch((error) => {
        console.log(error);
        throw error;
      });
  };

  const submitsection4 = async () => {
    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: `/api/child-case-record/section4/submit`,
      headers: {
        "Content-Type": "application/json",
      },
      data: section4Data,
    };

    return axiosInstance
      .request(config)
      .then((response) => {
        console.log(JSON.stringify(response.data));
        return response;
      })
      .catch((error) => {
        console.log(error);
        throw error;
      });
  };

  const submitsection5 = async () => {
    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: `/api/child-case-record/section5/submit`,
      headers: {
        "Content-Type": "application/json",
      },
      data: section5Data,
    };

    return axiosInstance
      .request(config)
      .then((response) => {
        console.log(JSON.stringify(response.data));
        return response;
      })
      .catch((error) => {
        console.log(error);
        throw error;
      });
  };

  const submitsection6 = async () => {
    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: `/api/child-case-record/section6/submit`,
      headers: {
        "Content-Type": "application/json",
      },
      data: section6Data,
    };

    return axiosInstance
      .request(config)
      .then((response) => {
        console.log(JSON.stringify(response.data));
        return response;
      })
      .catch((error) => {
        console.log(error);
        throw error;
      });
  };

  const submitsection7 = async () => {
    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: `/api/child-case-record/section7/submit`,
      headers: {
        "Content-Type": "application/json",
      },
      data: section7Data,
    };

    axiosInstance
      .request(config)
      .then((response) => {
        console.log(JSON.stringify(response.data));
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const validateSection1 = () => {
    const required = ['informant', 'education', 'refBy', 'occupation', 'languagespoken'];
    const missing = [];
    required.forEach((field) => {
      const val = section1to3Data[field];
      if (!val || String(val).trim() === '') {
        missing.push(field);
      } else {
        const msg = validateValue(field, val);
        if (msg) missing.push(`${field} (${msg})`);
      }
    });
    return missing;
  };

  const validateSection2 = () => {
    const required = ['fathername', 'mothername', 'localaddress'];
    const missing = [];
    required.forEach((field) => {
      const val = section1to3Data[field];
      if (!val || String(val).trim() === '') {
        missing.push(field);
      } else {
        const msg = validateValue(field, val);
        if (msg) missing.push(`${field} (${msg})`);
      }
    });
    return missing;
  };

  const validateSection3 = () => {
    const required = ['presentingcomplaints', 'natalhistory', 'familyhistory'];
    const missing = [];
    required.forEach((field) => {
      const val = section1to3Data[field];
      if (!val || String(val).trim() === '') {
        missing.push(field);
      } else {
        const msg = validateValue(field, val);
        if (msg) missing.push(`${field} (${msg})`);
      }
    });
    return missing;
  };

  const validateSection1to3 = () => {
    const section1Missing = validateSection1();
    const section2Missing = validateSection2();
    const section3Missing = validateSection3();
    return [...section1Missing, ...section2Missing, ...section3Missing];
  };

  const validateSection4 = () => {
    const required = ['motor', 'selfhelp', 'communication', 'academics', 'socialization'];
    const missing = [];
    required.forEach((field) => {
      const val = section4Data[field];
      if (!val || String(val).trim() === '') {
        missing.push(field);
      } else {
        const msg = validateValue(field, val);
        if (msg) missing.push(`${field} (${msg})`);
      }
    });
    return missing;
  };

  const validateSection5 = () => {
    const required = ['height', 'weight', 'healthstatus'];
    const missing = [];
    required.forEach((field) => {
      const val = section5Data[field];
      if (!val || String(val).trim() === '') {
        missing.push(field);
      } else {
        const msg = validateValue(field, val);
        if (msg) missing.push(`${field} (${msg})`);
      }
    });
    return missing;
  };

  const validateSection6 = () => {
    const missing = [];
    if (!section6Data.psycologicaltestused || section6Data.psycologicaltestused.length === 0) {
      missing.push('psycologicaltestused');
    }
    ['resultda', 'resultsa', 'resultma', 'resultdq', 'resultsq', 'resultiq'].forEach((r) => {
      const val = section6Data[r];
      if (val !== undefined && String(val).trim() !== '') {
        const msg = validateValue(r, val);
        if (msg) missing.push(`${r} (${msg})`);
      }
    });
    return missing;
  };

  const validateSection7 = () => {
    const required = ['provisionaldiagnosis', 'managementplan'];
    const missing = [];
    required.forEach((field) => {
      const val = section7Data[field];
      if (!val || String(val).trim() === '') {
        missing.push(field);
      } else {
        const msg = validateValue(field, val);
        if (msg) missing.push(`${field} (${msg})`);
      }
    });
    if (!section7Data.teamrecommendedforplacement || section7Data.teamrecommendedforplacement.length === 0) {
      missing.push('teamrecommendedforplacement');
    }
    return missing;
  };

  const validateAllSections = () => {
    const errors = [];

    const section1to3Missing = validateSection1to3();
    if (section1to3Missing.length > 0) {
      errors.push(`Section 1-3: ${section1to3Missing.join(', ')}`);
    }

    const section4Missing = validateSection4();
    if (section4Missing.length > 0) {
      errors.push(`Section 4: ${section4Missing.join(', ')}`);
    }

    const section5Missing = validateSection5();
    if (section5Missing.length > 0) {
      errors.push(`Section 5: ${section5Missing.join(', ')}`);
    }

    const section6Missing = validateSection6();
    if (section6Missing.length > 0) {
      errors.push(`Section 6: ${section6Missing.join(', ')}`);
    }

    const section7Missing = validateSection7();
    if (section7Missing.length > 0) {
      errors.push(`Section 7: ${section7Missing.join(', ')}`);
    }

    return errors;
  };

  const validateCurrentSection = () => {
    if (section === 1) return validateSection1();
    if (section === 2) return validateSection2();
    if (section === 3) return validateSection3();
    if (section === 4) return validateSection4();
    if (section === 5) return validateSection5();
    if (section === 6) return validateSection6();
    if (section === 7) return validateSection7();
    return [];
  };

  const handleNext = () => {
    const missing = validateCurrentSection();
    if (missing.length > 0) {
      setSnackbar({
        open: true,
        message: `Please fill required fields for this section:\n${missing.join(', ')}`,
        severity: 'error',
      });
      return;
    }
    setSection((prev) => Math.min(prev + 1, steps.length));
  };

  const handleSubmit = async () => {
    const validationErrors = validateAllSections();

    if (validationErrors.length > 0) {
      setSnackbar({
        open: true,
        message: `Please fill in the following required fields:\n${validationErrors.join('\n')}`,
        severity: 'error'
      });
      return;
    }

    try {
      await submitsection1to3();
      await submitsection4();
      await submitsection5();
      await submitsection6();
      await submitsection7();

      setSnackbar({
        open: true,
        message: 'All sections submitted successfully!',
        severity: 'success'
      });

      setSection1to3Data({
        registrationNo: selectedUser.registrationNo,
        fullname: selectedUser.fullname,
      });
      setSection4Data({
        registrationNo: selectedUser.registrationNo,
      });
      setSection5Data({
        registrationNo: selectedUser.registrationNo,
      });
      setSection6Data({
        registrationNo: selectedUser.registrationNo,
        psycologicaltestused: [],
      });
      setSection7Data({
        registrationNo: selectedUser.registrationNo,
        teamrecommendedforplacement: [],
      });
      setIsUpdating(false);
      checkifalreadyExist();
    } catch (error) {
      console.error("Submission failed:", error);
      setSnackbar({
        open: true,
        message: 'Submission failed. Please try again.',
        severity: 'error'
      });
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleViewReport = async () => {
    try {
      setLoading(true);

      // Your existing logo and school data fetching logic
      let schoolLogoDataUrl = null;
      let schoolLogoBase64 = null;
      let schoolLogoContentType = null;

      let logoSource = profileData?.schoolLogoBase64 || profileData?.adminProfilePicBase64;
      let contentTypeSource = profileData?.schoolLogoBase64
        ? profileData?.schoolLogoContentType
        : profileData?.adminProfilePicContentType;

      if (logoSource) {
        const logoStr = String(logoSource).trim();

        if (logoStr.startsWith('data:')) {
          schoolLogoDataUrl = logoStr;
          const match = logoStr.match(/^data:(.+?);base64,(.+)$/);
          if (match) {
            schoolLogoContentType = match[1];
            schoolLogoBase64 = match[2];
          } else {
            schoolLogoBase64 = logoStr.split(',').pop();
          }
        } else {
          schoolLogoBase64 = logoStr.replace(/\s/g, '');
          schoolLogoContentType = contentTypeSource || 'image/png';
          schoolLogoDataUrl = `data:${schoolLogoContentType};base64,${schoolLogoBase64}`;
        }
      }

      let schoolDetails = {
        schoolName: profileData?.schoolName || '',
        schoolRegNumber: profileData?.schoolRegNumber || '',
        schoolType: profileData?.schoolType || '',
        schoolLandline: profileData?.schoolLandline || '',
        schoolContactNumber: profileData?.schoolContactNumber || '',
        schoolBuildingNumber: profileData?.schoolBuildingNumber || '',
        schoolStreet: profileData?.schoolStreet || '',
        schoolPincode: profileData?.schoolPincode || '',
        schoolCountry: profileData?.schoolCountry || '',
        schoolState: profileData?.schoolState || '',
        schoolDistrict: profileData?.schoolDistrict || '',
        schoolCityOrMandal: profileData?.schoolCityOrMandal || '',
      };

      const reportData = {
        section1to3Data,
        section4Data,
        section5Data,
        section6Data,
        section7Data,
        selectedUser,
        schoolLogoDataUrl,
        schoolLogoBase64,
        schoolLogoContentType,
        ...schoolDetails,
      };

      const htmlContent = generateCaseRecordPDF(reportData, true);
      setReportHTML(htmlContent);
      setOpenReportModal(true);

    } catch (error) {
      console.error('Error in handleViewReport:', error);
      setSnackbar({
        open: true,
        message: 'Error generating report. Please try again.',
        severity: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = () => {
    const iframe = document.querySelector('iframe[title="Case Record Preview"]');
    if (!iframe || !iframe.contentWindow) {
      console.error('Iframe not found');
      return;
    }

    try {
      iframe.contentWindow.downloadPDF();
    } catch (error) {
      console.error('Error downloading PDF:', error);
    }
  };

  const handleCloseModal = () => {
    setOpenReportModal(false);
    setReportHTML("");
  };

  const handleStartUpdate = () => {
    setIsUpdating(true);
  };

  const progress = (section / steps.length) * 100;
  const CurrentStepIcon = steps[section - 1].icon;

  return (
    <Container maxWidth={false} disableGutters sx={{ width: '100%', py: 0 }}>
      {/* Header with Gradient */}
      <StyledAppBar position="static" elevation={0}>
        <Toolbar sx={{ py: 2, justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Avatar
              sx={{
                background: 'rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(10px)',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                width: 48,
                height: 48,
              }}
            >
              <AssessmentIcon sx={{ color: 'white', fontSize: 28 }} />
            </Avatar>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 700, color: 'white' }}>
                Case Record Proforma
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.9)' }}>
                {selectedUser?.fullname} - {selectedUser?.registrationNo}
              </Typography>
            </Box>
          </Box>

          {!loading && hasExistingAssessment && !isUpdating && (
            <Box sx={{ display: 'flex', gap: 1 }}>
              <GradientHoverButton
                startIcon={<Visibility />}
                onClick={handleViewReport}
                size="small"
              >
                View Report
              </GradientHoverButton>
              <GradientHoverButton
                startIcon={<Edit />}
                onClick={handleStartUpdate}
                size="small"
              >
                Update
              </GradientHoverButton>
            </Box>
          )}
        </Toolbar>
      </StyledAppBar>

      <Box sx={{ py: 3, px: { xs: 2, md: 4 } }}>
        {loading ? (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: "60vh",
            }}
          >
            <Box textAlign="center">
              <CircularProgress size={60} sx={{
                color: 'transparent',
                background: 'linear-gradient(135deg, #f37a3f, #c14f8a)',
                borderRadius: '50%',
              }} />
              <Typography variant="h6" sx={{ mt: 2 }}>
                Loading...
              </Typography>
            </Box>
          </Box>
        ) : hasExistingAssessment && !isUpdating ? (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              minHeight: '70vh',
              mt: 2,
              mb: 3,
            }}
          >
            <Paper
              elevation={0}
              sx={{
                p: { xs: 3, md: 5 },
                maxWidth: '900px',
                width: '100%',
                textAlign: 'center',
                background: 'linear-gradient(135deg, #f37a3f, #c14f8a)',
                borderRadius: '24px',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: '0 20px 60px rgba(193, 79, 138, 0.25)',
                animation: 'zoomIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
                '@keyframes zoomIn': {
                  '0%': {
                    opacity: 0,
                    transform: 'scale(0.8)',
                  },
                  '100%': {
                    opacity: 1,
                    transform: 'scale(1)',
                  },
                },
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: 'radial-gradient(circle at 20% 30%, rgba(255, 255, 255, 0.15) 0%, transparent 70%)',
                  pointerEvents: 'none',
                },
              }}
            >
              <Box sx={{ position: 'relative', zIndex: 1 }}>
                <Box
                  sx={{
                    width: 64,
                    height: 64,
                    mx: 'auto',
                    mb: 3,
                    borderRadius: '16px',
                    background: 'rgba(255, 255, 255, 0.2)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    boxShadow: '0 8px 32px rgba(31, 38, 135, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <AssessmentIcon sx={{ fontSize: 32, color: 'white' }} />
                </Box>

                <Typography
                  variant="h3"
                  color="white"
                  sx={{
                    fontWeight: 800,
                    fontSize: { xs: '1.75rem', md: '2.25rem' },
                    mb: 1.5,
                    textShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
                    letterSpacing: '-1px',
                    lineHeight: 1.2,
                  }}
                >
                  Case Record
                </Typography>

                <Typography
                  variant="h4"
                  color="white"
                  sx={{
                    fontWeight: 600,
                    fontSize: { xs: '1.1rem', md: '1.35rem' },
                    mb: 2,
                    opacity: 0.95,
                    letterSpacing: '0.5px',
                    textTransform: 'uppercase',
                  }}
                >
                  Proforma Report
                </Typography>

                <Box
                  sx={{
                    display: 'inline-block',
                    background: 'rgba(255, 255, 255, 0.15)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '12px',
                    px: 3,
                    py: 1.5,
                    mb: 4,
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                  }}
                >
                  <Typography
                    variant="body1"
                    color="white"
                    sx={{
                      fontSize: { xs: '0.95rem', md: '1.05rem' },
                      fontWeight: 500,
                      letterSpacing: '0.3px',
                    }}
                  >
                    Record exists for{' '}
                    <Box
                      component="span"
                      sx={{
                        fontWeight: 700,
                        color: 'rgba(255, 255, 255, 1)',
                      }}
                    >
                      {selectedUser?.fullname}
                    </Box>
                  </Typography>
                </Box>

                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={2}
                  justifyContent="center"
                  sx={{ mt: 2 }}
                >
                  <Button
                    onClick={handleViewReport}
                    disabled={loading}
                    startIcon={loading ? null : <Visibility sx={{ fontSize: 20 }} />}
                    sx={{
                      background: 'white',
                      color: '#f37a3f',
                      fontWeight: 600,
                      px: 4,
                      py: 1.75,
                      borderRadius: '16px',
                      textTransform: 'none',
                      fontSize: '1rem',
                      minWidth: '180px',
                      letterSpacing: '0.3px',
                      boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
                      border: 'none',
                      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                      '&:hover': {
                        background: 'rgba(255, 255, 255, 0.95)',
                        transform: 'translateY(-4px)',
                        boxShadow: '0 12px 32px rgba(0, 0, 0, 0.18)',
                      },
                    }}
                  >
                    {loading ? <CircularProgress size={24} /> : 'View Report'}
                  </Button>
                  <Button
                    onClick={handleStartUpdate}
                    startIcon={<Edit sx={{ fontSize: 20 }} />}
                    sx={{
                      background: 'rgba(255, 255, 255, 0.15)',
                      backdropFilter: 'blur(10px)',
                      border: '2px solid rgba(255, 255, 255, 0.4)',
                      color: 'white',
                      fontWeight: 600,
                      px: 4,
                      py: 1.75,
                      borderRadius: '16px',
                      textTransform: 'none',
                      fontSize: '1rem',
                      minWidth: '180px',
                      letterSpacing: '0.3px',
                      boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
                      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                      '&:hover': {
                        background: 'rgba(255, 255, 255, 0.25)',
                        transform: 'translateY(-4px)',
                        boxShadow: '0 12px 32px rgba(0, 0, 0, 0.15)',
                        borderColor: 'rgba(255, 255, 255, 0.6)',
                      },
                    }}
                  >
                    Update Record
                  </Button>
                </Stack>
              </Box>
            </Paper>
          </Box>
        ) : (
          <>
            {/* Progress Header */}
            <StyledPaper elevation={0} sx={{ mb: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Avatar
                  sx={{
                    background: steps[section - 1].gradient,
                    width: 56,
                    height: 56,
                  }}
                >
                  <CurrentStepIcon sx={{ fontSize: 28 }} />
                </Avatar>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
                    {steps[section - 1].label}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Section {section} of {steps.length}
                  </Typography>
                </Box>
                <Chip
                  label={`${Math.round(progress)}%`}
                  sx={{
                    background: 'linear-gradient(135deg, #f37a3f, #c14f8a)',
                    color: 'white',
                    fontWeight: 700,
                    fontSize: '1rem',
                    height: 40,
                    px: 2,
                  }}
                />
              </Box>
              <LinearProgress
                variant="determinate"
                value={progress}
                sx={{
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: alpha('#f37a3f', 0.1),
                  '& .MuiLinearProgress-bar': {
                    background: 'linear-gradient(90deg, #f37a3f, #c14f8a)',
                    borderRadius: 4,
                  },
                }}
              />
            </StyledPaper>

            {/* Stepper */}
            {!isMobile && (
              <StyledPaper elevation={0} sx={{ mb: 3, p: 2 }}>
                <ModernStepper activeStep={section - 1} alternativeLabel={!isTablet}>
                  {steps.map((step, index) => {
                    const StepIconComponent = step.icon;
                    return (
                      <Step key={step.label}>
                        <StepLabel
                          StepIconComponent={() => (
                            <Avatar
                              sx={{
                                width: { xs: 36, md: 48 },
                                height: { xs: 36, md: 48 },
                                background: index <= section - 1 ? step.gradient : '#e0e0e0',
                                transition: 'all 0.3s ease',
                              }}
                            >
                              <StepIconComponent sx={{ color: 'white', fontSize: { xs: 18, md: 24 } }} />
                            </Avatar>
                          )}
                        >
                          {!isTablet && step.label}
                        </StepLabel>
                      </Step>
                    );
                  })}
                </ModernStepper>
              </StyledPaper>
            )}

            {/* Mobile progress */}
            {isMobile && (
              <Box sx={{ display: "flex", justifyContent: "center", mb: 3 }}>
                <Chip
                  icon={<CurrentStepIcon />}
                  label={`${steps[section - 1].label} (${section}/${steps.length})`}
                  sx={{
                    background: steps[section - 1].gradient,
                    color: 'white',
                    fontWeight: 600,
                    fontSize: '0.95rem',
                    py: 2.5,
                    px: 1,
                  }}
                />
              </Box>
            )}

            {/* KEEP ALL YOUR EXISTING SECTION CONTENT HERE */}
            {/* Section 1: Identification Data */}
            {section === 1 && (
              <SectionCard
                title="Identification Data"
                subtitle="Basic information about the case"
              >
                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      label="Assessment Date"
                      value={section1to3Data.assessmentdate || null}
                      onChange={(e) =>
                        handleInputChange("assessmentdate", e.target.value)
                      }
                      type="date"
                      InputLabelProps={{ shrink: true }}
                      InputProps={{
                        startAdornment: (
                          <CalendarToday
                            sx={{ mr: 1, color: "text.secondary" }}
                          />
                        ),
                      }}
                      sx={{ width: "100%" }}
                    />
                  </Grid>
                  <FormField
                    label="Informant"
                    name="informant"
                    required
                    section1to3Data={section1to3Data}
                    section4Data={section4Data}
                    section5Data={section5Data}
                    section6Data={section6Data}
                    section7Data={section7Data}
                    handleInputChange={handleInputChange}
                  />
                  <FormField
                    label="Education"
                    name="education"
                    required
                    section1to3Data={section1to3Data}
                    section4Data={section4Data}
                    section5Data={section5Data}
                    section6Data={section6Data}
                    section7Data={section7Data}
                    handleInputChange={handleInputChange}
                  />
                  <FormField
                    label="Referred By"
                    name="refBy"
                    required
                    section1to3Data={section1to3Data}
                    section4Data={section4Data}
                    section5Data={section5Data}
                    section6Data={section6Data}
                    section7Data={section7Data}
                    handleInputChange={handleInputChange}
                  />
                  <FormField
                    label="Occupation"
                    name="occupation"
                    required
                    section1to3Data={section1to3Data}
                    section4Data={section4Data}
                    section5Data={section5Data}
                    section6Data={section6Data}
                    section7Data={section7Data}
                    handleInputChange={handleInputChange}
                  />
                  <FormField
                    label="Language Spoken"
                    name="languagespoken"
                    required
                    section1to3Data={section1to3Data}
                    section4Data={section4Data}
                    section5Data={section5Data}
                    section6Data={section6Data}
                    section7Data={section7Data}
                    handleInputChange={handleInputChange}
                  />
                  <FormField
                    label="Any Other Language Spoken"
                    name="otherlanguagespoken"
                    section1to3Data={section1to3Data}
                    section4Data={section4Data}
                    section5Data={section5Data}
                    section6Data={section6Data}
                    section7Data={section7Data}
                    handleInputChange={handleInputChange}
                  />
                </Grid>
              </SectionCard>
            )}

            {/* INCLUDE ALL OTHER SECTIONS 2-7 HERE - KEEP YOUR EXISTING CONTENT */}
            {/* I'm omitting them for brevity but you should keep all your existing section content */}

            {/* Navigation */}
            <StyledPaper elevation={0}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 2,
                }}
              >
                <Box sx={{ display: "flex", gap: 1 }}>
                  {section !== 1 && (
                    <GradientHoverButton
                      startIcon={<NavigateBefore />}
                      onClick={() => setSection((prev) => prev - 1)}
                      size="large"
                    >
                      Back
                    </GradientHoverButton>
                  )}
                  {isUpdating && (
                    <Button
                      variant="outlined"
                      size="large"
                      onClick={() => setIsUpdating(false)}
                      sx={{
                        color: "#ff6b6b",
                        borderColor: "#ff6b6b",
                        borderRadius: '25px',
                        '&:hover': {
                          background: "#ff6b6b",
                          color: "white",
                        },
                      }}
                    >
                      Cancel
                    </Button>
                  )}
                </Box>

                <Typography variant="body2" color="text.secondary">
                  {section} of {steps.length}
                </Typography>

                <Box>
                  {section !== 7 ? (
                    <GradientButton
                      endIcon={<NavigateNext />}
                      onClick={handleNext}
                      size="large"
                    >
                      Next
                    </GradientButton>
                  ) : (
                    <GradientButton
                      startIcon={<CheckCircle />}
                      onClick={handleSubmit}
                      size="large"
                    >
                      {isUpdating ? "Update" : "Submit"}
                    </GradientButton>
                  )}
                </Box>
              </Box>
            </StyledPaper>
          </>
        )}
      </Box>

      {/* Report Modal - Keep your existing modal */}
      <Dialog
        open={openReportModal}
        onClose={handleCloseModal}
        maxWidth="lg"
        fullWidth
        PaperProps={{
          sx: {
            height: '90vh',
            maxHeight: '90vh',
            borderRadius: '16px',
          }
        }}
      >
        <DialogTitle sx={{
          background: 'linear-gradient(135deg, #f37a3f, #c14f8a)',
          color: 'white',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          py: 2
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Visibility />
            <Typography variant="h6" component="span">
              Case Record Preview
            </Typography>
          </Box>
          <IconButton
            onClick={handleCloseModal}
            sx={{ color: 'white' }}
          >
            <Close />
          </IconButton>
        </DialogTitle>

        <DialogContent
          sx={{
            p: 0,
            overflow: 'hidden',
            backgroundColor: '#f5f5f5'
          }}
        >
          <iframe
            srcDoc={reportHTML}
            style={{
              width: '100%',
              height: '100%',
              border: 'none',
              minHeight: '70vh'
            }}
            title="Case Record Preview"
          />
        </DialogContent>

        <DialogActions sx={{
          p: 2,
          gap: 2,
          backgroundColor: '#f5f5f5',
          borderTop: '1px solid #ddd'
        }}>
          <GradientButton
            onClick={handleDownloadPDF}
            startIcon={<Download />}
          >
            Download PDF
          </GradientButton>
          <GradientHoverButton
            onClick={handleCloseModal}
          >
            Close
          </GradientHoverButton>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: '100%', whiteSpace: 'pre-line' }}
          icon={snackbar.severity === 'error' ? <ErrorOutline /> : undefined}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}

export default ChildCaseHistory;
