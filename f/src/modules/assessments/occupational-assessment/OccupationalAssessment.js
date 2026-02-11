// src/components/OccupationalAssessment.jsx
import React, { useEffect, useState } from 'react';
import {
    Box,
    Stepper,
    Step,
    StepLabel,
    Button,
    Typography,
    Container,
    Paper,
    LinearProgress,
    Fab,
    Slide,
    Alert,
    Snackbar,
    AppBar,
    Grid,
    Stack,
    Avatar,
    Card,
    CardContent,
    alpha,
    Tooltip,
} from '@mui/material';
import {
    NavigateNext,
    NavigateBefore,
    Save,
    CheckCircle,
    Assessment as AssessmentIcon
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import axios from 'axios';
import BasicInfoSection from './sections/BasicInfoSection';
import ReflexEvaluationSection from './sections/ReflexEvaluationSection';
import MotorEvaluationSection from './sections/MotorEvaluationSection';
import SummarySection from './sections/SummarySection';
import SensoryEvaluationSection from './sections/SensoryEvaluationSection';
import FunctionalEvaluationSection from './sections/FunctionalEvaluationSection';
import OroMotorEvaluationSection from './sections/OroMotorEvaluationSection';
import CognitiveEvaluationSection from './sections/CognitiveEvaluationSection';
import ADLEvaluationSection from './sections/ADLEvaluationSection';
import PlayEvaluationSection from './sections/PlayEvaluationSection';
import { useMediaQuery, useTheme } from '@mui/material';
import { useUser } from '../../../contexts/UserContext';
import { CircularProgress, Chip } from '@mui/material';
import {
    GetApp as GetAppIcon,
    TrendingUp as TrendingUpIcon,
} from "@mui/icons-material";

import {
    Analytics,
    Timeline,
    Psychology,
    TouchApp,
    DirectionsRun,
    RecordVoiceOver,
    SmartToy,
    Home,
    SportsEsports,
    MenuBook,
    Close,
    PlayArrow,
    MedicalServices,
    Edit,
} from '@mui/icons-material';

import {
    createOccupationalAssessment,
    getLatestAssessmentByChildId,
    updateOccupationalAssessment
} from './services/assessmentService';
import MedicalHistorySection from './sections/MedicalHistorySection';
import { useAuth } from '../../../contexts/AuthContext';

import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    IconButton,
} from '@mui/material';
import {
    Download,
    Visibility,
    Close as CloseIcon,
} from '@mui/icons-material';
import generateOccupationalAssessmentReport from './report/generateOccupationalAssessmentReport';
import { APIURL } from '../../../config';
import axiosInstance from '../../../services/axiosInterceptor';

// Styled Components (KEEP ALL YOUR EXISTING STYLED COMPONENTS AS IS)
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

const GradientOutlinedButton = styled(Button)(({ theme }) => ({
    position: 'relative',
    background: 'transparent',
    border: '2px solid transparent',
    borderRadius: 25,
    color: 'transparent',
    fontWeight: 'bold',
    textTransform: 'none',
    padding: '10px 20px',
    fontSize: '14px',
    marginTop: '5px',
    cursor: 'pointer',
    overflow: 'hidden',

    '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        borderRadius: 25,
        padding: '2px',
        background: 'linear-gradient(135deg, #f06d24, #d43a82)',
        WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
        mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
        WebkitMaskComposite: 'exclude',
        maskComposite: 'exclude',
        zIndex: -1,
    },

    background: 'linear-gradient(135deg, #f06d24, #d43a82)',
    backgroundClip: 'text',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',

    '&:hover': {
        '&::before': {
            background: 'linear-gradient(135deg, #e55b1d, #c13576)',
        },
        background: 'linear-gradient(135deg, #e55b1d, #c13576)',
        backgroundClip: 'text',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        transform: 'translateY(-1px)',
        boxShadow: '0 4px 12px rgba(212, 58, 130, 0.3)',
    },

    '&:disabled': {
        background: 'transparent',
        color: theme.palette.grey[400],
        WebkitTextFillColor: theme.palette.grey[400],
        '&::before': {
            background: theme.palette.grey[300],
        },
        transform: 'none',
        boxShadow: 'none',
    },
}));

// const ModernStepper = styled(Stepper)(({ theme }) => ({
//     marginBottom: theme.spacing(2),
//     background: 'transparent',
//     '& .MuiStepConnector-root': {
//         top: 21,
//         left: 'calc(-50% +30px)',
//         right: 'calc(50% + 20px)',
//         '& .MuiStepConnector-line': {
//             height: 3,
//             border: 0,
//             backgroundColor: alpha(theme.palette.primary.main, 0.2),
//             borderRadius: 4,
//         },
//     },
//     '& .MuiStepConnector-active .MuiStepConnector-line': {
//         background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
//     },
//     '& .MuiStepConnector-completed .MuiStepConnector-line': {
//         background: `linear-gradient(90deg, ${theme.palette.success.main}, ${theme.palette.primary.main})`,
//     },
// }));
// const ModernStepper = styled(Stepper)(({ theme }) => ({
//     marginBottom: theme.spacing(2),
//     background: 'transparent',
//     overflowX: 'auto',
//     overflowY: 'hidden',
//     '&::-webkit-scrollbar': {
//         height: '6px',
//     },
//     '&::-webkit-scrollbar-track': {
//         background: 'rgba(0, 0, 0, 0.05)',
//         borderRadius: '10px',
//     },
//     '&::-webkit-scrollbar-thumb': {
//         background: 'linear-gradient(135deg, #f37a3f, #c14f8a)',
//         borderRadius: '10px',
//         '&:hover': {
//             background: 'linear-gradient(135deg, #e5692d, #b13d7a)',
//         },
//     },
//     '& .MuiStepConnector-root': {
//         top: { xs: 18, sm: 20, md: 22 },
//         left: 'calc(-50% + 20px)',
//         right: 'calc(50% + 20px)',
//         [theme.breakpoints.down('sm')]: {
//             left: 'calc(-50% + 15px)',
//             right: 'calc(50% + 15px)',
//         },
//         '& .MuiStepConnector-line': {
//             height: 3,
//             border: 0,
//             backgroundColor: alpha(theme.palette.primary.main, 0.2),
//             borderRadius: 4,
//         },
//     },
//     '& .MuiStepConnector-active .MuiStepConnector-line': {
//         background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
//     },
//     '& .MuiStepConnector-completed .MuiStepConnector-line': {
//         background: `linear-gradient(90deg, ${theme.palette.success.main}, ${theme.palette.primary.main})`,
//     },
// }));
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
        top: '24px', // ✅ Fixed position - half of icon height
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

const ActionButton = styled(Button)(({ theme }) => ({
    borderRadius: 50,
    padding: '12px 30px',
    fontWeight: 600,
    textTransform: 'none',
    fontSize: '1rem',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    '&:hover': {
        transform: 'translateY(-2px)',
        boxShadow: '0 6px 25px rgba(0,0,0,0.15)',
    },
    transition: 'all 0.3s ease-in-out',
}));

const steps = [
    { label: 'Basic Info', icon: MenuBook, gradient: 'linear-gradient(135deg, #FF6B9D 0%, #E74C3C 100%)' },
    { label: 'Medical History', icon: MedicalServices, gradient: 'linear-gradient(135deg, #42E695 0%, #3BB2B8 100%)' },
    { label: 'Reflex Evaluation', icon: Psychology, gradient: 'linear-gradient(135deg, #6B73FF 0%, #9B59B6 100%)' },
    { label: 'Motor Evaluation', icon: DirectionsRun, gradient: 'linear-gradient(135deg, #3498DB 0%, #2980B9 100%)' },
    { label: 'Sensory Evaluation', icon: TouchApp, gradient: 'linear-gradient(135deg, #2ECC71 0%, #27AE60 100%)' },
    { label: 'Functional Evaluation', icon: Analytics, gradient: 'linear-gradient(135deg, #FFAB40 0%, #FF8F00 100%)' },
    { label: 'Oro-Motor', icon: RecordVoiceOver, gradient: 'linear-gradient(135deg, #1ABC9C 0%, #16A085 100%)' },
    { label: 'Cognitive', icon: SmartToy, gradient: 'linear-gradient(135deg, #E91E63 0%, #C2185B 100%)' },
    { label: 'ADL Evaluation', icon: Home, gradient: 'linear-gradient(135deg, #8E44AD 0%, #663399 100%)' },
    { label: 'Play Evaluation', icon: SportsEsports, gradient: 'linear-gradient(135deg, #FF7043 0%, #FF5722 100%)' },
    { label: 'Summary', icon: Timeline, gradient: 'linear-gradient(135deg, #5C6BC0 0%, #3F51B5 100%)' },
];

const OccupationalAssessment = () => {

    const { user, profileData } = useAuth();
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const { selectedUser } = useUser();

    const selectedChildName = selectedUser?.fullname || "Unknown";
    const selectedChildRegistrationNumber = selectedUser?.registrationNo || "Unknown";
    const childId = selectedUser?.id;

    const [activeStep, setActiveStep] = useState(0);
    const [existingAssessmentId, setExistingAssessmentId] = useState(null);
    const [isUpdateMode, setIsUpdateMode] = useState(false);
    const [hasExistingAssessment, setHasExistingAssessment] = useState(false);
    const [openReportModal, setOpenReportModal] = useState(false);
    const [reportHTML, setReportHTML] = useState('');
    const [loading, setLoading] = useState(false);
    const [initialLoading, setInitialLoading] = useState(true);
    const [notification, setNotification] = useState({ open: false, message: '', severity: 'success' });

    const [formData, setFormData] = useState({
        childId: childId || '',
        childRegNumber: selectedChildRegistrationNumber || '',
        assessmentDate: new Date().toISOString().slice(0, 16),
        medicalHistory: {},
        reflexEvaluation: {},
        motorEvaluation: {},
        sensoryEvaluation: {},
        functionalEvaluation: {},
        oroMotorEvaluation: {},
        cognitivePerceptualEvaluation: {},
        adlEvaluation: {},
        playEvaluation: {},
        summary: '',
        provisionalDiagnosis: '',
        managementPlan: '',
    });

    const [schoolData, setSchoolData] = useState({
        schoolName: '',
        schoolRegNumber: '',
        schoolType: '',
        schoolLandline: '',
        schoolContactNumber: '',
        schoolBuildingNumber: '',
        schoolStreet: '',
        schoolPincode: '',
        schoolCountry: '',
        schoolState: '',
        schoolDistrict: '',
        schoolCityOrMandal: '',
        schoolLogoBase64: null,
        schoolLogoContentType: null,
    });

    // Fetch school data
    useEffect(() => {
        const fetchSchoolData = async () => {
            try {
                if (profileData) {
                    setSchoolData({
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
                        schoolLogoBase64: profileData?.schoolLogoBase64 || null,
                        schoolLogoContentType: profileData?.schoolLogoContentType || 'image/png',
                    });
                }

                const hasCompleteData = profileData?.schoolName && profileData?.schoolRegNumber;
                if (!hasCompleteData) {
                    const schoolId = profileData?.schoolId || profileData?.id;
                    if (schoolId) {
                        const schoolResponse = await axiosInstance.get(
                            `/api/school-registration/${schoolId}`,
                            { validateStatus: (status) => status < 500 }
                        );

                        if (schoolResponse.status === 200 && schoolResponse.data) {
                            const schoolDataFromAPI = schoolResponse.data;
                            setSchoolData({
                                schoolName: schoolDataFromAPI.schoolName || '',
                                schoolRegNumber: schoolDataFromAPI.schoolRegNumber || '',
                                schoolType: schoolDataFromAPI.schoolType || '',
                                schoolLandline: schoolDataFromAPI.schoolLandline || '',
                                schoolContactNumber: schoolDataFromAPI.schoolContactNumber || '',
                                schoolBuildingNumber: schoolDataFromAPI.schoolBuildingNumber || '',
                                schoolStreet: schoolDataFromAPI.schoolStreet || '',
                                schoolPincode: schoolDataFromAPI.schoolPincode || '',
                                schoolCountry: schoolDataFromAPI.schoolCountry || '',
                                schoolState: schoolDataFromAPI.schoolState || '',
                                schoolDistrict: schoolDataFromAPI.schoolDistrict || '',
                                schoolCityOrMandal: schoolDataFromAPI.schoolCityOrMandal || '',
                                schoolLogoBase64: schoolDataFromAPI.schoolLogoBase64 || null,
                                schoolLogoContentType: schoolDataFromAPI.schoolLogoContentType || 'image/png',
                            });
                        }
                    }
                }
            } catch (error) {
                console.error('Error fetching school data:', error);
            }
        };

        fetchSchoolData();
    }, [profileData]);

    // Check if assessment exists
    const checkIfAlreadyExist = async () => {
        try {
            const response = await axiosInstance.get(
                `/api/occupational-assessment/isexist/${selectedUser?.id}`,
                { validateStatus: (status) => status < 500 }
            );

            if (response.status === 200 && response.data) {
                setHasExistingAssessment(true);
            } else {
                setHasExistingAssessment(false);
            }
        } catch (error) {
            console.log('No existing assessment found:', error);
            setHasExistingAssessment(false);
        }
    };

    useEffect(() => {
        if (selectedUser?.id) {
            checkIfAlreadyExist();
        }
    }, [selectedUser?.id]);

    const handleStartUpdate = () => {
        setIsUpdateMode(true);
    };

    // Fetch existing assessment data
    useEffect(() => {
        const fetchExistingAssessment = async () => {
            if (!childId) {
                setInitialLoading(false);
                return;
            }

            try {
                setInitialLoading(true);
                const response = await getLatestAssessmentByChildId(childId);

                if (response && response.data) {
                    const existingAssessment = response.data;

                    setFormData({
                        childId: existingAssessment.childId || childId,
                        childRegNumber: existingAssessment.childRegNumber || selectedChildRegistrationNumber,
                        assessmentDate: existingAssessment.assessmentDate ?
                            new Date(existingAssessment.assessmentDate).toISOString().slice(0, 16) :
                            new Date().toISOString().slice(0, 16),
                        medicalHistory: existingAssessment.medicalHistory || {},
                        reflexEvaluation: existingAssessment.reflexEvaluation || {},
                        motorEvaluation: existingAssessment.motorEvaluation || {},
                        sensoryEvaluation: existingAssessment.sensoryEvaluation || {},
                        functionalEvaluation: existingAssessment.functionalEvaluation || {},
                        oroMotorEvaluation: existingAssessment.oroMotorEvaluation || {},
                        cognitivePerceptualEvaluation: existingAssessment.cognitivePerceptualEvaluation || {},
                        adlEvaluation: existingAssessment.adlEvaluation || {},
                        playEvaluation: existingAssessment.playEvaluation || {},
                        summary: existingAssessment.summary || '',
                        provisionalDiagnosis: existingAssessment.provisionalDiagnosis || '',
                        managementPlan: existingAssessment.managementPlan || '',
                    });

                    const assessmentId = existingAssessment.id?.$oid || existingAssessment.id;
                    setExistingAssessmentId(assessmentId);
                    setIsUpdateMode(false); // ✅ Don't auto-enter update mode

                    setNotification({
                        open: true,
                        message: 'Existing assessment data loaded successfully!',
                        severity: 'info'
                    });
                } else {
                    setIsUpdateMode(false);
                    setExistingAssessmentId(null);
                }
            } catch (error) {
                console.log('No existing assessment found or error occurred:', error);
                setIsUpdateMode(false);
                setExistingAssessmentId(null);
            } finally {
                setInitialLoading(false);
            }
        };

        fetchExistingAssessment();
    }, [childId]);

    const handleNext = () => {
        if (activeStep < steps.length - 1) {
            setActiveStep((prevActiveStep) => prevActiveStep + 1);
        }
    };

    const handleBack = () => {
        if (activeStep > 0) {
            setActiveStep((prevActiveStep) => prevActiveStep - 1);
        }
    };

    const handleStepClick = (step) => {
        setActiveStep(step);
    };

    const updateFormData = (section, data) => {
        setFormData(prev => ({
            ...prev,
            [section]: data
        }));
    };

    const handleSubmit = async () => {
        setLoading(true);
        try {
            const submissionData = {
                ...formData,
                childId: childId || formData.childId,
                assessorName: profileData?.fullName,
                assessorId: profileData?.id,
            };

            let result;
            let message;

            if (isUpdateMode && existingAssessmentId) {
                result = await updateOccupationalAssessment(existingAssessmentId, submissionData);
                message = 'Assessment updated successfully!';
            } else {
                result = await createOccupationalAssessment(submissionData);
                message = 'Assessment created successfully!';

                if (result.data?.id) {
                    const newAssessmentId = result.data.id.$oid || result.data.id;
                    setExistingAssessmentId(newAssessmentId);
                    setHasExistingAssessment(true);
                    setIsUpdateMode(false); // ✅ Switch back to view mode after save
                }
            }

            setNotification({
                open: true,
                message: message,
                severity: 'success'
            });

            await checkIfAlreadyExist();

        } catch (error) {
            console.error('Error saving assessment:', error);
            setNotification({
                open: true,
                message: error.response?.data?.message || 'Error saving assessment. Please try again.',
                severity: 'error'
            });
        } finally {
            setLoading(false);
        }
    };

    const handleViewReport = async () => {
        try {
            setLoading(true);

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
                    schoolLogoBase64 = logoStr.replace(/\s/g, '');
                    schoolLogoContentType = contentTypeSource || 'image/png';
                    schoolLogoDataUrl = `data:${schoolLogoContentType};base64,${schoolLogoBase64}`;
                }
            }

            const reportData = {
                assessmentData: formData,
                selectedUser: {
                    registrationNo: selectedUser?.registrationNo || 'N/A',
                    fullname: selectedUser?.fullname || 'N/A',
                    id: selectedUser?.id
                },
                schoolLogoDataUrl,
                schoolLogoBase64,
                schoolLogoContentType,
                ...schoolData,
            };

            const htmlContent = generateOccupationalAssessmentReport(reportData, true);
            setReportHTML(htmlContent);
            setOpenReportModal(true);
        } catch (error) {
            console.error('Error in handleViewReport:', error);
            setNotification({
                open: true,
                message: 'Error generating report. Please try again.',
                severity: 'error'
            });
        } finally {
            setLoading(false);
        }
    };

    const handleDownloadPDF = () => {
        const iframe = document.querySelector('iframe[title="Occupational Assessment Preview"]');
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
        setReportHTML('');
    };

    if (initialLoading) {
        return (
            <Container maxWidth={false} disableGutters sx={{ width: '100%', py: 4 }}>
                <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
                    <Box textAlign="center">
                        <CircularProgress size={60} />
                        <Typography variant="h6" sx={{ mt: 2 }}>
                            Loading assessment data...
                        </Typography>
                    </Box>
                </Box>
            </Container>
        );
    }

    const getSectionComponent = () => {
        switch (activeStep) {
            case 0: return <BasicInfoSection formData={formData} updateFormData={updateFormData} />;
            case 1: return <MedicalHistorySection formData={formData} updateFormData={updateFormData} />;
            case 2: return <ReflexEvaluationSection formData={formData} updateFormData={updateFormData} />;
            case 3: return <MotorEvaluationSection formData={formData} updateFormData={updateFormData} />;
            case 4: return <SensoryEvaluationSection formData={formData} updateFormData={updateFormData} />;
            case 5: return <FunctionalEvaluationSection formData={formData} updateFormData={updateFormData} />;
            case 6: return <OroMotorEvaluationSection formData={formData} updateFormData={updateFormData} />;
            case 7: return <CognitiveEvaluationSection formData={formData} updateFormData={updateFormData} />;
            case 8: return <ADLEvaluationSection formData={formData} updateFormData={updateFormData} />;
            case 9: return <PlayEvaluationSection formData={formData} updateFormData={updateFormData} />;
            case 10: return <SummarySection formData={formData} updateFormData={updateFormData} />;
            default: return null;
        }
    };

    const progress = ((activeStep + 1) / steps.length) * 100;
    const CurrentStepIcon = steps[activeStep].icon;

    return (
        <Container maxWidth={false} disableGutters sx={{ width: '100%', py: 0 }}>
            {/* YOUR EXISTING HEADER - NO CHANGES */}

            {/* NEW: Show Update & Report buttons if record exists and not in update mode */}
            {hasExistingAssessment && !isUpdateMode ? (
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        minHeight: '70vh', // ✅ Centers vertically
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
                            // ZOOM IN ANIMATION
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
                            {/* Icon */}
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

                            {/* Title - Modern Typography */}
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
                                    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
                                }}
                            >
                                Occupational Therapy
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
                                    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                                }}
                            >
                                Assessment Report
                            </Typography>

                            {/* Subtitle - Sleek Design */}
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
                                        {selectedChildName}
                                    </Box>
                                </Typography>
                            </Box>

                            {/* Buttons - Modern Web App Style */}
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
                                        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                                        '&:hover': {
                                            background: 'white',
                                            color: '#d6672f',
                                            transform: 'translateY(-4px) scale(1.02)',
                                            boxShadow: '0 16px 48px rgba(243, 122, 63, 0.3)',
                                        },
                                        '&:active': {
                                            transform: 'translateY(-2px) scale(1.01)',
                                        },
                                        '&:disabled': {
                                            background: 'rgba(255, 255, 255, 0.6)',
                                            color: 'rgba(243, 122, 63, 0.4)',
                                        }
                                    }}
                                >
                                    {loading ? <CircularProgress size={20} sx={{ color: '#f37a3f' }} /> : 'View Report'}
                                </Button>

                                <Button
                                    onClick={handleStartUpdate}
                                    startIcon={<Edit sx={{ fontSize: 20 }} />}
                                    sx={{
                                        background: 'rgba(255, 255, 255, 0.2)',
                                        color: 'white',
                                        fontWeight: 600,
                                        px: 4,
                                        py: 1.75,
                                        borderRadius: '16px',
                                        textTransform: 'none',
                                        fontSize: '1rem',
                                        minWidth: '180px',
                                        letterSpacing: '0.3px',
                                        border: '1.5px solid rgba(255, 255, 255, 0.4)',
                                        backdropFilter: 'blur(20px)',
                                        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
                                        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                                        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                                        '&:hover': {
                                            background: 'white',
                                            color: '#f37a3f',
                                            transform: 'translateY(-4px) scale(1.02)',
                                            boxShadow: '0 16px 48px rgba(0, 0, 0, 0.2)',
                                            border: '1.5px solid white',
                                        },
                                        '&:active': {
                                            transform: 'translateY(-2px) scale(1.01)',
                                        },
                                    }}
                                >
                                    Update Assessment
                                </Button>
                            </Stack>
                        </Box>
                    </Paper>
                </Box>
            ) : null}

            {/* ✅ Show form ONLY if no existing assessment OR in update mode */}
            {(!hasExistingAssessment || isUpdateMode) && (
                <>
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
                                                boxShadow: '0 2px 4px rgba(0,0,0,0.15)'
                                            }}
                                        >
                                            <AssessmentIcon />
                                        </Avatar>
                                        <Box>
                                            <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
                                                <Typography variant="h4" color="white" sx={{ fontWeight: 600 }}>
                                                    OTA
                                                </Typography>
                                                <Typography
                                                    variant="subtitle2"
                                                    color="white"
                                                    sx={{
                                                        fontWeight: 400,
                                                        opacity: 0.85,
                                                        fontSize: '1.5rem',
                                                        fontFamily: `'Cedarville Cursive', cursive`,
                                                    }}
                                                >
                                                    (Occupational Therapy Assessment)
                                                </Typography>
                                            </Box>
                                            <Typography
                                                variant="subtitle2"
                                                color="white"
                                                sx={{ opacity: 0.9, mt: 0.5 }}
                                            >
                                                {selectedChildName} • Reg No. : {selectedChildRegistrationNumber}
                                            </Typography>
                                        </Box>
                                    </Stack>
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <Stack direction="row" spacing={2} justifyContent="flex-end">
                                        {
                                            hasExistingAssessment && (
                                                <>
                                                    <Button
                                                        variant="contained"
                                                        startIcon={<Visibility />}
                                                        onClick={handleViewReport}
                                                        disabled={!formData || !selectedUser || loading}
                                                        sx={{
                                                            border: '2px solid white',
                                                            backgroundColor: 'rgba(255, 255, 255, 0.15)',
                                                            color: '#fff',
                                                            textTransform: 'none',
                                                            fontWeight: 500,
                                                            borderRadius: '20px',
                                                            padding: '6px 16px',
                                                            boxShadow: '0 2px 6px rgba(0, 0, 0, 0.15)',
                                                            backdropFilter: 'blur(6px)',
                                                            '&:hover': {
                                                                backgroundColor: 'rgba(255, 255, 255, 0.25)',
                                                            },
                                                            '&:disabled': {
                                                                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                                                color: 'rgba(255, 255, 255, 0.5)',
                                                                borderColor: 'rgba(255, 255, 255, 0.3)',
                                                            }
                                                        }}
                                                    >
                                                        {loading ? <CircularProgress size={20} color="inherit" /> : 'View Report'}
                                                    </Button>
                                                </>
                                            )
                                        }
                                    </Stack>
                                </Grid>
                            </Grid>
                        </Box>
                    </StyledAppBar>

                    {/* YOUR EXISTING PROGRESS CARD - NO CHANGES */}
                    <StyledCard sx={{ mt: 2, mb: 0 }}>
                        <CardContent>
                            <Grid container spacing={3} alignItems="center">
                                <Grid size={{ xs: 12, md: 12 }}>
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
                                            }}
                                        >
                                            <TrendingUpIcon sx={{ fontSize: 20 }} />
                                        </Box>

                                        <Box sx={{ flexGrow: 1 }}>
                                            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                                Section Progress
                                            </Typography>

                                            <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                                                <Typography variant="body2" color="text.secondary" fontWeight="medium">
                                                    Section {activeStep + 1} of {steps.length}
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    fontWeight="bold"
                                                    sx={{
                                                        background: 'linear-gradient(135deg, #f37a3f, #c14f8a)',
                                                        backgroundClip: 'text',
                                                        WebkitBackgroundClip: 'text',
                                                        WebkitTextFillColor: 'transparent',
                                                        color: 'transparent',
                                                    }}
                                                >
                                                    {Math.round(progress)}% Complete
                                                </Typography>
                                            </Box>
                                            <LinearProgress
                                                variant="determinate"
                                                value={progress}
                                                sx={{
                                                    mt: 1,
                                                    height: 8,
                                                    borderRadius: 4,
                                                    backgroundColor: 'grey.200',
                                                    '& .MuiLinearProgress-bar': {
                                                        borderRadius: 4,
                                                        background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                                                    },
                                                }}
                                            />
                                        </Box>
                                    </Stack>
                                </Grid>
                            </Grid>
                        </CardContent>
                    </StyledCard>

                    {/* YOUR EXISTING STEPPER AND FORM - NO CHANGES */}
                    <StyledPaper elevation={0}>
                        {/* ALL YOUR EXISTING STEPPER CODE */}
                        {/* <ModernStepper activeStep={activeStep} alternativeLabel>
                            {steps.map((step, index) => {
                                const StepIcon = step.icon;
                                const isActive = index === activeStep;
                                const isCompleted = index < activeStep;

                                return (
                                    <Step
                                        key={step.label}
                                        onClick={() => handleStepClick(index)}
                                        sx={{
                                            minWidth: { xs: 80, sm: 100, md: 'auto' },
                                            '& .MuiStepLabel-root': {
                                                px: { xs: 0.5, sm: 1, md: 2 },
                                            }
                                        }}
                                    >
                                        <StepLabel
                                            StepIconComponent={() => (
                                                <Tooltip title={step.label} arrow>
                                                    <Box
                                                        sx={{
                                                            width: { xs: 36, sm: 40, md: 45, lg: 50 },
                                                            height: { xs: 36, sm: 40, md: 45, lg: 50 },
                                                            borderRadius: '50%',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            justifyContent: 'center',
                                                            cursor: 'pointer',
                                                            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                                                            background: isActive || isCompleted ? step.gradient : 'linear-gradient(135deg, #e2e8f0 0%, #cbd5e0 100%)',
                                                            color: isActive || isCompleted ? 'white' : '#64748b',
                                                            transform: {
                                                                xs: isActive ? 'scale(1.05)' : 'scale(1)',
                                                                sm: isActive ? 'scale(1.08)' : 'scale(1)',
                                                                md: isActive ? 'scale(1.1)' : 'scale(1)'
                                                            },
                                                            '&:hover': {
                                                                transform: {
                                                                    xs: 'scale(1.05)',
                                                                    sm: 'scale(1.08)',
                                                                    md: 'scale(1.15)'
                                                                },
                                                                boxShadow: {
                                                                    xs: '0 4px 12px rgba(0,0,0,0.15)',
                                                                    md: '0 8px 24px rgba(0,0,0,0.2)'
                                                                }
                                                            }
                                                        }}
                                                    >
                                                        {isCompleted ? (
                                                            <CheckCircle sx={{
                                                                fontSize: { xs: 20, sm: 22, md: 24, lg: 28 }
                                                            }} />
                                                        ) : (
                                                            <StepIcon sx={{
                                                                fontSize: { xs: 16, sm: 18, md: 20, lg: 24 }
                                                            }} />
                                                        )}
                                                    </Box>
                                                </Tooltip>
                                            )}
                                        >
                                            <Typography
                                                variant="caption"
                                                display="block"
                                                fontWeight={isActive ? 800 : 500}
                                                sx={{
                                                    mt: { xs: 0.5, sm: 0.75, md: 1 },
                                                    fontSize: {
                                                        xs: '0.65rem',
                                                        sm: '0.7rem',
                                                        md: '0.7rem',
                                                        lg: '0.75rem'
                                                    },
                                                    ...(isActive && {
                                                        background: 'linear-gradient(135deg, #6B6B6B 0%, #3E3E3E 100%)',
                                                        backgroundClip: 'text',
                                                        WebkitBackgroundClip: 'text',
                                                        WebkitTextFillColor: 'transparent',
                                                        color: 'text.secondary',
                                                    }),
                                                    ...(!isActive && {
                                                        color: 'text.secondary',
                                                    }),
                                                    transition: 'all 0.3s ease',
                                                    textAlign: 'center',
                                                    lineHeight: 1.2,
                                                    maxWidth: { xs: 60, sm: 80, md: 100, lg: 'none' },
                                                    wordBreak: 'break-word',
                                                    '@media (max-width: 480px)': {
                                                        fontSize: '0.6rem',
                                                        display: isActive ? 'block' : 'none',
                                                    },
                                                    '@media (min-width: 481px) and (max-width: 768px)': {
                                                        fontSize: '0.65rem',
                                                    }
                                                }}
                                            >
                                                <Box
                                                    sx={{
                                                        display: { xs: 'none', sm: 'none', md: 'inline' },
                                                        whiteSpace: 'nowrap',
                                                        overflow: 'hidden',
                                                        textOverflow: 'ellipsis',
                                                    }}
                                                >
                                                    {step.label}
                                                </Box>
                                                <Box
                                                    sx={{
                                                        display: { xs: 'block', sm: 'block', md: 'none' }
                                                    }}
                                                >
                                                    {step.label.split(' ').map((word, i) => (
                                                        <Box key={i} component="span" display="block">
                                                            {word.length > 8 ? word.substring(0, 6) + '...' : word}
                                                        </Box>
                                                    ))}
                                                </Box>
                                            </Typography>
                                        </StepLabel>
                                    </Step>
                                );
                            })}
                        </ModernStepper> */}

                        <Box sx={{ width: '100%', overflowX: 'auto', pb: 2 }}>
                            <ModernStepper
                                activeStep={activeStep}
                                alternativeLabel
                                sx={{
                                    minWidth: { xs: 'max-content', md: '100%' },
                                    px: { xs: 1, sm: 2 },
                                    py: { xs: 1, sm: 2 },
                                }}
                            >
                                {steps.map((step, index) => {
                                    const StepIcon = step.icon;
                                    const isActive = index === activeStep;
                                    const isCompleted = index < activeStep;

                                    return (
                                        <Step
                                            key={step.label}
                                            onClick={() => handleStepClick(index)}
                                            sx={{
                                                minWidth: {
                                                    xs: '70px',
                                                    sm: '90px',
                                                    md: '100px',
                                                    lg: '120px'
                                                },
                                                cursor: 'pointer',
                                                '& .MuiStepLabel-root': {
                                                    px: { xs: 0.25, sm: 0.5, md: 1, lg: 2 },
                                                },
                                                '& .MuiStepLabel-iconContainer': {
                                                    zIndex: 2, // ✅ Ensures icon stays above the line
                                                }
                                            }}
                                        >
                                            <StepLabel
                                                StepIconComponent={() => (
                                                    <Tooltip
                                                        title={step.label}
                                                        arrow
                                                        enterDelay={300}
                                                        leaveDelay={200}
                                                    >
                                                        <Box
                                                            sx={{
                                                                width: {
                                                                    xs: 36,
                                                                    sm: 42,
                                                                    md: 48,
                                                                    lg: 52
                                                                },
                                                                height: {
                                                                    xs: 36,
                                                                    sm: 42,
                                                                    md: 48,
                                                                    lg: 52
                                                                },
                                                                borderRadius: '50%',
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                justifyContent: 'center',
                                                                cursor: 'pointer',
                                                                position: 'relative', // ✅ Ensures proper stacking
                                                                zIndex: 3, // ✅ Icon above everything
                                                                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                                                                background: isActive || isCompleted
                                                                    ? step.gradient
                                                                    : 'linear-gradient(135deg, #e2e8f0 0%, #cbd5e0 100%)',
                                                                color: isActive || isCompleted ? 'white' : '#64748b',
                                                                transform: isActive
                                                                    ? { xs: 'scale(1.1)', sm: 'scale(1.12)', md: 'scale(1.15)' }
                                                                    : 'scale(1)',
                                                                boxShadow: isActive || isCompleted
                                                                    ? '0 6px 20px rgba(0, 0, 0, 0.15)'
                                                                    : '0 2px 8px rgba(0, 0, 0, 0.08)',
                                                                border: '3px solid white', // ✅ White border to separate from line
                                                                '&:hover': {
                                                                    transform: {
                                                                        xs: 'scale(1.12)',
                                                                        sm: 'scale(1.15)',
                                                                        md: 'scale(1.2)'
                                                                    },
                                                                    boxShadow: '0 8px 28px rgba(0, 0, 0, 0.2)',
                                                                },
                                                                '&:active': {
                                                                    transform: {
                                                                        xs: 'scale(1.08)',
                                                                        sm: 'scale(1.1)',
                                                                        md: 'scale(1.15)'
                                                                    },
                                                                }
                                                            }}
                                                        >
                                                            {isCompleted ? (
                                                                <CheckCircle sx={{
                                                                    fontSize: {
                                                                        xs: 18,
                                                                        sm: 22,
                                                                        md: 24,
                                                                        lg: 28
                                                                    }
                                                                }} />
                                                            ) : (
                                                                <StepIcon sx={{
                                                                    fontSize: {
                                                                        xs: 16,
                                                                        sm: 18,
                                                                        md: 20,
                                                                        lg: 24
                                                                    }
                                                                }} />
                                                            )}
                                                        </Box>
                                                    </Tooltip>
                                                )}
                                            >
                                                <Typography
                                                    variant="caption"
                                                    display="block"
                                                    fontWeight={isActive ? 700 : 500}
                                                    sx={{
                                                        mt: { xs: 0.75, sm: 1, md: 1.25 },
                                                        fontSize: {
                                                            xs: '0.625rem',
                                                            sm: '0.7rem',
                                                            md: '0.75rem',
                                                            lg: '0.8rem'
                                                        },
                                                        color: isActive ? 'primary.main' : 'text.secondary',
                                                        ...(isActive && {
                                                            background: 'linear-gradient(135deg, #f37a3f, #c14f8a)',
                                                            backgroundClip: 'text',
                                                            WebkitBackgroundClip: 'text',
                                                            WebkitTextFillColor: 'transparent',
                                                        }),
                                                        transition: 'all 0.3s ease',
                                                        textAlign: 'center',
                                                        lineHeight: 1.3,
                                                        maxWidth: {
                                                            xs: '65px',
                                                            sm: '85px',
                                                            md: '95px',
                                                            lg: '110px'
                                                        },
                                                        wordBreak: 'break-word',
                                                        overflow: 'hidden',
                                                        textOverflow: 'ellipsis',
                                                        display: '-webkit-box',
                                                        WebkitLineClamp: 2,
                                                        WebkitBoxOrient: 'vertical',
                                                        [theme.breakpoints.down('sm')]: {
                                                            fontSize: '0.6rem',
                                                            maxWidth: '60px',
                                                        },
                                                        [theme.breakpoints.between('sm', 'md')]: {
                                                            fontSize: '0.68rem',
                                                        },
                                                    }}
                                                >

                                                    <Box
                                                        sx={{
                                                            display: { xs: 'none', md: 'block' },
                                                        }}
                                                    >
                                                        {step.label}
                                                    </Box>


                                                    <Box
                                                        sx={{
                                                            display: { xs: 'block', md: 'none' },
                                                        }}
                                                    >
                                                        {step.label.length > 12
                                                            ? `${step.label.substring(0, 10)}...`
                                                            : step.label}
                                                    </Box>
                                                </Typography>
                                            </StepLabel>
                                        </Step>
                                    );
                                })}
                            </ModernStepper>
                        </Box>

                        <Slide direction="left" in={true} mountOnEnter unmountOnExit key={activeStep}>
                            <Box>
                                <Box
                                    display="flex"
                                    alignItems="center"
                                    gap={1.5}
                                    mb={2}
                                    sx={{
                                        background: 'linear-gradient(135deg, rgba(243, 122, 63, 0.08) 0%, rgba(193, 79, 138, 0.08) 100%)',
                                        borderRadius: '12px',
                                        padding: '12px 16px',
                                        border: '1px solid rgba(243, 122, 63, 0.1)',
                                    }}
                                >
                                    <Box
                                        sx={{
                                            background: steps[activeStep].gradient,
                                            borderRadius: '8px',
                                            p: 0.75,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: 'white',
                                            minWidth: 36,
                                            height: 36,
                                        }}
                                    >
                                        <CurrentStepIcon sx={{ fontSize: 20 }} />
                                    </Box>
                                    <Typography
                                        variant="h6"
                                        component="h2"
                                        fontWeight="600"
                                        sx={{
                                            fontSize: '1.25rem',
                                            background: 'linear-gradient(135deg, #f37a3f, #c14f8a)',
                                            backgroundClip: 'text',
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent',
                                            color: 'primary.main',
                                        }}
                                    >
                                        {steps[activeStep].label}
                                    </Typography>
                                </Box>
                                {getSectionComponent()}
                            </Box>
                        </Slide>

                        {/* YOUR EXISTING NAVIGATION BUTTONS - NO CHANGES */}
                        <Box mt={{ xs: 3, md: 4 }} px={{ xs: 2, sm: 0 }}>
                            <Grid container spacing={{ xs: 2, sm: 3 }}>
                                <Grid size={{ xs: 6 }}>
                                    <GradientHoverButton
                                        onClick={handleBack}
                                        disabled={activeStep === 0}
                                        startIcon={<NavigateBefore />}
                                        fullWidth
                                        sx={{
                                            padding: { xs: '6px 16px', md: '8px 24px' },
                                            fontSize: { xs: '0.875rem', md: '1rem' },
                                            height: { xs: 36, md: 42 },
                                            justifyContent: 'center',
                                        }}
                                    >
                                        Previous
                                    </GradientHoverButton>
                                </Grid>

                                {activeStep === steps.length - 1 ? (
                                    <Grid size={{ xs: 6 }}>
                                        <GradientButton
                                            onClick={handleSubmit}
                                            disabled={loading}
                                            startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <Save />}
                                            fullWidth
                                            sx={{
                                                padding: { xs: '6px 16px', md: '10px 20px' },
                                                fontSize: { xs: '0.875rem', md: '1rem' },
                                                height: { xs: 36, md: 42 },
                                                marginTop: 0,
                                            }}
                                        >
                                            {loading
                                                ? (isUpdateMode ? 'Updating...' : 'Saving...')
                                                : (isUpdateMode ? 'Update Assessment' : 'Save Assessment')
                                            }
                                        </GradientButton>
                                    </Grid>
                                ) : (
                                    <Grid size={{ xs: 6 }}>
                                        <GradientButton
                                            onClick={handleNext}
                                            endIcon={<NavigateNext />}
                                            fullWidth
                                            sx={{
                                                padding: { xs: '6px 16px', md: '10px 20px' },
                                                fontSize: { xs: '0.875rem', md: '1rem' },
                                                height: { xs: 36, md: 42 },
                                                marginTop: 0,
                                            }}
                                        >
                                            Next
                                        </GradientButton>
                                    </Grid>
                                )}
                            </Grid>
                        </Box>
                    </StyledPaper>
                </>
            )}

            {/* YOUR EXISTING NOTIFICATION SNACKBAR - NO CHANGES */}
            <Snackbar
                open={notification.open}
                autoHideDuration={6000}
                onClose={() => setNotification({ ...notification, open: false })}
            >
                <Alert
                    onClose={() => setNotification({ ...notification, open: false })}
                    severity={notification.severity}
                    sx={{ width: '100%' }}
                >
                    {notification.message}
                </Alert>
            </Snackbar>

            {/* YOUR EXISTING REPORT MODAL - NO CHANGES */}
            <Dialog
                open={openReportModal}
                onClose={handleCloseModal}
                maxWidth="lg"
                fullWidth
                PaperProps={{
                    sx: {
                        height: '90vh',
                        maxHeight: '90vh',
                    }
                }}
            >
                <DialogTitle
                    sx={{
                        background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
                        color: 'white',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        py: 2
                    }}
                >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Visibility />
                        <Typography variant="h6" component="span">
                            Occupational Assessment Report Preview
                        </Typography>
                    </Box>
                    <IconButton onClick={handleCloseModal} sx={{ color: 'white' }}>
                        <CloseIcon />
                    </IconButton>
                </DialogTitle>

                <DialogContent sx={{ p: 0, overflow: 'hidden', backgroundColor: '#f5f5f5' }}>
                    <iframe
                        srcDoc={reportHTML}
                        style={{
                            width: '100%',
                            height: '100%',
                            border: 'none',
                            minHeight: '70vh'
                        }}
                        title="Occupational Assessment Preview"
                    />
                </DialogContent>
                <DialogActions sx={{ p: 2, gap: 2, backgroundColor: '#f5f5f5', borderTop: '1px solid #ddd' }}>
                    <Button
                        onClick={handleDownloadPDF}
                        variant="contained"
                        startIcon={<Download />}
                        sx={{
                            background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
                            fontWeight: 600,
                            px: 3,
                        }}
                    >
                        Download PDF
                    </Button>
                    <Button
                        onClick={handleCloseModal}
                        variant="outlined"
                        sx={{
                            fontWeight: 600,
                            px: 3,
                            borderColor: ' #2196F3',
                            color: ' #2196F3',
                            '&:hover': {
                                borderColor: ' #2196F3',
                                backgroundColor: 'rgba(240, 109, 36, 0.04)',
                            },
                        }}
                    >
                        Close
                    </Button>
                </DialogActions>
            </Dialog>

        </Container>
    );
};

export default OccupationalAssessment;
