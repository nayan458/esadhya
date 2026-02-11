// src/components/sections/ComplaintsSection.jsx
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
    Feedback,
    History,
    LocalHospital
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
        boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
        transform: 'translateY(-4px)',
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

const ComplaintsSection = ({ formData, updateFormData }) => {

    const handleChange = (field, value) => {
        updateFormData(field, value);
    };

    const complaintsCategories = [
        {
            name: 'complaints',
            title: 'Primary Presenting Complaints',
            icon: <Feedback sx={{ fontSize: 34, color: 'white' }} />,
            color: '#fce7f3',
            placeholder: 'Document the primary concerns raised by parents/caregivers regarding the child\'s speech and language development...',
            description: 'Current communication difficulties'
        },
        {
            name: 'significantHistory',
            title: 'Significant Medical & Developmental History',
            icon: <History sx={{ fontSize: 34, color: 'white' }} />,
            color: '#dbeafe',
            placeholder: 'Include prenatal, perinatal, postnatal history, medical conditions, medications, hospitalizations...',
            description: 'Comprehensive background information'
        },
        {
            name: 'treatmentHistory',
            title: 'Previous Treatment & Interventions',
            icon: <LocalHospital sx={{ fontSize: 34, color: 'white' }} />,
            color: '#d1fae5',
            placeholder: 'List all previous speech therapy, occupational therapy, medical interventions, and outcomes...',
            description: 'Prior therapeutic services received'
        },
    ];

    return (
        <Box sx={{
            background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)',
            p: 4,
            borderRadius: 3,
            minHeight: '100vh'
        }}>
            <Grid container spacing={3}>
                {complaintsCategories.map((category) => (
                    <Grid size={{ xs: 12 }} key={category.name}>
                        <StyledCard>
                            <CardContent sx={{ p: 4 }}>
                                <Box display="flex" flexDirection="column" alignItems="center" textAlign="center" mb={3}>
                                    <IconWrapper bgcolor={category.color}>
                                        {category.icon}
                                    </IconWrapper>

                                    <Typography variant="h6" fontWeight="600" color="#2d3748" sx={{ mb: 1 }}>
                                        {category.title}
                                    </Typography>

                                    <Chip
                                        label={category.description}
                                        size="small"
                                        variant="outlined"
                                        sx={{
                                            borderColor: '#a0aec0',
                                            color: '#4a5568',
                                            fontWeight: '500',
                                            mb: 2
                                        }}
                                    />
                                </Box>

                                <TextField
                                    fullWidth
                                    label="Clinical Documentation"
                                    multiline
                                    rows={6}
                                    value={formData[category.name] || ''}
                                    onChange={(e) => handleChange(category.name, e.target.value)}
                                    placeholder={category.placeholder}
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
                    <Feedback sx={{ fontSize: 28, color: '#4a5568' }} />
                    <Typography variant="h6" fontWeight="600" color="#2d3748">
                        Case History Documentation Protocol
                    </Typography>
                </Box>
                <Typography variant="body2" color="#4a5568" sx={{ textAlign: 'center', lineHeight: 1.6 }}>
                    Comprehensive documentation of presenting concerns, developmental history, and previous interventions provides essential context for accurate assessment and treatment planning.
                </Typography>
            </Box>
        </Box>
    );
};

export default ComplaintsSection;
