// src/components/sections/MedicalHistorySection.jsx
import React from 'react';
import {
    Grid,
    TextField,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Box,
    Typography,
    Card,
    CardContent,
    Chip,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Divider
} from '@mui/material';
import {
    ExpandMore,
    ReportProblem,
    FamilyRestroom,
    ChildCare,
    Visibility,
    RestaurantMenu,
    PanTool,
    DirectionsRun,
    Hearing,
    RecordVoiceOver,
    MonitorHeart,
    Psychology
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';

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
    '& .MuiAccordionSummary-expandIconWrapper': {
        color: '#4a5568',
        '&.Mui-expanded': {
            transform: 'rotate(180deg)',
        }
    }
}));

const ModernCard = styled(Card)(({ theme }) => ({
    background: 'linear-gradient(145deg, #ffffff 0%, #f7fafc 100%)',
    border: '1px solid rgba(0,0,0,0.05)',
    borderRadius: '12px',
    transition: 'all 0.3s ease-in-out',
    '&:hover': {
        boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
        transform: 'translateY(-1px)',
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

const MedicalHistorySection = ({ formData, updateFormData }) => {
    
    const medicalHistoryData = formData.medicalHistory || {};

    const handleChange = (field, value) => {
        const updatedData = {
            ...medicalHistoryData,
            [field]: value
        };
        updateFormData('medicalHistory', updatedData);
    };

    const handleObservationChange = (category, field, value) => {
        const updatedData = {
            ...medicalHistoryData,
            observations: {
                ...medicalHistoryData.observations,
                [category]: {
                    ...medicalHistoryData.observations?.[category],
                    [field]: value
                }
            }
        };
        updateFormData('medicalHistory', updatedData);
    };

    const handleHigherFunctionChange = (category, field, value) => {
        const updatedData = {
            ...medicalHistoryData,
            higherFunctions: {
                ...medicalHistoryData.higherFunctions,
                [category]: {
                    ...medicalHistoryData.higherFunctions?.[category],
                    [field]: value
                }
            }
        };
        updateFormData('medicalHistory', updatedData);
    };

    const observationCategories = [
        {
            name: 'builtNourishment',
            title: 'Physical Build & Nutritional Status',
            icon: <RestaurantMenu sx={{ fontSize: 20 }} />,
            color: '#d1fae5',
            statusOptions: ['well-nourished', 'malnourished', 'underweight', 'overweight', 'appropriate for age', 'concerning']
        },
        {
            name: 'handDominance',
            title: 'Hand Dominance Pattern',
            icon: <PanTool sx={{ fontSize: 20 }} />,
            color: '#fce7f3',
            statusOptions: ['right hand dominant', 'left hand dominant', 'mixed dominance', 'not yet established', 'cross dominance']
        },
        {
            name: 'activityLevel',
            title: 'Activity Level Assessment',
            icon: <DirectionsRun sx={{ fontSize: 20 }} />,
            color: '#dbeafe',
            statusOptions: ['hyperactive', 'normal', 'hypoactive', 'variable', 'age appropriate', 'requires prompting']
        }
    ];

    const higherFunctionCategories = [
        {
            name: 'vision',
            title: 'Visual Function Assessment',
            icon: <Visibility sx={{ fontSize: 20 }} />,
            color: '#c7d2fe',
            statusOptions: ['normal', 'impaired', 'corrected with glasses', 'requires further evaluation', 'tracking difficulties', 'accommodation issues']
        },
        {
            name: 'hearing',
            title: 'Auditory Processing Evaluation',
            icon: <Hearing sx={{ fontSize: 20 }} />,
            color: '#fef3c7',
            statusOptions: ['normal', 'hearing loss', 'auditory processing disorder', 'requires hearing aid', 'selective hearing', 'hypersensitive']
        },
        {
            name: 'speech',
            title: 'Speech & Language Assessment',
            icon: <RecordVoiceOver sx={{ fontSize: 20 }} />,
            color: '#ede9fe',
            statusOptions: ['age appropriate', 'delayed', 'unclear articulation', 'limited vocabulary', 'non-verbal', 'requires speech therapy']
        }
    ];

    return (
        <Box sx={{ background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)', p: 3, borderRadius: 3 }}>
            <Grid container spacing={3}>
                {/* Chief Complaints */}
                <Grid size={{ xs: 12 }}>
                    <StyledAccordion>
                        <StyledAccordionSummary
                            expandIcon={<ExpandMore />}
                            bgcolor="#fce7f3"
                            sx={{ background: 'linear-gradient(135deg, #fce7f3 0%, #fed7d7 100%)' }}
                        >
                            <Box display="flex" alignItems="center" width="100%">
                                <IconWrapper>
                                    <ReportProblem sx={{ fontSize: 28 }} />
                                </IconWrapper>
                                <Box flex={1}>
                                    <Typography variant="h6" fontWeight="600" sx={{ fontSize: '1.1rem', color: '#2d3748' }}>
                                        Chief Complaints & Presenting Concerns
                                    </Typography>
                                    <Typography variant="body2" sx={{ opacity: 0.8, fontSize: '0.875rem', color: '#4a5568' }}>
                                        Primary reasons for assessment and parental concerns
                                    </Typography>
                                </Box>
                                <Chip
                                    label="Primary Assessment"
                                    size="small"
                                    sx={{
                                        backgroundColor: 'rgba(255,255,255,0.6)',
                                        color: '#4a5568',
                                        fontWeight: '500',
                                        border: '1px solid rgba(255,255,255,0.4)',
                                    }}
                                />
                            </Box>
                        </StyledAccordionSummary>

                        <AccordionDetails sx={{ p: 4, backgroundColor: '#f8fafc' }}>
                            <TextField
                                fullWidth
                                label="Chief Complaints"
                                multiline
                                rows={4}
                                value={medicalHistoryData.chiefComplaints || ''}
                                onChange={(e) => handleChange('chiefComplaints', e.target.value)}
                                placeholder="Document primary presenting concerns, symptoms, and reasons for referral. Include duration, severity, and impact on daily functioning..."
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        borderRadius: '12px',
                                    }
                                }}
                            />
                        </AccordionDetails>
                    </StyledAccordion>
                </Grid>

                {/* Brief Medical and Family History */}
                <Grid size={{ xs: 12 }}>
                    <StyledAccordion>
                        <StyledAccordionSummary
                            expandIcon={<ExpandMore />}
                            bgcolor="#dbeafe"
                            sx={{ background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)' }}
                        >
                            <Box display="flex" alignItems="center" width="100%">
                                <IconWrapper>
                                    <FamilyRestroom sx={{ fontSize: 28 }} />
                                </IconWrapper>
                                <Box flex={1}>
                                    <Typography variant="h6" fontWeight="600" sx={{ fontSize: '1.1rem', color: '#2d3748' }}>
                                        Medical & Family History Documentation
                                    </Typography>
                                    <Typography variant="body2" sx={{ opacity: 0.8, fontSize: '0.875rem', color: '#4a5568' }}>
                                        Comprehensive medical background and familial factors
                                    </Typography>
                                </Box>
                                <Chip
                                    label="Medical Background"
                                    size="small"
                                    sx={{
                                        backgroundColor: 'rgba(255,255,255,0.6)',
                                        color: '#4a5568',
                                        fontWeight: '500',
                                        border: '1px solid rgba(255,255,255,0.4)',
                                    }}
                                />
                            </Box>
                        </StyledAccordionSummary>

                        <AccordionDetails sx={{ p: 4, backgroundColor: '#f8fafc' }}>
                            <TextField
                                fullWidth
                                label="Brief Medical and Family History"
                                multiline
                                rows={4}
                                value={medicalHistoryData.medicalFamilyHistory || ''}
                                onChange={(e) => handleChange('medicalFamilyHistory', e.target.value)}
                                placeholder="Document relevant medical history including birth history, medical conditions, surgeries, medications, allergies, and significant family medical history affecting development..."
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        borderRadius: '12px',
                                    }
                                }}
                            />
                        </AccordionDetails>
                    </StyledAccordion>
                </Grid>

                {/* Developmental History */}
                <Grid size={{ xs: 12 }}>
                    <StyledAccordion>
                        <StyledAccordionSummary
                            expandIcon={<ExpandMore />}
                            bgcolor="#d1fae5"
                            sx={{ background: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)' }}
                        >
                            <Box display="flex" alignItems="center" width="100%">
                                <IconWrapper>
                                    <ChildCare sx={{ fontSize: 28 }} />
                                </IconWrapper>
                                <Box flex={1}>
                                    <Typography variant="h6" fontWeight="600" sx={{ fontSize: '1.1rem', color: '#2d3748' }}>
                                        Developmental History & Milestones
                                    </Typography>
                                    <Typography variant="body2" sx={{ opacity: 0.8, fontSize: '0.875rem', color: '#4a5568' }}>
                                        Comprehensive developmental milestone documentation
                                    </Typography>
                                </Box>
                                <Chip
                                    label="Developmental Assessment"
                                    size="small"
                                    sx={{
                                        backgroundColor: 'rgba(255,255,255,0.6)',
                                        color: '#4a5568',
                                        fontWeight: '500',
                                        border: '1px solid rgba(255,255,255,0.4)',
                                    }}
                                />
                            </Box>
                        </StyledAccordionSummary>

                        <AccordionDetails sx={{ p: 4, backgroundColor: '#f8fafc' }}>
                            <TextField
                                fullWidth
                                label="Developmental History"
                                multiline
                                rows={4}
                                value={medicalHistoryData.developmentalHistory || ''}
                                onChange={(e) => handleChange('developmentalHistory', e.target.value)}
                                placeholder="Document developmental milestones including motor, speech, social, and cognitive development. Include age of achievement, delays, and early intervention services received..."
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        borderRadius: '12px',
                                    }
                                }}
                            />
                        </AccordionDetails>
                    </StyledAccordion>
                </Grid>

                {/* Clinical Observations */}
                <Grid size={{ xs: 12 }}>
                    <StyledAccordion>
                        <StyledAccordionSummary
                            expandIcon={<ExpandMore />}
                            bgcolor="#fef3c7"
                            sx={{ background: 'linear-gradient(135deg, #fef3c7 0%, #fed7aa 100%)' }}
                        >
                            <Box display="flex" alignItems="center" width="100%">
                                <IconWrapper>
                                    <MonitorHeart sx={{ fontSize: 28 }} />
                                </IconWrapper>
                                <Box flex={1}>
                                    <Typography variant="h6" fontWeight="600" sx={{ fontSize: '1.1rem', color: '#2d3748' }}>
                                        Clinical Observations & Assessment
                                    </Typography>
                                    <Typography variant="body2" sx={{ opacity: 0.8, fontSize: '0.875rem', color: '#4a5568' }}>
                                        Systematic physical and behavioral observations
                                    </Typography>
                                </Box>
                                <Chip
                                    label="Direct Observation"
                                    size="small"
                                    sx={{
                                        backgroundColor: 'rgba(255,255,255,0.6)',
                                        color: '#4a5568',
                                        fontWeight: '500',
                                        border: '1px solid rgba(255,255,255,0.4)',
                                    }}
                                />
                            </Box>
                        </StyledAccordionSummary>

                        <AccordionDetails sx={{ p: 4, backgroundColor: '#f8fafc' }}>
                            <Grid container spacing={3}>
                                {observationCategories.map((category, index) => (
                                    <Grid size={{ xs: 12 }} key={category.name}>
                                        <ModernCard elevation={0}>
                                            <CardContent sx={{ p: 3 }}>
                                                <Box display="flex" alignItems="center" gap={2} mb={3}>
                                                    <Box
                                                        sx={{
                                                            width: 32,
                                                            height: 32,
                                                            borderRadius: '8px',
                                                            background: `linear-gradient(135deg, ${category.color} 0%, ${category.color}dd 100%)`,
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            justifyContent: 'center',
                                                        }}
                                                    >
                                                        {category.icon}
                                                    </Box>
                                                    <Typography variant="h6" fontWeight="600" color="text.primary">
                                                        {category.title}
                                                    </Typography>
                                                </Box>

                                                <Grid container spacing={2}>
                                                    <Grid size={{ xs: 12, md: 6 }}>
                                                        <FormControl fullWidth required>
                                                            <InputLabel sx={{ fontWeight: '500', color: '#4a5568' }}>Clinical Finding</InputLabel>
                                                            <Select
                                                                value={medicalHistoryData.observations?.[category.name]?.status || ''}
                                                                onChange={(e) => handleObservationChange(category.name, 'status', e.target.value)}
                                                                label="Clinical Finding"
                                                                sx={{
                                                                    borderRadius: '12px',
                                                                    '& .MuiOutlinedInput-root': {
                                                                        borderRadius: '12px',
                                                                    }
                                                                }}
                                                            >
                                                                {category.statusOptions.map((option) => (
                                                                    <MenuItem key={option} value={option}>
                                                                        {option.charAt(0).toUpperCase() + option.slice(1)}
                                                                    </MenuItem>
                                                                ))}
                                                            </Select>
                                                        </FormControl>
                                                    </Grid>
                                                    <Grid size={{ xs: 12, md: 6 }}>
                                                        <TextField
                                                            fullWidth
                                                            label="Clinical Notes"
                                                            value={medicalHistoryData.observations?.[category.name]?.remarks || ''}
                                                            onChange={(e) => handleObservationChange(category.name, 'remarks', e.target.value)}
                                                            placeholder="Document detailed observations..."
                                                            sx={{
                                                                '& .MuiOutlinedInput-root': {
                                                                    borderRadius: '12px',
                                                                }
                                                            }}
                                                        />
                                                    </Grid>
                                                </Grid>
                                            </CardContent>
                                        </ModernCard>
                                        {index < observationCategories.length - 1 && (
                                            <Divider sx={{ my: 2, opacity: 0.4 }} />
                                        )}
                                    </Grid>
                                ))}
                            </Grid>
                        </AccordionDetails>
                    </StyledAccordion>
                </Grid>

                {/* Higher Functions */}
                <Grid size={{ xs: 12 }}>
                    <StyledAccordion>
                        <StyledAccordionSummary
                            expandIcon={<ExpandMore />}
                            bgcolor="#ede9fe"
                            sx={{ background: 'linear-gradient(135deg, #ede9fe 0%, #e0e7ff 100%)' }}
                        >
                            <Box display="flex" alignItems="center" width="100%">
                                <IconWrapper>
                                    <Psychology sx={{ fontSize: 28 }} />
                                </IconWrapper>
                                <Box flex={1}>
                                    <Typography variant="h6" fontWeight="600" sx={{ fontSize: '1.1rem', color: '#2d3748' }}>
                                        Higher Function Assessment
                                    </Typography>
                                    <Typography variant="body2" sx={{ opacity: 0.8, fontSize: '0.875rem', color: '#4a5568' }}>
                                        Evaluation of sensory and communication functions
                                    </Typography>
                                </Box>
                                <Chip
                                    label="Functional Assessment"
                                    size="small"
                                    sx={{
                                        backgroundColor: 'rgba(255,255,255,0.6)',
                                        color: '#4a5568',
                                        fontWeight: '500',
                                        border: '1px solid rgba(255,255,255,0.4)',
                                    }}
                                />
                            </Box>
                        </StyledAccordionSummary>

                        <AccordionDetails sx={{ p: 4, backgroundColor: '#f8fafc' }}>
                            <Grid container spacing={3}>
                                {higherFunctionCategories.map((category, index) => (
                                    <Grid size={{ xs: 12 }} key={category.name}>
                                        <ModernCard elevation={0}>
                                            <CardContent sx={{ p: 3 }}>
                                                <Box display="flex" alignItems="center" gap={2} mb={3}>
                                                    <Box
                                                        sx={{
                                                            width: 32,
                                                            height: 32,
                                                            borderRadius: '8px',
                                                            background: `linear-gradient(135deg, ${category.color} 0%, ${category.color}dd 100%)`,
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            justifyContent: 'center',
                                                        }}
                                                    >
                                                        {category.icon}
                                                    </Box>
                                                    <Typography variant="h6" fontWeight="600" color="text.primary">
                                                        {category.title}
                                                    </Typography>
                                                </Box>

                                                <Grid container spacing={2}>
                                                    <Grid size={{ xs: 12, md: 6 }}>
                                                        <FormControl fullWidth required>
                                                            <InputLabel sx={{ fontWeight: '500', color: '#4a5568' }}>Assessment Finding</InputLabel>
                                                            <Select
                                                                value={medicalHistoryData.higherFunctions?.[category.name]?.status || ''}
                                                                onChange={(e) => handleHigherFunctionChange(category.name, 'status', e.target.value)}
                                                                label="Assessment Finding"
                                                                sx={{
                                                                    borderRadius: '12px',
                                                                    '& .MuiOutlinedInput-root': {
                                                                        borderRadius: '12px',
                                                                    }
                                                                }}
                                                            >
                                                                {category.statusOptions.map((option) => (
                                                                    <MenuItem key={option} value={option}>
                                                                        {option.charAt(0).toUpperCase() + option.slice(1)}
                                                                    </MenuItem>
                                                                ))}
                                                            </Select>
                                                        </FormControl>
                                                    </Grid>
                                                    <Grid size={{ xs: 12, md: 6 }}>
                                                        <TextField
                                                            fullWidth
                                                            label="Clinical Documentation"
                                                            value={medicalHistoryData.higherFunctions?.[category.name]?.remarks || ''}
                                                            onChange={(e) => handleHigherFunctionChange(category.name, 'remarks', e.target.value)}
                                                            placeholder="Document assessment findings and clinical observations..."
                                                            sx={{
                                                                '& .MuiOutlinedInput-root': {
                                                                    borderRadius: '12px',
                                                                }
                                                            }}
                                                        />
                                                    </Grid>
                                                </Grid>
                                            </CardContent>
                                        </ModernCard>
                                        {index < higherFunctionCategories.length - 1 && (
                                            <Divider sx={{ my: 2, opacity: 0.4 }} />
                                        )}
                                    </Grid>
                                ))}
                            </Grid>
                        </AccordionDetails>
                    </StyledAccordion>
                </Grid>
            </Grid>
        </Box>
    );
};

export default MedicalHistorySection;
