// src/components/sections/CognitiveEvaluationSection.jsx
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
    Chip
} from '@mui/material';
import {
    CenterFocusStrong,
    Explore,
    Memory,
    Category,
    Visibility,
    AccessibilityNew,
    Balance,
    EventNote,
    Psychology,
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';

const StyledCard = styled(Card)(({ theme }) => ({
    borderRadius: '16px',
    background: 'linear-gradient(145deg, #ffffff 0%, #f7fafc 100%)',
    border: '1px solid rgba(0,0,0,0.05)',
    transition: 'all 0.3s ease-in-out',
    height: '100%',
    position: 'relative',
    overflow: 'hidden',
    '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(45deg, rgba(255,255,255,0.1) 0%, transparent 50%)',
        pointerEvents: 'none',
        opacity: 0.5,
    },
    '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
    }
}));

const IconWrapper = styled(Box)(({ theme, bgcolor }) => ({
    width: '56px',
    height: '56px',
    borderRadius: '16px',
    background: `linear-gradient(135deg, ${bgcolor} 0%, ${bgcolor}dd 100%)`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing(2),
    position: 'relative',
    overflow: 'hidden',
    '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(45deg, rgba(255,255,255,0.2) 0%, transparent 50%)',
        pointerEvents: 'none',
    }
}));

const StatusChip = styled(Chip)(({ theme }) => ({
    position: 'absolute',
    top: '16px',
    right: '16px',
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    color: '#dc2626',
    border: '1px solid rgba(239, 68, 68, 0.2)',
    fontWeight: '500',
    '& .MuiChip-label': {
        fontSize: '0.75rem',
    }
}));

const CognitiveEvaluationSection = ({ formData, updateFormData }) => {
    const cognitiveData = formData.cognitivePerceptualEvaluation || {};

    const handleChange = (field, subfield, value) => {
        const updatedCognitive = {
            ...cognitiveData,
            [field]: {
                ...cognitiveData[field],
                [subfield]: value
            }
        };
        updateFormData('cognitivePerceptualEvaluation', updatedCognitive);
    };

    const cognitiveCategories = [
        {
            name: 'attentionConcentration',
            title: 'Attention & Concentration',
            icon: <CenterFocusStrong sx={{ fontSize: 32, color: 'white' }} />,
            color: '#c7d2fe', // Soft lavender
            gradient: 'linear-gradient(135deg, #c7d2fe 0%, #ddd6fe 100%)',
            description: 'Assessment of sustained attention, selective attention, and concentration abilities during task performance',
            clinicalFocus: 'Attentional Processing'
        },
        {
            name: 'orientation',
            title: 'Spatial-Temporal Orientation',
            icon: <Explore sx={{ fontSize: 32, color: 'white' }} />,
            color: '#fce7f3', // Soft pink
            gradient: 'linear-gradient(135deg, #fce7f3 0%, #fed7d7 100%)',
            description: 'Evaluation of awareness and understanding of person, place, time, and situational context',
            clinicalFocus: 'Orientation Assessment'
        },
        {
            name: 'memory',
            title: 'Memory Function',
            icon: <Memory sx={{ fontSize: 32, color: 'white' }} />,
            color: '#dbeafe', // Soft blue
            gradient: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
            description: 'Comprehensive evaluation of working memory, short-term recall, and long-term memory consolidation',
            clinicalFocus: 'Memory Systems'
        },
        {
            name: 'conceptFormation',
            title: 'Concept Formation',
            icon: <Category sx={{ fontSize: 32, color: 'white' }} />,
            color: '#d1fae5', // Soft green
            gradient: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
            description: 'Assessment of understanding and application of shape, size, color, number, and categorical concepts',
            clinicalFocus: 'Conceptual Thinking'
        },
        {
            name: 'figureGroundPerception',
            title: 'Figure-Ground Perception',
            icon: <Visibility sx={{ fontSize: 32, color: 'white' }} />,
            color: '#fef3c7', // Soft amber
            gradient: 'linear-gradient(135deg, #fef3c7 0%, #fed7aa 100%)',
            description: 'Evaluation of ability to visually distinguish foreground objects from background elements',
            clinicalFocus: 'Visual Processing'
        },
        {
            name: 'bodyScheme',
            title: 'Body Schema Awareness',
            icon: <AccessibilityNew sx={{ fontSize: 32, color: 'white' }} />,
            color: '#ede9fe', // Soft purple
            gradient: 'linear-gradient(135deg, #ede9fe 0%, #e0e7ff 100%)',
            description: 'Assessment of body awareness, spatial relationships, and understanding of body part connections',
            clinicalFocus: 'Body Awareness'
        },
        {
            name: 'judgment',
            title: 'Clinical Judgment',
            icon: <Balance sx={{ fontSize: 32, color: 'white' }} />,
            color: '#f0fdfa', // Soft teal
            gradient: 'linear-gradient(135deg, #f0fdfa 0%, #ccfbf1 100%)',
            description: 'Evaluation of decision-making abilities, reasoning skills, and clinical judgment capacity',
            clinicalFocus: 'Reasoning Assessment'
        },
        {
            name: 'planningOrganization',
            title: 'Executive Planning',
            icon: <EventNote sx={{ fontSize: 32, color: 'white' }} />,
            color: '#fdf2f8', // Soft rose
            gradient: 'linear-gradient(135deg, #fdf2f8 0%, #fce7f3 100%)',
            description: 'Assessment of executive function, organizational skills, and strategic planning abilities',
            clinicalFocus: 'Executive Function'
        },
        {
            name: 'problemSolving',
            title: 'Problem-Solving Skills',
            icon: <Psychology sx={{ fontSize: 32, color: 'white' }} />,
            color: '#f0f9ff', // Soft sky
            gradient: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
            description: 'Evaluation of analytical thinking, problem-solving strategies, and solution implementation',
            clinicalFocus: 'Cognitive Processing'
        }
    ];

    const statusOptions = ['excellent', 'good', 'fair', 'poor', 'impaired', 'developing', 'emerging', 'appropriate', 'delayed'];

    return (
        <Box sx={{
            background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)',
            p: 4,
            borderRadius: 3,
            minHeight: '100vh'
        }}>
            <Grid container spacing={3}>
                {cognitiveCategories.map((category) => (
                    <Grid size={{ xs: 12, md: 6, lg: 4 }} key={category.name}>
                        <StyledCard>
                            <StatusChip
                                label="Cognitive Assessment Required"
                                size="small"
                            />

                            <CardContent sx={{ p: 4, position: 'relative' }}>
                                <Box display="flex" flexDirection="column" alignItems="center" textAlign="center">
                                    <IconWrapper bgcolor={category.color} sx={{ background: category.gradient }}>
                                        {category.icon}
                                    </IconWrapper>

                                    <Typography variant="h6" fontWeight="600" color="#2d3748" sx={{ mb: 1 }}>
                                        {category.title}
                                    </Typography>
                                    <Chip
                                        label={category.clinicalFocus}
                                        size="small"
                                        variant="outlined"
                                        sx={{
                                            borderColor: '#a0aec0',
                                            color: '#4a5568',
                                            fontWeight: '500',
                                            mb: 2
                                        }}
                                    />
                                    <Typography variant="body2" color="#4a5568" sx={{ mb: 3, opacity: 0.8, lineHeight: 1.6 }}>
                                        {category.description}
                                    </Typography>
                                </Box>

                                <Grid container spacing={3}>
                                    <Grid size={{ xs: 12 }}>
                                        <FormControl fullWidth required>
                                            <InputLabel sx={{ fontWeight: '500', color: '#4a5568' }}>
                                                Assessment Status
                                            </InputLabel>
                                            <Select
                                                value={cognitiveData[category.name]?.status || ''}
                                                onChange={(e) => handleChange(category.name, 'status', e.target.value)}
                                                label="Assessment Status"
                                                sx={{
                                                    borderRadius: '12px',
                                                    '& .MuiOutlinedInput-root': {
                                                        borderRadius: '12px',
                                                        backgroundColor: 'rgba(255,255,255,0.8)',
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

                                    <Grid size={{ xs: 12 }}>
                                        <TextField
                                            fullWidth
                                            label="Clinical Assessment Notes"
                                            multiline
                                            rows={3}
                                            value={cognitiveData[category.name]?.remarks || ''}
                                            onChange={(e) => handleChange(category.name, 'remarks', e.target.value)}
                                            placeholder={`Document detailed ${category.title.toLowerCase()} findings, behavioral observations, test results, and clinical recommendations for therapeutic intervention...`}
                                            sx={{
                                                '& .MuiOutlinedInput-root': {
                                                    borderRadius: '12px',
                                                    backgroundColor: 'rgba(255,255,255,0.8)',
                                                }
                                            }}
                                        />
                                    </Grid>
                                </Grid>
                            </CardContent>
                        </StyledCard>
                    </Grid>
                ))}
            </Grid>

            <Box sx={{ mt: 4, p: 3, backgroundColor: 'rgba(255,255,255,0.6)', borderRadius: 3 }}>
                <Box display="flex" alignItems="center" justifyContent="center" gap={2} mb={2}>
                    <Psychology sx={{ fontSize: 28, color: '#4a5568' }} />
                    <Typography variant="h6" fontWeight="600" color="#2d3748">
                        Cognitive Assessment Protocol
                    </Typography>
                </Box>
                <Typography variant="body2" color="#4a5568" sx={{ textAlign: 'center', lineHeight: 1.6 }}>
                    Complete comprehensive cognitive-perceptual evaluation across all domains. Document findings with clinical precision, noting developmental patterns and areas requiring intervention. Consider standardized assessment tools for objective measurement.
                </Typography>
            </Box>
        </Box>
    );
};

export default CognitiveEvaluationSection;
