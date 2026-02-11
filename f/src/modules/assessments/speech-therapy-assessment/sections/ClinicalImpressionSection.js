// src/modules/assessments/speech-therapy-assessment/sections/ClinicalImpressionSection.jsx
import React from 'react';
import {
    Grid,
    TextField,
    Box,
    Typography,
    Card,
    CardContent,
    Chip
} from '@mui/material';
import {
    Psychology,
    Assignment,
    TrendingUp
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';

const StyledCard = styled(Card)(({ theme }) => ({
    borderRadius: '16px',
    background: 'linear-gradient(145deg, #ffffff 0%, #f7fafc 100%)',
    border: '1px solid rgba(0,0,0,0.05)',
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
        background: 'linear-gradient(45deg, rgba(255,255,255,0.1) 0%, transparent 50%)',
        pointerEvents: 'none',
        opacity: 0.5,
    },
    '&:hover': {
        boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
        transform: 'translateY(-2px)',
    }
}));

const IconWrapper = styled(Box)(({ theme, bgcolor }) => ({
    width: '60px',
    height: '60px',
    borderRadius: '18px',
    background: `linear-gradient(135deg, ${bgcolor} 0%, ${bgcolor}dd 100%)`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing(2),
}));

const ClinicalImpressionSection = ({ formData, updateFormData }) => {
    const handleChange = (field, value) => {
        updateFormData(field, value);
    };

    const clinicalSections = [
        {
            name: 'clinicalImpression',
            title: 'Clinical Impression & Diagnostic Summary',
            icon: <Psychology sx={{ fontSize: 34, color: 'white' }} />,
            color: '#dbeafe',
            placeholder: 'Provide comprehensive clinical impression based on assessment findings. Include diagnostic impressions, severity levels, and functional impact on communication...',
            description: 'Professional diagnostic summary'
        },
        {
            name: 'interventionPlan',
            title: 'Speech-Language Intervention Plan',
            icon: <TrendingUp sx={{ fontSize: 34, color: 'white' }} />,
            color: '#d1fae5',
            placeholder: 'Outline detailed intervention goals, therapeutic approaches, recommended frequency/duration, home program recommendations, and follow-up schedule...',
            description: 'Comprehensive treatment planning'
        }
    ];

    return (
        <Box sx={{
            background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)',
            p: 4,
            borderRadius: 3,
            minHeight: '100vh'
        }}>
            <Grid container spacing={4}>
                {clinicalSections.map((section) => (
                    <Grid size={{ xs: 12 }} key={section.name}>
                        <StyledCard>
                            <CardContent sx={{ p: 4 }}>
                                <Box display="flex" flexDirection="column" alignItems="center" textAlign="center" mb={3}>
                                    <IconWrapper bgcolor={section.color}>
                                        {section.icon}
                                    </IconWrapper>

                                    <Typography variant="h5" fontWeight="600" color="#2d3748" sx={{ mb: 1 }}>
                                        {section.title}
                                    </Typography>

                                    <Chip
                                        label={section.description}
                                        variant="outlined"
                                        sx={{
                                            borderColor: '#4f46e5',
                                            color: '#4f46e5',
                                            fontWeight: '600',
                                            mb: 2
                                        }}
                                    />
                                </Box>

                                <TextField
                                    fullWidth
                                    label="Clinical Documentation"
                                    multiline
                                    rows={8}
                                    value={formData[section.name] || ''}
                                    onChange={(e) => handleChange(section.name, e.target.value)}
                                    placeholder={section.placeholder}
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '12px',
                                            backgroundColor: 'rgba(255,255,255,0.8)',
                                        },
                                        '& .MuiInputLabel-root': {
                                            fontWeight: '500',
                                            color: '#4a5568'
                                        }
                                    }}
                                />
                            </CardContent>
                        </StyledCard>
                    </Grid>
                ))}
            </Grid>

            <Box sx={{ mt: 4, p: 3, backgroundColor: 'rgba(255,255,255,0.6)', borderRadius: 3 }}>
                <Box display="flex" alignItems="center" justifyContent="center" gap={2} mb={2}>
                    <Assignment sx={{ fontSize: 28, color: '#4a5568' }} />
                    <Typography variant="h6" fontWeight="600" color="#2d3748">
                        Clinical Documentation Protocol
                    </Typography>
                </Box>
                <Typography variant="body2" color="#4a5568" sx={{ textAlign: 'center', lineHeight: 1.6 }}>
                    Professional clinical impression and evidence-based intervention planning. Document findings comprehensively to support diagnostic decisions and therapeutic recommendations.
                </Typography>
            </Box>
        </Box>
    );
};

export default ClinicalImpressionSection;
