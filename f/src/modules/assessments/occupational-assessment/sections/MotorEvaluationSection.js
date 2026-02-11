// src/components/sections/MotorEvaluationSection.jsx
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
    FitnessCenter,
    RotateRight,
    FlashOn,
    CenterFocusStrong,
    Balance,
    TouchApp,
    DirectionsWalk,
    Accessibility,
    SportsMartialArts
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

const SimpleCard = styled(Card)(({ theme }) => ({
    background: 'linear-gradient(145deg, #ffffff 0%, #f7fafc 100%)',
    border: '1px solid rgba(0,0,0,0.05)',
    borderRadius: '16px',
    height: '100%',
    transition: 'all 0.3s ease-in-out',
    '&:hover': {
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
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

const SimpleIconWrapper = styled(Box)(({ theme, bgcolor }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '56px',
    height: '56px',
    borderRadius: '16px',
    background: `linear-gradient(135deg, ${bgcolor} 0%, ${bgcolor}dd 100%)`,
    marginBottom: theme.spacing(2),
}));

const MotorEvaluationSection = ({ formData, updateFormData }) => {
    const motorData = formData.motorEvaluation || {};

    const handleMotorChange = (category, subcategory, field, value) => {
        const updatedMotor = {
            ...motorData,
            [category]: {
                ...motorData[category],
                [subcategory]: {
                    ...motorData[category]?.[subcategory],
                    [field]: value
                }
            }
        };
        updateFormData('motorEvaluation', updatedMotor);
    };

    const handleSimpleChange = (field, subfield, value) => {
        const updatedMotor = {
            ...motorData,
            [field]: {
                ...motorData[field],
                [subfield]: value
            }
        };
        updateFormData('motorEvaluation', updatedMotor);
    };

    const leftRightCategories = [
        {
            name: 'muscleTone',
            title: 'Muscle Tone Assessment',
            icon: <FitnessCenter sx={{ fontSize: 28 }} />,
            color: '#c7d2fe', // Soft lavender
            gradient: 'linear-gradient(135deg, #c7d2fe 0%, #ddd6fe 100%)',
            subcategories: ['upperExtremity', 'lowerExtremity'],
            options: ['normal', 'hypotonic', 'hypertonic', 'fluctuating']
        },
        {
            name: 'rangeOfMotion',
            title: 'Range of Motion Analysis',
            icon: <RotateRight sx={{ fontSize: 28 }} />,
            color: '#fce7f3', // Soft pink
            gradient: 'linear-gradient(135deg, #fce7f3 0%, #fed7d7 100%)',
            subcategories: ['upperExtremity', 'lowerExtremity'],
            options: ['full', 'limited', 'restricted', 'painful']
        },
        {
            name: 'musclePower',
            title: 'Muscle Strength Testing',
            icon: <FlashOn sx={{ fontSize: 28 }} />,
            color: '#dbeafe', // Soft blue
            gradient: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
            subcategories: ['upperExtremity', 'lowerExtremity'],
            options: ['5/5', '4/5', '3/5', '2/5', '1/5', '0/5']
        },
        {
            name: 'coordination',
            title: 'Motor Coordination Skills',
            icon: <CenterFocusStrong sx={{ fontSize: 28 }} />,
            color: '#d1fae5', // Soft green
            gradient: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
            subcategories: ['eyeHand', 'handToHand', 'handToMouth', 'heelToKnee', 'lowerExtremity', 'footToObject', 'footToFoot'],
            options: ['excellent', 'good', 'fair', 'poor', 'absent']
        }
    ];

    const simpleCategories = [
        {
            name: 'balanceEvaluation',
            title: 'Balance Evaluation',
            icon: <Balance sx={{ fontSize: 32, color: 'white' }} />,
            color: '#fef3c7', // Soft amber
            gradient: 'linear-gradient(135deg, #fef3c7 0%, #fed7aa 100%)'
        },
        {
            name: 'sensation',
            title: 'Sensory Assessment',
            icon: <TouchApp sx={{ fontSize: 32, color: 'white' }} />,
            color: '#ede9fe', // Soft purple
            gradient: 'linear-gradient(135deg, #ede9fe 0%, #e0e7ff 100%)'
        },
        {
            name: 'postureGaitEvaluation',
            title: 'Posture & Gait Analysis',
            icon: <DirectionsWalk sx={{ fontSize: 32, color: 'white' }} />,
            color: '#f0fdfa', // Soft teal
            gradient: 'linear-gradient(135deg, #f0fdfa 0%, #ccfbf1 100%)'
        }
    ];

    return (
        <Box sx={{ background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)', p: 3, borderRadius: 3 }}>
            <Grid container spacing={3}>
                {/* Left-Right Categories */}
                {leftRightCategories.map((category) => (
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
                                            Motor Function Evaluation
                                        </Typography>
                                    </Box>
                                    <Chip
                                        label={`${category.subcategories.length} Areas`}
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
                                    {category.subcategories.map((subcategory, index) => (
                                        <Grid size={{ xs: 12 }} key={subcategory}>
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
                                                            {subcategory.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                                                        </Typography>
                                                        <Chip
                                                            label="Bilateral Assessment"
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
                                                        <Grid size={{ xs: 12, md: 3 }}>
                                                            <FormControl fullWidth required>
                                                                <InputLabel sx={{ fontWeight: '500', color: '#4a5568' }}>Right Side</InputLabel>
                                                                <Select
                                                                    value={motorData[category.name]?.[subcategory]?.right || ''}
                                                                    onChange={(e) => handleMotorChange(category.name, subcategory, 'right', e.target.value)}
                                                                    label="Right Side"
                                                                    sx={{
                                                                        borderRadius: '12px',
                                                                        '& .MuiOutlinedInput-root': {
                                                                            borderRadius: '12px',
                                                                        }
                                                                    }}
                                                                >
                                                                    {category.options.map((option) => (
                                                                        <MenuItem key={option} value={option}>
                                                                            {option.charAt(0).toUpperCase() + option.slice(1)}
                                                                        </MenuItem>
                                                                    ))}
                                                                </Select>
                                                            </FormControl>
                                                        </Grid>

                                                        <Grid size={{ xs: 12, md: 3 }}>
                                                            <FormControl fullWidth required>
                                                                <InputLabel sx={{ fontWeight: '500', color: '#4a5568' }}>Left Side</InputLabel>
                                                                <Select
                                                                    value={motorData[category.name]?.[subcategory]?.left || ''}
                                                                    onChange={(e) => handleMotorChange(category.name, subcategory, 'left', e.target.value)}
                                                                    label="Left Side"
                                                                    sx={{
                                                                        borderRadius: '12px',
                                                                        '& .MuiOutlinedInput-root': {
                                                                            borderRadius: '12px',
                                                                        }
                                                                    }}
                                                                >
                                                                    {category.options.map((option) => (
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
                                                                label="Clinical Observations"
                                                                multiline
                                                                rows={1}
                                                                value={motorData[category.name]?.[subcategory]?.remarks || ''}
                                                                onChange={(e) => handleMotorChange(category.name, subcategory, 'remarks', e.target.value)}
                                                                placeholder="Enter detailed clinical findings..."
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

                                            {index < category.subcategories.length - 1 && (
                                                <Divider sx={{ my: 2, opacity: 0.4 }} />
                                            )}
                                        </Grid>
                                    ))}
                                </Grid>
                            </AccordionDetails>
                        </StyledAccordion>
                    </Grid>
                ))}

                {/* Simple Status Categories */}
                <Box sx={{ width: '100%', mt: 2 }}>
                    <Typography variant="h5" fontWeight="600" color="#2d3748" sx={{ mb: 3, textAlign: 'center' }}>
                        Functional Assessment Areas
                    </Typography>
                    <Grid container spacing={3}>
                        {simpleCategories.map((category) => (
                            <Grid size={{ xs: 12, md: 4 }} key={category.name}>
                                <SimpleCard elevation={0}>
                                    <CardContent sx={{ p: 4, textAlign: 'center' }}>
                                        <Box display="flex" flexDirection="column" alignItems="center">
                                            <SimpleIconWrapper bgcolor={category.color} sx={{ background: category.gradient }}>
                                                {category.icon}
                                            </SimpleIconWrapper>

                                            <Typography variant="h6" fontWeight="600" color="#2d3748" sx={{ mb: 1 }}>
                                                {category.title}
                                            </Typography>
                                            <Typography variant="body2" color="#4a5568" sx={{ mb: 3, opacity: 0.8 }}>
                                                Functional Status Evaluation
                                            </Typography>
                                        </Box>

                                        <Grid container spacing={2}>
                                            <Grid size={{ xs: 12 }}>
                                                <FormControl fullWidth required>
                                                    <InputLabel sx={{ fontWeight: '500', color: '#4a5568' }}>Assessment Status</InputLabel>
                                                    <Select
                                                        value={motorData[category.name]?.status || ''}
                                                        onChange={(e) => handleSimpleChange(category.name, 'status', e.target.value)}
                                                        label="Assessment Status"
                                                        sx={{
                                                            borderRadius: '12px',
                                                            '& .MuiOutlinedInput-root': {
                                                                borderRadius: '12px',
                                                            }
                                                        }}
                                                    >
                                                        <MenuItem value="normal">Normal</MenuItem>
                                                        <MenuItem value="impaired">Impaired</MenuItem>
                                                        <MenuItem value="absent">Absent</MenuItem>
                                                        <MenuItem value="developing">Developing</MenuItem>
                                                    </Select>
                                                </FormControl>
                                            </Grid>

                                            <Grid size={{ xs: 12 }}>
                                                <TextField
                                                    fullWidth
                                                    label="Detailed Assessment Notes"
                                                    multiline
                                                    rows={3}
                                                    value={motorData[category.name]?.remarks || ''}
                                                    onChange={(e) => handleSimpleChange(category.name, 'remarks', e.target.value)}
                                                    placeholder="Enter comprehensive clinical observations and findings..."
                                                    sx={{
                                                        '& .MuiOutlinedInput-root': {
                                                            borderRadius: '12px',
                                                        }
                                                    }}
                                                />
                                            </Grid>
                                        </Grid>
                                    </CardContent>
                                </SimpleCard>
                            </Grid>
                        ))}
                    </Grid>
                </Box>
            </Grid>
        </Box>
    );
};

export default MotorEvaluationSection;
