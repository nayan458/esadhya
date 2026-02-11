// src/modules/assessments/speech-therapy-assessment/sections/LanguageAssessmentSection.jsx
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
    Assessment,
    Psychology,
    Chat,
    Language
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

const IconWrapper = styled(Box)(({ theme }) => ({
    width: '60px',
    height: '60px',
    borderRadius: '18px',
    background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing(3),
}));

const LanguageAssessmentSection = ({ formData, updateFormData }) => {
    const languageData = formData.languageAssessment || {};

    const handleChange = (field, value) => {
        const updatedLanguage = {
            ...languageData,
            [field]: value
        };
        updateFormData('languageAssessment', updatedLanguage);
    };

    const delayOptions = ['Present', 'Absent', 'Suspected', 'Cannot Determine'];
    const modeOptions = ['Verbal', 'Non-verbal', 'Mixed', 'Gestural'];
    const skillOptions = ['Present', 'Absent', 'Emerging', 'Developing'];

    return (
        <Box sx={{
            background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)',
            p: 4,
            borderRadius: 3
        }}>
            {/* LAT Screening Results */}
            <StyledCard sx={{ mb: 4 }}>
                <CardContent sx={{ p: 4 }}>
                    <Box display="flex" alignItems="center" mb={4}>
                        <IconWrapper>
                            <Assessment sx={{ fontSize: 34, color: '#4a5568' }} />
                        </IconWrapper>
                        <Box flex={1}>
                            <Typography variant="h5" fontWeight="600" color="#2d3748" sx={{ mb: 1 }}>
                                Language Assessment Tool (LAT) Screening
                            </Typography>
                            <Chip
                                label="Standardized Language Evaluation"
                                variant="outlined"
                                sx={{
                                    borderColor: '#4f46e5',
                                    color: '#4f46e5',
                                    fontWeight: '600',
                                }}
                            />
                        </Box>
                    </Box>

                    <Grid container spacing={4}>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <FormControl fullWidth required>
                                <InputLabel sx={{ fontWeight: '500', color: '#4a5568' }}>
                                    Language Delay Status
                                </InputLabel>
                                <Select
                                    value={languageData.latDelay || ''}
                                    onChange={(e) => handleChange('latDelay', e.target.value)}
                                    label="Language Delay Status"
                                    sx={{
                                        borderRadius: '12px',
                                        backgroundColor: 'rgba(255,255,255,0.8)',
                                    }}
                                >
                                    {delayOptions.map((option) => (
                                        <MenuItem key={option} value={option}>
                                            {option}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>

                        <Grid size={{ xs: 12, md: 4 }}>
                            <TextField
                                fullWidth
                                label="Receptive Language Level (months)"
                                type="number"
                                value={languageData.receptiveLevel || ''}
                                onChange={(e) => handleChange('receptiveLevel', e.target.value)}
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
                        </Grid>

                        <Grid size={{ xs: 12, md: 4 }}>
                            <TextField
                                fullWidth
                                label="Expressive Language Level (months)"
                                type="number"
                                value={languageData.expressiveLevel || ''}
                                onChange={(e) => handleChange('expressiveLevel', e.target.value)}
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
                        </Grid>
                    </Grid>
                </CardContent>
            </StyledCard>

            {/* Communication Functions */}
            <StyledCard sx={{ mb: 4 }}>
                <CardContent sx={{ p: 4 }}>
                    <Box display="flex" alignItems="center" mb={3}>
                        <Box
                            sx={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '12px',
                                background: 'linear-gradient(135deg, #fce7f3 0%, #fed7d7 100%)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                mr: 3,
                            }}
                        >
                            <Chat sx={{ fontSize: 28, color: '#4a5568' }} />
                        </Box>
                        <Box>
                            <Typography variant="h6" fontWeight="600" color="#2d3748" sx={{ mb: 1 }}>
                                Communication Functions & Usage
                            </Typography>
                            <Chip
                                label="Pragmatic Language Skills"
                                size="small"
                                variant="outlined"
                                sx={{
                                    borderColor: '#a0aec0',
                                    color: '#4a5568',
                                    fontWeight: '500',
                                }}
                            />
                        </Box>
                    </Box>

                    <Grid container spacing={3}>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormControl fullWidth>
                                <InputLabel sx={{ fontWeight: '500', color: '#4a5568' }}>
                                    Primary Mode of Expression
                                </InputLabel>
                                <Select
                                    value={languageData.modeOfExpression || ''}
                                    onChange={(e) => handleChange('modeOfExpression', e.target.value)}
                                    label="Primary Mode of Expression"
                                    sx={{
                                        borderRadius: '12px',
                                        backgroundColor: 'rgba(255,255,255,0.8)',
                                    }}
                                >
                                    {modeOptions.map((option) => (
                                        <MenuItem key={option} value={option}>
                                            {option}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField
                                fullWidth
                                label="Communicative Functions Observed"
                                value={languageData.communicativeFunctions || ''}
                                onChange={(e) => handleChange('communicativeFunctions', e.target.value)}
                                placeholder="e.g., Requesting, Commenting, Protesting..."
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
                        </Grid>

                        {/* Conversational Skills */}
                        <Grid size={{ xs: 12 }}>
                            <Typography variant="subtitle1" fontWeight="600" color="#2d3748" sx={{ mb: 2 }}>
                                Conversational Skills Assessment
                            </Typography>
                            <Grid container spacing={2}>
                                {[
                                    { name: 'topicInitiation', label: 'Topic Initiation' },
                                    { name: 'turnTaking', label: 'Turn Taking' },
                                    { name: 'topicMaintenance', label: 'Topic Maintenance' }
                                ].map((skill) => (
                                    <Grid size={{ xs: 12, md: 4 }} key={skill.name}>
                                        <FormControl fullWidth size="small">
                                            <InputLabel sx={{ fontWeight: '500' }}>
                                                {skill.label}
                                            </InputLabel>
                                            <Select
                                                value={languageData[skill.name] || ''}
                                                onChange={(e) => handleChange(skill.name, e.target.value)}
                                                label={skill.label}
                                                sx={{
                                                    borderRadius: '10px',
                                                    backgroundColor: 'rgba(255,255,255,0.8)',
                                                }}
                                            >
                                                {skillOptions.map((option) => (
                                                    <MenuItem key={option} value={option}>
                                                        {option}
                                                    </MenuItem>
                                                ))}
                                            </Select>
                                        </FormControl>
                                    </Grid>
                                ))}
                            </Grid>
                        </Grid>
                    </Grid>
                </CardContent>
            </StyledCard>

            {/* Comprehensive Language Notes */}
            <StyledCard>
                <CardContent sx={{ p: 4 }}>
                    <Box display="flex" alignItems="center" mb={3}>
                        <Box
                            sx={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '12px',
                                background: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                mr: 3,
                            }}
                        >
                            <Language sx={{ fontSize: 28, color: '#4a5568' }} />
                        </Box>
                        <Typography variant="h6" fontWeight="600" color="#2d3748">
                            Comprehensive Language Assessment Notes
                        </Typography>
                    </Box>

                    <TextField
                        fullWidth
                        label="Detailed Language Assessment Findings"
                        multiline
                        rows={6}
                        value={languageData.comprehensiveNotes || ''}
                        onChange={(e) => handleChange('comprehensiveNotes', e.target.value)}
                        placeholder="Document detailed findings on comprehension, expression, vocabulary, grammar, syntax, semantics, and pragmatic language skills. Include specific examples and behavioral observations..."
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

            <Box sx={{ mt: 4, p: 3, backgroundColor: 'rgba(255,255,255,0.6)', borderRadius: 3 }}>
                <Box display="flex" alignItems="center" justifyContent="center" gap={2} mb={2}>
                    <Assessment sx={{ fontSize: 28, color: '#4a5568' }} />
                    <Typography variant="h6" fontWeight="600" color="#2d3748">
                        Language Assessment Protocol
                    </Typography>
                </Box>
                <Typography variant="body2" color="#4a5568" sx={{ textAlign: 'center', lineHeight: 1.6 }}>
                    Comprehensive evaluation of receptive and expressive language abilities, communication functions, and pragmatic skills. Essential for identifying language disorders and planning targeted interventions.
                </Typography>
            </Box>
        </Box>
    );
};

export default LanguageAssessmentSection;
