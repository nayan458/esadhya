// src/components/sections/ReflexEvaluationSection.jsx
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
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Chip,
    Divider
} from '@mui/material';
import {
    ExpandMore,
    Psychology,
    Accessibility,
    DeviceHub,
    FlashOn,
    Balance,
    Autorenew,
    MonitorHeart,
    CastConnected,
    Sensors,
    NetworkCheck,
    Speed,
    Timeline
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

const ReflexEvaluationSection = ({ formData, updateFormData }) => {
    const reflexData = formData.reflexEvaluation || {};

    const handleReflexChange = (category, reflexName, field, value) => {
        const updatedReflexes = {
            ...reflexData,
            [category]: {
                ...reflexData[category],
                [reflexName]: {
                    ...reflexData[category]?.[reflexName],
                    [field]: value
                }
            }
        };
        updateFormData('reflexEvaluation', updatedReflexes);
    };

    const reflexCategories = [
        {
            name: 'primitive',
            title: 'Primitive Reflexes',
            icon: <Psychology sx={{ fontSize: 28 }} />,
            color: '#c7d2fe', // Soft lavender
            gradient: 'linear-gradient(135deg, #c7d2fe 0%, #ddd6fe 100%)',
            reflexes: [
                { name: 'rooting', label: 'Rooting', ageRange: '0-3 M' },
                { name: 'sucking', label: 'Sucking', ageRange: '0-2/5 M' },
                { name: 'palmarGrasp', label: 'Palmar Grasp', ageRange: '0-4 M' },
                { name: 'plantarGrasp', label: 'Plantar Grasp', ageRange: '0-2 M' }
            ]
        },
        {
            name: 'spinal',
            title: 'Spinal Reflexes',
            icon: <Accessibility sx={{ fontSize: 28 }} />,
            color: '#fce7f3', // Soft pink
            gradient: 'linear-gradient(135deg, #fce7f3 0%, #fed7d7 100%)',
            reflexes: [
                { name: 'flexorWithdrawal', label: 'Flexor Withdrawal', ageRange: '0-2 M' },
                { name: 'extensorThrust', label: 'Extensor Thrust', ageRange: '0-2 M' },
                { name: 'crossedExtension', label: 'Crossed Extension', ageRange: '0-2 M' }
            ]
        },
        {
            name: 'brainstem',
            title: 'Brainstem Reflexes',
            icon: <DeviceHub sx={{ fontSize: 28 }} />,
            color: '#dbeafe', // Soft blue
            gradient: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
            reflexes: [
                { name: 'atnr', label: 'ATNR', ageRange: '0-6 M' },
                { name: 'stnr', label: 'STNR', ageRange: '0-6 M' },
                { name: 'tlr', label: 'TLR', ageRange: '0-6 M' },
                { name: 'positiveSupportingReaction', label: 'Positive Supporting Reaction', ageRange: '3-8 M' },
                { name: 'negativeSupportingReaction', label: 'Negative Supporting Reaction', ageRange: '3-8 M' }
            ]
        },
        {
            name: 'midbrain',
            title: 'Midbrain Reflexes',
            icon: <FlashOn sx={{ fontSize: 28 }} />,
            color: '#d1fae5', // Soft green
            gradient: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
            reflexes: [
                { name: 'neckRighting', label: 'Neck Righting', ageRange: '0-6 M' },
                { name: 'bodyRightingOnBody', label: 'Body Righting on Body', ageRange: '6M-5 Yrs' },
                { name: 'bodyRightingOnHead', label: 'Body Righting on Head', ageRange: '6M-5 Yrs' },
                { name: 'labyrinthineRighting', label: 'Labyrinthine Righting', ageRange: '>2-6 M' },
                { name: 'opticalRighting', label: 'Optical Righting', ageRange: '>2-6M' }
            ]
        },
        {
            name: 'corticalEquilibrium',
            title: 'Cortical-Equilibrium Reactions',
            icon: <Balance sx={{ fontSize: 28 }} />,
            color: '#fef3c7', // Soft amber
            gradient: 'linear-gradient(135deg, #fef3c7 0%, #fed7aa 100%)',
            reflexes: [
                { name: 'prone', label: 'Prone', ageRange: '>6 M' },
                { name: 'supine', label: 'Supine', ageRange: '>7-8 M' },
                { name: 'quadruped', label: 'Quadruped', ageRange: '>9-12 M' },
                { name: 'sitting', label: 'Sitting', ageRange: '>7/8 M' },
                { name: 'standing', label: 'Standing', ageRange: '12-21 M' },
                { name: 'staggering', label: 'Staggering', ageRange: '>15-18 M' }
            ]
        },
        {
            name: 'automaticReactions',
            title: 'Automatic Reactions',
            icon: <Autorenew sx={{ fontSize: 28 }} />,
            color: '#ede9fe', // Soft purple
            gradient: 'linear-gradient(135deg, #ede9fe 0%, #e0e7ff 100%)',
            reflexes: [
                { name: 'moros', label: "Moro's", ageRange: '0-6M' },
                { name: 'landaus', label: "Landau's", ageRange: '6-18/24 M' },
                { name: 'protectiveExtension', label: 'Protective Extension', ageRange: '>6-9 M' }
            ]
        }
    ];

    const statusOptions = ['present', 'absent', 'partial', 'exaggerated', 'delayed', 'emerging'];

    return (
        <Box sx={{ background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)', p: 3, borderRadius: 3 }}>
            <Grid container spacing={3}>
                {reflexCategories.map((category) => (
                    <Grid size={{ xs: 12 }} key={category.name}>
                        <StyledAccordion>
                            <StyledAccordionSummary
                                expandIcon={<ExpandMore />}
                                bgcolor={category.color}
                                sx={{ background: category.gradient }}
                            >
                                <Box display="flex" alignItems="center" width="100%">
                                    <IconWrapper>
                                        {category.icon}
                                    </IconWrapper>
                                    <Box flex={1}>
                                        <Typography variant="h6" fontWeight="600" sx={{ fontSize: '1.1rem', color: '#2d3748' }}>
                                            {category.title}
                                        </Typography>
                                        <Typography variant="body2" sx={{ opacity: 0.8, fontSize: '0.875rem', color: '#4a5568' }}>
                                            Neurological Assessment
                                        </Typography>
                                    </Box>
                                    <Chip
                                        label={`${category.reflexes.length} Tests`}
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
                                    {category.reflexes.map((reflex, index) => (
                                        <Grid size={{ xs: 12 }} key={reflex.name}>
                                            <ModernCard elevation={0}>
                                                <CardContent sx={{ p: 3 }}>
                                                    <Box display="flex" alignItems="center" gap={2} mb={3}>
                                                        <Box
                                                            sx={{
                                                                width: 8,
                                                                height: 8,
                                                                borderRadius: '50%',
                                                                background: category.gradient,
                                                                opacity: 0.8,
                                                            }}
                                                        />
                                                        <Typography variant="h6" fontWeight="600" color="text.primary">
                                                            {reflex.label}
                                                        </Typography>
                                                        <Chip
                                                            label={reflex.ageRange}
                                                            size="small"
                                                            variant="outlined"
                                                            sx={{
                                                                borderColor: '#a0aec0',
                                                                color: '#4a5568',
                                                                fontWeight: '500',
                                                            }}
                                                        />
                                                    </Box>

                                                    <Grid container spacing={3}>
                                                        <Grid size={{ xs: 12, md: 6 }}>
                                                            <FormControl fullWidth required>
                                                                <InputLabel sx={{ fontWeight: '500', color: '#4a5568' }}>Status</InputLabel>
                                                                <Select
                                                                    value={reflexData[category.name]?.[reflex.name]?.status || ''}
                                                                    onChange={(e) => handleReflexChange(category.name, reflex.name, 'status', e.target.value)}
                                                                    label="Status"
                                                                    sx={{
                                                                        borderRadius: '12px',
                                                                        '& .MuiOutlinedInput-root': {
                                                                            borderRadius: '12px',
                                                                        }
                                                                    }}
                                                                >
                                                                    {statusOptions.map((option) => (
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
                                                                multiline
                                                                rows={1}
                                                                value={reflexData[category.name]?.[reflex.name]?.remarks || ''}
                                                                onChange={(e) => handleReflexChange(category.name, reflex.name, 'remarks', e.target.value)}
                                                                placeholder="Enter detailed clinical observations..."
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

                                            {index < category.reflexes.length - 1 && (
                                                <Divider sx={{ my: 2, opacity: 0.4 }} />
                                            )}
                                        </Grid>
                                    ))}
                                </Grid>
                            </AccordionDetails>
                        </StyledAccordion>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};

export default ReflexEvaluationSection;
