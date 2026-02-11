// src/modules/assessments/speech-therapy-assessment/sections/DevelopmentalMilestonesSection.jsx
import React from 'react';
import {
    Grid,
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
    Timeline,
    ChildCare,
    RecordVoiceOver,
    Chat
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

const MilestoneCard = styled(Card)(({ theme, bgcolor }) => ({
    borderRadius: '12px',
    background: `linear-gradient(145deg, ${bgcolor} 0%, ${bgcolor}dd 100%)`,
    border: '1px solid rgba(0,0,0,0.05)',
    transition: 'all 0.3s ease-in-out',
    '&:hover': {
        transform: 'translateY(-2px)',
        boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
    }
}));

const DevelopmentalMilestonesSection = ({ formData, updateFormData }) => {
    const milestonesData = formData.developmentalMilestones || {};

    const handleChange = (milestone, value) => {
        const updatedMilestones = {
            ...milestonesData,
            [milestone]: value
        };
        updateFormData('developmentalMilestones', updatedMilestones);
    };

    const milestones = [
        {
            name: 'reflexiveUtterances',
            title: 'Reflexive Utterances',
            ageRange: '0-3 months',
            icon: <ChildCare sx={{ fontSize: 24, color: 'white' }} />,
            color: '#fce7f3',
            description: 'Crying patterns and early vocal reflexes'
        },
        {
            name: 'babbling',
            title: 'Babbling',
            ageRange: '3-8 months',
            icon: <RecordVoiceOver sx={{ fontSize: 24, color: 'white' }} />,
            color: '#dbeafe',
            description: 'Repetitive consonant-vowel combinations'
        },
        {
            name: 'jargon',
            title: 'Jargon',
            ageRange: '8-10 months',
            icon: <Chat sx={{ fontSize: 24, color: 'white' }} />,
            color: '#d1fae5',
            description: 'Speech-like sounds with intonation patterns'
        },
        {
            name: 'firstWords',
            title: 'First Words',
            ageRange: '12-18 months',
            icon: <RecordVoiceOver sx={{ fontSize: 24, color: 'white' }} />,
            color: '#fef3c7',
            description: 'Meaningful single word productions'
        },
        {
            name: 'phrases',
            title: 'Two-Word Phrases',
            ageRange: '2-2½ years',
            icon: <Chat sx={{ fontSize: 24, color: 'white' }} />,
            color: '#ede9fe',
            description: 'Combining words into simple phrases'
        },
        {
            name: 'sentenceLevel',
            title: 'Sentence Level Speech',
            ageRange: '3+ years',
            icon: <RecordVoiceOver sx={{ fontSize: 24, color: 'white' }} />,
            color: '#f0fdfa',
            description: 'Complex sentences and grammatical structures'
        }
    ];

    const statusOptions = ['Achieved', 'Emerging', 'Delayed', 'Not Yet', 'Cannot Assess'];

    return (
        <Box sx={{
            background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)',
            p: 4,
            borderRadius: 3
        }}>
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
                            <Timeline sx={{ fontSize: 34, color: '#92400e' }} />
                        </Box>
                        <Box flex={1}>
                            <Typography variant="h5" fontWeight="600" color="#2d3748" sx={{ mb: 1 }}>
                                Speech-Language Developmental Milestones
                            </Typography>
                            <Chip
                                label="Communication Development Timeline"
                                variant="outlined"
                                sx={{
                                    borderColor: '#4f46e5',
                                    color: '#4f46e5',
                                    fontWeight: '600',
                                }}
                            />
                        </Box>
                    </Box>

                    <Grid container spacing={3}>
                        {milestones.map((milestone, index) => (
                            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={milestone.name}>
                                <MilestoneCard bgcolor={milestone.color}>
                                    <CardContent sx={{ p: 3 }}>
                                        <Box display="flex" alignItems="center" mb={2}>
                                            <Box
                                                sx={{
                                                    width: '40px',
                                                    height: '40px',
                                                    borderRadius: '10px',
                                                    background: 'rgba(255,255,255,0.3)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    mr: 2,
                                                }}
                                            >
                                                {milestone.icon}
                                            </Box>
                                            <Box>
                                                <Typography variant="h6" fontWeight="600" color="#2d3748">
                                                    {milestone.title}
                                                </Typography>
                                                <Typography variant="caption" color="#4a5568" fontWeight="500">
                                                    {milestone.ageRange}
                                                </Typography>
                                            </Box>
                                        </Box>

                                        <Typography variant="body2" color="#4a5568" sx={{ mb: 3, opacity: 0.8 }}>
                                            {milestone.description}
                                        </Typography>

                                        <FormControl fullWidth size="small">
                                            <InputLabel sx={{ fontWeight: '500' }}>
                                                Development Status
                                            </InputLabel>
                                            <Select
                                                value={milestonesData[milestone.name] || ''}
                                                onChange={(e) => handleChange(milestone.name, e.target.value)}
                                                label="Development Status"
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
                                </MilestoneCard>
                            </Grid>
                        ))}
                    </Grid>
                </CardContent>
            </StyledCard>

            <Box sx={{ mt: 4, p: 3, backgroundColor: 'rgba(255,255,255,0.6)', borderRadius: 3 }}>
                <Box display="flex" alignItems="center" justifyContent="center" gap={2} mb={2}>
                    <Timeline sx={{ fontSize: 28, color: '#4a5568' }} />
                    <Typography variant="h6" fontWeight="600" color="#2d3748">
                        Developmental Milestone Assessment Protocol
                    </Typography>
                </Box>
                <Typography variant="body2" color="#4a5568" sx={{ textAlign: 'center', lineHeight: 1.6 }}>
                    Systematic evaluation of speech-language development across critical age ranges. Compare current abilities to typical developmental expectations for diagnostic and therapeutic planning.
                </Typography>
            </Box>
        </Box>
    );
};

export default DevelopmentalMilestonesSection;
