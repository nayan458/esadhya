// src/modules/assessments/basic-mr/components/BasicMRDashboard.js
import React from 'react';
import {
    Grid,
    Card,
    CardContent,
    Typography,
    Box,
    Button,
    Avatar,
    Chip,
    LinearProgress,
    Alert,
    Container,
    Fade,
    Grow,
    AppBar,
    Stack,
} from '@mui/material';
import { styled, alpha } from '@mui/material/styles';
import {
    Assignment as AssignmentIcon,
    TrendingUp as TrendingUpIcon,
    School as SchoolIcon,
    Psychology as PsychologyIcon,
    Assessment as AssessmentDataIcon,
    Timeline as TimelineIcon,
    Star as StarIcon,
} from '@mui/icons-material';
import { useUser } from '../../../../contexts/UserContext';
import { useBasicMR } from '../contexts/BasicMRContext';
import { assessmentDomains, behaviouralDomains, assessmentTypes } from '../data/assessmentData';
import {
    NavigateNext,
    NavigateBefore,
    Save,
    CheckCircle,
    RecordVoiceOver as SpeechIcon
} from '@mui/icons-material';
import {
    GetApp as GetAppIcon,
} from "@mui/icons-material";
// import SchoolIcon from '@mui/icons-material/School';

const StyledAppBar = styled(AppBar)(({ theme }) => ({
    background: 'linear-gradient(135deg, #f37a3f, #c14f8a)',
    boxShadow: '0 8px 24px rgba(212, 100, 154, 0.25)',
    backdropFilter: 'blur(6px)',
    borderRadius: '0 0 20px 20px',
}));

// Professional styled components with better popout effects
const GradientButton = styled(Button)({
    background: "linear-gradient(135deg, #f06d24, #d43a82)",
    color: "#fff",
    fontWeight: "bold",
    textTransform: "none",
    padding: "10px 20px",
    fontSize: "14px",
    borderRadius: 25,
    marginTop: "5px",
    boxShadow: "0 4px 15px rgba(240, 109, 36, 0.3)",
    transition: "all 0.3s ease",
    "&:hover": {
        background: "linear-gradient(135deg, #e55b1d, #c13576)",
        transform: 'translateY(-3px)',
        boxShadow: '0 8px 30px rgba(240, 109, 36, 0.4)',
    },
    "&:disabled": {
        background: "#ccc",
        color: "#999",
        transform: 'none',
        boxShadow: 'none',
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
    boxShadow: "0px 4px 15px rgba(0, 0, 0, 0.08)",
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
        transform: 'translateY(-3px)',
        boxShadow: "0px 8px 25px rgba(240, 109, 36, 0.3)",
        "&::before": {
            opacity: 1,
        },
    },

    "&:disabled": {
        borderColor: "#ccc",
        color: "#999",
        backgroundColor: "#f5f5f5",
        boxShadow: "none",
        transform: 'none',
        "&::before": {
            opacity: 0,
        },
        "&:hover": {
            color: "#999",
            borderColor: "#ccc",
            transform: 'none',
            "&::before": {
                opacity: 0,
            },
        },
    },
}));

const StyledContainer = styled(Container)(({ theme }) => ({
    minHeight: '100vh',
    backgroundColor: '#f8f9fa',
    position: 'relative',
    padding: theme.spacing(3),
}));

// Enhanced cards with better popout effects
const CleanCard = styled(Card)(({ theme }) => ({
    backgroundColor: '#fff',
    borderRadius: '25px',
    border: 'none',
    boxShadow: '0 8px 40px rgba(0, 0, 0, 0.08)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
        transform: 'translateY(-8px) scale(1.02)',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
    },
}));

// Compact child card - no hover effect for better UX
const CompactChildCard = styled(Card)(({ theme }) => ({
    backgroundColor: '#fff',
    borderRadius: '25px',
    border: 'none',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
}));

// Enhanced stats cards with better shadows
const StatsCard = styled(Card)(({ theme }) => ({
    backgroundColor: '#fff',
    borderRadius: '25px',
    border: 'none',
    boxShadow: '0 8px 40px rgba(0, 0, 0, 0.08)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    height: '100%',
    '&:hover': {
        transform: 'translateY(-10px) scale(1.05)',
        boxShadow: '0 25px 70px rgba(0, 0, 0, 0.2)',
    },
}));

const StyledLinearProgress = styled(LinearProgress)(({ theme }) => ({
    borderRadius: '25px',
    height: '8px',
    backgroundColor: '#e9ecef',
    '& .MuiLinearProgress-bar': {
        background: 'linear-gradient(90deg, #f06d24 0%, #d43a82 100%)',
        borderRadius: '25px',
    },
}));

// Enhanced icon wrapper with stronger 3D effect
const IconWrapper = styled(Box)(({ bgcolor, isMain }) => ({
    background: isMain
        ? 'linear-gradient(135deg, #f06d24 0%, #d43a82 100%)'
        : bgcolor || '#6c757d',
    width: '56px',
    height: '56px',
    borderRadius: '18px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    fontSize: '1.4rem',
    boxShadow: isMain
        ? '0 12px 35px rgba(240, 109, 36, 0.4), 0 4px 15px rgba(240, 109, 36, 0.2)'
        : '0 8px 25px rgba(0, 0, 0, 0.15), 0 3px 10px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    position: 'relative',
    '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        borderRadius: '18px',
        background: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.05) 100%)',
        pointerEvents: 'none',
    },
    '&:hover': {
        transform: 'translateY(-3px) scale(1.1)',
        boxShadow: isMain
            ? '0 20px 50px rgba(240, 109, 36, 0.5), 0 8px 20px rgba(240, 109, 36, 0.3)'
            : '0 15px 40px rgba(0, 0, 0, 0.25), 0 6px 15px rgba(0, 0, 0, 0.15)',
    },
}));

// Beautiful outline chips
const OutlineChip = styled(Chip)(({ chipcolor }) => ({
    border: `2px solid ${chipcolor}`,
    color: chipcolor,
    backgroundColor: 'transparent',
    borderRadius: '20px',
    fontWeight: '600',
    padding: '2px 6px',
    fontSize: '0.75rem',
    height: '28px',
    transition: 'all 0.3s ease',
    '&:hover': {
        backgroundColor: chipcolor,
        color: 'white',
        transform: 'translateY(-2px)',
        boxShadow: `0 8px 20px ${chipcolor}40`,
    },
}));

const BasicMRDashboard = ({ onStartAssessment, onViewReports }) => {
    const { selectedUser } = useUser();
    const { state } = useBasicMR();

    // Helper functions (same as before)
    const getAssessmentProgress = (childId) => {
        const childAssessments = state.assessments[childId] || {};
        let totalCompleted = 0;
        let totalPossible = 0;

        assessmentTypes.forEach(({ key }) => {
            const assessmentData = childAssessments[key] || {};

            Object.keys(assessmentDomains).forEach(domainKey => {
                const domain = assessmentDomains[domainKey];
                const items = domain.subcategories
                    ? Object.values(domain.subcategories).flatMap(sub => sub.items)
                    : domain.items;

                const domainData = assessmentData[domainKey] || {};
                totalCompleted += Object.keys(domainData).length;
                totalPossible += items.length;
            });

            Object.keys(behaviouralDomains).forEach(domainKey => {
                const domain = behaviouralDomains[domainKey];
                const domainData = assessmentData[`partB_${domainKey}`] || {};
                totalCompleted += Object.keys(domainData).length;
                totalPossible += domain.items.length;
            });
        });

        return { completed: totalCompleted, total: totalPossible };
    };

    const getLatestAssessmentType = (childId) => {
        const childAssessments = state.assessments[childId] || {};
        for (let i = assessmentTypes.length - 1; i >= 0; i--) {
            const { key } = assessmentTypes[i];
            if (childAssessments[key] && Object.keys(childAssessments[key]).length > 0) {
                return assessmentTypes[i];
            }
        }
        return null;
    };

    const calculateAge = (dateOfBirth) => {
        const birthDate = new Date(dateOfBirth);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age;
    };

    const getChildPictureUrl = (childData) => {
        if (!childData || !childData.childPicture) {
            return null;
        }

        try {
            let base64Data = null;
            let contentType = childData.pictureContentType || 'image/jpeg';

            if (childData.childPicture.$binary && childData.childPicture.$binary.base64) {
                base64Data = childData.childPicture.$binary.base64;
            } else if (typeof childData.childPicture === 'string') {
                base64Data = childData.childPicture;
            } else if (childData.childPicture.base64) {
                base64Data = childData.childPicture.base64;
            }

            return base64Data ? `data:${contentType};base64,${base64Data}` : null;
        } catch (error) {
            console.warn('Error processing child picture:', error);
            return null;
        }
    };

    if (!selectedUser) {
        return (
            <StyledContainer maxWidth="lg">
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
                                        <SpeechIcon />
                                    </Avatar>

                                    <Box>
                                        <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
                                            <Typography variant="h4" color="white" sx={{ fontWeight: 600 }}>
                                                BASIC - MR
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
                                                (Basic Intellectual Disability Assessment)
                                            </Typography>
                                        </Box>

                                        <Typography
                                            variant="subtitle2"
                                            color="white"
                                            sx={{ opacity: 0.9, mt: 0.5 }}
                                        >
                                            {selectedUser.fullname} • Reg No.: {selectedUser.registrationNo}
                                        </Typography>
                                    </Box>
                                </Stack>
                            </Grid>
                        </Grid>
                    </Box>
                </StyledAppBar>

                <Fade in={true} timeout={800}>
                    <CleanCard>
                        <CardContent sx={{ textAlign: 'center', p: 4 }}>
                            <StarIcon sx={{ fontSize: 60, color: '#6c757d', mb: 2 }} />
                            <Typography variant="h5" gutterBottom sx={{ color: '#495057', fontWeight: 'bold' }}>
                                Welcome to BASIC-MR Assessment
                            </Typography>
                            <Typography variant="body1" color="textSecondary" paragraph>
                                Please select a child from the child selection to begin the comprehensive
                                BASIC-MR assessment journey.
                            </Typography>
                        </CardContent>
                    </CleanCard>
                </Fade>
            </StyledContainer>
        );
    }

    const stats = (() => {
        const progress = getAssessmentProgress(selectedUser._id);
        const latestAssessment = getLatestAssessmentType(selectedUser._id);

        return [
            {
                title: 'Assessment Progress',
                value: `${progress.completed}/${progress.total}`,
                percentage: progress.total > 0 ? (progress.completed / progress.total) * 100 : 0,
                icon: <AssessmentDataIcon />,
                color: '#495057',
                isMain: true,
            },
            {
                title: 'Latest Assessment',
                value: latestAssessment ? latestAssessment.label.replace(' Assessment', '') : 'None',
                icon: <TimelineIcon />,
                color: '#28a745',
                isMain: false,
            },
            {
                title: 'Functional Domains',
                value: `${Object.keys(assessmentDomains).length} domains`,
                icon: <SchoolIcon />,
                color: '#17a2b8',
                isMain: false,
            },
            {
                title: 'Behavioral Domains',
                value: `${Object.keys(behaviouralDomains).length} domains`,
                icon: <PsychologyIcon />,
                color: '#6f42c1',
                isMain: false,
            },
        ];
    })();

    const progress = getAssessmentProgress(selectedUser._id);
    const overallProgress = progress.total > 0 ? (progress.completed / progress.total) * 100 : 0;
    const childPictureUrl = getChildPictureUrl(selectedUser);

    return (
        <Container
            maxWidth={false}
            disableGutters
            sx={{ width: '100%', py: 0 }}
        >
            {/* Header */}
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
                                    <SchoolIcon />
                                </Avatar>

                                <Box>
                                    <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
                                        <Typography variant="h4" color="white" sx={{ fontWeight: 600 }}>
                                            BASIC - MR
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
                                            (Basic Intellectual Disability Assessment)
                                        </Typography>
                                    </Box>

                                    <Typography
                                        variant="subtitle2"
                                        color="white"
                                        sx={{ opacity: 0.9, mt: 0.5 }}
                                    >
                                        {selectedUser.fullname} • Reg No.: {selectedUser.registrationNo}
                                    </Typography>
                                </Box>
                            </Stack>
                        </Grid>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <Stack direction="row" spacing={2} justifyContent="flex-end">
                                <Button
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
                                    Generate Report
                                </Button>
                            </Stack>
                        </Grid>
                    </Grid>
                </Box>
            </StyledAppBar>

            {/* Compact Child Information Card */}
            <Grow in={true} timeout={1000}>
                <CompactChildCard sx={{ mb: 2, mt: 2 }}>
                    <CardContent sx={{ p: 3 }}>
                        {/* Top Section: Image + Name + Chips */}
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                            <Avatar
                                sx={{
                                    width: 60,
                                    height: 60,
                                    background: 'linear-gradient(135deg, #f06d24 0%, #d43a82 100%)',
                                    fontSize: '1.5rem',
                                    fontWeight: 'bold',
                                    boxShadow: '0 4px 15px rgba(240, 109, 36, 0.25)',
                                    flexShrink: 0,
                                }}
                            >
                                {childPictureUrl ? (
                                    <img
                                        src={childPictureUrl}
                                        alt={selectedUser.fullname}
                                        style={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover',
                                            borderRadius: '50%'
                                        }}
                                        onError={(e) => {
                                            e.target.style.display = 'none';
                                            e.target.parentElement.textContent = selectedUser.fullname.charAt(0).toUpperCase();
                                        }}
                                    />
                                ) : (
                                    selectedUser.fullname.charAt(0).toUpperCase()
                                )}
                            </Avatar>

                            <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                                <Typography
                                    variant="h5"
                                    sx={{
                                        color: '#495057',
                                        fontWeight: 'bold',
                                        mb: 1,
                                        whiteSpace: 'nowrap',
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis',
                                    }}
                                >
                                    {selectedUser.fullname}
                                </Typography>
                                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                    <OutlineChip
                                        label={`Age: ${calculateAge(selectedUser.dateOfBirth)} years`}
                                        chipcolor="#29b6f6"
                                    />
                                    <OutlineChip
                                        label={`Gender: ${selectedUser.gender}`}
                                        chipcolor="#66bb6a"
                                    />
                                    <OutlineChip
                                        label={`Class: ${selectedUser.class_s}`}
                                        chipcolor="#ab47bc"
                                    />
                                </Box>
                            </Box>
                        </Box>

                        {/* Registration Information */}
                        <Typography
                            variant="body2"
                            color="textSecondary"
                            sx={{ mb: 2, fontSize: '0.85rem' }}
                        >
                            Registration No: {selectedUser.registrationNo} | Academic Year: {selectedUser.academicYear}
                        </Typography>

                        {/* Full Width Progress Bar */}
                        <Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                                <Typography variant="body2" fontWeight="bold" color="#495057">
                                    Overall Progress:
                                </Typography>
                                <Typography
                                    variant="body1"
                                    fontWeight="bold"
                                    sx={{ color: '#f06d24' }}
                                >
                                    {overallProgress.toFixed(1)}%
                                </Typography>
                            </Box>
                            <StyledLinearProgress
                                variant="determinate"
                                value={overallProgress}
                            />
                        </Box>
                    </CardContent>
                </CompactChildCard>
            </Grow>

            {/* Statistics Cards with enhanced popout */}
            <Grid container spacing={2} sx={{ mb: 2 }}>
                {stats.map((stat, index) => (
                    <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                        <Grow in={true} timeout={1200 + index * 200}>
                            <StatsCard>
                                <CardContent sx={{ p: 3 }}>
                                    <Box display="flex" alignItems="center" justifyContent="space-between">
                                        <Box sx={{ flexGrow: 1 }}>
                                            <Typography
                                                color="textSecondary"
                                                gutterBottom
                                                variant="body2"
                                                fontWeight="600"
                                            >
                                                {stat.title}
                                            </Typography>
                                            <Typography variant="h5" component="div" fontWeight="bold" sx={{ mb: 1, color: '#495057' }}>
                                                {stat.value}
                                            </Typography>
                                            {stat.percentage !== undefined && (
                                                <Box sx={{ mt: 2 }}>
                                                    <StyledLinearProgress
                                                        variant="determinate"
                                                        value={stat.percentage}
                                                    />
                                                </Box>
                                            )}
                                        </Box>
                                        <IconWrapper bgcolor={stat.color} isMain={stat.isMain}>
                                            {stat.icon}
                                        </IconWrapper>
                                    </Box>
                                </CardContent>
                            </StatsCard>
                        </Grow>
                    </Grid>
                ))}
            </Grid>

            {/* Main Content Grid */}
            <Grid container spacing={2}>
                {/* Assessment Progress */}
                <Grid size={{ xs: 12, lg: 8 }}>
                    <Grow in={true} timeout={1600}>
                        <CleanCard>
                            <CardContent sx={{ p: 4 }}>
                                <Typography
                                    variant="h5"
                                    gutterBottom
                                    fontWeight="bold"
                                    sx={{ color: '#495057', mb: 3 }}
                                >
                                    Assessment Progress by Type
                                </Typography>
                                {assessmentTypes.map(({ key, label }, index) => {
                                    const childAssessments = state.assessments[selectedUser._id] || {};
                                    const assessmentData = childAssessments[key] || {};

                                    let completed = 0;
                                    let total = 0;

                                    Object.keys(assessmentDomains).forEach(domainKey => {
                                        const domain = assessmentDomains[domainKey];
                                        const items = domain.subcategories
                                            ? Object.values(domain.subcategories).flatMap(sub => sub.items)
                                            : domain.items;

                                        const domainData = assessmentData[domainKey] || {};
                                        completed += Object.keys(domainData).length;
                                        total += items.length;
                                    });

                                    Object.keys(behaviouralDomains).forEach(domainKey => {
                                        const domain = behaviouralDomains[domainKey];
                                        const domainData = assessmentData[`partB_${domainKey}`] || {};
                                        completed += Object.keys(domainData).length;
                                        total += domain.items.length;
                                    });

                                    const percentage = total > 0 ? (completed / total) * 100 : 0;

                                    return (
                                        <Fade in={true} timeout={2000 + index * 200} key={key}>
                                            <Box sx={{ mb: 3 }}>
                                                <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                                                    <Typography variant="body1" fontWeight="bold" color="#495057">
                                                        {label}
                                                    </Typography>
                                                    <Chip
                                                        label={`${completed}/${total}`}
                                                        size="small"
                                                        sx={{
                                                            backgroundColor: percentage === 100
                                                                ? '#28a745'
                                                                : percentage > 0
                                                                    ? '#f06d24'
                                                                    : '#6c757d',
                                                            color: 'white',
                                                            fontWeight: 'bold',
                                                            borderRadius: '25px',
                                                        }}
                                                    />
                                                </Box>
                                                <StyledLinearProgress
                                                    variant="determinate"
                                                    value={percentage}
                                                />
                                                <Typography
                                                    variant="body2"
                                                    color="textSecondary"
                                                    sx={{ mt: 1, fontWeight: 500 }}
                                                >
                                                    {percentage.toFixed(1)}% completed
                                                </Typography>
                                            </Box>
                                        </Fade>
                                    );
                                })}
                            </CardContent>
                        </CleanCard>
                    </Grow>
                </Grid>

                {/* Quick Actions */}
                <Grid size={{ xs: 12, lg: 4 }}>
                    <Grow in={true} timeout={1800}>
                        <CleanCard>
                            <CardContent sx={{ p: 4 }}>
                                <Typography
                                    variant="h5"
                                    gutterBottom
                                    fontWeight="bold"
                                    sx={{ color: '#495057', mb: 3 }}
                                >
                                    Quick Actions
                                </Typography>
                                <Box display="flex" flexDirection="column" gap={2}>
                                    <GradientButton
                                        startIcon={<AssignmentIcon />}
                                        onClick={onStartAssessment}
                                        fullWidth
                                        size="large"
                                    >
                                        Start Assessment
                                    </GradientButton>
                                    <GradientHoverButton
                                        startIcon={<TrendingUpIcon />}
                                        onClick={onViewReports}
                                        fullWidth
                                        size="large"
                                        disabled={progress.completed === 0}
                                    >
                                        View Reports
                                    </GradientHoverButton>
                                </Box>

                                <Box sx={{ mt: 4 }}>
                                    <Typography
                                        variant="h6"
                                        fontWeight="bold"
                                        sx={{ color: '#495057', mb: 2 }}
                                    >
                                        Assessment Guide
                                    </Typography>

                                    <Box sx={{
                                        backgroundColor: '#f8f9fa',
                                        borderRadius: '15px',
                                        p: 2,
                                        mb: 2,
                                        border: '1px solid #e9ecef',
                                        transition: 'all 0.3s ease',
                                        '&:hover': {
                                            boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
                                            transform: 'translateY(-2px)',
                                        },
                                    }}>
                                        <Typography variant="subtitle2" fontWeight="bold" sx={{ color: '#495057' }} gutterBottom>
                                            Part A - Functional Assessment
                                        </Typography>
                                        <Typography variant="body2" color="textSecondary" sx={{ fontSize: '0.8rem', lineHeight: 1.4 }}>
                                            <strong>5</strong> - Independent | <strong>4</strong> - Minimal cues | <strong>3</strong> - Verbal help<br />
                                            <strong>2</strong> - Physical help | <strong>1</strong> - Dependent | <strong>0</strong> - Not applicable
                                        </Typography>
                                    </Box>

                                    <Box sx={{
                                        backgroundColor: '#f8f9fa',
                                        borderRadius: '15px',
                                        p: 2,
                                        border: '1px solid #e9ecef',
                                        transition: 'all 0.3s ease',
                                        '&:hover': {
                                            boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
                                            transform: 'translateY(-2px)',
                                        },
                                    }}>
                                        <Typography variant="subtitle2" fontWeight="bold" sx={{ color: '#495057' }} gutterBottom>
                                            Part B - Behavioral Assessment
                                        </Typography>
                                        <Typography variant="body2" color="textSecondary" sx={{ fontSize: '0.8rem', lineHeight: 1.4 }}>
                                            <strong>0</strong> - Never occurs | <strong>1</strong> - Sometimes | <strong>2</strong> - Frequently
                                        </Typography>
                                    </Box>
                                </Box>
                            </CardContent>
                        </CleanCard>
                    </Grow>
                </Grid>
            </Grid>
        </Container>
    );
};

export default BasicMRDashboard;
