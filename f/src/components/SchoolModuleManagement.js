import React, { useState, useEffect } from "react";
import axios from "axios";
import {
    Grid,
    Box,
    Typography,
    Card,
    CardContent,
    Chip,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Divider,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Alert,
    Snackbar,
    CircularProgress,
    Avatar,
    Badge,
    Container,
    AppBar,
    Stack,
    LinearProgress,
    alpha,
    FormControlLabel,
    Checkbox,
} from "@mui/material";
import {
    ExpandMore,
    School,
    Psychology,
    Assessment,
    Assignment,
    Star,
    LockOpen,
    Lock,
    CheckCircle,
    Pending,
    Extension,
    AdminPanelSettings,
    GetApp as GetAppIcon,
    TrendingUp as TrendingUpIcon,
    Save,
} from "@mui/icons-material";
import { styled } from "@mui/material/styles";
import { useAuth } from "../contexts/AuthContext";
import axiosInstance from "../services/axiosInterceptor";

// Styled Components matching your OccupationalAssessment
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

const StyledPaper = styled(Card)(({ theme }) => ({
    padding: theme.spacing(4),
    marginTop: theme.spacing(2),
    marginBottom: theme.spacing(2),
    borderRadius: 16,
    boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
    background: 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)',
}));

// Accordion styling matching MedicalHistorySection
const StyledAccordion = styled(Accordion)(({ theme }) => ({
    borderRadius: '16px !important',
    boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
    border: '1px solid rgba(0,0,0,0.04)',
    marginBottom: theme.spacing(3),
    background: 'linear-gradient(145deg, #ffffff 0%, #fafbfc 100%)',
    overflow: 'hidden',
    '&:before': {
        display: 'none',
    },
    '&.Mui-expanded': {
        margin: `0 0 ${theme.spacing(3)}px 0`,
        boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
    },
    '&:hover': {
        boxShadow: '0 3px 16px rgba(0,0,0,0.06)',
        transform: 'translateY(-1px)',
        transition: 'all 0.3s ease-in-out',
    }
}));

const StyledAccordionSummary = styled(AccordionSummary)(({ theme, bgcolor }) => ({
    borderRadius: '16px 16px 0 0',
    background: `linear-gradient(135deg, ${bgcolor} 0%, ${bgcolor}ee 100%)`,
    color: '#4a5568',
    minHeight: '72px',
    padding: theme.spacing(0, 3),
    position: 'relative',
    overflow: 'hidden',
    '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(45deg, rgba(255,255,255,0.3) 0%, transparent 50%)',
        pointerEvents: 'none',
    },
    '&.Mui-expanded': {
        minHeight: '72px',
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0,
    },
    '& .MuiAccordionSummary-content': {
        margin: '20px 0',
        alignItems: 'center',
        '&.Mui-expanded': {
            margin: '20px 0',
        }
    },
}));

const ModernCard = styled(Card, {
    shouldForwardProp: (prop) => prop !== 'available' && prop !== 'isPaid'
})(({ theme, available, isPaid }) => ({
    background: available
        ? 'linear-gradient(145deg, #ecfdf5 0%, #f0fdf4 100%)'
        : isPaid
            ? 'linear-gradient(145deg, #fef7ed 0%, #fffbeb 100%)'
            : 'linear-gradient(145deg, #ffffff 0%, #f7fafc 100%)',
    border: available
        ? '1px solid rgba(34, 197, 94, 0.2)'
        : isPaid
            ? '1px solid rgba(245, 158, 11, 0.2)'
            : '1px solid rgba(0,0,0,0.05)',
    borderRadius: '12px',
    transition: 'all 0.3s ease-in-out',
    position: 'relative',
    overflow: 'hidden',
    '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: available
            ? 'linear-gradient(45deg, rgba(34, 197, 94, 0.05) 0%, transparent 50%)'
            : isPaid
                ? 'linear-gradient(45deg, rgba(245, 158, 11, 0.05) 0%, transparent 50%)'
                : 'linear-gradient(45deg, rgba(148, 163, 184, 0.02) 0%, transparent 50%)',
        pointerEvents: 'none',
    },
    '&:hover': {
        boxShadow: available
            ? '0 8px 25px rgba(34, 197, 94, 0.15)'
            : isPaid
                ? '0 8px 25px rgba(245, 158, 11, 0.15)'
                : '0 2px 12px rgba(0,0,0,0.08)',
        transform: 'translateY(-2px)',
    }
}));

const IconWrapper = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    background: 'rgba(255,255,255,0.4)',
    backdropFilter: 'blur(10px)',
    marginRight: theme.spacing(2),
}));

const StatusBadge = styled(Chip)(({ status }) => ({
    fontSize: "12px",
    fontWeight: 600,
    height: "28px",
    borderRadius: "14px",
    border: '1px solid rgba(255,255,255,0.4)',
    ...(status === "AVAILABLE" && {
        backgroundColor: '#dcfce7',
        color: '#166534',
    }),
    ...(status === "MANDATORY" && {
        backgroundColor: '#dbeafe',
        color: '#1e40af',
    }),
    ...(status === "PENDING" && {
        backgroundColor: '#fef3c7',
        color: '#d97706',
    }),
    ...(status === "NOT_REQUESTED" && {
        backgroundColor: 'rgba(255,255,255,0.6)',
        color: '#64748b',
    }),
}));


// Category configuration
const getCategoryConfig = (categoryCode) => {
    const configs = {
        ADMIN_MODULES: {
            icon: <School sx={{ fontSize: 28 }} />,
            color: '#dbeafe',
            gradient: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
            title: 'Administrative Modules',
            description: 'Core administrative functionalities and school management tools'
        },
        CHILD_PROFILING: {
            icon: <Assignment sx={{ fontSize: 28 }} />,
            color: '#fce7f3',
            gradient: 'linear-gradient(135deg, #fce7f3 0%, #fed7d7 100%)',
            title: 'Child Profiling',
            description: 'Child assessment and profiling documentation modules'
        },
        DIAGNOSIS: {
            icon: <Assessment sx={{ fontSize: 28 }} />,
            color: '#d1fae5',
            gradient: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
            title: 'Diagnosis',
            description: 'Diagnostic assessment tools and screening checklists'
        },
        ASSESSMENTS: {
            icon: <Psychology sx={{ fontSize: 28 }} />,
            color: '#fef3c7',
            gradient: 'linear-gradient(135deg, #fef3c7 0%, #fed7aa 100%)',
            title: 'Assessments',
            description: 'Comprehensive assessment modules and evaluation tools'
        },
        IEP: {
            icon: <Star sx={{ fontSize: 28 }} />,
            color: '#ede9fe',
            gradient: 'linear-gradient(135deg, #ede9fe 0%, #e0e7ff 100%)',
            title: 'Individualized Educational Program',
            description: 'IEP planning, implementation and tracking modules'
        }
    };
    return configs[categoryCode] || configs.ADMIN_MODULES;
};

// const SchoolModuleManagement = ({ schoolRegNumber = "SREG123" }) => {
const SchoolModuleManagement = () => {

    const [expandedAccordion, setExpandedAccordion] = useState(null);

    const { user, profileData, getRoleDisplayName } = useAuth();

    // Extract schoolRegNumber from profileData
    const schoolRegNumber = profileData?.schoolRegNumber;

    // Extract schoolId (MongoDB ObjectId)
    const schoolId = profileData?.id;

    // State Management
    const [modules, setModules] = useState({});
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [requestDialog, setRequestDialog] = useState(false);
    const [selectedModule, setSelectedModule] = useState(null);
    const [requesting, setRequesting] = useState(false);
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success",
    });

    // State for free module selection
    const [selectedFreeModules, setSelectedFreeModules] = useState([]);
    const [savingFreeModules, setSavingFreeModules] = useState(false);

    const showSnackbar = (message, severity = "success") => {
        // Close any existing snackbar first
        setSnackbar({ open: false, message: "", severity: "success" });

        // Then open new one with slight delay
        setTimeout(() => {
            setSnackbar({ open: true, message, severity });
        }, 100);
    };

    const loadSchoolModules = async () => {

        // ✅ CHANGE: Check for schoolId instead
        if (!schoolId) {
            console.error("School ID not available");
            setLoading(false);
            showSnackbar("School ID not found in profile", "error");
            return;
        }

        try {
            setLoading(true);

            // CHANGE: Use schoolId endpoint instead of schoolRegNumber
            const response = await axiosInstance.get(`/api/modules/school/id/${schoolId}`);

            if (response.data.success) {
                setModules(response.data.modules);
                setCategories(response.data.categories);

                const activeFreeModules = [];
                const adminModules = [];

                Object.values(response.data.modules).forEach(categoryModules => {
                    categoryModules.forEach(moduleInfo => {
                        // Identify admin modules by category OR status
                        const isAdminModule =
                            moduleInfo.module.categoryCode === "ADMIN_MODULES" ||
                            moduleInfo.accessStatus === "MANDATORY";

                        // Auto-include admin modules (always selected and locked)
                        if (isAdminModule) {
                            adminModules.push(moduleInfo.module.moduleCode);
                        }
                        // Include other free modules that are currently active
                        else if (!moduleInfo.module.isPaid && moduleInfo.hasAccess) {
                            activeFreeModules.push(moduleInfo.module.moduleCode);
                        }
                    });
                });

                // Merge admin modules and selected free modules
                setSelectedFreeModules([...adminModules, ...activeFreeModules]);
            }
        } catch (error) {
            console.error("Error loading modules:", error);
            showSnackbar("Failed to load modules", "error");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadSchoolModules();
    }, [schoolId]);

    const handleFreeModuleToggle = (moduleCode) => {
        // Find the module to check if it's an admin module
        let isAdminModule = false;

        Object.values(modules).forEach(categoryModules => {
            categoryModules.forEach(moduleInfo => {
                if (moduleInfo.module.moduleCode === moduleCode) {
                    // Check by category code OR status
                    isAdminModule =
                        moduleInfo.module.categoryCode === "ADMIN_MODULES" ||
                        moduleInfo.accessStatus === "MANDATORY";
                }
            });
        });

        // Prevent toggling admin modules
        if (isAdminModule) {
            showSnackbar("Admin modules cannot be deselected", "warning");
            return;
        }

        // Toggle non-admin free modules
        setSelectedFreeModules(prev => {
            if (prev.includes(moduleCode)) {
                return prev.filter(code => code !== moduleCode);
            } else {
                return [...prev, moduleCode];
            }
        });
    };

    // const handleSaveFreeModules = async () => {
    //     // Validate before API call
    //     if (!schoolRegNumber) {
    //         showSnackbar("School registration number not available", "error");
    //         return;
    //     }

    //     if (!schoolId) {
    //         showSnackbar('School ID not available', 'error');
    //         return;
    //     }

    //     try {
    //         setSavingFreeModules(true);

    //         // Extract admin modules to always include them
    //         const adminModules = [];
    //         Object.values(modules).forEach(categoryModules => {
    //             categoryModules.forEach(moduleInfo => {
    //                 if (moduleInfo.module.roles &&
    //                     moduleInfo.module.roles.includes("ADMIN")) {
    //                     adminModules.push(moduleInfo.module.moduleCode);
    //                 }
    //             });
    //         });

    //         // Merge admin modules with selected free modules (remove duplicates)
    //         const modulesToSave = [...new Set([...adminModules, ...selectedFreeModules])];

    //         // const response = await axiosInstance.post("/api/modules/assign-free", {
    //         //     schoolRegNumber: schoolRegNumber,
    //         //     moduleCodes: modulesToSave
    //         // });
    //         const response = await axiosInstance.post('/api/modules/assign-free', {
    //             schoolId: schoolId,  // Changed from schoolRegNumber
    //             moduleCodes: modulesToSave
    //         });

    //         if (response.data.success) {
    //             showSnackbar("Free module access updated successfully!", "success");
    //             loadSchoolModules();
    //         } else {
    //             showSnackbar(response.data.message || "Failed to update modules", "error");
    //         }
    //     } catch (error) {
    //         console.error("Error updating free modules:", error);
    //         showSnackbar(error.response?.data?.message || "Error updating module access", "error");
    //     } finally {
    //         setSavingFreeModules(false);
    //     }
    // };

    const handleSaveFreeModules = async () => {

        // Validate using schoolId instead
        if (!schoolId) {
            showSnackbar('School ID not available', 'error');
            return;
        }

        try {
            setSavingFreeModules(true);

            // Extract admin modules to always include them
            const adminModules = [];
            Object.values(modules).forEach(categoryModules => {
                categoryModules.forEach(moduleInfo => {
                    if (moduleInfo.module.categoryCode === 'ADMIN_MODULES' ||
                        moduleInfo.accessStatus === 'MANDATORY') {
                        adminModules.push(moduleInfo.module.moduleCode);
                    }
                });
            });

            // Merge admin modules with selected free modules (remove duplicates)
            const modulesToSave = [...new Set([...adminModules, ...selectedFreeModules])];

            // Changed payload to use schoolId
            const response = await axiosInstance.post('/api/modules/assign-free', {
                schoolId: schoolId,  // Changed from schoolRegNumber
                moduleCodes: modulesToSave
            });

            if (response.data.success) {
                showSnackbar('Free module access updated successfully!', 'success');
                loadSchoolModules();
            } else {
                showSnackbar(response.data.message || 'Failed to update modules', 'error');
            }
        } catch (error) {
            console.error('Error updating free modules:', error);
            showSnackbar(error.response?.data?.message || 'Error updating module access', 'error');
        } finally {
            setSavingFreeModules(false);
        }
    };

    // const handleRequestAccess = async () => {
    //     // Validate before API call
    //     if (!schoolRegNumber) {
    //         showSnackbar("School registration number not available", "error");
    //         return;
    //     }

    //     try {
    //         setRequesting(true);
    //         const response = await axiosInstance.post("/api/modules/request-access", {
    //             schoolRegNumber: schoolRegNumber,
    //             moduleCode: selectedModule.moduleCode,
    //             requestedBy: user?.email || "admin@school.com",
    //         });

    //         if (response.data.success) {
    //             showSnackbar("Module access requested successfully! Please wait for admin approval.", "success");
    //             setRequestDialog(false);
    //             loadSchoolModules();
    //         } else {
    //             showSnackbar(response.data.message || "Failed to request access", "error");
    //         }
    //     } catch (error) {
    //         console.error("Error requesting access:", error);
    //         const errorMessage = error.response?.data?.message || "Error requesting module access";
    //         showSnackbar(errorMessage, "error");
    //     } finally {
    //         setRequesting(false);
    //     }
    // };

    const handleRequestAccess = async () => {
        // Validate using schoolId
        if (!schoolId) {
            showSnackbar('School ID not available', 'error');
            return;
        }

        try {
            setRequesting(true);
            const response = await axiosInstance.post('/api/modules/request-access', {
                schoolId: schoolId,  // Changed from schoolRegNumber
                moduleCode: selectedModule.moduleCode,
                requestedBy: user?.email || 'admin@school.com',
            });

            if (response.data.success) {
                showSnackbar('Module access requested successfully! Please wait for admin approval.', 'success');
                setRequestDialog(false);
                loadSchoolModules();
            } else {
                showSnackbar(response.data.message || 'Failed to request access', 'error');
            }
        } catch (error) {
            console.error('Error requesting access:', error);
            const errorMessage = error.response?.data?.message || 'Error requesting module access';
            showSnackbar(errorMessage, 'error');
        } finally {
            setRequesting(false);
        }
    };

    const getStatusCounts = () => {
        let available = 0, pending = 0, notRequested = 0;

        Object.values(modules).forEach(categoryModules => {
            categoryModules.forEach(moduleInfo => {
                if (moduleInfo.accessStatus === "AVAILABLE") available++;
                else if (moduleInfo.accessStatus === "PENDING") pending++;
                else notRequested++;
            });
        });

        return { available, pending, notRequested };
    };


    const statusCounts = getStatusCounts();
    const progress = statusCounts.available / (statusCounts.available + statusCounts.pending + statusCounts.notRequested) * 100 || 0;

    // ✅ 6. NOW you can do conditional returns AFTER all hooks
    if (loading) {
        return (
            <Container maxWidth={false} disableGutters sx={{ width: '100%', py: 4 }}>
                <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
                    <Box textAlign="center">
                        <CircularProgress size={60} />
                        <Typography variant="h6" sx={{ mt: 2 }}>
                            Loading module configuration...
                        </Typography>
                    </Box>
                </Box>
            </Container>
        );
    }

    // ✅ 7. Handle missing schoolRegNumber
    if (!schoolRegNumber) {
        return (
            <Container maxWidth={false} disableGutters sx={{ width: '100%', py: 4 }}>
                <StyledCard sx={{ mt: 4 }}>
                    <CardContent sx={{ textAlign: 'center', py: 6 }}>
                        <Avatar
                            sx={{
                                width: 80,
                                height: 80,
                                bgcolor: '#fee2e2',
                                color: '#dc2626',
                                mx: 'auto',
                                mb: 2,
                            }}
                        >
                            <AdminPanelSettings sx={{ fontSize: 40 }} />
                        </Avatar>
                        <Typography variant="h5" fontWeight={600} color="#2d3748" gutterBottom>
                            School Registration Required
                        </Typography>
                        <Typography variant="body1" color="#64748b" sx={{ mt: 2 }}>
                            School registration number not found in your profile. Please contact administrator.
                        </Typography>
                    </CardContent>
                </StyledCard>
            </Container>
        );
    }

    // check for profileData
    // if (!profileData || !schoolRegNumber) {
    //     return (
    //         <Container maxWidth={false} disableGutters sx={{ width: '100%', py: 4 }}>
    //             <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
    //                 <Box textAlign="center">
    //                     <CircularProgress size={60} />
    //                     <Typography variant="h6" sx={{ mt: 2 }}>
    //                         Loading profile data...
    //                     </Typography>
    //                 </Box>
    //             </Box>
    //         </Container>
    //     );
    // }
    if (!profileData || !schoolId) {
        return (
            <Container maxWidth={false} disableGutters sx={{ width: '100%', py: 4 }}>
                <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
                    <Box textAlign="center">
                        <CircularProgress size={60} />
                        <Typography variant="h6" sx={{ mt: 2 }}>
                            Loading profile data...
                        </Typography>
                    </Box>
                </Box>
            </Container>
        );
    }

    // const loadSchoolModules = async () => {
    //     try {
    //         setLoading(true);
    //         const response = await axios.get(`http://localhost:8081/api/modules/school/${schoolRegNumber}`);

    //         if (response.data.success) {
    //             setModules(response.data.modules);
    //             setCategories(response.data.categories);

    //             // ✅ Extract currently active free modules
    //             const activeFreeModules = [];
    //             Object.values(response.data.modules).forEach(categoryModules => {
    //                 categoryModules.forEach(moduleInfo => {
    //                     if (!moduleInfo.module.isPaid && moduleInfo.hasAccess) {
    //                         activeFreeModules.push(moduleInfo.module.moduleCode);
    //                     }
    //                 });
    //             });
    //             setSelectedFreeModules(activeFreeModules);
    //         }
    //     } catch (error) {
    //         console.error("Error loading modules:", error);
    //         showSnackbar("Failed to load modules", "error");
    //     } finally {
    //         setLoading(false);
    //     }
    // };

    return (
        <Container maxWidth={false} disableGutters sx={{ width: '100%', py: 0 }}>
            {/* Header matching your OccupationalAssessment */}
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
                                    <Extension />
                                </Avatar>

                                <Box>
                                    <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
                                        <Typography variant="h4" color="white" sx={{ fontWeight: 600 }}>
                                            Module Management
                                        </Typography>
                                        <Typography
                                            variant="subtitle2"
                                            color="white"
                                            sx={{
                                                fontWeight: 400,
                                                opacity: 0.85,
                                                fontSize: '1.2rem',
                                                fontFamily: `'Cedarville Cursive', cursive`,
                                            }}
                                        >
                                            (School Module Configuration)
                                        </Typography>
                                    </Box>

                                    <Typography
                                        variant="subtitle2"
                                        color="white"
                                        sx={{ opacity: 0.9, mt: 0.5 }}
                                    >
                                        School Registration: {schoolRegNumber} • Available Modules: {statusCounts.available}
                                    </Typography>
                                </Box>
                            </Stack>
                        </Grid>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <Stack direction="row" spacing={2} justifyContent="flex-end">
                                {/* <Button
                                    variant="contained"
                                    startIcon={<GetAppIcon />}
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
                                    }}
                                >
                                    Module Report
                                </Button> */}
                            </Stack>
                        </Grid>
                    </Grid>
                </Box>
            </StyledAppBar>

            {/* Progress Card matching your style */}
            {/* <StyledCard sx={{ mt: 2, mb: 0 }}>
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
                                        Module Access Progress
                                    </Typography>

                                    <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                                        <Typography variant="body2" color="text.secondary" fontWeight="medium">
                                            {statusCounts.available} of {statusCounts.available + statusCounts.pending + statusCounts.notRequested} modules active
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
            </StyledCard> */}

            {/* Module Content */}
            <StyledPaper elevation={0}>
                <Grid container spacing={3}>
                    {/* Module Categories */}
                    {categories.map((category) => {
                        const categoryModules = modules[category.categoryCode] || [];
                        const config = getCategoryConfig(category.categoryCode);
                        const hasFreeModules = categoryModules.some(m => !m.module.isPaid);
                        const availableCount = categoryModules.filter(m => m.accessStatus === "AVAILABLE").length;

                        return (
                            <Grid size={{ xs: 12 }} key={category.categoryCode}>
                                {/* <StyledAccordion> */}
                                <StyledAccordion
                                    expanded={expandedAccordion === category.categoryCode}
                                    onChange={(event, isExpanded) =>
                                        setExpandedAccordion(isExpanded ? category.categoryCode : null)
                                    }
                                >
                                    <StyledAccordionSummary
                                        expandIcon={<ExpandMore />}
                                        bgcolor={config.color}
                                        sx={{ background: config.gradient }}
                                    >
                                        <Box display="flex" alignItems="center" width="100%">
                                            <IconWrapper>
                                                {config.icon}
                                            </IconWrapper>
                                            <Box flex={1}>
                                                <Typography variant="h6" fontWeight="600" sx={{ fontSize: '1.1rem', color: '#2d3748' }}>
                                                    {config.title}
                                                </Typography>
                                                <Typography variant="body2" sx={{ opacity: 0.8, fontSize: '0.875rem', color: '#4a5568' }}>
                                                    {config.description}
                                                </Typography>
                                            </Box>
                                            <Box display="flex" alignItems="center" gap={2}>
                                                <Badge
                                                    badgeContent={availableCount}
                                                    color="success"
                                                    sx={{
                                                        '& .MuiBadge-badge': {
                                                            backgroundColor: '#22c55e',
                                                            color: 'white',
                                                            fontWeight: 600,
                                                        }
                                                    }}
                                                >
                                                    <CheckCircle sx={{ color: '#22c55e' }} />
                                                </Badge>
                                                <Chip
                                                    label={`${categoryModules.length} Modules`}
                                                    size="small"
                                                    sx={{
                                                        backgroundColor: 'rgba(255,255,255,0.6)',
                                                        color: '#4a5568',
                                                        fontWeight: '500',
                                                        border: '1px solid rgba(255,255,255,0.4)',
                                                    }}
                                                />
                                            </Box>
                                        </Box>
                                    </StyledAccordionSummary>

                                    <AccordionDetails sx={{ p: 4, backgroundColor: '#f8fafc' }}>
                                        <Grid container spacing={3}>
                                            {categoryModules.map((moduleInfo, index) => (
                                                <Grid size={{ xs: 12, md: 6, lg: 4 }} key={moduleInfo.module.moduleCode}>
                                                    <ModernCard
                                                        elevation={0}
                                                        available={moduleInfo.hasAccess}
                                                        isPaid={moduleInfo.module.isPaid}
                                                    >
                                                        <CardContent sx={{ p: 3 }}>

                                                            {/* Module Header */}
                                                            <Box display="flex" alignItems="center" gap={2} mb={3}>
                                                                <Box
                                                                    sx={{
                                                                        width: 40,
                                                                        height: 40,
                                                                        borderRadius: '10px',
                                                                        background: moduleInfo.hasAccess
                                                                            ? 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)'
                                                                            : moduleInfo.module.isPaid
                                                                                ? 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'
                                                                                : 'linear-gradient(135deg, #94a3b8 0%, #64748b 100%)',
                                                                        display: 'flex',
                                                                        alignItems: 'center',
                                                                        justifyContent: 'center',
                                                                        color: 'white',
                                                                    }}
                                                                >
                                                                    {moduleInfo.hasAccess ? (
                                                                        <LockOpen sx={{ fontSize: 20 }} />
                                                                    ) : (
                                                                        <Lock sx={{ fontSize: 20 }} />
                                                                    )}
                                                                </Box>
                                                                <Box flex={1}>
                                                                    <Typography variant="h6" fontWeight="600" color="#2d3748" sx={{ fontSize: '1rem' }}>
                                                                        {moduleInfo.module.moduleName}
                                                                    </Typography>
                                                                    <Box display="flex" alignItems="center" gap={1} mt={0.5}>
                                                                        <StatusBadge
                                                                            status={moduleInfo.accessStatus}
                                                                            label={moduleInfo.accessStatus}
                                                                            size="small"
                                                                        />
                                                                        {moduleInfo.module.isPaid && (
                                                                            <Chip
                                                                                label="Premium"
                                                                                size="small"
                                                                                sx={{
                                                                                    bgcolor: '#fef3c7',
                                                                                    color: '#d97706',
                                                                                    fontSize: '0.7rem',
                                                                                    height: '20px',
                                                                                    fontWeight: 600,
                                                                                }}
                                                                            />
                                                                        )}
                                                                        {/* NEW: Admin Module Badge */}
                                                                        {(moduleInfo.module.categoryCode === "ADMIN_MODULES" ||
                                                                            moduleInfo.accessStatus === "MANDATORY") && (
                                                                                <Chip
                                                                                    icon={<AdminPanelSettings sx={{ fontSize: '0.8rem' }} />}
                                                                                    label="Required"
                                                                                    size="small"
                                                                                    sx={{
                                                                                        bgcolor: '#dbeafe',
                                                                                        color: '#1e40af',
                                                                                        fontSize: '0.7rem',
                                                                                        height: '20px',
                                                                                        fontWeight: 600,
                                                                                    }}
                                                                                />
                                                                            )}
                                                                    </Box>
                                                                </Box>
                                                            </Box>

                                                            {/* Module Description */}
                                                            <Typography
                                                                variant="body2"
                                                                color="#64748b"
                                                                sx={{ mb: 3, lineHeight: 1.6, fontSize: '0.875rem' }}
                                                            >
                                                                {moduleInfo.module.description}
                                                            </Typography>

                                                            {/* ✅ NEW: Action Buttons with Checkbox for Free Modules */}
                                                            <Box sx={{ mt: 'auto' }}>

                                                                {/* FREE MODULE - Checkbox Selection */}
                                                                {/* {!moduleInfo.module.isPaid && (
                                                                    <FormControlLabel
                                                                        control={
                                                                            <Checkbox
                                                                                checked={selectedFreeModules.includes(moduleInfo.module.moduleCode)}
                                                                                onChange={() => handleFreeModuleToggle(moduleInfo.module.moduleCode)}
                                                                                sx={{
                                                                                    color: '#d43a82',
                                                                                    '&.Mui-checked': {
                                                                                        color: '#22c55e',
                                                                                    },
                                                                                }}
                                                                            />
                                                                        }
                                                                        label={
                                                                            <Typography variant="body2" fontWeight="600" color="#2d3748">
                                                                                {selectedFreeModules.includes(moduleInfo.module.moduleCode)
                                                                                    ? "Selected (Free Module)"
                                                                                    : "Select to Enable (Free Module)"}
                                                                            </Typography>
                                                                        }
                                                                    />
                                                                )} */}

                                                                {/* FREE MODULE - Checkbox Selection */}
                                                                {!moduleInfo.module.isPaid && (
                                                                    <FormControlLabel
                                                                        control={
                                                                            <Checkbox
                                                                                checked={
                                                                                    selectedFreeModules.includes(moduleInfo.module.moduleCode) ||
                                                                                    moduleInfo.module.categoryCode === "ADMIN_MODULES" ||
                                                                                    moduleInfo.accessStatus === "MANDATORY"
                                                                                }
                                                                                onChange={() => handleFreeModuleToggle(moduleInfo.module.moduleCode)}
                                                                                disabled={
                                                                                    moduleInfo.module.categoryCode === "ADMIN_MODULES" ||
                                                                                    moduleInfo.accessStatus === "MANDATORY"
                                                                                }
                                                                                sx={{
                                                                                    color: '#d43a82',
                                                                                    '&.Mui-checked': {
                                                                                        color: '#22c55e',
                                                                                    },
                                                                                    '&.Mui-disabled': {
                                                                                        color: '#1e40af !important',
                                                                                        opacity: 0.8,
                                                                                    },
                                                                                }}
                                                                            />
                                                                        }
                                                                        label={
                                                                            <Typography
                                                                                variant="body2"
                                                                                fontWeight="600"
                                                                                color={
                                                                                    moduleInfo.module.categoryCode === "ADMIN_MODULES" ||
                                                                                        moduleInfo.accessStatus === "MANDATORY"
                                                                                        ? "#1e40af"
                                                                                        : "#2d3748"
                                                                                }
                                                                            >
                                                                                {(moduleInfo.module.categoryCode === "ADMIN_MODULES" ||
                                                                                    moduleInfo.accessStatus === "MANDATORY")
                                                                                    ? " Required Admin Module"
                                                                                    : selectedFreeModules.includes(moduleInfo.module.moduleCode)
                                                                                        ? "Selected (Free Module)"
                                                                                        : "Select to Enable (Free Module)"}
                                                                            </Typography>
                                                                        }
                                                                    />
                                                                )}

                                                                {/* PAID MODULE - Request Access Button */}
                                                                {moduleInfo.module.isPaid &&
                                                                    moduleInfo.accessStatus === "NOT_REQUESTED" && (
                                                                        <GradientButton
                                                                            fullWidth
                                                                            size="small"
                                                                            onClick={() => {
                                                                                setSelectedModule(moduleInfo.module);
                                                                                setRequestDialog(true);
                                                                            }}
                                                                            startIcon={<AdminPanelSettings />}
                                                                            sx={{ marginTop: 0 }}
                                                                        >
                                                                            Request Premium Access
                                                                        </GradientButton>
                                                                    )}

                                                                {/* PAID MODULE - Pending Status */}
                                                                {moduleInfo.accessStatus === "PENDING" && (
                                                                    <GradientHoverButton
                                                                        fullWidth
                                                                        size="small"
                                                                        disabled
                                                                        startIcon={<Pending />}
                                                                    >
                                                                        Approval Pending
                                                                    </GradientHoverButton>
                                                                )}

                                                                {/* PAID MODULE - Active Status */}
                                                                {moduleInfo.hasAccess && moduleInfo.module.isPaid && (
                                                                    <GradientButton
                                                                        fullWidth
                                                                        size="small"
                                                                        startIcon={<CheckCircle />}
                                                                        sx={{
                                                                            marginTop: 0,
                                                                            background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                                                                            '&:hover': {
                                                                                background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
                                                                            }
                                                                        }}
                                                                    >
                                                                        Premium Module Active
                                                                    </GradientButton>
                                                                )}
                                                            </Box>
                                                        </CardContent>
                                                    </ModernCard>
                                                </Grid>
                                            ))}
                                        </Grid>
                                        {/* ✅ NEW: Save Button for Free Modules */}
                                        {hasFreeModules && (
                                            <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
                                                <GradientButton
                                                    startIcon={savingFreeModules ? <CircularProgress size={16} color="inherit" /> : <Save />}
                                                    onClick={handleSaveFreeModules}
                                                    disabled={savingFreeModules}
                                                    sx={{
                                                        marginTop: 0,
                                                        px: 4,
                                                        py: 1.5
                                                    }}
                                                >
                                                    {savingFreeModules ? "Saving..." : "Save Free Module Selection"}
                                                </GradientButton>
                                            </Box>
                                        )}
                                    </AccordionDetails>
                                </StyledAccordion>
                            </Grid>
                        );
                    })}
                </Grid>
            </StyledPaper>

            {/* Request Access Dialog matching your style */}
            <Dialog
                open={requestDialog}
                onClose={() => setRequestDialog(false)}
                maxWidth="sm"
                fullWidth
                PaperProps={{
                    sx: {
                        borderRadius: "20px",
                        background: 'linear-gradient(145deg, #ffffff 0%, #f7fafc 100%)',
                    }
                }}
            >
                <DialogTitle sx={{ p: 3 }}>
                    <Box display="flex" alignItems="center" gap={2}>
                        <Box
                            sx={{
                                width: 48,
                                height: 48,
                                borderRadius: '12px',
                                background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'white',
                            }}
                        >
                            <AdminPanelSettings />
                        </Box>
                        <Box>
                            <Typography variant="h6" fontWeight={600} color="#2d3748">
                                Request Premium Module Access
                            </Typography>
                            <Typography variant="body2" color="#64748b">
                                Submit request for administrative approval
                            </Typography>
                        </Box>
                    </Box>
                </DialogTitle>

                <DialogContent sx={{ p: 3 }}>
                    {selectedModule && (
                        <Box>
                            <ModernCard elevation={0} sx={{ mb: 3 }}>
                                <CardContent sx={{ p: 3 }}>
                                    <Box display="flex" alignItems="center" gap={2} mb={2}>
                                        <Avatar
                                            sx={{
                                                bgcolor: '#fef3c7',
                                                color: '#d97706',
                                                width: 48,
                                                height: 48,
                                            }}
                                        >
                                            <Psychology />
                                        </Avatar>
                                        <Box>
                                            <Typography variant="h6" fontWeight={600} color="#2d3748">
                                                {selectedModule.moduleName}
                                            </Typography>
                                            <Chip
                                                label="Premium Module"
                                                size="small"
                                                sx={{
                                                    bgcolor: '#fef3c7',
                                                    color: '#d97706',
                                                    fontWeight: 600,
                                                }}
                                            />
                                        </Box>
                                    </Box>
                                    <Typography variant="body2" color="#64748b" sx={{ lineHeight: 1.6 }}>
                                        {selectedModule.description}
                                    </Typography>
                                </CardContent>
                            </ModernCard>

                            <Alert severity="info" sx={{ borderRadius: '12px' }}>
                                <Typography variant="body2">
                                    This premium module requires administrative approval. Your request will be reviewed
                                    by the system administrator and you'll be notified of the decision.
                                </Typography>
                            </Alert>
                        </Box>
                    )}
                </DialogContent>

                <DialogActions sx={{ p: 3, gap: 2 }}>
                    <GradientHoverButton
                        onClick={() => setRequestDialog(false)}
                    >
                        Cancel Request
                    </GradientHoverButton>
                    <GradientButton
                        onClick={handleRequestAccess}
                        disabled={requesting}
                        startIcon={requesting ? <CircularProgress size={16} color="inherit" /> : <AdminPanelSettings />}
                        sx={{ marginTop: 0 }}
                    >
                        {requesting ? "Submitting Request..." : "Submit Access Request"}
                    </GradientButton>
                </DialogActions>
            </Dialog>

            {/* Snackbar */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
            >
                <Alert
                    onClose={() => setSnackbar({ ...snackbar, open: false })}
                    severity={snackbar.severity}
                    sx={{ width: "100%" }}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Container>
    );
};

export default SchoolModuleManagement;
