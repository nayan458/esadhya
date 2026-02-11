// src/components/modules/Niti/Niti.jsx

import * as React from "react";
import {
  Card,
  CardContent,
  Box,
  Typography,
  CardHeader,
  Chip,
  Button,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  Avatar,
  DialogContent,
  DialogActions,
  Grid,
  IconButton,
  Paper,
  Tooltip,
  alpha,
  AppBar,
} from "@mui/material";
import { useTheme, styled } from "@mui/material/styles";
import {
  Visibility,
  Download,
  Close as CloseIcon,
  Block as BlockIcon,
  Info as InfoIcon,
  ArrowBack,
  Assessment as AssessmentIcon,
  CheckCircle as CheckCircleIcon,
} from "@mui/icons-material";

import {
  Stack,
  LinearProgress,
} from "@mui/material";

import PsychologyIcon from '@mui/icons-material/Psychology';

import {
  TrendingUp as TrendingUpIcon,
} from "@mui/icons-material";

import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { toggleButtonGroupClasses } from "@mui/material/ToggleButtonGroup";

import useMediaQuery from "@mui/material/useMediaQuery";

import { useUser } from "../../../contexts/UserContext";
import { useAuth } from '../../../contexts/AuthContext';
import axiosInstance from "../../../services/axiosInterceptor";

import Knowledge from "./Knowledge";
import FluidReasoning from "./FluidReasoning";
import QuantitativeReasoning from "./QuantitativeReasoning";
import VisualSpatialReasoning from "./VisualSpatialReasoning";
import WorkingMemory from "./WorkingMemory";
import ItemTable from "./ItemTable";

import generateNitiReport from './report/generateNitiReport';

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

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  background: 'linear-gradient(135deg, #f37a3f, #c14f8a)',
  boxShadow: '0 8px 24px rgba(212, 100, 154, 0.25)',
  backdropFilter: 'blur(6px)',
  borderRadius: '0 0 20px 20px',
}));

const GradientToggleButton = styled(ToggleButton)(({ theme }) => ({
  border: "none",
  borderRadius: "20px",
  padding: "12px 24px",
  fontWeight: 600,
  fontSize: "0.9rem",
  textTransform: "none",
  letterSpacing: "0.3px",
  color: "#64748b",
  backgroundColor: "#fff",
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
  whiteSpace: "nowrap",
  "&:hover": {
    backgroundColor: "#f8fafc",
    transform: "translateY(-2px)",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
  },
  "&.Mui-selected": {
    background: "linear-gradient(135deg, #f06d24, #d43a82)",
    color: "#fff",
    boxShadow: "0 6px 20px rgba(240, 109, 36, 0.3)",
    "&:hover": {
      background: "linear-gradient(135deg, #e55b1d, #c13576)",
    },
  },
  "&.Mui-disabled": {
    background: "#e2e8f0",
    color: "#94a3b8",
  },
  [theme.breakpoints.down("md")]: {
    padding: "10px 18px",
    fontSize: "0.85rem",
  },
  [theme.breakpoints.down("sm")]: {
    padding: "8px 14px",
    fontSize: "0.8rem",
  },
}));

const StyledToggleButtonGroup = styled(ToggleButtonGroup)(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  gap: theme.spacing(1.5),
  justifyContent: "center",
  [`& .${toggleButtonGroupClasses.grouped}`]: {
    border: 0,
    borderRadius: "20px",
    [`&.${toggleButtonGroupClasses.disabled}`]: {
      border: 0,
    },
  },
  [theme.breakpoints.down("sm")]: {
    gap: theme.spacing(1),
  },
}));

const sectionSubsections = {
  knowledge: ["Vocabulary", "Information", "Comprehension"],
  fluidReasoning: ["Object Series", "Verbal Analogies"],
  quantitativeReasoning: ["Arithmetic"],
  visualSpatialReasoning: ["Square Construction", "Spatial Concepts"],
  workingMemory: ["Number Name Sequence", "Digit Span Backward", "Digit Span Forward"],
};

const Niti = () => {

  const [showSelection, setShowSelection] = React.useState(true);

  // Update your section data structure with icons
  const sectionConfig = {
    knowledge: {
      label: "Knowledge",
      icon: "📚",
      color: "#3b82f6",
      gradient: "linear-gradient(135deg, #3b82f6, #2563eb)",
    },
    fluidReasoning: {
      label: "Fluid Reasoning",
      icon: "🧩",
      color: "#8b5cf6",
      gradient: "linear-gradient(135deg, #8b5cf6, #7c3aed)",
    },
    quantitativeReasoning: {
      label: "Quantitative Reasoning",
      icon: "🔢",
      color: "#10b981",
      gradient: "linear-gradient(135deg, #10b981, #059669)",
    },
    visualSpatialReasoning: {
      label: "Visual Spatial",
      icon: "🎨",
      color: "#f59e0b",
      gradient: "linear-gradient(135deg, #f59e0b, #d97706)",
    },
    workingMemory: {
      label: "Working Memory",
      icon: "🧠",
      color: "#ec4899",
      gradient: "linear-gradient(135deg, #ec4899, #db2777)",
    },
  };

  const { selectedUser, clearSelectedUser } = useUser();
  const { profileData } = useAuth();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.down("md"));

  // ✅ DECLARE ALL STATE VARIABLES FIRST
  const [section, setSection] = React.useState("knowledge");
  const [subSection, setSubSection] = React.useState(null);
  const [itemData, setItemData] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);

  // Report Modal States
  const [openReportModal, setOpenReportModal] = React.useState(false);
  const [reportHTML, setReportHTML] = React.useState("");
  const [reportLoading, setReportLoading] = React.useState(false);

  // ✅ Age Eligibility State - MOVE THIS UP BEFORE IT'S USED
  const [ageEligibility, setAgeEligibility] = React.useState({
    isEligible: true,
    age: null,
    message: "",
  });

  // ✅ Assessment Status State
  const [assessmentStatus, setAssessmentStatus] = React.useState({
    total: 114,
    completed: 0,
    percentage: 0,
    isComplete: false
  });

  // School Data
  const [schoolData, setSchoolData] = React.useState({
    schoolName: "",
    schoolRegNumber: "",
    schoolType: "",
    schoolLandline: "",
    schoolContactNumber: "",
    schoolBuildingNumber: "",
    schoolStreet: "",
    schoolPincode: "",
    schoolCountry: "",
    schoolState: "",
    schoolDistrict: "",
    schoolCityOrMandal: "",
    schoolLogoBase64: null,
    schoolLogoContentType: null,
  });

  // ✅ NOW DEFINE childId AFTER selectedUser IS AVAILABLE
  const childId = selectedUser?.id;

  // ✅ THEN DEFINE CALLBACKS AND FUNCTIONS

  // Function to calculate age and check eligibility
  const checkAgeEligibility = React.useCallback((dateOfBirth) => {
    if (!dateOfBirth) {
      return {
        isEligible: false,
        age: null,
        message: "Date of birth information is not available.",
      };
    }

    try {
      const dob = new Date(dateOfBirth);
      const today = new Date();

      let ageYears = today.getFullYear() - dob.getFullYear();
      let ageMonths = today.getMonth() - dob.getMonth();

      if (ageMonths < 0 || (ageMonths === 0 && today.getDate() < dob.getDate())) {
        ageYears--;
        ageMonths += 12;
      }

      const isEligible = ageYears >= 3 && ageYears <= 18;

      let message = "";

      if (!isEligible) {
        if (ageYears < 3) {
          message = `The child is currently ${ageYears} year${ageYears !== 1 ? 's' : ''} old. NITI assessment is designed for children aged 3 to 18 years. Please wait until the child reaches the minimum age requirement.`;
        } else if (ageYears > 18) {
          message = `The individual is ${ageYears} years old. NITI assessment is specifically designed for children and adolescents aged 3 to 18 years. For individuals above 18 years, please consider alternative assessment tools appropriate for adults.`;
        }
      }

      return {
        isEligible,
        age: { years: ageYears, months: ageMonths },
        message,
      };
    } catch (error) {
      console.error("Error calculating age:", error);
      return {
        isEligible: false,
        age: null,
        message: "Unable to calculate age. Please verify the date of birth.",
      };
    }
  }, []);

  // Add function to fetch assessment status
  const fetchAssessmentStatus = React.useCallback(async () => {
    if (!childId) return;

    try {
      const response = await axiosInstance.get(`/api/niti/report/${childId}`);

      // If successful, assessment is complete
      setAssessmentStatus({
        total: 114,
        completed: 114,
        percentage: 100,
        isComplete: true
      });
    } catch (error) {
      // Extract completion info from error message if available
      if (error.response?.status === 428 || error.response?.status === 412) {
        const message = error.response?.data?.message || '';
        const remainingMatch = message.match(/(\d+) questions remaining/);
        const remaining = remainingMatch ? parseInt(remainingMatch[1]) : 114;
        const completed = 114 - remaining;

        setAssessmentStatus({
          total: 114,
          completed: completed,
          percentage: Math.round((completed / 114) * 100),
          isComplete: false
        });
      } else {
        // For other errors, assume no assessments done
        setAssessmentStatus({
          total: 114,
          completed: 0,
          percentage: 0,
          isComplete: false
        });
      }
    }
  }, [childId]);

  // Callback to refresh assessment status after submission
  const handleAssessmentUpdate = React.useCallback(() => {
    fetchAssessmentStatus();
  }, [fetchAssessmentStatus]);

  // ✅ NOW USE EFFECTS - AFTER ALL STATE AND CALLBACKS ARE DEFINED

  // Check eligibility when component mounts or user changes
  React.useEffect(() => {
    if (selectedUser?.dateOfBirth) {
      const eligibility = checkAgeEligibility(selectedUser.dateOfBirth);
      setAgeEligibility(eligibility);
      console.log("Age Eligibility Check:", eligibility);
    }
  }, [selectedUser, checkAgeEligibility]);

  // Fetch status when component mounts or childId changes
  React.useEffect(() => {
    if (childId && ageEligibility.isEligible) {
      fetchAssessmentStatus();
    }
  }, [childId, ageEligibility.isEligible, fetchAssessmentStatus]);

  // Fetch school data
  React.useEffect(() => {
    const fetchSchoolData = async () => {
      try {
        if (profileData) {
          setSchoolData({
            schoolName: profileData?.schoolName || "",
            schoolRegNumber: profileData?.schoolRegNumber || "",
            schoolType: profileData?.schoolType || "",
            schoolLandline: profileData?.schoolLandline || "",
            schoolContactNumber: profileData?.schoolContactNumber || "",
            schoolBuildingNumber: profileData?.schoolBuildingNumber || "",
            schoolStreet: profileData?.schoolStreet || "",
            schoolPincode: profileData?.schoolPincode || "",
            schoolCountry: profileData?.schoolCountry || "",
            schoolState: profileData?.schoolState || "",
            schoolDistrict: profileData?.schoolDistrict || "",
            schoolCityOrMandal: profileData?.schoolCityOrMandal || "",
            schoolLogoBase64: profileData?.schoolLogoBase64 || null,
            schoolLogoContentType: profileData?.schoolLogoContentType || "image/png",
          });
        }
      } catch (error) {
        console.error("Error fetching school data:", error);
      }
    };

    fetchSchoolData();
  }, [profileData]);

  // Effect to clear data when section changes
  React.useEffect(() => {
    setItemData([]);
    setError(null);
  }, [section]);

  // ✅ REST OF YOUR FUNCTIONS (fetchWorksheetData, handleSectionChange, etc.)

  const fetchWorksheetData = async (dimensionName) => {
    try {
      setLoading(true);
      setError(null);
      const response = await axiosInstance.post(`/api/niti/worksheets`, {
        dimension_name: dimensionName,
      });
      if (response.data.status === "OK") {
        setItemData(response.data.data);
      } else {
        throw new Error(response.data.message || "Failed to fetch worksheet data");
      }
    } catch (err) {
      console.error("Error fetching worksheet data:", err);
      setError(err.message || "Failed to fetch worksheet data");
      setItemData([]);
    } finally {
      setLoading(false);
    }
  };

  // Handle section change
  const handleSectionChange = (event, newValue) => {
    if (newValue !== null) {
      setSection(newValue);
      setSubSection(null);
      setItemData([]);
      setError(null);
    }
  };

  // Handle subsection selection
  const handleSubSectionClick = (sub) => {
    if (sub === subSection) return;
    setSubSection(sub);
    fetchWorksheetData(sub);
    setShowSelection(false); // Hide selection, show accordions
  };

  // Add back button handler
  const handleBackToSelection = () => {
    setShowSelection(true);
    setSubSection(null);
    setItemData([]);
    setError(null);
  };

  // Handle View Report
  const handleViewReport = async () => {
    try {
      setReportLoading(true);
      setError(null); // Clear any previous errors

      // School logo processing (keep existing code)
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
          const match = logoStr.match(/data:(.+?);base64,(.+)/);
          if (match) {
            schoolLogoContentType = match[1];
            schoolLogoBase64 = match[2];
          }
        } else {
          schoolLogoBase64 = logoStr.replace(/\n/g, '');
          schoolLogoContentType = contentTypeSource || 'image/png';
          schoolLogoDataUrl = `data:${schoolLogoContentType};base64,${schoolLogoBase64}`;
        }
      }

      // Fetch report data from backend
      const response = await axiosInstance.get(`/api/niti/report/${childId}`);

      if (response.data.status === 'OK' && response.data.data) {
        const apiData = response.data.data;

        // Construct the complete reportData object (keep existing code)
        const reportData = {
          childInfo: {
            name: apiData.childInfo?.name || selectedUser?.fullname || 'N/A',
            registrationNo: apiData.childInfo?.registrationNo || selectedUser?.registrationNo || 'N/A',
            sex: apiData.childInfo?.sex || selectedUser?.gender || 'N/A',
            dateOfBirth: apiData.childInfo?.dateOfBirth || selectedUser?.dateOfBirth || '',
            dateOfTesting: apiData.childInfo?.dateOfTesting || new Date().toISOString().split('T')[0],
            ageYears: apiData.childInfo?.ageYears || 0,
            ageMonths: apiData.childInfo?.ageMonths || 0,
            ageDays: apiData.childInfo?.ageDays || 0,
            examiner: apiData.childInfo?.examiner || 'School Examiner'
          },
          subtestScores: apiData.subtestScores || [],
          factorScores: apiData.factorScores || [],
          sumOfScaledScores: apiData.sumOfScaledScores || 0,
          fullScaleIQ: apiData.fullScaleIQ || 0,
          percentile: apiData.percentile || 0,
          confidenceInterval: apiData.confidenceInterval || {
            confidence90Lower: 0,
            confidence90Upper: 0,
            confidence95Lower: 0,
            confidence95Upper: 0
          },
          profilePoints: apiData.profilePoints || [],
          schoolLogoDataUrl,
          schoolLogoBase64,
          schoolLogoContentType,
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
          schoolCityOrMandal: profileData?.schoolCityOrMandal || ''
        };

        // Generate HTML report
        const htmlContent = generateNitiReport(reportData, true);
        setReportHTML(htmlContent);
        setOpenReportModal(true);

      } else {
        throw new Error('No assessment data found for this child');
      }
    } catch (error) {
      console.error('Error generating report:', error);

      // Handle specific error types
      let errorMessage = 'Error generating report. Please try again.';

      // Check for 428 Precondition Required (incomplete assessment)
      if (error.response?.status === 428 || error.response?.data?.status === 'PRECONDITION_REQUIRED') {
        errorMessage = error.response?.data?.message ||
          'Assessment is not yet complete. Please complete all questions before generating the report.';
      }
      // Check for other specific errors
      else if (error.response?.status === 404) {
        errorMessage = 'No assessment found for this child. Please complete at least one assessment.';
      }
      else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      }
      else if (error.message) {
        errorMessage = error.message;
      }

      setError(errorMessage);
    } finally {
      setReportLoading(false);
    }
  };


  const handleDownloadPDF = () => {
    const iframe = document.querySelector('iframe[title="NITI Report Preview"]');
    if (!iframe || !iframe.contentWindow) {
      console.error("Iframe not found");
      return;
    }

    try {
      iframe.contentWindow.downloadPDF();
    } catch (error) {
      console.error("Error downloading PDF:", error);
    }
  };

  const handleCloseModal = () => {
    setOpenReportModal(false);
    setReportHTML("");
  };

  // Age Restriction Card Component
  const AgeRestrictionCard = () => (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '70vh',
        mt: 1,
        mb: 1,
        px: { xs: 1, sm: 2 },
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
          }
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
            <BlockIcon sx={{ fontSize: 32, color: 'white' }} />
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
            Assessment Unavailable
          </Typography>

          <Typography
            variant="h4"
            color="white"
            sx={{
              fontWeight: 600,
              fontSize: { xs: '1.1rem', md: '1.35rem' },
              mb: 3,
              opacity: 0.95,
              letterSpacing: '0.5px',
              textTransform: 'uppercase',
            }}
          >
            Age Restriction Applied
          </Typography>

          {ageEligibility.age && (
            <Box
              sx={{
                display: 'inline-block',
                background: 'rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(10px)',
                borderRadius: '12px',
                px: 3,
                py: 1.5,
                mb: 3,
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
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 1,
                }}
              >
                <InfoIcon sx={{ fontSize: 20 }} />
                Current Age:{' '}
                <Box
                  component="span"
                  sx={{
                    fontWeight: 700,
                    color: 'rgba(255, 255, 255, 1)',
                  }}
                >
                  {ageEligibility.age.years} year{ageEligibility.age.years !== 1 ? 's' : ''}
                  {ageEligibility.age.months > 0 &&
                    ` ${ageEligibility.age.months} month${ageEligibility.age.months !== 1 ? 's' : ''}`}
                </Box>
              </Typography>
            </Box>
          )}

          <Typography
            variant="body1"
            color="rgba(255, 255, 255, 0.95)"
            sx={{
              lineHeight: 1.8,
              maxWidth: { xs: '100%', sm: 650 },
              mx: 'auto',
              mb: 4,
              fontSize: { xs: '0.95rem', sm: '1.05rem' },
              fontWeight: 400,
              px: { xs: 1, sm: 2 },
            }}
          >
            {ageEligibility.message}
          </Typography>

          <Button
            onClick={() => {
              if (clearSelectedUser) {
                clearSelectedUser();
              }
            }}
            startIcon={<ArrowBack sx={{ fontSize: 20 }} />}
            sx={{
              background: 'white',
              color: '#f37a3f',
              fontWeight: 600,
              px: 4,
              py: 1.75,
              borderRadius: '16px',
              textTransform: 'none',
              fontSize: '1rem',
              minWidth: '200px',
              letterSpacing: '0.3px',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
              border: 'none',
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
              '&:hover': {
                background: 'white',
                color: '#d6672f',
                transform: 'translateY(-4px) scale(1.02)',
                boxShadow: '0 16px 48px rgba(243, 122, 63, 0.3)',
              },
              '&:active': {
                transform: 'translateY(-2px) scale(1.01)',
              },
            }}
          >
            Back to Child Records
          </Button>
        </Box>
      </Paper>
    </Box>
  );

  if (!ageEligibility.isEligible || !selectedUser?.dateOfBirth) {
    return <AgeRestrictionCard />;
  }

  const sectionComponents = {
    knowledge: <Knowledge childId={childId} sub={subSection} />,
    fluidReasoning: <FluidReasoning childId={childId} sub={subSection} />,
    quantitativeReasoning: <QuantitativeReasoning childId={childId} sub={subSection} />,
    visualSpatialReasoning: <VisualSpatialReasoning childId={childId} sub={subSection} />,
    workingMemory: <WorkingMemory childId={childId} sub={subSection} />,
  };

  return (
    <>
      <Box sx={{ mx: { xs: 1, sm: 0 }, my: { xs: 1, sm: 0 } }}>
        <StyledAppBar position="static" elevation={0}>
          <Box sx={{ p: 3 }}>
            <Grid container spacing={2} alignItems="center">

              <Grid size={{ xs: 12, md: 8 }}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar
                    sx={{
                      background: 'linear-gradient(135deg, #f48c4e, #d2649a)',
                      color: 'white',
                      border: '2px solid white',
                      boxShadow: '0 2px 4px rgba(0,0,0,0.15)',
                      width: 48,
                      height: 48,
                    }}
                  >
                    <PsychologyIcon sx={{ fontSize: 32, color: 'white' }} />
                  </Avatar>
                  <Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
                      <Typography variant="h4" color="white" sx={{ fontWeight: 600 }}>
                        NITI
                      </Typography>
                      <Typography
                        variant="subtitle2"
                        color="white"
                        sx={{
                          fontWeight: 400,
                          opacity: 0.85,
                          fontSize: { xs: '1rem', sm: '1.5rem' },
                          fontFamily: `'Cedarville Cursive', cursive`,
                        }}
                      >
                        (NIEPID Indian Test of Intelligence)
                      </Typography>
                    </Box>
                    <Typography
                      variant="subtitle2"
                      color="white"
                      sx={{ opacity: 0.9, mt: 0.5 }}
                    >
                      {selectedUser?.fullname || 'N/A'} • Reg No.: {selectedUser?.registrationNo || 'N/A'}
                    </Typography>
                  </Box>
                </Stack>
              </Grid>

              <Grid size={{ xs: 12, md: 4 }}>
                <Stack direction="row" spacing={2} justifyContent="flex-end">
                  <Tooltip
                    title={
                      assessmentStatus.isComplete
                        ? "View Assessment Report"
                        : `Complete all ${114 - assessmentStatus.completed} remaining questions to generate report`
                    }
                    arrow
                  >
                    <span>
                      <Button
                        variant="contained"
                        startIcon={reportLoading ? null : <Visibility />}
                        onClick={handleViewReport}
                        disabled={!childId || reportLoading || !assessmentStatus.isComplete}
                        sx={{
                          border: '2px solid white',
                          backgroundColor: assessmentStatus.isComplete
                            ? 'rgba(255, 255, 255, 0.15)'
                            : 'rgba(255, 255, 255, 0.05)',
                          color: '#fff',
                          textTransform: 'none',
                          fontWeight: 500,
                          borderRadius: '20px',
                          padding: '8px 20px',
                          boxShadow: '0 2px 6px rgba(0, 0, 0, 0.15)',
                          backdropFilter: 'blur(6px)',
                          '&:hover': {
                            backgroundColor: assessmentStatus.isComplete
                              ? 'rgba(255, 255, 255, 0.25)'
                              : 'rgba(255, 255, 255, 0.05)',
                          },
                          '&:disabled': {
                            backgroundColor: 'rgba(255, 255, 255, 0.05)',
                            color: 'rgba(255, 255, 255, 0.5)',
                            borderColor: 'rgba(255, 255, 255, 0.3)',
                          },
                        }}
                      >
                        {reportLoading ? (
                          <CircularProgress size={20} sx={{ color: 'white' }} />
                        ) : (
                          'View Report'
                        )}
                      </Button>
                    </span>
                  </Tooltip>
                </Stack>
              </Grid>
            </Grid>
          </Box>
        </StyledAppBar>

        {/* ✅ PROGRESS CARD */}
        <Box sx={{ mt: 2, p: { xs: 0, sm: 0 } }}>
          <StyledCard sx={{ mt: 0, mb: 2 }}>
            <CardContent>
              <Stack direction="row" spacing={2} alignItems="center">
                <Box
                  sx={{
                    background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                    borderRadius: '50%',
                    p: 0.5,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    minWidth: 32,
                    minHeight: 32,
                    animation: assessmentStatus.isComplete ? 'none' : 'pulse 2s infinite',
                    '@keyframes pulse': {
                      '0%, 100%': { opacity: 1, transform: 'scale(1)' },
                      '50%': { opacity: 0.8, transform: 'scale(0.95)' },
                    },
                  }}
                >
                  <TrendingUpIcon sx={{ fontSize: 20 }} />
                </Box>

                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="body2" sx={{ color: 'text.secondary', mb: 0.5 }}>
                    Overall Assessment Progress
                  </Typography>

                  <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                    <Typography variant="body2" color="text.secondary" fontWeight="bold">
                      {assessmentStatus.completed} of {assessmentStatus.total} Questions
                    </Typography>
                    <Typography
                      variant="body2"
                      fontWeight="bold"
                      sx={{
                        background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                        backgroundClip: 'text',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        color: 'transparent',
                      }}
                    >
                      {assessmentStatus.percentage}% Complete
                    </Typography>
                  </Box>

                  <LinearProgress
                    variant="determinate"
                    value={assessmentStatus.percentage}
                    sx={{
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: 'grey.200',
                      '& .MuiLinearProgress-bar': {
                        borderRadius: 4,
                        background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                        transition: 'width 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                      },
                    }}
                  />

                  {!assessmentStatus.isComplete && (
                    <Typography
                      variant="caption"
                      sx={{
                        display: 'block',
                        mt: 0.5,
                        color: 'text.secondary',
                        fontSize: '0.75rem',
                      }}
                    >
                      {assessmentStatus.total - assessmentStatus.completed} questions remaining
                    </Typography>
                  )}

                </Box>
              </Stack>
            </CardContent>
          </StyledCard>
        </Box>

        <CardContent
          sx={{
            p: { xs: 2, sm: 3, md: 1 },
            position: "relative",
          }}
        >
          {/* ✅ ONLY SHOW ASSESSMENT DIMENSIONS when in selection mode */}
          {/* {showSelection && (
            <Box sx={{ mb: 2 }}>
              <StyledToggleButtonGroup
                value={section}
                exclusive
                onChange={handleSectionChange}
                aria-label="section selection"
              >
                <GradientToggleButton value="knowledge">
                  Knowledge
                </GradientToggleButton>
                <GradientToggleButton value="fluidReasoning">
                  Fluid Reasoning
                </GradientToggleButton>
                <GradientToggleButton value="quantitativeReasoning">
                  Quantitative Reasoning
                </GradientToggleButton>
                <GradientToggleButton value="visualSpatialReasoning">
                  Visual Spatial Reasoning
                </GradientToggleButton>
                <GradientToggleButton value="workingMemory">
                  Working Memory
                </GradientToggleButton>
              </StyledToggleButtonGroup>
            </Box>
          )} */}

          {/* CONTENT AREA */}
          {/* CONTENT AREA */}
          <Box
            sx={{
              position: "relative",
              minHeight: "60vh",
            }}
          >
            {/* Loading overlay */}
            {loading && (
              <Box
                sx={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: "rgba(255, 255, 255, 0.9)",
                  zIndex: 10,
                  backdropFilter: "blur(4px)",
                  borderRadius: "16px",
                }}
              >
                <Box sx={{ textAlign: "center" }}>
                  <CircularProgress size={48} sx={{ mb: 2 }} />
                  <Typography variant="body2" color="textSecondary">
                    Loading assessment data...
                  </Typography>
                </Box>
              </Box>
            )}

            {/* Error state */}
            {error && (
              <Alert
                severity={error.includes('not yet complete') || error.includes('remaining') ? 'warning' : 'error'}
                icon={error.includes('not yet complete') ? <InfoIcon /> : undefined}
                sx={{
                  mb: 3,
                  borderRadius: "12px",
                  boxShadow: error.includes('not yet complete')
                    ? "0 2px 8px rgba(245, 158, 11, 0.1)"
                    : "0 2px 8px rgba(239, 68, 68, 0.1)",
                }}
                action={
                  <Button
                    size="small"
                    onClick={() => setError(null)}
                    sx={{ fontWeight: 600 }}
                  >
                    Dismiss
                  </Button>
                }
              >
                <Box>
                  <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                    {error.includes('not yet complete') ? 'Assessment Incomplete' : 'Error'}
                  </Typography>
                  <Typography variant="body2">{error}</Typography>
                </Box>
              </Alert>
            )}

            {/* ✅ SELECTION VIEW - Show when showSelection is true */}
            {/* ✅ PROFESSIONAL SELECTION VIEW - Enterprise Design */}
            {showSelection && (
              <Box
                sx={{
                  minHeight: "75vh",
                  py: 4,
                  px: { xs: 2, sm: 3 },
                  background: "#f8fafc",
                }}
              >
                {/* Professional Header - Minimal & Clean */}
                {/* Professional Header - Prominent & Soothing */}
                <Box
                  sx={{
                    maxWidth: "1400px",
                    mx: "auto",
                    mb: 5,
                    textAlign: "center",
                  }}
                >
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 400,
                      color: "#64748b",
                      fontSize: { xs: "1.375rem", sm: "1.625rem", md: "1.875rem" },
                      letterSpacing: "-0.01em",
                      lineHeight: 1.5,
                      mb: 1.5,
                    }}
                  >
                    Choose a{" "}
                    <Box
                      component="span"
                      sx={{
                        fontWeight: 700,
                        color: "#334155",
                      }}
                    >
                      Factor
                    </Box>
                    {" "}&{" "}
                    <Box
                      component="span"
                      sx={{
                        fontWeight: 700,
                        color: "#334155",
                      }}
                    >
                      Dimension
                    </Box>
                    {" "}to begin
                  </Typography>

                  {/* Optional: Subtle decorative line */}
                  <Box
                    sx={{
                      width: 60,
                      height: 3,
                      background: "linear-gradient(90deg, #f06d24, #d43a82)",
                      borderRadius: "2px",
                      mx: "auto",
                      opacity: 0.6,
                    }}
                  />
                </Box>

                {/* Main Selection Card - Compact Professional Design */}
                <Box
                  sx={{
                    maxWidth: "1400px",
                    mx: "auto",
                    background: "white",
                    borderRadius: "12px",
                    border: "1px solid #e2e8f0",
                    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.04)",
                    overflow: "hidden",
                  }}
                >
                  {/* Factor Selection - Integrated Inside Card */}
                  <Box
                    sx={{
                      borderBottom: "1px solid #e2e8f0",
                      p: 3,
                      background: "#fafbfc",
                    }}
                  >
                    <Typography
                      variant="subtitle2"
                      sx={{
                        color: "#64748b",
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                        mb: 2,
                      }}
                    >
                      Step 1: Select Factor
                    </Typography>

                    {/* Factor Buttons - Clean Tabs Style */}
                    <Box
                      sx={{
                        display: "flex",
                        gap: 1,
                        flexWrap: "wrap",
                      }}
                    >
                      {Object.entries(sectionConfig).map(([key, config]) => (
                        <Button
                          key={key}
                          onClick={() => handleSectionChange(null, key)}
                          sx={{
                            px: 3,
                            py: 1.5,
                            borderRadius: "8px",
                            textTransform: "none",
                            fontWeight: 600,
                            fontSize: "0.875rem",
                            border: "1px solid",
                            borderColor: section === key ? "transparent" : "#e2e8f0",
                            background: section === key
                              ? "linear-gradient(135deg, #f06d24, #d43a82)"
                              : "white",
                            color: section === key ? "white" : "#475569",
                            boxShadow: section === key
                              ? "0 4px 12px rgba(240, 109, 36, 0.25)"
                              : "none",
                            transition: "all 0.2s ease",
                            "&:hover": {
                              borderColor: section === key ? "transparent" : "#cbd5e1",
                              background: section === key
                                ? "linear-gradient(135deg, #e55b1d, #c13576)"
                                : "#f8fafc",
                              transform: section === key ? "translateY(-1px)" : "none",
                            },
                          }}
                        >
                          {config.label}
                        </Button>
                      ))}
                    </Box>
                  </Box>

                  {/* Dimension Selection */}
                  {section ? (
                    <Box sx={{ p: 3 }}>
                      <Typography
                        variant="subtitle2"
                        sx={{
                          color: "#64748b",
                          fontSize: "0.75rem",
                          fontWeight: 600,
                          textTransform: "uppercase",
                          letterSpacing: "0.5px",
                          mb: 2,
                        }}
                      >
                        Step 2: Select Dimension
                      </Typography>

                      {/* Dimension Grid - Clean Professional Cards */}
                      <Box
                        sx={{
                          display: "grid",
                          gridTemplateColumns: {
                            xs: "1fr",
                            sm: "repeat(2, 1fr)",
                            md: "repeat(3, 1fr)",
                          },
                          gap: 2,
                        }}
                      >
                        {sectionSubsections[section].map((sub, idx) => (
                          <Paper
                            key={idx}
                            elevation={0}
                            onClick={() => handleSubSectionClick(sub)}
                            sx={{
                              p: 3,
                              borderRadius: "10px",
                              border: "1px solid #e2e8f0",
                              background: "white",
                              cursor: "pointer",
                              transition: "all 0.2s ease",
                              position: "relative",
                              "&:hover": {
                                borderColor: "#f06d24",
                                boxShadow: "0 4px 16px rgba(0, 0, 0, 0.08)",
                                transform: "translateY(-2px)",
                                "& .dimension-arrow": {
                                  opacity: 1,
                                  transform: "translateX(4px)",
                                },
                              },
                            }}
                          >
                            {/* Content */}
                            <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
                              {/* Number Badge */}
                              <Box
                                sx={{
                                  width: 32,
                                  height: 32,
                                  borderRadius: "6px",
                                  background: "#f1f5f9",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  flexShrink: 0,
                                  fontWeight: 700,
                                  fontSize: "0.875rem",
                                  color: "#64748b",
                                }}
                              >
                                {idx + 1}
                              </Box>

                              {/* Text Content */}
                              <Box sx={{ flex: 1, minWidth: 0 }}>
                                <Typography
                                  variant="h6"
                                  sx={{
                                    fontWeight: 600,
                                    fontSize: "1rem",
                                    color: "#0f172a",
                                    mb: 0.5,
                                  }}
                                >
                                  {sub}
                                </Typography>
                                <Typography
                                  variant="body2"
                                  sx={{
                                    color: "#64748b",
                                    fontSize: "0.813rem",
                                    lineHeight: 1.5,
                                  }}
                                >
                                  Click to begin assessment
                                </Typography>
                              </Box>

                              {/* Arrow Icon */}
                              <Box
                                className="dimension-arrow"
                                sx={{
                                  opacity: 0,
                                  transition: "all 0.2s ease",
                                  color: "#f06d24",
                                }}
                              >
                                <ArrowBack
                                  sx={{
                                    fontSize: 20,
                                    transform: "rotate(180deg)",
                                  }}
                                />
                              </Box>
                            </Box>
                          </Paper>
                        ))}
                      </Box>
                    </Box>
                  ) : (
                    /* Empty State - When No Factor Selected */
                    <Box
                      sx={{
                        p: 8,
                        textAlign: "center",
                      }}
                    >
                      <Box
                        sx={{
                          width: 64,
                          height: 64,
                          borderRadius: "12px",
                          background: "#f1f5f9",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          mx: "auto",
                          mb: 2,
                        }}
                      >
                        <InfoIcon sx={{ fontSize: 32, color: "#64748b" }} />
                      </Box>
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 600,
                          color: "#475569",
                          mb: 1,
                          fontSize: "1rem",
                        }}
                      >
                        Select a Factor Above
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: "#94a3b8",
                          fontSize: "0.875rem",
                        }}
                      >
                        Choose a factor to view available dimensions
                      </Typography>
                    </Box>
                  )}
                </Box>
              </Box>
            )}

            {/* ✅ ACCORDION VIEW - Clean Design with Integrated Search */}
            {!showSelection && subSection && (
              <Box>
                {/* NO CONTENT AREA Box wrapper - Place this OUTSIDE CardContent */}
                {/* Remove the ASSESSMENT DIMENSIONS toggle buttons completely when showing accordions */}

                {/* Item Table with Search - Move this section outside CardContent to full width */}
                <Box
                  sx={{
                    background: "#f8fafc",
                    borderRadius: "16px",
                    p: { xs: 2, sm: 3 },
                    boxShadow: "inset 0 0 0 1px #e2e8f0",
                  }}
                >
                  <ItemTable
                    childId={childId}
                    sub={subSection}
                    itemData={itemData}
                    onAssessmentUpdate={handleAssessmentUpdate}
                    onBackClick={handleBackToSelection} // Pass back button handler
                    section={section}
                    sectionConfig={sectionConfig}
                  />
                </Box>
              </Box>
            )}

          </Box>


        </CardContent>
        {/* </Card> */}
      </Box>

      {/* Report Modal */}
      <Dialog
        open={openReportModal}
        onClose={handleCloseModal}
        maxWidth="lg"
        fullWidth
        PaperProps={{
          style: {
            height: "90vh",
            maxHeight: "90vh",
            borderRadius: "16px",
          }
        }}
      >
        <DialogTitle
          sx={{
            background: "linear-gradient(135deg, #f06d24, #d43a82)",
            color: "white",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            py: 2.5,
            px: 3,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <AssessmentIcon />
            <Typography variant="h6" component="span" fontWeight={600}>
              NITI Assessment Report Preview
            </Typography>
          </Box>
          <IconButton onClick={handleCloseModal} sx={{ color: "white" }}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ p: 0, overflow: "hidden", backgroundColor: "#f5f5f5" }}>
          <iframe
            srcDoc={reportHTML}
            style={{
              width: "100%",
              height: "100%",
              border: "none",
              minHeight: "70vh",
            }}
            title="NITI Report Preview"
          />
        </DialogContent>

        <DialogActions
          sx={{
            p: 3,
            gap: 2,
            backgroundColor: "#f8fafc",
            borderTop: "1px solid #e2e8f0",
          }}
        >
          <Button
            onClick={handleDownloadPDF}
            variant="contained"
            startIcon={<Download />}
            sx={{
              background: "linear-gradient(135deg, #f06d24, #d43a82)",
              fontWeight: 600,
              px: 4,
              py: 1.25,
              borderRadius: "12px",
              textTransform: "none",
              fontSize: "1rem",
              boxShadow: "0 4px 16px rgba(240, 109, 36, 0.25)",
              "&:hover": {
                background: "linear-gradient(135deg, #e55b1d, #c13576)",
                transform: "translateY(-2px)",
                boxShadow: "0 6px 20px rgba(240, 109, 36, 0.35)",
              },
            }}
          >
            Download PDF
          </Button>
          <Button
            onClick={handleCloseModal}
            variant="outlined"
            sx={{
              fontWeight: 600,
              px: 4,
              py: 1.25,
              borderRadius: "12px",
              textTransform: "none",
              fontSize: "1rem",
              borderColor: "#cbd5e1",
              color: "#475569",
              "&:hover": {
                borderColor: "#94a3b8",
                backgroundColor: "#f8fafc",
              },
            }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default Niti;
