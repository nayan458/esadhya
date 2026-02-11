// src/modules/assessments/speech-therapy-assessment/sections/PlayDevelopmentSection.jsx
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
    Timer,
    Psychology,
    Group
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

const PlayCard = styled(Card)(({ theme, bgcolor }) => ({
    borderRadius: '12px',
    background: `linear-gradient(145deg, ${bgcolor} 0%, ${bgcolor}dd 100%)`,
    border: '1px solid rgba(0,0,0,0.05)',
    transition: 'all 0.3s ease-in-out',
    '&:hover': {
        transform: 'translateY(-2px)',
        boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
    }
}));

const PlayDevelopmentSection = ({ formData, updateFormData }) => {
    const playData = formData.playDevelopment || {};

    const handleChange = (field, value) => {
        const updatedPlay = {
            ...playData,
            [field]: value
        };
        updateFormData('playDevelopment', updatedPlay);
    };

    const playStages = [
        {
            name: 'exploratoryPlay',
            title: 'Exploratory Play',
            ageRange: '0-9 months',
            description: 'Mouthing, touching, and feeling objects to explore their properties',
            color: '#fce7f3'
        },
        {
            name: 'relationalPlay',
            title: 'Relational Play',
            ageRange: '9-15 months',
            description: 'Relating objects to each other (e.g., putting blocks in containers)',
            color: '#dbeafe'
        },
        {
            name: 'pretendPlay',
            title: 'Pretend Play',
            ageRange: '15+ months',
            description: 'Pretending objects have life and dramatizing with them (e.g., feeding a doll)',
            color: '#d1fae5'
        },
        {
            name: 'constructivePlay',
            title: 'Constructive Play',
            ageRange: '2+ years',
            description: 'Using materials to create something for the enjoyment of making it',
            color: '#fef3c7'
        }
    ];

    const statusOptions = ['Observed', 'Not Observed', 'Emerging', 'Age Appropriate', 'Delayed'];

    return (
        <Box sx={{
            background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)',
            p: 4,
            borderRadius: 3
        }}>
            {/* Play Assessment Overview */}
            <StyledCard sx={{ mb: 4 }}>
                <CardContent sx={{ p: 4 }}>
                    <Box display="flex" alignItems="center" mb={4}>
                        <Box
                            sx={{
                                width: '60px',
                                height: '60px',
                                borderRadius: '18px',
                                background: 'linear-gradient(135deg, #fef3c7 0%, #fed7aa 100%)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                mr: 3,
                            }}
                        >
                            <SportsEsports sx={{ fontSize: 34, color: '#92400e' }} />
                        </Box>
                        <Box flex={1}>
                            <Typography variant="h5" fontWeight="600" color="#2d3748" sx={{ mb: 1 }}>
                                Play Development Assessment
                            </Typography>
                            <Chip
                                label="Social-Communication Through Play"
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
                        {/* Play Session Length */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box display="flex" alignItems="center" gap={2} mb={2}>
                                <Timer sx={{ fontSize: 20, color: '#4a5568' }} />
                                <Typography variant="subtitle2" fontWeight="600" color="#2d3748">
                                    Length of Play Session
                                </Typography>
                            </Box>
                            <TextField
                                fullWidth
                                label="Duration (minutes)"
                                value={playData.sessionLength || ''}
                                onChange={(e) => handleChange('sessionLength', e.target.value)}
                                placeholder="e.g., 10-15 minutes"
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

                        {/* Attention Span */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box display="flex" alignItems="center" gap={2} mb={2}>
                                <Psychology sx={{ fontSize: 20, color: '#4a5568' }} />
                                <Typography variant="subtitle2" fontWeight="600" color="#2d3748">
                                    Attention Span During Play
                                </Typography>
                            </Box>
                            <FormControl fullWidth>
                                <InputLabel sx={{ fontWeight: '500', color: '#4a5568' }}>
                                    Sustained Attention
                                </InputLabel>
                                <Select
                                    value={playData.attentionSpan || ''}
                                    onChange={(e) => handleChange('attentionSpan', e.target.value)}
                                    label="Sustained Attention"
                                    sx={{
                                        borderRadius: '12px',
                                        backgroundColor: 'rgba(255,255,255,0.8)',
                                    }}
                                >
                                    {['Brief (< 2 min)', 'Short (2-5 min)', 'Moderate (5-10 min)', 'Extended (> 10 min)'].map((option) => (
                                        <MenuItem key={option} value={option}>
                                            {option}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                    </Grid>
                </CardContent>
            </StyledCard>

            {/* Play Stages Assessment */}
            <StyledCard sx={{ mb: 4 }}>
                <CardContent sx={{ p: 4 }}>
                    <Typography variant="h6" fontWeight="600" color="#2d3748" sx={{ mb: 3 }}>
                        Developmental Play Stages
                    </Typography>

                    <Grid container spacing={3}>
                        {playStages.map((stage) => (
                            <Grid size={{ xs: 12, md: 6 }} key={stage.name}>
                                <PlayCard bgcolor={stage.color}>
                                    <CardContent sx={{ p: 3 }}>
                                        <Box mb={2}>
                                            <Typography variant="h6" fontWeight="600" color="#2d3748" sx={{ mb: 0.5 }}>
                                                {stage.title}
                                            </Typography>
                                            <Typography variant="caption" color="#4a5568" fontWeight="500">
                                                {stage.ageRange}
                                            </Typography>
                                        </Box>

                                        <Typography variant="body2" color="#4a5568" sx={{ mb: 3, opacity: 0.8, lineHeight: 1.5 }}>
                                            {stage.description}
                                        </Typography>

                                        <FormControl fullWidth size="small">
                                            <InputLabel sx={{ fontWeight: '500' }}>
                                                Observation Status
                                            </InputLabel>
                                            <Select
                                                value={playData[stage.name] || ''}
                                                onChange={(e) => handleChange(stage.name, e.target.value)}
                                                label="Observation Status"
                                                sx={{
                                                    borderRadius: '10px',
                                                    backgroundColor: 'rgba(255,255,255,0.8)',
                                                }}
                                            >
                                                {statusOptions.map((option) => (
                                                    <MenuItem key={option} value={option}>
                                                        {option}
                                                    </MenuItem>
                                                ))}
                                            </Select>
                                        </FormControl>
                                    </CardContent>
                                </PlayCard>
                            </Grid>
                        ))}
                    </Grid>
                </CardContent>
            </StyledCard>

            {/* Social Interaction During Play */}
            <StyledCard>
                <CardContent sx={{ p: 4 }}>
                    <Box display="flex" alignItems="center" mb={3}>
                        <Box
                            sx={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '12px',
                                background: 'linear-gradient(135deg, #ede9fe 0%, #e0e7ff 100%)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                mr: 3,
                            }}
                        >
                            <Group sx={{ fontSize: 28, color: '#4a5568' }} />
                        </Box>
                        <Typography variant="h6" fontWeight="600" color="#2d3748">
                            Social Interaction & Communication During Play
                        </Typography>
                    </Box>

                    <TextField
                        fullWidth
                        label="Play-Based Communication Observations"
                        multiline
                        rows={5}
                        value={playData.socialInteraction || ''}
                        onChange={(e) => handleChange('socialInteraction', e.target.value)}
                        placeholder="Document social engagement, turn-taking, joint attention, imitation, communication attempts, and interaction patterns observed during play activities..."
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
                    <SportsEsports sx={{ fontSize: 28, color: '#4a5568' }} />
                    <Typography variant="h6" fontWeight="600" color="#2d3748">
                        Play Assessment Protocol
                    </Typography>
                </Box>
                <Typography variant="body2" color="#4a5568" sx={{ textAlign: 'center', lineHeight: 1.6 }}>
                    Play-based assessment provides crucial insights into social-communication development, cognitive abilities, and overall developmental progress. Essential for understanding functional communication in natural contexts.
                </Typography>
            </Box>
        </Box>
    );
};

export default PlayDevelopmentSection;
