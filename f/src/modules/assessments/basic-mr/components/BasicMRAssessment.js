// src/modules/assessments/basic-mr/components/BasicMRAssessment.js
import React, { useState } from 'react';
import {
    Box,
    Typography,
    Paper,
    Tabs,
    Tab,
    Grid,
    Alert,
    Button,
    Container,
    Fade,
    Grow,
    AppBar,
    Stack,
    Avatar,
    CardContent,
    LinearProgress,
    Chip,
    useMediaQuery,
    useTheme,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
    School as SchoolIcon,
    ArrowBack as ArrowBackIcon,
    Psychology,
    School,
    RecordVoiceOver as SpeechIcon,
    TrendingUp as TrendingUpIcon,
    Star as StarIcon,
} from '@mui/icons-material';
import { useUser } from '../../../../contexts/UserContext';
import { useBasicMR } from '../contexts/BasicMRContext';
import AssessmentPartA from './AssessmentPartA';
import AssessmentPartB from './AssessmentPartB';
import { assessmentTypes, assessmentDomains, behaviouralDomains } from '../data/assessmentData';

// Styled Components
const StyledAppBar = styled(AppBar)(({ theme }) => ({
    background: 'linear-gradient(135deg, #f37a3f, #c14f8a)',
    boxShadow: '0 8px 24px rgba(212, 100, 154, 0.25)',
    backdropFilter: 'blur(6px)',
    borderRadius: '0 0 20px 20px',
}));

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

// Modern Card with better design
const ModernCard = styled(Paper)(({ theme }) => ({
    backgroundColor: '#ffffff',
    borderRadius: '20px',
    border: 'none',
    boxShadow: '0 4px 24px rgba(0, 0, 0, 0.06)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    overflow: 'hidden',
}));

// Clean white cards like dashboard
const CleanCard = styled(Paper)(({ theme }) => ({
    backgroundColor: '#fff',
    borderRadius: '25px',
    border: 'none',
    boxShadow: '0 8px 40px rgba(0, 0, 0, 0.08)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
}));

const StyledTabs = styled(Tabs)(({ theme }) => ({
    justifyContent: "center",
    '& .MuiTabs-indicator': {
        background: 'linear-gradient(90deg, #f06d24 0%, #d43a82 100%)',
        height: '4px',
        borderRadius: '25px',
    },
    '& .MuiTab-root': {
        textTransform: 'none',
        fontWeight: 'bold',
        fontSize: '1rem',
        minHeight: '64px',
        color: 'rgba(0, 0, 0, 0.6)',
        '&.Mui-selected': {
            background: 'linear-gradient(135deg, #f06d24 0%, #d43a82 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontWeight: 'bold',
        },
    },
}));

// Modern chips with filled backgrounds
const ModernChip = styled(Chip)(({ theme, chipcolor }) => ({
    backgroundColor: chipcolor ? `${chipcolor}20` : 'rgba(240, 109, 36, 0.12)',
    color: chipcolor || '#f06d24',
    border: 'none',
    borderRadius: '12px',
    fontWeight: '600',
    fontSize: '0.75rem',
    height: '28px',
    padding: '0 8px',
    transition: 'all 0.3s ease',
    '&:hover': {
        backgroundColor: chipcolor ? `${chipcolor}30` : 'rgba(240, 109, 36, 0.2)',
        transform: 'translateY(-1px)',
        boxShadow: `0 4px 12px ${chipcolor ? `${chipcolor}40` : 'rgba(240, 109, 36, 0.3)'}`,
    },
}));

function TabPanel({ children, value, index, ...other }) {
    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`assessment-tabpanel-${index}`}
            aria-labelledby={`assessment-tab-${index}`}
            {...other}
        >
            {value === index && (
                <Fade in={true} timeout={600}>
                    <Box sx={{ p: 4 }}>
                        {children}
                    </Box>
                </Fade>
            )}
        </div>
    );
}

const BasicMRAssessment = ({ onBack }) => {
    const { selectedUser } = useUser();
    const { state, dispatch } = useBasicMR();
    const [tabValue, setTabValue] = useState(0);

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    const handleTabChange = (event, newValue) => {
        setTabValue(newValue);
        dispatch({ type: 'SET_CURRENT_PART', payload: newValue === 0 ? 'A' : 'B' });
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

    const getAssessmentProgress = (childId) => {
        const childAssessments = state.assessments[childId] || {};
        let totalCompleted = 0;
        let totalPossible = 0;

        // Calculate for all assessment types combined
        assessmentTypes.forEach(({ key }) => {
            const assessmentData = childAssessments[key] || {};

            // Part A - Functional domains
            Object.keys(assessmentDomains).forEach(domainKey => {
                const domain = assessmentDomains[domainKey];
                const items = domain.subcategories
                    ? Object.values(domain.subcategories).flatMap(sub => sub.items)
                    : domain.items;

                const domainData = assessmentData[domainKey] || {};
                totalCompleted += Object.keys(domainData).length;
                totalPossible += items.length;
            });

            // Part B - Behavioral domains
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

    const getAssessmentProgressByType = (childId) => {
        const childAssessments = state.assessments[childId] || {};
        return assessmentTypes.map(({ key, label }) => {
            const assessmentData = childAssessments[key] || {};
            let completed = 0;
            let total = 0;

            // Part A domains
            Object.keys(assessmentDomains).forEach(domainKey => {
                const domain = assessmentDomains[domainKey];
                const items = domain.subcategories
                    ? Object.values(domain.subcategories).flatMap(sub => sub.items)
                    : domain.items;

                const domainData = assessmentData[domainKey] || {};
                completed += Object.keys(domainData).length;
                total += items.length;
            });

            // Part B domains
            Object.keys(behaviouralDomains).forEach(domainKey => {
                const domain = behaviouralDomains[domainKey];
                const domainData = assessmentData[`partB_${domainKey}`] || {};
                completed += Object.keys(domainData).length;
                total += domain.items.length;
            });

            return {
                key,
                label,
                completed,
                total,
                percentage: total > 0 ? (completed / total) * 100 : 0
            };
        });
    };

    if (!selectedUser) {
        return (
            <Container
                maxWidth={false}
                disableGutters
                sx={{ width: '100%', py: 0, backgroundColor: '#f8f9fa', minHeight: '100vh' }}
            >
                {/* Header */}
                <StyledAppBar position="static" elevation={0}>
                    <Box sx={{ p: 3 }}>
                        <Grid container spacing={2} alignItems="center">
                            <Grid size={{ xs: 12 }}>
                                <Stack direction="row" spacing={2} alignItems="center" justifyContent="center">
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

                                    <Box sx={{ textAlign: 'center' }}>
                                        <Typography variant="h4" color="white" sx={{ fontWeight: 600 }}>
                                            BASIC-MR Assessment
                                        </Typography>
                                        <Typography
                                            variant="subtitle2"
                                            color="white"
                                            sx={{ opacity: 0.9, mt: 0.5 }}
                                        >
                                            No Child Selected
                                        </Typography>
                                    </Box>
                                </Stack>
                            </Grid>
                        </Grid>
                    </Box>
                </StyledAppBar>

                <Box sx={{ p: 4 }}>
                    <Fade in={true} timeout={800}>
                        <CleanCard sx={{ textAlign: 'center' }}>
                            <Box sx={{ p: 4 }}>
                                <StarIcon sx={{ fontSize: 60, color: '#6c757d', mb: 2 }} />
                                <Typography variant="h5" gutterBottom sx={{ color: '#495057', fontWeight: 'bold' }}>
                                    Please Select a Child
                                </Typography>
                                <Typography variant="body1" color="textSecondary" paragraph>
                                    Please select a child from the child selection to begin assessment.
                                </Typography>
                                <GradientHoverButton onClick={onBack}>
                                    Go Back to Dashboard
                                </GradientHoverButton>
                            </Box>
                        </CleanCard>
                    </Fade>
                </Box>
            </Container>
        );
    }

    const progress = getAssessmentProgress(selectedUser._id);
    const overallProgress = progress.total > 0 ? (progress.completed / progress.total) * 100 : 0;
    const childPictureUrl = getChildPictureUrl(selectedUser);
    const latestAssessment = getLatestAssessmentType(selectedUser._id);
    const progressByType = getAssessmentProgressByType(selectedUser._id);

    return (
        <Container
            maxWidth={false}
            disableGutters
            sx={{ width: '100%', py: 0, backgroundColor: '#f8f9fa', minHeight: '100vh' }}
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
                                            Assessment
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
                                <GradientHoverButton
                                    startIcon={<ArrowBackIcon />}
                                    onClick={onBack}
                                    sx={{
                                        backgroundColor: 'rgba(255, 255, 255, 0.15)',
                                        borderColor: 'white',
                                        color: 'white',
                                        '&:hover': {
                                            backgroundColor: 'rgba(255, 255, 255, 0.25)',
                                            borderColor: 'transparent',
                                        },
                                        '&::before': {
                                            background: 'rgba(255, 255, 255, 0.2)',
                                        },
                                    }}
                                >
                                    Back to Dashboard
                                </GradientHoverButton>
                            </Stack>
                        </Grid>
                    </Grid>
                </Box>
            </StyledAppBar>

            <Box sx={{ p: 0 }}>
                {/* Modern Child Information Card */}
                <Grow in={true} timeout={1000}>
                    <ModernCard sx={{ mb: 3, mt: 2 }}>
                        <CardContent sx={{ p: 0 }}>
                            {/* Main Content Area */}
                            <Box sx={{ p: 3 }}>
                                <Grid container spacing={3} alignItems="center">
                                    {/* Child Info Section */}
                                    <Grid size={{ xs: 12, md: 8 }}>
                                        <Stack direction="row" spacing={2.5} alignItems="center">
                                            <Avatar
                                                sx={{
                                                    width: 64,
                                                    height: 64,
                                                    background: 'linear-gradient(135deg, #f06d24 0%, #d43a82 100%)',
                                                    fontSize: '1.5rem',
                                                    fontWeight: 'bold',
                                                    boxShadow: '0 8px 24px rgba(240, 109, 36, 0.3)',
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
                                                    variant="h4"
                                                    sx={{
                                                        color: '#1a202c',
                                                        fontWeight: 700,
                                                        mb: 1,
                                                        fontSize: '1.5rem',
                                                        lineHeight: 1.2,
                                                    }}
                                                >
                                                    {selectedUser.fullname}
                                                </Typography>

                                                <Stack direction="row" spacing={1} sx={{ mb: 1.5, flexWrap: 'wrap' }}>
                                                    <ModernChip
                                                        label={`${calculateAge(selectedUser.dateOfBirth)} years`}
                                                        chipcolor="#3b82f6"
                                                        size="small"
                                                    />
                                                    <ModernChip
                                                        label={selectedUser.gender}
                                                        chipcolor="#10b981"
                                                        size="small"
                                                    />
                                                    <ModernChip
                                                        label={`Class ${selectedUser.class_s}`}
                                                        chipcolor="#8b5cf6"
                                                        size="small"
                                                    />
                                                </Stack>

                                                <Typography
                                                    variant="body2"
                                                    sx={{
                                                        color: '#64748b',
                                                        fontSize: '0.875rem',
                                                        fontWeight: 500,
                                                    }}
                                                >
                                                    Registration: {selectedUser.registrationNo} • Academic Year: {selectedUser.academicYear}
                                                </Typography>
                                            </Box>
                                        </Stack>
                                    </Grid>

                                    {/* Latest Assessment Info */}
                                    <Grid size={{ xs: 12, md: 4 }}>
                                        <Box sx={{ textAlign: { xs: 'left', md: 'right' } }}>
                                            <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 500, fontSize: '0.8rem' }}>
                                                Latest Assessment
                                            </Typography>
                                            <Typography
                                                variant="h6"
                                                sx={{
                                                    color: '#1a202c',
                                                    fontWeight: 700,
                                                    fontSize: '1rem',
                                                    lineHeight: 1.2,
                                                }}
                                            >
                                                {latestAssessment ? latestAssessment.label : 'None Started'}
                                            </Typography>
                                            <ModernChip
                                                label={latestAssessment ? 'In Progress' : 'Not Started'}
                                                chipcolor={latestAssessment ? '#10b981' : '#64748b'}
                                                size="small"
                                                sx={{ mt: 1 }}
                                            />
                                        </Box>
                                    </Grid>
                                </Grid>
                            </Box>

                            {/* Bottom Section: Overall Assessment Progress */}
                            <Box sx={{
                                borderTop: '1px solid #f1f5f9',
                                p: 2.5,
                            }}>
                                <Stack direction="row" alignItems="center" spacing={2}>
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
                                        <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 500, fontSize: '0.8rem' }}>
                                            Overall Assessment Progress
                                        </Typography>
                                        <Typography
                                            variant="h6"
                                            sx={{
                                                color: '#1a202c',
                                                fontWeight: 700,
                                                fontSize: '1rem',
                                                lineHeight: 1.2,
                                            }}
                                        >
                                            All Assessment Types Combined
                                        </Typography>
                                    </Box>
                                    <Typography
                                        variant="h5"
                                        sx={{
                                            background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent',
                                            fontWeight: 700,
                                            fontSize: '1.25rem',
                                        }}
                                    >
                                        {overallProgress.toFixed(1)}%
                                    </Typography>
                                </Stack>

                                <Box sx={{ mt: 2 }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                                        <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 600, fontSize: '0.85rem' }}>
                                            Total Progress (All Quarters)
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            sx={{
                                                background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                                                WebkitBackgroundClip: 'text',
                                                WebkitTextFillColor: 'transparent',
                                                fontWeight: 700,
                                                fontSize: '0.85rem',
                                            }}
                                        >
                                            {progress.completed}/{progress.total} items
                                        </Typography>
                                    </Box>

                                    <LinearProgress
                                        variant="determinate"
                                        value={overallProgress}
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
                            </Box>
                        </CardContent>
                    </ModernCard>
                </Grow>

                {/* Assessment Progress by Type */}
                <Grow in={true} timeout={1200}>
                    <CleanCard sx={{ mb: 3 }}>
                        <Box sx={{ p: 3 }}>
                            <Typography
                                variant="h6"
                                gutterBottom
                                fontWeight="bold"
                                sx={{ color: '#495057', mb: 3 }}
                            >
                                Assessment Progress by Quarter
                            </Typography>
                            <Grid container spacing={2}>
                                {progressByType.map((assessmentProgress, index) => (
                                    <Grid size={{ xs: 6, md: 3 }} key={assessmentProgress.key}>
                                        <Fade in={true} timeout={1400 + index * 200}>
                                            <Box sx={{
                                                p: 2,
                                                textAlign: 'center',
                                                backgroundColor: '#ffffff',
                                                border: '1px solid #e2e8f0',
                                                borderRadius: '16px',
                                                transition: 'all 0.3s ease',
                                                '&:hover': {
                                                    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                                                    transform: 'translateY(-2px)',
                                                }
                                            }}>
                                                <Typography variant="body2" fontWeight={600} color="#475569" sx={{ mb: 1 }}>
                                                    {assessmentProgress.label}
                                                </Typography>
                                                <Typography variant="h5" sx={{
                                                    color: assessmentProgress.percentage === 100 ? '#4caf50' : '#f06d24',
                                                    fontWeight: 700,
                                                    fontSize: '1.2rem',
                                                    mb: 1
                                                }}>
                                                    {assessmentProgress.completed}/{assessmentProgress.total}
                                                </Typography>
                                                <LinearProgress
                                                    variant="determinate"
                                                    value={assessmentProgress.percentage}
                                                    sx={{
                                                        height: 6,
                                                        borderRadius: 3,
                                                        backgroundColor: 'rgba(0,0,0,0.06)',
                                                        '& .MuiLinearProgress-bar': {
                                                            background: assessmentProgress.percentage === 100
                                                                ? 'linear-gradient(90deg, #4caf50 0%, #8bc34a 100%)'
                                                                : 'linear-gradient(90deg, #f06d24 0%, #d43a82 100%)',
                                                            borderRadius: 3,
                                                        },
                                                    }}
                                                />
                                                <Typography
                                                    variant="caption"
                                                    color="textSecondary"
                                                    sx={{ mt: 1, fontWeight: 500, display: 'block' }}
                                                >
                                                    {assessmentProgress.percentage.toFixed(1)}% completed
                                                </Typography>
                                            </Box>
                                        </Fade>
                                    </Grid>
                                ))}
                            </Grid>
                        </Box>
                    </CleanCard>
                </Grow>

                {/* Assessment Tabs */}
                <Grow in={true} timeout={1400}>
                    <CleanCard>
                        <Box sx={{ borderBottom: 1, borderColor: 'rgba(0, 0, 0, 0.1)' }}>
                            <StyledTabs value={tabValue} onChange={handleTabChange}>
                                <Tab
                                    icon={<School />}
                                    iconPosition="start"
                                    label={isMobile ? "Part A - Functional" : "Part A - Functional Assessment"}
                                    id="assessment-tab-0"
                                    aria-controls="assessment-tabpanel-0"
                                />
                                <Tab
                                    icon={<Psychology />}
                                    iconPosition="start"
                                    label={isMobile ? "Part B - Behavioral" : "Part B - Behavioral Assessment"}
                                    id="assessment-tab-1"
                                    aria-controls="assessment-tabpanel-1"
                                />
                            </StyledTabs>
                        </Box>

                        <TabPanel value={tabValue} index={0}>
                            <AssessmentPartA />
                        </TabPanel>

                        <TabPanel value={tabValue} index={1}>
                            <AssessmentPartB />
                        </TabPanel>
                    </CleanCard>
                </Grow>
            </Box>
        </Container>
    );
};

export default BasicMRAssessment;
