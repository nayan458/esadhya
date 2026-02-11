// src/modules/assessments/speech-therapy-assessment/sections/SpeechMechanismSection.jsx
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
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Divider,
    RadioGroup,
    FormControlLabel,
    Radio
} from '@mui/material';
import {
    ExpandMore,
    Mood,
    RecordVoiceOver,
    Face,
    Build,
    Psychology
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';

const StyledAccordion = styled(Accordion)(({ theme }) => ({
    borderRadius: '16px !important',
    boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
    border: '1px solid rgba(0,0,0,0.04)',
    marginBottom: theme.spacing(3),
    background: 'linear-gradient(145deg, #ffffff 0%, #fafbfc 100%)',
    overflow: 'hidden',
    '&:before': {
        display: 'none',
    },
    '&.Mui-expanded': {
        margin: `0 0 ${theme.spacing(3)}px 0`,
        boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
    },
    '&:hover': {
        boxShadow: '0 3px 16px rgba(0,0,0,0.06)',
        transform: 'translateY(-1px)',
        transition: 'all 0.3s ease-in-out',
    }
}));

const StyledAccordionSummary = styled(AccordionSummary)(({ theme, bgcolor }) => ({
    borderRadius: '16px 16px 0 0',
    background: `linear-gradient(135deg, ${bgcolor} 0%, ${bgcolor}ee 100%)`,
    color: '#4a5568',
    minHeight: '72px',
    padding: theme.spacing(0, 3),
    position: 'relative',
    overflow: 'hidden',
    '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(45deg, rgba(255,255,255,0.3) 0%, transparent 50%)',
        pointerEvents: 'none',
    },
    '&.Mui-expanded': {
        minHeight: '72px',
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0,
    },
    '& .MuiAccordionSummary-content': {
        margin: '20px 0',
        alignItems: 'center',
        '&.Mui-expanded': {
            margin: '20px 0',
        }
    },
    '& .MuiAccordionSummary-expandIconWrapper': {
        color: '#4a5568',
        '&.Mui-expanded': {
            transform: 'rotate(180deg)',
        }
    }
}));

const ModernCard = styled(Card)(({ theme }) => ({
    background: 'linear-gradient(145deg, #ffffff 0%, #f7fafc 100%)',
    border: '1px solid rgba(0,0,0,0.05)',
    borderRadius: '12px',
    transition: 'all 0.3s ease-in-out',
    '&:hover': {
        boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
        transform: 'translateY(-1px)',
    }
}));

const IconWrapper = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    background: 'rgba(255,255,255,0.4)',
    backdropFilter: 'blur(10px)',
    marginRight: theme.spacing(2),
}));

const SpeechMechanismSection = ({ formData, updateFormData }) => {
    
    const speechMechanismData = formData.speechMechanism || {};

    const handleChange = (category, subfield, field, value) => {
        const updatedData = {
            ...speechMechanismData,
            [category]: {
                ...speechMechanismData[category],
                [subfield]: {
                    ...speechMechanismData[category]?.[subfield],
                    [field]: value
                }
            }
        };
        updateFormData('speechMechanism', updatedData);
    };

    const handleMainChange = (category, field, value) => {
        const updatedData = {
            ...speechMechanismData,
            [category]: {
                ...speechMechanismData[category],
                [field]: value
            }
        };
        updateFormData('speechMechanism', updatedData);
    };

    const mechanismCategories = [
        {
            name: 'lips',
            title: 'Lip Function & Mobility',
            icon: <Mood sx={{ fontSize: 28 }} />,
            bgColor: '#fce7f3',
            description: 'Assessment of lip strength, mobility, and coordination',
            chipLabel: 'Primary Assessment',
            subfields: [
                { name: 'protruding', label: 'Protruding(f)', options: ['Normal', 'Affected'] },
                { name: 'retracting', label: 'Retracting(f)', options: ['Normal', 'Affected'] },
                { name: 'spreading', label: 'Spreading', options: ['Normal', 'Affected'] },
                { name: 'rounding', label: 'Rounding', options: ['Normal', 'Affected'] }
            ],
            additionalOptions: ['Select', 'Cleft', 'Drooling', 'Asymmetry', 'Others']
        },
        {
            name: 'tongue',
            title: 'Tongue Movement & Control',
            icon: <RecordVoiceOver sx={{ fontSize: 28 }} />,
            bgColor: '#dbeafe',
            description: 'Evaluation of tongue positioning and articulation movements',
            chipLabel: 'Primary Assessment',
            subfields: [
                { name: 'pullingOut', label: 'Pulling out(f)', options: ['Normal', 'Affected'] },
                { name: 'takingBack', label: 'Taking Back(f)', options: ['Normal', 'Affected'] },
                { name: 'liftingUp', label: 'Lifting up(f)', options: ['Normal', 'Affected'] },
                { name: 'movingToSide', label: 'Moving to side(f)', options: ['Normal', 'Affected'] }
            ],
            additionalOptions: ['Select', 'Tongue Tie', 'Macroglossia', 'Microglossia', 'Tongue Thrust', 'Others']
        },
        {
            name: 'teeth',
            title: 'Dental Structure & Function',
            icon: <Face sx={{ fontSize: 28 }} />,
            bgColor: '#d1fae5',
            description: 'Assessment of dental alignment and speech impact',
            chipLabel: 'Primary Assessment',
            subfields: [
                { name: 'structure', label: 'Structure', options: ['Normal', 'Abnormal'] },
                { name: 'abilityToChew', label: 'Ability to chew(f)', options: ['Normal', 'Affected'] },
                { name: 'alignment', label: 'Alignment', options: ['Normal', 'Abnormal'] },
                { name: 'occlusion', label: 'Occlusion', options: ['Normal', 'Abnormal'] },
                { name: 'spacing', label: 'Spacing', options: ['Normal', 'Abnormal'] }
            ],
            additionalOptions: ['Select', 'Normal Bite', 'Under Bite', 'Over Bite', 'Cross Bite', 'Missing Teeth', 'Others']
        },
        {
            name: 'hardPalate',
            title: 'Hard Palate Structure',
            icon: <Build sx={{ fontSize: 28 }} />,
            bgColor: '#fef3c7',
            description: 'Examination of hard palate integrity',
            chipLabel: 'Primary Assessment',
            subfields: [
                { name: 'structure', label: 'Structure', options: ['Normal', 'Abnormal'] },
                { name: 'hardPalateFunction', label: 'Hard palate(f)', options: ['Normal', 'Abnormal'] }
            ],
            additionalOptions: ['Select', 'Cleft', 'High Arched', 'Low Arched', 'Wide', 'Narrow', 'Others']
        },
        {
            name: 'softPalate',
            title: 'Soft Palate & Velopharyngeal Function',
            icon: <RecordVoiceOver sx={{ fontSize: 28 }} />,
            bgColor: '#ede9fe',
            description: 'Assessment of soft palate movement and closure',
            chipLabel: 'Primary Assessment',
            subfields: [
                { name: 'structure', label: 'Structure', options: ['Normal', 'Abnormal'] },
                { name: 'movementDuringProduction', label: 'Movement during production of /a/', options: ['Normal', 'In Adequate', 'Sluggish', 'Deviated', 'Symmetrical', 'Asymmetrical', 'Others'], isDropdown: true }
            ],
            additionalOptions: ['Select', 'Cleft', 'Short Palate', 'Hypernasality', 'Others']
        },
        {
            name: 'jaw',
            title: 'Jaw Function & Coordination',
            icon: <Psychology sx={{ fontSize: 28 }} />,
            bgColor: '#f0fdfa',
            description: 'Evaluation of jaw mobility and coordination',
            chipLabel: 'Functional Assessment',
            subfields: [
                { name: 'structure', label: 'Structure', options: ['Normal', 'Abnormal'] },
                { name: 'jawFunction', label: 'Jaw(f)', options: ['Select', 'Normal', 'Deviation to R/L', 'Exaggerated', 'Others'], isDropdown: true },
                { name: 'abilityToSwallow', label: 'Ability to swallow(f)', options: ['Select', 'Saliva', 'Liquids', 'Solids', 'Others'], isDropdown: true },
                { name: 'abilityToSuckThroughStraw', label: 'Ability to suck through straw(f)', options: ['Select', 'Present', 'Difficult', 'Absent', 'Others'], isDropdown: true },
                { name: 'abilityToBlow', label: 'Ability to blow(f)', options: ['Select', 'Present', 'Difficult', 'Absent', 'Others'], isDropdown: true }
            ],
            additionalOptions: ['Select', 'Micrognathia', 'Macrognathia', 'Symmetrical', 'Asymmetrical', 'Others']
        }
    ];

    return (
        <Box sx={{ background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)', p: 3, borderRadius: 3 }}>
            <Grid container spacing={3}>
                {mechanismCategories.map((category) => (
                    <Grid size={{ xs: 12 }} key={category.name}>
                        <StyledAccordion>
                            <StyledAccordionSummary
                                expandIcon={<ExpandMore />}
                                bgcolor={category.bgColor}
                                sx={{ background: `linear-gradient(135deg, ${category.bgColor} 0%, ${category.bgColor}ee 100%)` }}
                            >
                                <Box display="flex" alignItems="center" width="100%">
                                    <IconWrapper>
                                        {category.icon}
                                    </IconWrapper>
                                    <Box flex={1}>
                                        <Typography variant="h6" fontWeight="600" sx={{ fontSize: '1.1rem', color: '#2d3748' }}>
                                            {category.title}
                                        </Typography>
                                        <Typography variant="body2" sx={{ opacity: 0.8, fontSize: '0.875rem', color: '#4a5568' }}>
                                            {category.description}
                                        </Typography>
                                    </Box>
                                    <Chip
                                        label={category.chipLabel}
                                        size="small"
                                        sx={{
                                            backgroundColor: 'rgba(255,255,255,0.6)',
                                            color: '#4a5568',
                                            fontWeight: '500',
                                            border: '1px solid rgba(255,255,255,0.4)',
                                        }}
                                    />
                                </Box>
                            </StyledAccordionSummary>

                            <AccordionDetails sx={{ p: 4, backgroundColor: '#f8fafc' }}>
                                <Grid container spacing={3}>
                                    {/* Functional Assessment */}
                                    <Grid size={{ xs: 12 }}>
                                        <Typography variant="h6" fontWeight="600" sx={{ fontSize: '1rem', color: '#2d3748', mb: 3 }}>
                                            Functional Assessment
                                        </Typography>

                                        {category.subfields.map((subfield, index) => (
                                            <Box key={subfield.name}>
                                                <ModernCard elevation={0}>
                                                    <CardContent sx={{ p: 3 }}>
                                                        <Box display="flex" alignItems="center" gap={2} mb={3}>
                                                            <Box
                                                                sx={{
                                                                    width: 32,
                                                                    height: 32,
                                                                    borderRadius: '8px',
                                                                    background: `linear-gradient(135deg, ${category.bgColor} 0%, ${category.bgColor}dd 100%)`,
                                                                    display: 'flex',
                                                                    alignItems: 'center',
                                                                    justifyContent: 'center',
                                                                }}
                                                            >
                                                                <Typography variant="body2" fontWeight="600" sx={{ fontSize: '0.75rem' }}>
                                                                    {subfield.label.charAt(0)}
                                                                </Typography>
                                                            </Box>
                                                            <Typography variant="h6" fontWeight="600" color="text.primary">
                                                                {subfield.label}
                                                            </Typography>
                                                        </Box>

                                                        <Grid container spacing={2}>
                                                            <Grid size={{ xs: 12, md: 6 }}>
                                                                {subfield.isDropdown ? (
                                                                    <FormControl fullWidth required>
                                                                        <InputLabel sx={{ fontWeight: '500', color: '#4a5568' }}>Assessment Finding</InputLabel>
                                                                        <Select
                                                                            value={speechMechanismData[category.name]?.[subfield.name]?.status || ''}
                                                                            onChange={(e) => handleChange(category.name, subfield.name, 'status', e.target.value)}
                                                                            label="Assessment Finding"
                                                                            sx={{
                                                                                borderRadius: '12px',
                                                                                '& .MuiOutlinedInput-root': {
                                                                                    borderRadius: '12px',
                                                                                }
                                                                            }}
                                                                        >
                                                                            {subfield.options.map((option) => (
                                                                                <MenuItem key={option} value={option}>
                                                                                    {option}
                                                                                </MenuItem>
                                                                            ))}
                                                                        </Select>
                                                                    </FormControl>
                                                                ) : (
                                                                    <Box>
                                                                        <Typography variant="body2" fontWeight="500" color="#4a5568" sx={{ mb: 1 }}>
                                                                            Assessment Finding
                                                                        </Typography>
                                                                        <RadioGroup
                                                                            value={speechMechanismData[category.name]?.[subfield.name]?.status || ''}
                                                                            onChange={(e) => handleChange(category.name, subfield.name, 'status', e.target.value)}
                                                                            sx={{
                                                                                '& .MuiFormControlLabel-root': {
                                                                                    mb: 0.5,
                                                                                    '& .MuiFormControlLabel-label': {
                                                                                        fontSize: '0.875rem',
                                                                                        fontWeight: '500',
                                                                                        color: '#374151'
                                                                                    }
                                                                                }
                                                                            }}
                                                                        >
                                                                            {subfield.options.map((option) => (
                                                                                <FormControlLabel
                                                                                    key={option}
                                                                                    value={option}
                                                                                    control={<Radio size="small" />}
                                                                                    label={option}
                                                                                />
                                                                            ))}
                                                                        </RadioGroup>
                                                                    </Box>
                                                                )}
                                                            </Grid>
                                                            <Grid size={{ xs: 12, md: 6 }}>
                                                                <TextField
                                                                    fullWidth
                                                                    label="Clinical Notes"
                                                                    multiline
                                                                    rows={3}
                                                                    value={speechMechanismData[category.name]?.[subfield.name]?.observations || ''}
                                                                    onChange={(e) => handleChange(category.name, subfield.name, 'observations', e.target.value)}
                                                                    placeholder={`Document detailed ${subfield.label.toLowerCase()} observations...`}
                                                                    sx={{
                                                                        '& .MuiOutlinedInput-root': {
                                                                            borderRadius: '12px',
                                                                        }
                                                                    }}
                                                                />
                                                            </Grid>
                                                        </Grid>
                                                    </CardContent>
                                                </ModernCard>
                                                {index < category.subfields.length - 1 && (
                                                    <Divider sx={{ my: 2, opacity: 0.4 }} />
                                                )}
                                            </Box>
                                        ))}
                                    </Grid>

                                    {/* Additional Findings */}
                                    <Grid size={{ xs: 12 }}>
                                        <Divider sx={{ my: 3, opacity: 0.6 }} />
                                        <Typography variant="h6" fontWeight="600" sx={{ fontSize: '1rem', color: '#2d3748', mb: 3 }}>
                                            Additional Clinical Findings
                                        </Typography>

                                        <ModernCard elevation={0}>
                                            <CardContent sx={{ p: 3 }}>
                                                <Grid container spacing={2}>
                                                    <Grid size={{ xs: 12, md: 6 }}>
                                                        <FormControl fullWidth>
                                                            <InputLabel sx={{ fontWeight: '500', color: '#4a5568' }}>Additional Clinical Options</InputLabel>
                                                            <Select
                                                                value={speechMechanismData[category.name]?.additionalOption || ''}
                                                                onChange={(e) => handleMainChange(category.name, 'additionalOption', e.target.value)}
                                                                label="Additional Clinical Options"
                                                                sx={{
                                                                    borderRadius: '12px',
                                                                    '& .MuiOutlinedInput-root': {
                                                                        borderRadius: '12px',
                                                                    }
                                                                }}
                                                            >
                                                                {category.additionalOptions.map((option) => (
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
                                                            label="General Clinical Observations"
                                                            multiline
                                                            rows={4}
                                                            value={speechMechanismData[category.name]?.generalObservations || ''}
                                                            onChange={(e) => handleMainChange(category.name, 'generalObservations', e.target.value)}
                                                            placeholder="Document comprehensive clinical findings, overall patterns, and additional observations..."
                                                            sx={{
                                                                '& .MuiOutlinedInput-root': {
                                                                    borderRadius: '12px',
                                                                }
                                                            }}
                                                        />
                                                    </Grid>
                                                </Grid>
                                            </CardContent>
                                        </ModernCard>
                                    </Grid>
                                </Grid>
                            </AccordionDetails>
                        </StyledAccordion>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};

export default SpeechMechanismSection;
