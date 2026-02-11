// src/components/sections/SensoryEvaluationSection.jsx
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
    Visibility,
    Hearing,
    AirOutlined,
    RestaurantMenu,
    TouchApp,
    SelfImprovement,
    RotateLeft,
    Sensors,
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

const SensoryEvaluationSection = ({ formData, updateFormData }) => {
    const sensoryData = formData.sensoryEvaluation || {};

    const handleChange = (field, subfield, value) => {
        const updatedSensory = {
            ...sensoryData,
            [field]: {
                ...sensoryData[field],
                [subfield]: value
            }
        };
        updateFormData('sensoryEvaluation', updatedSensory);
    };

    const sensoryCategories = [
        {
            name: 'visual',
            title: 'Visual Processing',
            icon: <Visibility sx={{ fontSize: 32, color: 'white' }} />,
            color: '#c7d2fe', // Soft lavender
            gradient: 'linear-gradient(135deg, #c7d2fe 0%, #ddd6fe 100%)',
            description: 'Sight & Visual Perception'
        },
        {
            name: 'auditory',
            title: 'Auditory Processing',
            icon: <Hearing sx={{ fontSize: 32, color: 'white' }} />,
            color: '#fce7f3', // Soft pink
            gradient: 'linear-gradient(135deg, #fce7f3 0%, #fed7d7 100%)',
            description: 'Hearing & Sound Processing'
        },
        {
            name: 'olfactory',
            title: 'Olfactory Function',
            icon: <AirOutlined sx={{ fontSize: 32, color: 'white' }} />,
            color: '#dbeafe', // Soft blue
            gradient: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
            description: 'Smell & Scent Detection'
        },
        {
            name: 'gustatory',
            title: 'Gustatory Response',
            icon: <RestaurantMenu sx={{ fontSize: 32, color: 'white' }} />,
            color: '#d1fae5', // Soft green
            gradient: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
            description: 'Taste & Oral Processing'
        },
        {
            name: 'tactile',
            title: 'Tactile Sensitivity',
            icon: <TouchApp sx={{ fontSize: 32, color: 'white' }} />,
            color: '#fef3c7', // Soft amber
            gradient: 'linear-gradient(135deg, #fef3c7 0%, #fed7aa 100%)',
            description: 'Touch & Texture Processing'
        },
        {
            name: 'proprioceptive',
            title: 'Proprioceptive Awareness',
            icon: <SelfImprovement sx={{ fontSize: 32, color: 'white' }} />,
            color: '#ede9fe', // Soft purple
            gradient: 'linear-gradient(135deg, #ede9fe 0%, #e0e7ff 100%)',
            description: 'Body Position Awareness'
        },
        {
            name: 'vestibular',
            title: 'Vestibular Function',
            icon: <RotateLeft sx={{ fontSize: 32, color: 'white' }} />,
            color: '#f0fdfa', // Soft teal
            gradient: 'linear-gradient(135deg, #f0fdfa 0%, #ccfbf1 100%)',
            description: 'Balance & Spatial Orientation'
        }
    ];

    const statusOptions = ['normal', 'impaired', 'absent', 'hypersensitive', 'hyposensitive', 'developing'];

    return (
        <Box sx={{
            background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)',
            p: 4,
            borderRadius: 3,
            minHeight: '100vh'
        }}>
            <Grid container spacing={3}>
                {sensoryCategories.map((category) => (
                    <Grid size={{ xs: 12, md: 6, lg: 4 }} key={category.name}>
                        <StyledCard>
                            <StatusChip
                                label="Assessment Required"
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
                                    <Typography variant="body2" color="#4a5568" sx={{ mb: 3, opacity: 0.8 }}>
                                        {category.description}
                                    </Typography>
                                </Box>

                                <Grid container spacing={3}>
                                    <Grid size={{ xs: 12 }}>
                                        <FormControl fullWidth required>
                                            <InputLabel sx={{ fontWeight: '500', color: '#4a5568' }}>
                                                Clinical Status
                                            </InputLabel>
                                            <Select
                                                value={sensoryData[category.name]?.status || ''}
                                                onChange={(e) => handleChange(category.name, 'status', e.target.value)}
                                                label="Clinical Status"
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
                                            value={sensoryData[category.name]?.remarks || ''}
                                            onChange={(e) => handleChange(category.name, 'remarks', e.target.value)}
                                            placeholder={`Document detailed ${category.title.toLowerCase()} findings, behavioral observations, and clinical recommendations...`}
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

        </Box>
    );
};

export default SensoryEvaluationSection;
