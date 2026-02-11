// src/components/sections/FunctionalEvaluationSection.jsx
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
    DirectionsRun,
    PanTool,
    SportsMartialArts,
    TouchApp,
    GestureOutlined,
    CenterFocusStrong,
    Edit,
    OpenWith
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

const SpecialCard = styled(Card)(({ theme, bgcolor }) => ({
    background: `linear-gradient(145deg, ${bgcolor} 0%, ${bgcolor}dd 100%)`,
    border: '1px solid rgba(0,0,0,0.05)',
    borderRadius: '12px',
    transition: 'all 0.3s ease-in-out',
    '&:hover': {
        boxShadow: '0 3px 16px rgba(0,0,0,0.08)',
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

const FunctionalEvaluationSection = ({ formData, updateFormData }) => {
    const functionalData = formData.functionalEvaluation || {};

    const handleGrossMotorChange = (skill, field, value) => {
        const updatedFunctional = {
            ...functionalData,
            grossMotorSkills: {
                ...functionalData.grossMotorSkills,
                [skill]: {
                    ...functionalData.grossMotorSkills?.[skill],
                    [field]: value
                }
            }
        };
        updateFormData('functionalEvaluation', updatedFunctional);
    };

    const handleFineMotorChange = (category, skill, field, value) => {
        const updatedFunctional = {
            ...functionalData,
            fineMotorSkills: {
                ...functionalData.fineMotorSkills,
                [category]: {
                    ...functionalData.fineMotorSkills?.[category],
                    [skill]: {
                        ...functionalData.fineMotorSkills?.[category]?.[skill],
                        [field]: value
                    }
                }
            }
        };
        updateFormData('functionalEvaluation', updatedFunctional);
    };

    const handleSimpleFineMotorChange = (field, subfield, value) => {
        const updatedFunctional = {
            ...functionalData,
            fineMotorSkills: {
                ...functionalData.fineMotorSkills,
                [field]: {
                    ...functionalData.fineMotorSkills?.[field],
                    [subfield]: value
                }
            }
        };
        updateFormData('functionalEvaluation', updatedFunctional);
    };

    const grossMotorSkills = [
        'neckControl', 'comingUpToSit', 'sitting', 'creeping', 'crawling',
        'squatting', 'kneeling', 'standing', 'stooping', 'walking',
        'stairClimbingUpstairs', 'stairClimbingDownstairs'
    ];

    const fineMotorCategories = [
        {
            name: 'reach',
            title: 'Reach Patterns',
            icon: <OpenWith sx={{ fontSize: 20 }} />,
            color: '#dbeafe',
            skills: ['forwards', 'backwards', 'sidewards', 'upwards', 'downwards']
        },
        {
            name: 'grasp',
            title: 'Grasp Mechanics',
            icon: <PanTool sx={{ fontSize: 20 }} />,
            color: '#d1fae5',
            skills: ['palmar', 'cylindrical', 'spherical', 'hook', 'span']
        },
        {
            name: 'prehension',
            title: 'Prehension Skills',
            icon: <GestureOutlined sx={{ fontSize: 20 }} />,
            color: '#fce7f3',
            skills: ['pulpToPulp', 'tipToTip', 'keyPinch', 'medialTripod', 'lateralTripod', 'opponence', 'cascading']
        },
        {
            name: 'inHandManipulation',
            title: 'In-Hand Manipulation',
            icon: <CenterFocusStrong sx={{ fontSize: 20 }} />,
            color: '#ede9fe',
            skills: ['translation', 'rotation', 'shift']
        }
    ];

    const statusOptions = ['excellent', 'good', 'fair', 'poor', 'absent', 'developing', 'achieved', 'emerging'];
    const leftRightOptions = ['excellent', 'good', 'fair', 'poor', 'absent', 'not assessed'];

    return (
        <Box sx={{ background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)', p: 3, borderRadius: 3 }}>
            <Grid container spacing={3}>
                {/* Gross Motor Skills */}
                <Grid size={{ xs: 12 }}>
                    <StyledAccordion>
                        <StyledAccordionSummary
                            expandIcon={<ExpandMore />}
                            bgcolor="#c7d2fe"
                            sx={{ background: 'linear-gradient(135deg, #c7d2fe 0%, #ddd6fe 100%)' }}
                        >
                            <Box display="flex" alignItems="center" width="100%">
                                <IconWrapper>
                                    <DirectionsRun sx={{ fontSize: 28 }} />
                                </IconWrapper>
                                <Box flex={1}>
                                    <Typography variant="h6" fontWeight="600" sx={{ fontSize: '1.1rem', color: '#2d3748' }}>
                                        Gross Motor Skills Assessment
                                    </Typography>
                                    <Typography variant="body2" sx={{ opacity: 0.8, fontSize: '0.875rem', color: '#4a5568' }}>
                                        Large Muscle Group Movement Evaluation
                                    </Typography>
                                </Box>
                                <Chip
                                    label={`${grossMotorSkills.length} Skills`}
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
                                {grossMotorSkills.map((skill, index) => (
                                    <Grid size={{ xs: 12 }} key={skill}>
                                        <ModernCard elevation={0}>
                                            <CardContent sx={{ p: 3 }}>
                                                <Box display="flex" alignItems="center" gap={2} mb={3}>
                                                    <Box
                                                        sx={{
                                                            width: 8,
                                                            height: 8,
                                                            borderRadius: '50%',
                                                            background: 'linear-gradient(135deg, #c7d2fe 0%, #ddd6fe 100%)',
                                                            opacity: 0.8,
                                                        }}
                                                    />
                                                    <Typography variant="h6" fontWeight="600" color="text.primary">
                                                        {skill.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                                                    </Typography>
                                                    <Chip
                                                        label="Motor Development"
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
                                                    <Grid size={{ xs: 12, md: 4 }}>
                                                        <FormControl fullWidth required>
                                                            <InputLabel sx={{ fontWeight: '500', color: '#4a5568' }}>Development Status</InputLabel>
                                                            <Select
                                                                value={functionalData.grossMotorSkills?.[skill]?.status || ''}
                                                                onChange={(e) => handleGrossMotorChange(skill, 'status', e.target.value)}
                                                                label="Development Status"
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

                                                    <Grid size={{ xs: 12, md: 8 }}>
                                                        <TextField
                                                            fullWidth
                                                            label="Clinical Assessment Notes"
                                                            multiline
                                                            rows={1}
                                                            value={functionalData.grossMotorSkills?.[skill]?.remarks || ''}
                                                            onChange={(e) => handleGrossMotorChange(skill, 'remarks', e.target.value)}
                                                            placeholder="Document detailed observations and developmental notes..."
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

                                        {index < grossMotorSkills.length - 1 && (
                                            <Divider sx={{ my: 2, opacity: 0.4 }} />
                                        )}
                                    </Grid>
                                ))}
                            </Grid>
                        </AccordionDetails>
                    </StyledAccordion>
                </Grid>

                {/* Fine Motor Skills */}
                <Grid size={{ xs: 12 }}>
                    <StyledAccordion>
                        <StyledAccordionSummary
                            expandIcon={<ExpandMore />}
                            bgcolor="#fce7f3"
                            sx={{ background: 'linear-gradient(135deg, #fce7f3 0%, #fed7d7 100%)' }}
                        >
                            <Box display="flex" alignItems="center" width="100%">
                                <IconWrapper>
                                    <TouchApp sx={{ fontSize: 28 }} />
                                </IconWrapper>
                                <Box flex={1}>
                                    <Typography variant="h6" fontWeight="600" sx={{ fontSize: '1.1rem', color: '#2d3748' }}>
                                        Fine Motor Skills Assessment
                                    </Typography>
                                    <Typography variant="body2" sx={{ opacity: 0.8, fontSize: '0.875rem', color: '#4a5568' }}>
                                        Precision Movement & Dexterity Evaluation
                                    </Typography>
                                </Box>
                                <Chip
                                    label="Bilateral Testing"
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
                            <Grid container spacing={4}>
                                {fineMotorCategories.map((category, categoryIndex) => (
                                    <Grid size={{ xs: 12 }} key={category.name}>
                                        <Box sx={{ mb: 3 }}>
                                            <Box display="flex" alignItems="center" gap={2} mb={3}>
                                                <Box
                                                    sx={{
                                                        width: 40,
                                                        height: 40,
                                                        borderRadius: '12px',
                                                        background: `linear-gradient(135deg, ${category.color} 0%, ${category.color}dd 100%)`,
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                    }}
                                                >
                                                    {category.icon}
                                                </Box>
                                                <Typography variant="h6" fontWeight="600" color="#2d3748">
                                                    {category.title}
                                                </Typography>
                                            </Box>

                                            <Grid container spacing={2}>
                                                {category.skills.map((skill, skillIndex) => (
                                                    <Grid size={{ xs: 12 }} key={skill}>
                                                        <ModernCard elevation={0}>
                                                            <CardContent sx={{ p: 3 }}>
                                                                <Typography variant="subtitle1" fontWeight="600" color="text.primary" mb={2}>
                                                                    {skill.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                                                                </Typography>

                                                                <Grid container spacing={2}>
                                                                    <Grid size={{ xs: 12, md: 4 }}>
                                                                        <FormControl fullWidth size="small">
                                                                            <InputLabel sx={{ fontWeight: '500', color: '#4a5568' }}>Right Hand</InputLabel>
                                                                            <Select
                                                                                value={functionalData.fineMotorSkills?.[category.name]?.[skill]?.right || ''}
                                                                                onChange={(e) => handleFineMotorChange(category.name, skill, 'right', e.target.value)}
                                                                                label="Right Hand"
                                                                                sx={{
                                                                                    borderRadius: '12px',
                                                                                    '& .MuiOutlinedInput-root': {
                                                                                        borderRadius: '12px',
                                                                                    }
                                                                                }}
                                                                            >
                                                                                {leftRightOptions.map((option) => (
                                                                                    <MenuItem key={option} value={option}>
                                                                                        {option.charAt(0).toUpperCase() + option.slice(1)}
                                                                                    </MenuItem>
                                                                                ))}
                                                                            </Select>
                                                                        </FormControl>
                                                                    </Grid>

                                                                    <Grid size={{ xs: 12, md: 4 }}>
                                                                        <FormControl fullWidth size="small">
                                                                            <InputLabel sx={{ fontWeight: '500', color: '#4a5568' }}>Left Hand</InputLabel>
                                                                            <Select
                                                                                value={functionalData.fineMotorSkills?.[category.name]?.[skill]?.left || ''}
                                                                                onChange={(e) => handleFineMotorChange(category.name, skill, 'left', e.target.value)}
                                                                                label="Left Hand"
                                                                                sx={{
                                                                                    borderRadius: '12px',
                                                                                    '& .MuiOutlinedInput-root': {
                                                                                        borderRadius: '12px',
                                                                                    }
                                                                                }}
                                                                            >
                                                                                {leftRightOptions.map((option) => (
                                                                                    <MenuItem key={option} value={option}>
                                                                                        {option.charAt(0).toUpperCase() + option.slice(1)}
                                                                                    </MenuItem>
                                                                                ))}
                                                                            </Select>
                                                                        </FormControl>
                                                                    </Grid>

                                                                    <Grid size={{ xs: 12, md: 4 }}>
                                                                        <TextField
                                                                            fullWidth
                                                                            size="small"
                                                                            label="Assessment Notes"
                                                                            value={functionalData.fineMotorSkills?.[category.name]?.[skill]?.remarks || ''}
                                                                            onChange={(e) => handleFineMotorChange(category.name, skill, 'remarks', e.target.value)}
                                                                            placeholder="Clinical observations..."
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
                                                    </Grid>
                                                ))}
                                            </Grid>
                                        </Box>
                                        {categoryIndex < fineMotorCategories.length - 1 && (
                                            <Divider sx={{ my: 4, opacity: 0.4 }} />
                                        )}
                                    </Grid>
                                ))}

                                {/* Additional Fine Motor Skills */}
                                <Grid size={{ xs: 12 }}>
                                    <Typography variant="h6" fontWeight="600" color="#2d3748" sx={{ mb: 3 }}>
                                        Specialized Fine Motor Functions
                                    </Typography>
                                    <Grid container spacing={3}>
                                        <Grid size={{ xs: 12, md: 6 }}>
                                            <SpecialCard bgcolor="#fef3c7" elevation={0}>
                                                <CardContent sx={{ p: 3 }}>
                                                    <Box display="flex" alignItems="center" gap={2} mb={2}>
                                                        <OpenWith sx={{ fontSize: 24, color: '#92400e' }} />
                                                        <Typography variant="h6" fontWeight="600" color="#92400e">
                                                            Release Mechanisms
                                                        </Typography>
                                                    </Box>
                                                    <Grid container spacing={2}>
                                                        <Grid size={{ xs: 6 }}>
                                                            <FormControl fullWidth size="small">
                                                                <InputLabel sx={{ fontWeight: '500' }}>Right Hand</InputLabel>
                                                                <Select
                                                                    value={functionalData.fineMotorSkills?.release?.right || ''}
                                                                    onChange={(e) => handleSimpleFineMotorChange('release', 'right', e.target.value)}
                                                                    label="Right Hand"
                                                                    sx={{ borderRadius: '12px' }}
                                                                >
                                                                    {leftRightOptions.map((option) => (
                                                                        <MenuItem key={option} value={option}>{option}</MenuItem>
                                                                    ))}
                                                                </Select>
                                                            </FormControl>
                                                        </Grid>
                                                        <Grid size={{ xs: 6 }}>
                                                            <FormControl fullWidth size="small">
                                                                <InputLabel sx={{ fontWeight: '500' }}>Left Hand</InputLabel>
                                                                <Select
                                                                    value={functionalData.fineMotorSkills?.release?.left || ''}
                                                                    onChange={(e) => handleSimpleFineMotorChange('release', 'left', e.target.value)}
                                                                    label="Left Hand"
                                                                    sx={{ borderRadius: '12px' }}
                                                                >
                                                                    {leftRightOptions.map((option) => (
                                                                        <MenuItem key={option} value={option}>{option}</MenuItem>
                                                                    ))}
                                                                </Select>
                                                            </FormControl>
                                                        </Grid>
                                                        <Grid size={{ xs: 12 }}>
                                                            <TextField
                                                                fullWidth
                                                                size="small"
                                                                label="Clinical Notes"
                                                                value={functionalData.fineMotorSkills?.release?.remarks || ''}
                                                                onChange={(e) => handleSimpleFineMotorChange('release', 'remarks', e.target.value)}
                                                                sx={{ borderRadius: '12px' }}
                                                            />
                                                        </Grid>
                                                    </Grid>
                                                </CardContent>
                                            </SpecialCard>
                                        </Grid>

                                        <Grid size={{ xs: 12, md: 6 }}>
                                            <SpecialCard bgcolor="#d1fae5" elevation={0}>
                                                <CardContent sx={{ p: 3 }}>
                                                    <Box display="flex" alignItems="center" gap={2} mb={2}>
                                                        <Edit sx={{ fontSize: 24, color: '#065f46' }} />
                                                        <Typography variant="h6" fontWeight="600" color="#065f46">
                                                            Handwriting Proficiency
                                                        </Typography>
                                                    </Box>
                                                    <Grid container spacing={2}>
                                                        <Grid size={{ xs: 6 }}>
                                                            <FormControl fullWidth size="small">
                                                                <InputLabel sx={{ fontWeight: '500' }}>Right Hand</InputLabel>
                                                                <Select
                                                                    value={functionalData.fineMotorSkills?.handwritingSkills?.right || ''}
                                                                    onChange={(e) => handleSimpleFineMotorChange('handwritingSkills', 'right', e.target.value)}
                                                                    label="Right Hand"
                                                                    sx={{ borderRadius: '12px' }}
                                                                >
                                                                    {leftRightOptions.map((option) => (
                                                                        <MenuItem key={option} value={option}>{option}</MenuItem>
                                                                    ))}
                                                                </Select>
                                                            </FormControl>
                                                        </Grid>
                                                        <Grid size={{ xs: 6 }}>
                                                            <FormControl fullWidth size="small">
                                                                <InputLabel sx={{ fontWeight: '500' }}>Left Hand</InputLabel>
                                                                <Select
                                                                    value={functionalData.fineMotorSkills?.handwritingSkills?.left || ''}
                                                                    onChange={(e) => handleSimpleFineMotorChange('handwritingSkills', 'left', e.target.value)}
                                                                    label="Left Hand"
                                                                    sx={{ borderRadius: '12px' }}
                                                                >
                                                                    {leftRightOptions.map((option) => (
                                                                        <MenuItem key={option} value={option}>{option}</MenuItem>
                                                                    ))}
                                                                </Select>
                                                            </FormControl>
                                                        </Grid>
                                                        <Grid size={{ xs: 12 }}>
                                                            <TextField
                                                                fullWidth
                                                                size="small"
                                                                label="Clinical Notes"
                                                                value={functionalData.fineMotorSkills?.handwritingSkills?.remarks || ''}
                                                                onChange={(e) => handleSimpleFineMotorChange('handwritingSkills', 'remarks', e.target.value)}
                                                                sx={{ borderRadius: '12px' }}
                                                            />
                                                        </Grid>
                                                    </Grid>
                                                </CardContent>
                                            </SpecialCard>
                                        </Grid>
                                    </Grid>
                                </Grid>
                            </Grid>
                        </AccordionDetails>
                    </StyledAccordion>
                </Grid>
            </Grid>
        </Box>
    );
};

export default FunctionalEvaluationSection;
