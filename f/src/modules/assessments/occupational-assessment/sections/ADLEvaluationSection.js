// src/components/sections/ADLEvaluationSection.jsx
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
    CleaningServices,
    DirectionsWalk,
    ChatBubbleOutline,
    Build,
    Home,
    Public,
    SelfImprovement,
    AssignmentInd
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

const ADLEvaluationSection = ({ formData, updateFormData }) => {
    const adlData = formData.adlEvaluation || {};

    const handleChange = (field, subfield, value) => {
        const updatedADL = {
            ...adlData,
            [field]: {
                ...adlData[field],
                [subfield]: value
            }
        };
        updateFormData('adlEvaluation', updatedADL);
    };

    const adlCategories = [
        {
            name: 'selfCare',
            title: 'Personal Self-Care Activities',
            icon: <CleaningServices sx={{ fontSize: 34, color: 'white' }} />,
            color: '#c7d2fe', // Soft lavender
            gradient: 'linear-gradient(135deg, #c7d2fe 0%, #ddd6fe 100%)',
            description: 'Assessment of personal hygiene, grooming, dressing, feeding, and basic self-maintenance skills essential for daily independence',
            clinicalFocus: 'Basic ADL Skills'
        },
        {
            name: 'mobility',
            title: 'Functional Mobility Skills',
            icon: <DirectionsWalk sx={{ fontSize: 34, color: 'white' }} />,
            color: '#fce7f3', // Soft pink
            gradient: 'linear-gradient(135deg, #fce7f3 0%, #fed7d7 100%)',
            description: 'Evaluation of movement capabilities, transfers, ambulation, and transportation skills within various environmental contexts',
            clinicalFocus: 'Mobility Assessment'
        },
        {
            name: 'communication',
            title: 'Communication Competence',
            icon: <ChatBubbleOutline sx={{ fontSize: 34, color: 'white' }} />,
            color: '#dbeafe', // Soft blue
            gradient: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
            description: 'Assessment of verbal and non-verbal communication abilities, social interaction skills, and assistive technology use',
            clinicalFocus: 'Communication Skills'
        },
        {
            name: 'environmentalManipulation',
            title: 'Environmental Interaction',
            icon: <Build sx={{ fontSize: 34, color: 'white' }} />,
            color: '#d1fae5', // Soft green
            gradient: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
            description: 'Evaluation of ability to interact with environmental controls, adaptive equipment, and technological interfaces',
            clinicalFocus: 'Environmental Access'
        },
        {
            name: 'homeManagement',
            title: 'Instrumental ADL Skills',
            icon: <Home sx={{ fontSize: 34, color: 'white' }} />,
            color: '#fef3c7', // Soft amber
            gradient: 'linear-gradient(135deg, #fef3c7 0%, #fed7aa 100%)',
            description: 'Assessment of complex household management tasks, meal preparation, cleaning, and domestic responsibilities',
            clinicalFocus: 'IADL Assessment'
        },
        {
            name: 'communityLivingSkills',
            title: 'Community Participation',
            icon: <Public sx={{ fontSize: 34, color: 'white' }} />,
            color: '#ede9fe', // Soft purple
            gradient: 'linear-gradient(135deg, #ede9fe 0%, #e0e7ff 100%)',
            description: 'Evaluation of community integration skills, social participation, and independent living capabilities within societal contexts',
            clinicalFocus: 'Community Integration'
        }
    ];

    const statusOptions = [
        'independent',
        'modified independent',
        'supervised',
        'minimal assistance',
        'moderate assistance',
        'maximal assistance',
        'dependent',
        'not age appropriate',
        'developing'
    ];

    return (
        <Box sx={{
            background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)',
            p: 4,
            borderRadius: 3,
            minHeight: '100vh'
        }}>
            
            <Grid container spacing={3}>
                {adlCategories.map((category) => (
                    <Grid size={{ xs: 12, md: 6 }} key={category.name}>
                        <StyledCard>
                            <StatusChip
                                label="Functional Assessment Required"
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
                                                Functional Independence Level
                                            </InputLabel>
                                            <Select
                                                value={adlData[category.name]?.status || ''}
                                                onChange={(e) => handleChange(category.name, 'status', e.target.value)}
                                                label="Functional Independence Level"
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
                                            label="Clinical Assessment Documentation"
                                            multiline
                                            rows={4}
                                            value={adlData[category.name]?.remarks || ''}
                                            onChange={(e) => handleChange(category.name, 'remarks', e.target.value)}
                                            placeholder={`Document comprehensive ${category.title.toLowerCase()} assessment findings, functional limitations, adaptive strategies, environmental modifications, and therapeutic recommendations for enhanced independence...`}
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
                    <AssignmentInd sx={{ fontSize: 28, color: '#4a5568' }} />
                    <Typography variant="h6" fontWeight="600" color="#2d3748">
                        ADL Assessment Protocol
                    </Typography>
                </Box>
                <Typography variant="body2" color="#4a5568" sx={{ textAlign: 'center', lineHeight: 1.6 }}>
                    Complete comprehensive ADL evaluation across all functional domains. Document independence levels with clinical precision, noting adaptive strategies and environmental factors. Consider standardized assessment tools (FIM, COPM) for objective measurement and outcome tracking.
                </Typography>
            </Box>
        </Box>
    );
};

export default ADLEvaluationSection;
