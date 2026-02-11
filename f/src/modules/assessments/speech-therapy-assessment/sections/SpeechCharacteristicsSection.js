// src/modules/assessments/speech-therapy-assessment/sections/SpeechCharacteristicsSection.jsx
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
    GraphicEq,
    VolumeUp,
    MusicNote,
    Speed,
    RecordVoiceOver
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

const SpeechCharacteristicsSection = ({ formData, updateFormData }) => {
    const speechData = formData.speechCharacteristics || {};

    const handleChange = (field, subfield, value) => {
        const updatedSpeech = {
            ...speechData,
            [field]: {
                ...speechData[field],
                [subfield]: value
            }
        };
        updateFormData('speechCharacteristics', updatedSpeech);
    };

    const speechCategories = [
        {
            name: 'pitch',
            title: 'Pitch Characteristics',
            icon: <MusicNote sx={{ fontSize: 32, color: 'white' }} />,
            color: '#fce7f3',
            description: 'Fundamental frequency patterns and pitch variations'
        },
        {
            name: 'loudness',
            title: 'Loudness & Intensity',
            icon: <VolumeUp sx={{ fontSize: 32, color: 'white' }} />,
            color: '#dbeafe',
            description: 'Voice volume and intensity control assessment'
        },
        {
            name: 'quality',
            title: 'Voice Quality',
            icon: <GraphicEq sx={{ fontSize: 32, color: 'white' }} />,
            color: '#d1fae5',
            description: 'Vocal quality, resonance, and clarity evaluation'
        },
        {
            name: 'fluency',
            title: 'Speech Fluency',
            icon: <Speed sx={{ fontSize: 32, color: 'white' }} />,
            color: '#fef3c7',
            description: 'Rate, rhythm, and fluency pattern assessment'
        }
    ];

    const statusOptions = ['Normal', 'Abnormal', 'Mild Deviation', 'Moderate Deviation', 'Severe Deviation'];
    const fluencyOptions = ['Fluent', 'Mild Disfluency', 'Moderate Disfluency', 'Severe Disfluency'];

    return (
        <Box sx={{
            background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)',
            p: 4,
            borderRadius: 3,
            minHeight: '100vh'
        }}>
            <Grid container spacing={3}>
                {speechCategories.map((category) => (
                    <Grid size={{ xs: 12, md: 6 }} key={category.name}>
                        <StyledCard>
                            <CardContent sx={{ p: 4 }}>
                                <Box display="flex" flexDirection="column" alignItems="center" textAlign="center">
                                    <IconWrapper bgcolor={category.color}>
                                        {category.icon}
                                    </IconWrapper>

                                    <Typography variant="h6" fontWeight="600" color="#2d3748" sx={{ mb: 1 }}>
                                        {category.title}
                                    </Typography>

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
                                                value={speechData[category.name]?.status || ''}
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
                                                {(category.name === 'fluency' ? fluencyOptions : statusOptions).map((option) => (
                                                    <MenuItem key={option} value={option}>
                                                        {option}
                                                    </MenuItem>
                                                ))}
                                            </Select>
                                        </FormControl>
                                    </Grid>

                                    <Grid size={{ xs: 12 }}>
                                        <TextField
                                            fullWidth
                                            label="Clinical Observations"
                                            multiline
                                            rows={3}
                                            value={speechData[category.name]?.remarks || ''}
                                            onChange={(e) => handleChange(category.name, 'remarks', e.target.value)}
                                            placeholder={`Document detailed ${category.title.toLowerCase()} observations and clinical findings...`}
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

            {/* Phonological/Articulation Errors Section */}
            <StyledCard sx={{ mt: 4 }}>
                <CardContent sx={{ p: 4 }}>
                    <Box display="flex" alignItems="center" mb={3}>
                        <IconWrapper bgcolor="#ede9fe">
                            <RecordVoiceOver sx={{ fontSize: 32, color: 'white' }} />
                        </IconWrapper>
                        <Box>
                            <Typography variant="h6" fontWeight="600" color="#2d3748" sx={{ mb: 1 }}>
                                Articulation & Phonological Patterns
                            </Typography>
                            <Chip
                                label="Sound Production Assessment"
                                size="small"
                                variant="outlined"
                                sx={{
                                    borderColor: '#4f46e5',
                                    color: '#4f46e5',
                                    fontWeight: '500',
                                }}
                            />
                        </Box>
                    </Box>

                    <TextField
                        fullWidth
                        label="Articulation Errors & Phonological Processes"
                        multiline
                        rows={6}
                        value={speechData.articulationErrors || ''}
                        onChange={(e) => handleChange('articulation', 'errors', e.target.value)}
                        placeholder="Document specific sound errors, phonological processes, substitutions, omissions, distortions, and additions. Include position in word (initial, medial, final) and consistency patterns..."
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
                    <GraphicEq sx={{ fontSize: 28, color: '#4a5568' }} />
                    <Typography variant="h6" fontWeight="600" color="#2d3748">
                        Speech Production Assessment Protocol
                    </Typography>
                </Box>
                <Typography variant="body2" color="#4a5568" sx={{ textAlign: 'center', lineHeight: 1.6 }}>
                    Comprehensive evaluation of voice parameters, fluency characteristics, and articulation patterns. Essential for identifying specific speech production deficits and planning targeted interventions.
                </Typography>
            </Box>
        </Box>
    );
};

export default SpeechCharacteristicsSection;
