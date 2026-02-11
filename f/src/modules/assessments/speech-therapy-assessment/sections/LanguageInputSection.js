// src/components/sections/LanguageInputSection.jsx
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
    Chip,
    Autocomplete
} from '@mui/material';
import {
    Language,
    People,
    Chat,
    Psychology,
    InteractionIcon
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
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    background: 'linear-gradient(135deg, #ddd6fe 0%, #c7d2fe 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing(3),
}));

const StatusChip = styled(Chip)(({ theme }) => ({
    backgroundColor: 'rgba(79, 70, 229, 0.1)',
    color: '#4f46e5',
    border: '1px solid rgba(79, 70, 229, 0.2)',
    fontWeight: '600',
}));

const LanguageInputSection = ({ formData, updateFormData }) => {
    const languageData = formData.languageInput || {};

    const handleChange = (field, value) => {
        const updatedLanguageInput = {
            ...languageData,
            [field]: value
        };
        updateFormData('languageInput', updatedLanguageInput);
    };

    // const handleChange = (field, value) => {
    //     updateFormData('languageInput', {
    //         ...formData.languageInput,
    //         homeLanguage: formData.languageInput?.homeLanguage || '',
    //         schoolLanguage: formData.languageInput?.schoolLanguage || '',
    //         preferredLanguage: formData.languageInput?.preferredLanguage || '',
    //         multilingualExposure: formData.languageInput?.multilingualExposure || '',
    //         languageEnvironment: formData.languageInput?.languageEnvironment || '',
    //         [field]: value
    //     });
    // };

    const languageOptions = [
        'English', 'Hindi', 'Telugu', 'Tamil', 'Bengali', 'Marathi', 'Malayalam', 'Kannada', 'Gujarati', 'Punjabi', 'Urdu'
    ];

    const quantityOptions = ['Frequent', 'Occasional'];
    const qualityOptions = ['Questions', 'Commands', 'Story Telling', 'Demand for correct production of speech'];

    return (
        <Box sx={{
            background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)',
            p: 4,
            borderRadius: 3
        }}>
            <StyledCard>
                <CardContent sx={{ p: 4 }}>
                    <Grid container spacing={4}>
                        {/* Languages Exposed To - with Select and Text field */}
                        <Grid size={{ xs: 12 }}>
                            <Box display="flex" alignItems="center" gap={2} mb={2}>
                                <Language sx={{ fontSize: 20, color: '#4a5568' }} />
                                <Typography variant="subtitle2" fontWeight="600" color="#2d3748">
                                    Languages Exposed To
                                </Typography>
                            </Box>
                            <Grid container spacing={2}>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Autocomplete
                                        freeSolo
                                        options={languageOptions}
                                        value={languageData.languagesExposed || ''}
                                        onChange={(event, newValue) => {
                                            handleChange('languagesExposed', newValue || '');
                                        }}
                                        onInputChange={(event, newInputValue) => {
                                            handleChange('languagesExposed', newInputValue);
                                        }}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                label="Select or type language"
                                                required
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
                                        )}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <TextField
                                        fullWidth
                                        label="Additional Language Details"
                                        value={languageData.languagesExposedDetails || ''}
                                        onChange={(e) => handleChange('languagesExposedDetails', e.target.value)}
                                        placeholder="Any additional language information..."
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
                        </Grid>

                        {/* Number of Models Available */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box display="flex" alignItems="center" gap={2} mb={2}>
                                <People sx={{ fontSize: 20, color: '#4a5568' }} />
                                <Typography variant="subtitle2" fontWeight="600" color="#2d3748">
                                    Number of Models Available
                                </Typography>
                            </Box>
                            <TextField
                                fullWidth
                                label="Communication Partners"
                                type="number"
                                value={languageData.numberOfModels || ''}
                                onChange={(e) => handleChange('numberOfModels', e.target.value)}
                                placeholder="e.g., 2-3 primary caregivers"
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

                        {/* Model-Child Interaction */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box display="flex" alignItems="center" gap={2} mb={2}>
                                <Chat sx={{ fontSize: 20, color: '#4a5568' }} />
                                <Typography variant="subtitle2" fontWeight="600" color="#2d3748">
                                    Model-Child Interaction
                                </Typography>
                            </Box>
                            <TextField
                                fullWidth
                                label="Interaction Description"
                                multiline
                                rows={2}
                                value={languageData.modelChildInteraction || ''}
                                onChange={(e) => handleChange('modelChildInteraction', e.target.value)}
                                placeholder="Describe the nature of interaction between models and child..."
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

                        {/* Quantity - with Select and Text field */}
                        <Grid size={{ xs: 12 }}>
                            <Box display="flex" alignItems="center" gap={2} mb={2}>
                                <Chat sx={{ fontSize: 20, color: '#4a5568' }} />
                                <Typography variant="subtitle2" fontWeight="600" color="#2d3748">
                                    Quantity
                                </Typography>
                            </Box>
                            <Grid container spacing={2}>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <FormControl fullWidth required>
                                        <InputLabel sx={{ fontWeight: '500', color: '#4a5568' }}>
                                            Daily Interaction Frequency
                                        </InputLabel>
                                        <Select
                                            value={languageData.interactionQuantity || ''}
                                            onChange={(e) => handleChange('interactionQuantity', e.target.value)}
                                            label="Daily Interaction Frequency"
                                            sx={{
                                                borderRadius: '12px',
                                                backgroundColor: 'rgba(255,255,255,0.8)',
                                            }}
                                        >
                                            {quantityOptions.map((option) => (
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
                                        label="Quantity Details"
                                        value={languageData.quantityDetails || ''}
                                        onChange={(e) => handleChange('quantityDetails', e.target.value)}
                                        placeholder="Additional details about interaction quantity..."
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
                        </Grid>

                        {/* Quality - with Select and Text field */}
                        <Grid size={{ xs: 12 }}>
                            <Box display="flex" alignItems="center" gap={2} mb={2}>
                                <Psychology sx={{ fontSize: 20, color: '#4a5568' }} />
                                <Typography variant="subtitle2" fontWeight="600" color="#2d3748">
                                    Quality
                                </Typography>
                            </Box>
                            <Grid container spacing={2}>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <FormControl fullWidth required>
                                        <InputLabel sx={{ fontWeight: '500', color: '#4a5568' }}>
                                            Communication Quality Assessment
                                        </InputLabel>
                                        <Select
                                            value={languageData.interactionQuality || ''}
                                            onChange={(e) => handleChange('interactionQuality', e.target.value)}
                                            label="Communication Quality Assessment"
                                            sx={{
                                                borderRadius: '12px',
                                                backgroundColor: 'rgba(255,255,255,0.8)',
                                            }}
                                        >
                                            {qualityOptions.map((option) => (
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
                                        label="Quality Details"
                                        value={languageData.qualityDetails || ''}
                                        onChange={(e) => handleChange('qualityDetails', e.target.value)}
                                        placeholder="Additional details about interaction quality..."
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
                        </Grid>

                        {/* Behaviors Observed */}
                        <Grid size={{ xs: 12 }}>
                            <Box display="flex" alignItems="center" gap={2} mb={2}>
                                <Psychology sx={{ fontSize: 20, color: '#4a5568' }} />
                                <Typography variant="subtitle2" fontWeight="600" color="#2d3748">
                                    Behaviors Observed
                                </Typography>
                            </Box>
                            <TextField
                                fullWidth
                                label="Communication Behaviors"
                                multiline
                                rows={3}
                                value={languageData.behaviorsObserved || ''}
                                onChange={(e) => handleChange('behaviorsObserved', e.target.value)}
                                placeholder="Document specific communication behaviors, preferences, challenges..."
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
        </Box>
    );
};

export default LanguageInputSection;
