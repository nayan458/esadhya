// src/components/sections/PlayEvaluationSection.jsx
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
    SportsEsports,
    Schedule,
    ChildFriendly,
    MenuBook,
    Psychology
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

const GuidelinesCard = styled(Card)(({ theme }) => ({
    borderRadius: '16px',
    background: 'linear-gradient(145deg, #f0f9ff 0%, #e0f2fe 100%)',
    border: '1px solid rgba(14, 165, 233, 0.2)',
    transition: 'all 0.3s ease-in-out',
    '&:hover': {
        boxShadow: '0 4px 20px rgba(14, 165, 233, 0.1)',
    }
}));

const IconWrapper = styled(Box)(({ theme, bgcolor }) => ({
    width: '64px',
    height: '64px',
    borderRadius: '18px',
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

const PlayEvaluationSection = ({ formData, updateFormData }) => {
    const playData = formData.playEvaluation || {};

    const handleChange = (field, subfield, value) => {
        const updatedPlay = {
            ...playData,
            [field]: {
                ...playData[field],
                [subfield]: value
            }
        };
        updateFormData('playEvaluation', updatedPlay);
    };

    const playCategories = [
        {
            name: 'typeStageOfPlay',
            title: 'Developmental Play Assessment',
            icon: <SportsEsports sx={{ fontSize: 36, color: 'white' }} />,
            color: '#c7d2fe', // Soft lavender
            gradient: 'linear-gradient(135deg, #c7d2fe 0%, #ddd6fe 100%)',
            description: 'Clinical evaluation of developmental play stages, social interaction patterns, and cognitive play complexity according to established developmental milestones',
            clinicalFocus: 'Play Development',
            statusOptions: [
                'solitary play',
                'parallel play',
                'associative play',
                'cooperative play',
                'functional play',
                'symbolic play',
                'constructive play',
                'games with rules'
            ]
        },
        {
            name: 'durationOfPlaySession',
            title: 'Attention & Engagement Analysis',
            icon: <Schedule sx={{ fontSize: 36, color: 'white' }} />,
            color: '#fce7f3', // Soft pink
            gradient: 'linear-gradient(135deg, #fce7f3 0%, #fed7d7 100%)',
            description: 'Assessment of sustained attention span, task engagement duration, and focus maintenance during structured and unstructured play activities',
            clinicalFocus: 'Attention Assessment',
            statusOptions: [
                '<5 minutes',
                '5-10 minutes',
                '10-15 minutes',
                '15-20 minutes',
                '20-30 minutes',
                '>30 minutes',
                'variable',
                'requires prompting'
            ]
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
                {playCategories.map((category) => (
                    <Grid size={{ xs: 12, md: 6 }} key={category.name}>
                        <StyledCard>
                            <StatusChip
                                label="Play Assessment Required"
                                size="small"
                            />

                            <CardContent sx={{ p: 4, position: 'relative' }}>
                                <Box display="flex" flexDirection="column" alignItems="center" textAlign="center">
                                    <IconWrapper bgcolor={category.color} sx={{ background: category.gradient }}>
                                        {category.icon}
                                    </IconWrapper>

                                    <Typography variant="h5" fontWeight="600" color="#2d3748" sx={{ mb: 1 }}>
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
                                            mb: 3
                                        }}
                                    />
                                    <Typography variant="body2" color="#4a5568" sx={{ mb: 4, opacity: 0.8, lineHeight: 1.6 }}>
                                        {category.description}
                                    </Typography>
                                </Box>

                                <Grid container spacing={3}>
                                    <Grid size={{ xs: 12 }}>
                                        <FormControl fullWidth required>
                                            <InputLabel sx={{ fontWeight: '500', color: '#4a5568' }}>
                                                Clinical Assessment Finding
                                            </InputLabel>
                                            <Select
                                                value={playData[category.name]?.status || ''}
                                                onChange={(e) => handleChange(category.name, 'status', e.target.value)}
                                                label="Clinical Assessment Finding"
                                                sx={{
                                                    borderRadius: '12px',
                                                    '& .MuiOutlinedInput-root': {
                                                        borderRadius: '12px',
                                                        backgroundColor: 'rgba(255,255,255,0.8)',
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

                                    <Grid size={{ xs: 12 }}>
                                        <TextField
                                            fullWidth
                                            label="Clinical Documentation"
                                            multiline
                                            rows={5}
                                            value={playData[category.name]?.remarks || ''}
                                            onChange={(e) => handleChange(category.name, 'remarks', e.target.value)}
                                            placeholder={`Document comprehensive clinical observations regarding ${category.title.toLowerCase()}, including behavioral patterns, social interactions, therapeutic implications, and recommendations for intervention strategies...`}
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

            {/* Enhanced Play Assessment Guidelines */}
            <Box sx={{ mt: 4 }}>
                <GuidelinesCard>
                    <CardContent sx={{ p: 4 }}>
                        <Box display="flex" alignItems="center" justifyContent="center" gap={2} mb={3}>
                            <MenuBook sx={{ fontSize: 32, color: '#0ea5e9' }} />
                            <Typography variant="h5" fontWeight="600" color="#0ea5e9">
                                Clinical Play Assessment Guidelines
                            </Typography>
                        </Box>

                        <Grid container spacing={4}>
                            <Grid size={{ xs: 12, md: 6 }}>
                                <Box sx={{
                                    p: 3,
                                    backgroundColor: 'rgba(255,255,255,0.6)',
                                    borderRadius: 2,
                                    border: '1px solid rgba(14, 165, 233, 0.1)'
                                }}>
                                    <Typography variant="h6" fontWeight="600" color="#2d3748" sx={{ mb: 2 }}>
                                        Developmental Play Progression:
                                    </Typography>
                                    <Typography variant="body2" color="#4a5568" sx={{ lineHeight: 1.8 }}>
                                        <strong>• 0-2 years:</strong> Solitary, functional play patterns<br />
                                        <strong>• 2-3 years:</strong> Parallel play emergence and development<br />
                                        <strong>• 3-4 years:</strong> Associative play skills developing<br />
                                        <strong>• 4+ years:</strong> Cooperative play and social interaction mastery
                                    </Typography>
                                </Box>
                            </Grid>
                            <Grid size={{ xs: 12, md: 6 }}>
                                <Box sx={{
                                    p: 3,
                                    backgroundColor: 'rgba(255,255,255,0.6)',
                                    borderRadius: 2,
                                    border: '1px solid rgba(14, 165, 233, 0.1)'
                                }}>
                                    <Typography variant="h6" fontWeight="600" color="#2d3748" sx={{ mb: 2 }}>
                                        Age-Appropriate Attention Spans:
                                    </Typography>
                                    <Typography variant="body2" color="#4a5568" sx={{ lineHeight: 1.8 }}>
                                        <strong>• 2-3 years:</strong> 6-9 minutes sustained focus<br />
                                        <strong>• 3-4 years:</strong> 8-12 minutes task engagement<br />
                                        <strong>• 4-5 years:</strong> 10-15 minutes attention maintenance<br />
                                        <strong>• 5+ years:</strong> 15+ minutes complex task focus
                                    </Typography>
                                </Box>
                            </Grid>
                        </Grid>

                        <Box sx={{ mt: 3, p: 3, backgroundColor: 'rgba(14, 165, 233, 0.05)', borderRadius: 2 }}>
                            <Box display="flex" alignItems="center" gap={2} mb={2}>
                                <Psychology sx={{ fontSize: 24, color: '#0ea5e9' }} />
                                <Typography variant="h6" fontWeight="600" color="#2d3748">
                                    Clinical Assessment Considerations
                                </Typography>
                            </Box>
                            <Typography variant="body2" color="#4a5568" sx={{ lineHeight: 1.6 }}>
                                Consider environmental factors, cultural influences, and individual developmental variations when conducting play assessments.
                                Document observations using standardized play assessment tools when appropriate. Integrate findings with broader developmental
                                evaluation for comprehensive therapeutic planning and intervention strategies.
                            </Typography>
                        </Box>
                    </CardContent>
                </GuidelinesCard>
            </Box>
        </Box>
    );
};

export default PlayEvaluationSection;
