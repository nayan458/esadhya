// src/modules/assessments/speech-therapy-assessment/sections/HearingAssessmentSection.jsx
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
    Button,
    RadioGroup,
    FormControlLabel,
    Radio,
    Divider,
    Accordion,
    AccordionSummary,
    AccordionDetails
} from '@mui/material';
import {
    Hearing,
    VolumeUp,
    Assessment,
    FileUpload,
    CloudUpload,
    ExpandMore,
    MedicalServices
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

const HeaderIconWrapper = styled(Box)(({ theme }) => ({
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

const StatusChip = styled(Chip)(({ theme }) => ({
    backgroundColor: 'rgba(79, 70, 229, 0.1)',
    color: '#4f46e5',
    border: '1px solid rgba(79, 70, 229, 0.2)',
    fontWeight: '600',
    fontSize: '0.8rem',
}));

const AgeGroupHeader = styled(Box)(({ theme }) => ({
    backgroundColor: 'linear-gradient(135deg, rgba(79, 70, 229, 0.08) 0%, rgba(79, 70, 229, 0.04) 100%)',
    borderRadius: '12px',
    padding: theme.spacing(2.5),
    marginBottom: theme.spacing(3),
    border: '1px solid rgba(79, 70, 229, 0.15)',
    boxShadow: '0 2px 8px rgba(79, 70, 229, 0.08)',
}));

const QuestionBox = styled(Box)(({ theme }) => ({
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
    borderRadius: '10px',
    padding: theme.spacing(3),
    marginBottom: theme.spacing(2.5),
    border: '1px solid rgba(0,0,0,0.04)',
    transition: 'all 0.2s ease',
    '&:hover': {
        backgroundColor: 'rgba(248, 250, 252, 1)',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    }
}));

const HearingAssessmentSection = ({ formData, updateFormData }) => {
    const hearingData = formData.hearingAssessment || {};

    const handleChange = (category, subfield, field, value) => {
        const updatedData = {
            ...hearingData,
            [category]: {
                ...hearingData[category],
                [subfield]: {
                    ...hearingData[category]?.[subfield],
                    [field]: value
                }
            }
        };
        updateFormData('hearingAssessment', updatedData);
    };

    const handleMainChange = (field, value) => {
        const updatedData = {
            ...hearingData,
            [field]: value
        };
        updateFormData('hearingAssessment', updatedData);
    };

    const handleFileUpload = (testName, file) => {
        console.log('Uploading file for:', testName, file);
    };

    const fieldStyle = {
        '& .MuiOutlinedInput-root': {
            borderRadius: '12px',
            backgroundColor: 'rgba(255,255,255,0.95)',
            fontSize: '0.9rem',
            '&:hover': {
                backgroundColor: 'rgba(255,255,255,1)',
            },
            '&.Mui-focused': {
                backgroundColor: 'rgba(255,255,255,1)',
            }
        },
        '& .MuiInputLabel-root': {
            fontWeight: '500',
            color: '#4a5568',
            fontSize: '0.9rem'
        }
    };

    const hearingScreeningQuestions = [
        {
            category: 'atBirth',
            title: 'At birth',
            questions: [
                { name: 'awakenAtLoudSounds', label: 'Does your child awaken at loud sounds?' },
                { name: 'startleOrCryAtNoises', label: 'Does your child startle or cry at noises?' },
                { name: 'listenToSpeech', label: 'Does your child listen to speech' }
            ]
        },
        {
            category: 'threeMonths',
            title: '3 Months',
            questions: [
                { name: 'listenToSoftSounds', label: 'Does your child listen to soft sounds?' },
                { name: 'recogniseMotherVoice', label: 'Does your child seem to recognise mother\'s voice?' },
                { name: 'stopPlayingAndListen', label: 'Does your child stop playing and appear to listen to sounds or speech?' },
                { name: 'turnTowardSpeaker', label: 'Does your child try to turn toward the speaker?' }
            ]
        },
        {
            category: 'sixMonths',
            title: '6 Months',
            questions: [
                { name: 'respondToNoAndName', label: 'Does your child respond to "no" and his/her name?' },
                { name: 'turnHeadTowardSound', label: 'Does your child turn her/his head toward the side where the sound is coming from?' }
            ]
        },
        {
            category: 'nineMonthsOneYear',
            title: '9 months-1 year',
            questions: [
                { name: 'searchForNewSounds', label: 'Does your child search or look around when hearing new sounds?' },
                { name: 'turnToLookWhenCalled', label: 'Does your child turn to look up when you call?' },
                { name: 'respondToRequests', label: 'Does your child respond to requests ("come here", "Do you want more")?' }
            ]
        },
        {
            category: 'twoHalfToFourYears',
            title: '2½ years - 4 years',
            questions: [
                { name: 'noticeSounds', label: 'Does your child notice sounds (dog barking, telephone ringing, knocking at door and so on)?' },
                { name: 'hearTVAtSameLoudness', label: 'Does your child hear television or radio at the same loudness level as other members of the family?' },
                { name: 'hearFromAnotherRoom', label: 'Does your child hear you when you call from another room?' }
            ]
        }
    ];

    const audiologyTests = [
        { name: 'pureToneAudiometry', label: 'Pure Tone Audiometry (PTA)' },
        { name: 'impedanceAudiometry', label: 'Impedance Audiometry (Tympanometry)' },
        { name: 'abr', label: 'Auditory Brainstem Response (ABR)' },
        { name: 'oae', label: 'Otoacoustic Emissions (OAE)' },
        { name: 'assr', label: 'Auditory Steady-State Response (ASSR)' }
    ];

    const hearingCategories = [
        {
            name: 'screeningChecklist',
            title: 'Hearing Screening Checklist',
            icon: <Hearing sx={{ fontSize: 28 }} />,
            bgColor: '#dbeafe',
            description: 'Age-appropriate developmental hearing screening questions',
            chipLabel: 'Behavioral Assessment',
        },
        {
            name: 'clinicalAssessment',
            title: 'Clinical Assessment & Diagnosis',
            icon: <Assessment sx={{ fontSize: 28 }} />,
            bgColor: '#fef3c7',
            description: 'Clinical evaluation and diagnostic findings',
            chipLabel: 'Clinical Evaluation',
        },
        {
            name: 'audiologicalTesting',
            title: 'Formal Audiological Testing',
            icon: <VolumeUp sx={{ fontSize: 28 }} />,
            bgColor: '#ede9fe',
            description: 'Comprehensive audiometric testing and results',
            chipLabel: 'Diagnostic Testing',
        },
        {
            name: 'additionalAssessments',
            title: 'Additional Assessments',
            icon: <MedicalServices sx={{ fontSize: 28 }} />,
            bgColor: '#d1fae5',
            description: 'Supplementary hearing-related evaluations',
            chipLabel: 'Supplementary Assessment',
        }
    ];

    return (
        <Box sx={{ background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)', p: 3, borderRadius: 3 }}>
        
            <Grid container spacing={3}>
                {hearingCategories.map((category) => (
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
                                {/* Hearing Screening Checklist */}
                                {category.name === 'screeningChecklist' && (
                                    <Grid container spacing={3}>
                                        <Grid size={{ xs: 12 }}>
                                            <Typography variant="h6" fontWeight="600" sx={{ fontSize: '1rem', color: '#2d3748', mb: 3 }}>
                                                General Hearing Observations
                                            </Typography>
                                            <ModernCard elevation={0}>
                                                <CardContent sx={{ p: 3 }}>
                                                    <TextField
                                                        fullWidth
                                                        label="Document general hearing screening observations"
                                                        multiline
                                                        rows={4}
                                                        value={hearingData.generalObservations || ''}
                                                        onChange={(e) => handleMainChange('generalObservations', e.target.value)}
                                                        placeholder="Record behavioral responses, environmental awareness, and general hearing-related observations..."
                                                        sx={fieldStyle}
                                                    />
                                                </CardContent>
                                            </ModernCard>
                                        </Grid>

                                        <Grid size={{ xs: 12 }}>
                                            <Divider sx={{ my: 3, opacity: 0.6 }} />
                                            <Typography variant="h6" fontWeight="600" sx={{ fontSize: '1rem', color: '#2d3748', mb: 3 }}>
                                                Age-Specific Screening Questions
                                            </Typography>

                                            {hearingScreeningQuestions.map((ageGroup, index) => (
                                                <Box key={ageGroup.category}>
                                                    <ModernCard elevation={0}>
                                                        <CardContent sx={{ p: 3 }}>
                                                            <AgeGroupHeader>
                                                                <Typography
                                                                    variant="h6"
                                                                    fontWeight="700"
                                                                    color="#4f46e5"
                                                                    sx={{ fontSize: '1.15rem' }}
                                                                >
                                                                    {ageGroup.title}
                                                                </Typography>
                                                            </AgeGroupHeader>

                                                            {ageGroup.questions.map((question) => (
                                                                <QuestionBox key={question.name}>
                                                                    <Grid container spacing={3} alignItems="center">
                                                                        <Grid size={{ xs: 12, md: 7 }}>
                                                                            <Typography
                                                                                variant="body1"
                                                                                color="#2d3748"
                                                                                sx={{
                                                                                    fontWeight: '600',
                                                                                    fontSize: '0.95rem',
                                                                                    lineHeight: 1.5,
                                                                                    mb: { xs: 2, md: 0 }
                                                                                }}
                                                                            >
                                                                                {question.label}
                                                                            </Typography>
                                                                        </Grid>
                                                                        <Grid size={{ xs: 12, md: 5 }}>
                                                                            <FormControl fullWidth>
                                                                                <InputLabel sx={{ fontWeight: '600', fontSize: '0.9rem' }}>
                                                                                    Select Response
                                                                                </InputLabel>
                                                                                <Select
                                                                                    value={hearingData[ageGroup.category]?.[question.name]?.response || ''}
                                                                                    onChange={(e) => handleChange(ageGroup.category, question.name, 'response', e.target.value)}
                                                                                    label="Select Response"
                                                                                    sx={fieldStyle}
                                                                                >
                                                                                    <MenuItem value="Yes" sx={{ fontWeight: '500', fontSize: '0.9rem' }}>Yes</MenuItem>
                                                                                    <MenuItem value="No" sx={{ fontWeight: '500', fontSize: '0.9rem' }}>No</MenuItem>
                                                                                </Select>
                                                                            </FormControl>
                                                                        </Grid>
                                                                    </Grid>

                                                                    <Box sx={{ mt: 3 }}>
                                                                        <TextField
                                                                            fullWidth
                                                                            label="Specific Observations"
                                                                            multiline
                                                                            rows={2}
                                                                            value={hearingData[ageGroup.category]?.[question.name]?.observations || ''}
                                                                            onChange={(e) => handleChange(ageGroup.category, question.name, 'observations', e.target.value)}
                                                                            placeholder="Document specific behavioral responses and clinical observations for this question..."
                                                                            sx={fieldStyle}
                                                                        />
                                                                    </Box>
                                                                </QuestionBox>
                                                            ))}
                                                        </CardContent>
                                                    </ModernCard>
                                                    {index < hearingScreeningQuestions.length - 1 && (
                                                        <Divider sx={{ my: 2, opacity: 0.4 }} />
                                                    )}
                                                </Box>
                                            ))}
                                        </Grid>
                                    </Grid>
                                )}

                                {/* Clinical Assessment */}
                                {category.name === 'clinicalAssessment' && (
                                    <Grid container spacing={3}>
                                        <Grid size={{ xs: 12, md: 6 }}>
                                            <ModernCard elevation={0}>
                                                <CardContent sx={{ p: 3 }}>
                                                    <Typography variant="h6" fontWeight="600" sx={{ fontSize: '1rem', color: '#2d3748', mb: 3 }}>
                                                        Hearing Loss Assessment
                                                    </Typography>
                                                    <RadioGroup
                                                        value={hearingData.hearingLoss || ''}
                                                        onChange={(e) => handleMainChange('hearingLoss', e.target.value)}
                                                        sx={{ mb: 3 }}
                                                    >
                                                        <FormControlLabel
                                                            value="Suspected"
                                                            control={<Radio />}
                                                            label={<Typography sx={{ fontWeight: '500', fontSize: '0.9rem' }}>Suspected</Typography>}
                                                            sx={{ mb: 1 }}
                                                        />
                                                        <FormControlLabel
                                                            value="Not Suspected"
                                                            control={<Radio />}
                                                            label={<Typography sx={{ fontWeight: '500', fontSize: '0.9rem' }}>Not Suspected</Typography>}
                                                        />
                                                    </RadioGroup>
                                                    <TextField
                                                        fullWidth
                                                        label="Clinical Observations"
                                                        multiline
                                                        rows={3}
                                                        value={hearingData.hearingLossObservations || ''}
                                                        onChange={(e) => handleMainChange('hearingLossObservations', e.target.value)}
                                                        placeholder="Document hearing loss assessment findings..."
                                                        sx={fieldStyle}
                                                    />
                                                </CardContent>
                                            </ModernCard>
                                        </Grid>

                                        <Grid size={{ xs: 12, md: 6 }}>
                                            <ModernCard elevation={0}>
                                                <CardContent sx={{ p: 3 }}>
                                                    <Typography variant="h6" fontWeight="600" sx={{ fontSize: '1rem', color: '#2d3748', mb: 3 }}>
                                                        Clinical Diagnosis
                                                    </Typography>
                                                    <TextField
                                                        fullWidth
                                                        label="Diagnostic Findings"
                                                        multiline
                                                        rows={4}
                                                        value={hearingData.diagnosis || ''}
                                                        onChange={(e) => handleMainChange('diagnosis', e.target.value)}
                                                        placeholder="Document comprehensive hearing diagnosis..."
                                                        sx={{ ...fieldStyle, mb: 3 }}
                                                    />
                                                    <FormControl fullWidth>
                                                        <InputLabel sx={{ fontWeight: '600', fontSize: '0.9rem' }}>Hearing Status</InputLabel>
                                                        <Select
                                                            value={hearingData.hearingDiagnosis || ''}
                                                            onChange={(e) => handleMainChange('hearingDiagnosis', e.target.value)}
                                                            label="Hearing Status"
                                                            sx={fieldStyle}
                                                        >
                                                            <MenuItem value="Normal" sx={{ fontWeight: '500', fontSize: '0.9rem' }}>Normal</MenuItem>
                                                            <MenuItem value="Abnormal" sx={{ fontWeight: '500', fontSize: '0.9rem' }}>Abnormal</MenuItem>
                                                        </Select>
                                                    </FormControl>
                                                </CardContent>
                                            </ModernCard>
                                        </Grid>
                                    </Grid>
                                )}

                                {/* Audiological Testing */}
                                {category.name === 'audiologicalTesting' && (
                                    <Grid container spacing={3}>
                                        <Grid size={{ xs: 12 }}>
                                            <Typography variant="h6" fontWeight="600" sx={{ fontSize: '1rem', color: '#2d3748', mb: 3 }}>
                                                Test Administration Overview
                                            </Typography>
                                            <ModernCard elevation={0}>
                                                <CardContent sx={{ p: 3 }}>
                                                    <TextField
                                                        fullWidth
                                                        label="Test Administration Details"
                                                        multiline
                                                        rows={4}
                                                        value={hearingData.auditoryTestDetails || ''}
                                                        onChange={(e) => handleMainChange('auditoryTestDetails', e.target.value)}
                                                        placeholder="Document which auditory tests were administered, methodology, and initial findings..."
                                                        sx={fieldStyle}
                                                    />
                                                </CardContent>
                                            </ModernCard>
                                        </Grid>

                                        <Grid size={{ xs: 12 }}>
                                            <Divider sx={{ my: 3, opacity: 0.6 }} />
                                            <Typography variant="h6" fontWeight="600" sx={{ fontSize: '1rem', color: '#2d3748', mb: 3 }}>
                                                Individual Test Results
                                            </Typography>

                                            {audiologyTests.map((test, index) => (
                                                <Box key={test.name}>
                                                    <ModernCard elevation={0}>
                                                        <CardContent sx={{ p: 3 }}>
                                                            <Box display="flex" alignItems="center" gap={2} mb={3}>
                                                                <Box
                                                                    sx={{
                                                                        width: 32,
                                                                        height: 32,
                                                                        borderRadius: '8px',
                                                                        background: 'linear-gradient(135deg, #ede9fe 0%, #ddd6fe 100%)',
                                                                        display: 'flex',
                                                                        alignItems: 'center',
                                                                        justifyContent: 'center',
                                                                    }}
                                                                >
                                                                    <Typography variant="body2" fontWeight="600" sx={{ fontSize: '0.75rem' }}>
                                                                        {test.label.charAt(0)}
                                                                    </Typography>
                                                                </Box>
                                                                <Typography variant="h6" fontWeight="600" color="text.primary">
                                                                    {test.label}
                                                                </Typography>
                                                            </Box>

                                                            <Grid container spacing={2}>
                                                                <Grid size={{ xs: 12, md: 8 }}>
                                                                    <TextField
                                                                        fullWidth
                                                                        label="Test Results & Findings"
                                                                        multiline
                                                                        rows={3}
                                                                        value={hearingData[test.name]?.results || ''}
                                                                        onChange={(e) => handleMainChange(test.name, {
                                                                            ...hearingData[test.name],
                                                                            results: e.target.value
                                                                        })}
                                                                        placeholder={`Enter ${test.label} results, thresholds, and clinical interpretations...`}
                                                                        sx={fieldStyle}
                                                                    />
                                                                </Grid>
                                                                <Grid size={{ xs: 12, md: 4 }}>
                                                                    <Button
                                                                        variant="outlined"
                                                                        component="label"
                                                                        startIcon={<CloudUpload />}
                                                                        fullWidth
                                                                        sx={{
                                                                            borderRadius: '10px',
                                                                            textTransform: 'none',
                                                                            borderColor: '#4f46e5',
                                                                            color: '#4f46e5',
                                                                            fontWeight: '600',
                                                                            py: 1.5,
                                                                            fontSize: '0.9rem',
                                                                            height: 'fit-content',
                                                                            '&:hover': {
                                                                                backgroundColor: 'rgba(79, 70, 229, 0.04)',
                                                                                borderColor: '#4f46e5'
                                                                            }
                                                                        }}
                                                                    >
                                                                        Upload Report
                                                                        <input
                                                                            type="file"
                                                                            hidden
                                                                            accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                                                                            onChange={(e) => handleFileUpload(test.name, e.target.files[0])}
                                                                        />
                                                                    </Button>
                                                                </Grid>
                                                            </Grid>
                                                        </CardContent>
                                                    </ModernCard>
                                                    {index < audiologyTests.length - 1 && (
                                                        <Divider sx={{ my: 2, opacity: 0.4 }} />
                                                    )}
                                                </Box>
                                            ))}
                                        </Grid>
                                    </Grid>
                                )}

                                {/* Additional Assessments */}
                                {category.name === 'additionalAssessments' && (
                                    <Grid container spacing={3}>
                                        {[
                                            { name: 'amplificationAdvised', label: 'Amplification Advised' },
                                            { name: 'auditoryLocalisation', label: 'Auditory Localisation' },
                                            { name: 'discriminationAbility', label: 'Discrimination Ability' },
                                            { name: 'auditoryClosure', label: 'Auditory Closure' },
                                            { name: 'otherSensoryModalities', label: 'Other Sensory Modalities' },
                                            { name: 'motorAspects', label: 'Motor Aspects' }
                                        ].map((item, index) => (
                                            <Grid size={{ xs: 12, md: 6 }} key={item.name}>
                                                <ModernCard elevation={0}>
                                                    <CardContent sx={{ p: 3 }}>
                                                        <Box display="flex" alignItems="center" gap={2} mb={3}>
                                                            <Box
                                                                sx={{
                                                                    width: 32,
                                                                    height: 32,
                                                                    borderRadius: '8px',
                                                                    background: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
                                                                    display: 'flex',
                                                                    alignItems: 'center',
                                                                    justifyContent: 'center',
                                                                }}
                                                            >
                                                                <Typography variant="body2" fontWeight="600" sx={{ fontSize: '0.75rem' }}>
                                                                    {item.label.charAt(0)}
                                                                </Typography>
                                                            </Box>
                                                            <Typography variant="h6" fontWeight="600" color="text.primary" sx={{ fontSize: '1rem' }}>
                                                                {item.label}
                                                            </Typography>
                                                        </Box>

                                                        {item.name === 'discriminationAbility' || item.name === 'auditoryClosure' ? (
                                                            <RadioGroup
                                                                value={hearingData[item.name] || ''}
                                                                onChange={(e) => handleMainChange(item.name, e.target.value)}
                                                                sx={{ mb: 3 }}
                                                            >
                                                                <FormControlLabel
                                                                    value="Yes"
                                                                    control={<Radio />}
                                                                    label={<Typography sx={{ fontWeight: '500', fontSize: '0.9rem' }}>Yes</Typography>}
                                                                />
                                                                <FormControlLabel
                                                                    value="No"
                                                                    control={<Radio />}
                                                                    label={<Typography sx={{ fontWeight: '500', fontSize: '0.9rem' }}>No</Typography>}
                                                                />
                                                            </RadioGroup>
                                                        ) : (
                                                            <FormControl fullWidth sx={{ mb: 3 }}>
                                                                <InputLabel sx={{ fontWeight: '600', fontSize: '0.9rem' }}>Assessment Finding</InputLabel>
                                                                <Select
                                                                    value={hearingData[item.name] || ''}
                                                                    onChange={(e) => handleMainChange(item.name, e.target.value)}
                                                                    label="Assessment Finding"
                                                                    sx={fieldStyle}
                                                                >
                                                                    <MenuItem value="Yes" sx={{ fontWeight: '500', fontSize: '0.9rem' }}>Yes</MenuItem>
                                                                    <MenuItem value="No" sx={{ fontWeight: '500', fontSize: '0.9rem' }}>No</MenuItem>
                                                                </Select>
                                                            </FormControl>
                                                        )}

                                                        <TextField
                                                            fullWidth
                                                            label="Clinical Notes"
                                                            multiline
                                                            rows={3}
                                                            value={hearingData[`${item.name}Observations`] || ''}
                                                            onChange={(e) => handleMainChange(`${item.name}Observations`, e.target.value)}
                                                            placeholder={`Document detailed findings for ${item.label.toLowerCase()}...`}
                                                            sx={fieldStyle}
                                                        />
                                                    </CardContent>
                                                </ModernCard>
                                            </Grid>
                                        ))}
                                    </Grid>
                                )}
                            </AccordionDetails>
                        </StyledAccordion>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};

export default HearingAssessmentSection;
