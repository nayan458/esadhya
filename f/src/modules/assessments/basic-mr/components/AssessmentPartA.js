// src/modules/assessments/basic-mr/components/AssessmentPartA.js
import React, { useState } from 'react';
import {
    Box,
    Typography,
    Paper,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Grid,
    FormControl,
    RadioGroup,
    FormControlLabel,
    Radio,
    LinearProgress,
    Chip,
    Button,
    Alert,
    Snackbar,
    Fade,
    Grow,
    Card,
    CardContent,
    Divider,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    useMediaQuery,
    useTheme,
    Stack,
} from '@mui/material';
import { alpha, styled } from '@mui/material/styles';
import {
    ExpandMore as ExpandMoreIcon,
    CheckCircle as CheckCircleIcon,
    Save as SaveIcon,
    Info as InfoIcon,
    Lock as LockIcon,
    DirectionsWalk as MotorIcon,
    Restaurant as ADLIcon,
    RecordVoiceOver as LanguageIcon,
    Create as ReadingWritingIcon,
    Schedule as NumbersTimeIcon,
    Home as DomesticSocialIcon,
    Work as PreVocationalIcon,
} from '@mui/icons-material';
import { useUser } from '../../../../contexts/UserContext';
import { useBasicMR } from '../contexts/BasicMRContext';
import { assessmentDomains, assessmentTypes } from '../data/assessmentData';

// Modern, vibrant yet soothing colors for internal content only
const modernScoringColors = {
    5: '#4caf50', // Fresh green
    4: '#8bc34a', // Light green  
    3: '#ffeb3b', // Bright yellow
    2: '#ff9800', // Orange
    1: '#f44336', // Red
    0: '#9e9e9e', // Grey
};

// Updated scoring options with modern colors
const modernScoringOptions = {
    partA: [
        { value: 5, label: 'Independent (5)', description: 'Performs independently', color: modernScoringColors[5] },
        { value: 4, label: 'Clueing (4)', description: 'Needs verbal clues', color: modernScoringColors[4] },
        { value: 3, label: 'Verbal Prompting (3)', description: 'Needs verbal assistance', color: modernScoringColors[3] },
        { value: 2, label: 'Physical Prompting (2)', description: 'Needs physical assistance', color: modernScoringColors[2] },
        { value: 1, label: 'Dependent (1)', description: 'Totally dependent', color: modernScoringColors[1] },
        { value: 0, label: 'Not applicable (0)', description: 'Not applicable', color: modernScoringColors[0] }
    ]
};

// Helper function to check if assessment type is unlocked
const isAssessmentTypeUnlocked = (assessmentData, domainKey, items, targetAssessmentType) => {
    if (targetAssessmentType === 'baseline') return true;

    const assessmentOrder = ['baseline', 'first', 'second', 'third'];
    const targetIndex = assessmentOrder.indexOf(targetAssessmentType);

    if (targetIndex <= 0) return true;

    const previousAssessmentType = assessmentOrder[targetIndex - 1];
    const previousDomainData = assessmentData[previousAssessmentType]?.[domainKey] || {};

    // Check if all items in previous assessment are completed
    return items.length > 0 && Object.keys(previousDomainData).length === items.length;
};

// Domain gradients (unchanged from medical history style)
const domainGradients = {
    motor: { bg: 'linear-gradient(145deg, #fce7f3 0%, #fed7d7 100%)', color: '#fce7f3' },
    adl: { bg: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)', color: '#dbeafe' },
    language: { bg: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)', color: '#d1fae5' },
    readingWriting: { bg: 'linear-gradient(135deg, #fef3c7 0%, #fed7aa 100%)', color: '#fef3c7' },
    numbersTime: { bg: 'linear-gradient(135deg, #ede9fe 0%, #e0e7ff 100%)', color: '#ede9fe' },
    domesticSocial: { bg: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)', color: '#ecfdf5' },
    preVocationalMoney: { bg: 'linear-gradient(135deg, #fff7ed 0%, #fed7aa 100%)', color: '#fff7ed' },
};

const domainIcons = {
    motor: <MotorIcon sx={{ fontSize: 28 }} />,
    adl: <ADLIcon sx={{ fontSize: 28 }} />,
    language: <LanguageIcon sx={{ fontSize: 28 }} />,
    readingWriting: <ReadingWritingIcon sx={{ fontSize: 28 }} />,
    numbersTime: <NumbersTimeIcon sx={{ fontSize: 28 }} />,
    domesticSocial: <DomesticSocialIcon sx={{ fontSize: 28 }} />,
    preVocationalMoney: <PreVocationalIcon sx={{ fontSize: 28 }} />,
};

// Styled components
const StyledAccordion = styled(Accordion)(({ theme, completed }) => ({
    borderRadius: '16px !important',
    boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
    border: completed ? '2px solid #4caf50' : '1px solid rgba(0,0,0,0.04)',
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
    background: bgcolor,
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

// Responsive table styled components
const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
    borderRadius: '16px',
    border: '1px solid rgba(0,0,0,0.05)',
    backgroundColor: '#ffffff',
    boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
    marginTop: theme.spacing(2),
}));

const StyledTableHead = styled(TableHead)(({ theme }) => ({
    background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
    '& .MuiTableCell-head': {
        fontWeight: 700,
        color: '#475569',
        fontSize: '0.875rem',
        borderBottom: '2px solid #e2e8f0',
        padding: theme.spacing(2),
    },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
    '&:nth-of-type(odd)': {
        backgroundColor: '#fafbfc',
    },
    '&:hover': {
        backgroundColor: alpha('#f06d24', 0.04),
        transition: 'all 0.3s ease',
    },
}));

const StyledTableCell = styled(TableCell)(({ theme }) => ({
    padding: theme.spacing(2),
    fontSize: '0.875rem',
    borderBottom: '1px solid #f1f5f9',
    verticalAlign: 'top',
}));

const ResponsiveCard = styled(Card)(({ theme }) => ({
    background: 'linear-gradient(145deg, #ffffff 0%, #f7fafc 100%)',
    border: '1px solid rgba(0,0,0,0.05)',
    borderRadius: '16px',
    marginBottom: theme.spacing(2),
    boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
    [theme.breakpoints.down('md')]: {
        boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
    },
}));

const AssessmentTypeChip = styled(Chip)(({ theme, unlocked, completed }) => ({
    minWidth: '80px',
    height: '32px',
    fontSize: '0.75rem',
    fontWeight: 600,
    borderRadius: '8px',
    backgroundColor: completed
        ? '#4caf50'
        : unlocked
            ? '#ffffff'
            : '#f5f5f5',
    color: completed
        ? '#ffffff'
        : unlocked
            ? '#475569'
            : '#9ca3af',
    border: `1px solid ${completed ? '#4caf50' : unlocked ? '#e2e8f0' : '#e5e7eb'}`,
    cursor: unlocked ? 'pointer' : 'not-allowed',
    transition: 'all 0.3s ease',
    '&:hover': {
        transform: unlocked ? 'translateY(-1px)' : 'none',
        boxShadow: unlocked ? '0 4px 12px rgba(0,0,0,0.1)' : 'none',
        backgroundColor: completed
            ? '#43a047'
            : unlocked
                ? '#f8fafc'
                : '#f5f5f5',
    },
}));

const ScoreSelectionBox = styled(Box)(({ theme }) => ({
    display: 'flex',
    gap: theme.spacing(0.5),
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '40px',
    [theme.breakpoints.down('sm')]: {
        gap: theme.spacing(0.25),
    },
}));

const ModernScoringChip = styled(Chip)(({ theme, selected, chipcolor }) => ({
    borderRadius: '12px',
    fontWeight: 600,
    minWidth: '38px',
    height: '36px',
    fontSize: '0.875rem',
    cursor: 'pointer',
    backgroundColor: selected ? chipcolor : 'rgba(255,255,255,0.9)',
    color: selected ? '#ffffff' : chipcolor,
    border: `2px solid ${chipcolor}`,
    boxShadow: selected ? `0 4px 16px ${chipcolor}30` : '0 2px 8px rgba(0,0,0,0.04)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
        transform: 'scale(1.08) translateY(-2px)',
        backgroundColor: chipcolor,
        color: '#ffffff',
        boxShadow: `0 8px 24px ${chipcolor}40`,
    },
}));

const ModernLinearProgress = styled(LinearProgress)(({ theme }) => ({
    borderRadius: '8px',
    height: '8px',
    backgroundColor: 'rgba(0,0,0,0.06)',
    '& .MuiLinearProgress-bar': {
        background: 'linear-gradient(90deg, #4caf50 0%, #8bc34a 100%)',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(76, 175, 80, 0.3)',
    },
}));

const InstructionCard = styled(Paper)(({ theme }) => ({
    background: 'linear-gradient(145deg, #ffffff 0%, #f7fafc 100%)',
    border: '1px solid rgba(0,0,0,0.05)',
    borderRadius: '16px',
    padding: theme.spacing(3),
    marginBottom: theme.spacing(3),
    boxShadow: '0 8px 32px rgba(0,0,0,0.06)',
    [theme.breakpoints.down('sm')]: {
        padding: theme.spacing(2),
    },
}));

const ModernScoreChip = styled(Box)(({ chipcolor }) => ({
    backgroundColor: chipcolor,
    color: '#ffffff',
    minWidth: '32px',
    height: '32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '10px',
    fontWeight: 700,
    fontSize: '0.9rem',
    boxShadow: `0 4px 12px ${alpha(chipcolor, 0.3)}`,
    flexShrink: 0,
    transition: 'all 0.3s ease',
    '&:hover': {
        transform: 'translateY(-2px)',
        boxShadow: `0 6px 20px ${alpha(chipcolor, 0.4)}`,
    },
}));

const ScoreOption = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1.5),
    padding: theme.spacing(1.5),
    borderRadius: '12px',
    backgroundColor: '#ffffff',
    border: '1px solid rgba(0,0,0,0.05)',
    transition: 'all 0.3s ease',
    '&:hover': {
        boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
        transform: 'translateY(-2px)',
        borderColor: 'rgba(0,0,0,0.1)',
    },
}));

const AssessmentPartA = () => {
    const { selectedUser } = useUser();
    const { state, dispatch } = useBasicMR();
    const [expanded, setExpanded] = useState(null);
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const isSmall = useMediaQuery(theme.breakpoints.down('sm'));

    const currentAssessmentData = state.assessments[selectedUser?._id] || {};

    const handleAccordionChange = (panel) => (event, isExpanded) => {
        setExpanded(isExpanded ? panel : false);
        if (isExpanded) {
            dispatch({ type: 'SET_CURRENT_DOMAIN', payload: panel });
        }
    };

    const handleScoreChange = (domainKey, itemId, assessmentType, score) => {
        const updatedData = {
            ...currentAssessmentData[assessmentType]?.[domainKey],
            [itemId]: parseInt(score)
        };

        dispatch({
            type: 'UPDATE_ASSESSMENT',
            payload: {
                childId: selectedUser._id,
                assessmentType: assessmentType,
                domain: domainKey,
                data: updatedData
            }
        });

        setSnackbar({
            open: true,
            message: `${assessmentTypes.find(t => t.key === assessmentType)?.label} assessment saved ✓`,
            severity: 'success'
        });
    };

    const calculateDomainProgress = (domainKey, items, assessmentType) => {
        const domainData = currentAssessmentData[assessmentType]?.[domainKey] || {};
        const totalItems = items.length;
        const completedItems = Object.keys(domainData).length;
        return { completed: completedItems, total: totalItems };
    };

    const getDomainScore = (domainKey, items, assessmentType) => {
        const domainData = currentAssessmentData[assessmentType]?.[domainKey] || {};
        const scores = items.map(item => domainData[item.id] || 0);
        return scores.reduce((sum, score) => sum + score, 0);
    };

    const isAssessmentCompleted = (domainKey, items, assessmentType) => {
        const progress = calculateDomainProgress(domainKey, items, assessmentType);
        return progress.completed === progress.total && progress.total > 0;
    };

    const getItemScore = (domainKey, itemId, assessmentType) => {
        return currentAssessmentData[assessmentType]?.[domainKey]?.[itemId] || null;
    };

    const renderResponsiveTable = (domainKey, items) => {
        if (isMobile) {
            return renderMobileCards(domainKey, items);
        }
        return renderDesktopTable(domainKey, items);
    };

    const renderDesktopTable = (domainKey, items) => (
        <StyledTableContainer>
            <Table>
                <StyledTableHead>
                    <TableRow>
                        <StyledTableCell sx={{ width: '80px', textAlign: 'center' }}>
                            Item No.
                        </StyledTableCell>
                        <StyledTableCell sx={{ minWidth: '300px' }}>
                            Domain / Items
                        </StyledTableCell>
                        {assessmentTypes.map((assessmentType) => (
                            <StyledTableCell
                                key={assessmentType.key}
                                sx={{
                                    width: '120px',
                                    textAlign: 'center',
                                    fontSize: '0.8rem'
                                }}
                            >
                                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.5 }}>
                                    <Typography variant="caption" fontWeight={700} color="#475569">
                                        {assessmentType.shortLabel || assessmentType.label}
                                    </Typography>
                                    <AssessmentTypeChip
                                        size="small"
                                        label={isAssessmentCompleted(domainKey, items, assessmentType.key) ? 'Complete' : 'Progress'}
                                        unlocked={isAssessmentTypeUnlocked(currentAssessmentData, domainKey, items, assessmentType.key)}
                                        completed={isAssessmentCompleted(domainKey, items, assessmentType.key)}
                                    />
                                </Box>
                            </StyledTableCell>
                        ))}
                    </TableRow>
                </StyledTableHead>
                <TableBody>
                    {items.map((item) => (
                        <StyledTableRow key={item.id}>
                            <StyledTableCell sx={{ textAlign: 'center', fontWeight: 600, color: '#667eea' }}>
                                {item.id}
                            </StyledTableCell>
                            <StyledTableCell>
                                <Box>
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            fontWeight: 600,
                                            color: '#1a202c',
                                            mb: 1,
                                            lineHeight: 1.4
                                        }}
                                    >
                                        {item.text}
                                    </Typography>
                                    {item.examples && (
                                        <Typography
                                            variant="caption"
                                            sx={{
                                                color: '#64748b',
                                                fontStyle: 'italic',
                                                display: 'block',
                                                mt: 0.5
                                            }}
                                        >
                                            Examples: {Array.isArray(item.examples) ? item.examples.join(', ') : item.examples}
                                        </Typography>
                                    )}
                                </Box>
                            </StyledTableCell>
                            {assessmentTypes.map((assessmentType) => {
                                const isUnlocked = isAssessmentTypeUnlocked(currentAssessmentData, domainKey, items, assessmentType.key);
                                const currentScore = getItemScore(domainKey, item.id, assessmentType.key);

                                return (
                                    <StyledTableCell key={assessmentType.key} sx={{ textAlign: 'center' }}>
                                        {isUnlocked ? (
                                            <ScoreSelectionBox>
                                                <FormControl component="fieldset">
                                                    <RadioGroup
                                                        row
                                                        value={currentScore?.toString() || ''}
                                                        onChange={(e) => handleScoreChange(domainKey, item.id, assessmentType.key, e.target.value)}
                                                        sx={{
                                                            display: 'flex',
                                                            gap: 0.5,
                                                            justifyContent: 'center'
                                                        }}
                                                    >
                                                        {modernScoringOptions.partA.map((option) => (
                                                            <FormControlLabel
                                                                key={option.value}
                                                                value={option.value.toString()}
                                                                control={<Radio size="small" sx={{ display: 'none' }} />}
                                                                label={
                                                                    <ModernScoringChip
                                                                        label={option.value}
                                                                        selected={currentScore == option.value}
                                                                        chipcolor={option.color}
                                                                        title={`${option.label} - ${option.description}`}
                                                                        sx={{
                                                                            minWidth: '28px',
                                                                            height: '28px',
                                                                            fontSize: '0.75rem'
                                                                        }}
                                                                        onClick={(e) => {
                                                                            e.stopPropagation();
                                                                            handleScoreChange(domainKey, item.id, assessmentType.key, option.value.toString());
                                                                        }}
                                                                    />
                                                                }
                                                                sx={{ margin: 0 }}
                                                            />
                                                        ))}
                                                    </RadioGroup>
                                                </FormControl>
                                            </ScoreSelectionBox>
                                        ) : (
                                            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '40px' }}>
                                                <LockIcon sx={{ color: '#9ca3af', fontSize: 18 }} />
                                            </Box>
                                        )}
                                    </StyledTableCell>
                                );
                            })}
                        </StyledTableRow>
                    ))}
                </TableBody>
            </Table>
        </StyledTableContainer>
    );

    const renderMobileCards = (domainKey, items) => (
        <Box sx={{ mt: 2 }}>
            {items.map((item, index) => (
                <Grow in={true} timeout={600 + index * 100} key={item.id}>
                    <ResponsiveCard elevation={0}>
                        <CardContent sx={{ p: 2 }}>
                            <Box sx={{ mb: 2 }}>
                                <Typography
                                    variant="body1"
                                    sx={{
                                        fontWeight: 600,
                                        color: '#1a202c',
                                        mb: 1,
                                        fontSize: '0.95rem',
                                        lineHeight: 1.4
                                    }}
                                >
                                    <Box component="span" sx={{ color: '#667eea', fontWeight: 700, mr: 1 }}>
                                        {item.id}.
                                    </Box>
                                    {item.text}
                                </Typography>
                                {item.examples && (
                                    <Typography
                                        variant="caption"
                                        sx={{
                                            color: '#64748b',
                                            fontStyle: 'italic',
                                            display: 'block',
                                            fontSize: '0.75rem'
                                        }}
                                    >
                                        Examples: {Array.isArray(item.examples) ? item.examples.join(', ') : item.examples}
                                    </Typography>
                                )}
                            </Box>

                            <Divider sx={{ my: 2 }} />

                            <Grid container spacing={2}>
                                {assessmentTypes.map((assessmentType) => {
                                    const isUnlocked = isAssessmentTypeUnlocked(currentAssessmentData, domainKey, items, assessmentType.key);
                                    const currentScore = getItemScore(domainKey, item.id, assessmentType.key);

                                    return (
                                        <Grid size={{ xs: 12, sm: 6 }} key={assessmentType.key}>
                                            <Box sx={{
                                                p: 2,
                                                borderRadius: '12px',
                                                backgroundColor: isUnlocked ? '#f8fafc' : '#f5f5f5',
                                                border: `1px solid ${isUnlocked ? '#e2e8f0' : '#e5e7eb'}`
                                            }}>
                                                <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                                                    <Typography variant="body2" fontWeight={600} color={isUnlocked ? '#475569' : '#9ca3af'}>
                                                        {assessmentType.label}
                                                    </Typography>
                                                    {!isUnlocked && <LockIcon sx={{ color: '#9ca3af', fontSize: 16 }} />}
                                                </Stack>

                                                {isUnlocked ? (
                                                    <ScoreSelectionBox sx={{ justifyContent: 'flex-start' }}>
                                                        <FormControl component="fieldset" fullWidth>
                                                            <RadioGroup
                                                                row
                                                                value={currentScore?.toString() || ''}
                                                                onChange={(e) => handleScoreChange(domainKey, item.id, assessmentType.key, e.target.value)}
                                                                sx={{
                                                                    display: 'flex',
                                                                    gap: 0.5,
                                                                    flexWrap: 'wrap'
                                                                }}
                                                            >
                                                                {modernScoringOptions.partA.map((option) => (
                                                                    <FormControlLabel
                                                                        key={option.value}
                                                                        value={option.value.toString()}
                                                                        control={<Radio size="small" sx={{ display: 'none' }} />}
                                                                        label={
                                                                            <ModernScoringChip
                                                                                label={option.value}
                                                                                selected={currentScore == option.value}
                                                                                chipcolor={option.color}
                                                                                title={`${option.label} - ${option.description}`}
                                                                                sx={{
                                                                                    minWidth: '32px',
                                                                                    height: '32px',
                                                                                    fontSize: '0.8rem'
                                                                                }}
                                                                                onClick={(e) => {
                                                                                    e.stopPropagation();
                                                                                    handleScoreChange(domainKey, item.id, assessmentType.key, option.value.toString());
                                                                                }}
                                                                            />
                                                                        }
                                                                        sx={{ margin: 0 }}
                                                                    />
                                                                ))}
                                                            </RadioGroup>
                                                        </FormControl>
                                                    </ScoreSelectionBox>
                                                ) : (
                                                    <Typography variant="caption" color="#9ca3af">
                                                        Complete previous assessment to unlock
                                                    </Typography>
                                                )}
                                            </Box>
                                        </Grid>
                                    );
                                })}
                            </Grid>
                        </CardContent>
                    </ResponsiveCard>
                </Grow>
            ))}
        </Box>
    );

    const renderDomainContent = (domainKey, domain) => {
        if (domain.subcategories) {
            return Object.entries(domain.subcategories).map(([subKey, subCategory], index) => (
                <Fade in={true} timeout={600 + index * 100} key={subKey}>
                    <Box sx={{ mb: 4 }}>
                        <Typography
                            variant="h6"
                            sx={{
                                color: '#1a202c',
                                fontWeight: 700,
                                mb: 3,
                                fontSize: '1.1rem',
                                pl: 2,
                                borderLeft: '4px solid #f06d24'
                            }}
                        >
                            {subCategory.name}
                        </Typography>
                        {renderResponsiveTable(domainKey, subCategory.items || [])}
                    </Box>
                </Fade>
            ));
        }
        return renderResponsiveTable(domainKey, domain.items || []);
    };

    if (!selectedUser) {
        return (
            <Alert severity="info" sx={{ borderRadius: '16px' }}>
                <Typography variant="h6" fontWeight={600}>
                    Please select a child to begin assessment.
                </Typography>
            </Alert>
        );
    }

    return (
        <Box sx={{ background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)', p: 3, borderRadius: 3 }}>
            <Typography
                variant="h4"
                gutterBottom
                sx={{
                    color: '#2d3748',
                    fontWeight: 600,
                    mb: 3,
                    fontSize: '1.5rem'
                }}
            >
                Part A - Functional Assessment
            </Typography>

            <Grid container spacing={3}>
                {Object.entries(assessmentDomains).map(([domainKey, domain], index) => {
                    const items = domain.subcategories
                        ? Object.values(domain.subcategories).flatMap(sub => sub.items || [])
                        : (domain.items || []);

                    // Calculate overall progress across all assessment types
                    const overallProgress = assessmentTypes.reduce((acc, assessmentType) => {
                        const progress = calculateDomainProgress(domainKey, items, assessmentType.key);
                        acc.completed += progress.completed;
                        acc.total += progress.total;
                        return acc;
                    }, { completed: 0, total: 0 });

                    const isCompleted = overallProgress.completed === overallProgress.total && overallProgress.total > 0;
                    const gradient = domainGradients[domainKey] || domainGradients.motor;

                    return (
                        <Grid size={{ xs: 12 }} key={domainKey}>
                            <Grow in={true} timeout={800 + index * 200}>
                                <StyledAccordion
                                    expanded={expanded === domainKey}
                                    onChange={handleAccordionChange(domainKey)}
                                    completed={isCompleted}
                                >
                                    <StyledAccordionSummary
                                        expandIcon={<ExpandMoreIcon />}
                                        bgcolor={gradient.bg}
                                    >
                                        <Box display="flex" alignItems="center" width="100%">
                                            <IconWrapper>
                                                {domainIcons[domainKey] || <InfoIcon sx={{ fontSize: 28 }} />}
                                            </IconWrapper>
                                            <Box flex={1}>
                                                <Typography variant="h6" fontWeight="600" sx={{ fontSize: '1.1rem', color: '#2d3748' }}>
                                                    {domain.name}
                                                </Typography>
                                                {domain.note && (
                                                    <Typography variant="body2" sx={{ opacity: 0.8, fontSize: '0.875rem', color: '#4a5568' }}>
                                                        <strong>Note:</strong> {domain.note}
                                                    </Typography>
                                                )}
                                            </Box>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                                                {assessmentTypes.map((assessmentType) => {
                                                    const progress = calculateDomainProgress(domainKey, items, assessmentType.key);
                                                    const completed = isAssessmentCompleted(domainKey, items, assessmentType.key);
                                                    const unlocked = isAssessmentTypeUnlocked(currentAssessmentData, domainKey, items, assessmentType.key);

                                                    return (
                                                        <AssessmentTypeChip
                                                            key={assessmentType.key}
                                                            size="small"
                                                            label={`${assessmentType.shortLabel}: ${progress.completed}/${progress.total}`}
                                                            unlocked={unlocked}
                                                            completed={completed}
                                                            sx={{ fontSize: '0.7rem', minWidth: '70px' }}
                                                        />
                                                    );
                                                })}
                                                {isCompleted && (
                                                    <CheckCircleIcon sx={{ color: '#4caf50', fontSize: 24 }} />
                                                )}
                                            </Box>
                                        </Box>
                                    </StyledAccordionSummary>

                                    <AccordionDetails sx={{ p: 1, backgroundColor: '#f8fafc' }}>
                                        {/* Assessment Type Progress Summary */}
                                        <Box sx={{ mb: 1 }}>
                                        </Box>
                                        {renderDomainContent(domainKey, domain)}
                                    </AccordionDetails>
                                    
                                </StyledAccordion>
                            </Grow>
                        </Grid>
                    );
                })}
            </Grid>

            {/* Instruction Card */}
            <Fade in={true} timeout={600}>
                <InstructionCard>
                    <Typography
                        variant="h6"
                        fontWeight={700}
                        gutterBottom
                        sx={{
                            color: '#2d3748',
                            fontSize: '1.2rem',
                            mb: 3,
                            textAlign: 'center'
                        }}
                    >
                        Scoring Instructions
                    </Typography>

                    <Grid container spacing={2}>
                        {modernScoringOptions.partA.map((option) => (
                            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={option.value}>
                                <ScoreOption>
                                    <ModernScoreChip chipcolor={option.color}>
                                        {option.value}
                                    </ModernScoreChip>

                                    <Box sx={{ flex: 1, minWidth: 0 }}>
                                        <Typography
                                            variant="body1"
                                            fontWeight={600}
                                            sx={{
                                                color: '#2d3748',
                                                fontSize: '0.95rem',
                                                lineHeight: 1.3,
                                                mb: 0.5
                                            }}
                                        >
                                            {option.label.split('(')[0].trim()}
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            sx={{
                                                color: '#64748b',
                                                fontSize: '0.8rem',
                                                lineHeight: 1.2,
                                                display: 'block'
                                            }}
                                        >
                                            {option.description}
                                        </Typography>
                                    </Box>
                                </ScoreOption>
                            </Grid>
                        ))}
                    </Grid>
                </InstructionCard>
            </Fade>

            <Snackbar
                open={snackbar.open}
                autoHideDuration={3000}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
                message={snackbar.message}
                sx={{
                    '& .MuiSnackbarContent-root': {
                        background: 'linear-gradient(135deg, #f06d24 0%, #d43a82 100%)',
                        borderRadius: '16px',
                        fontWeight: 600,
                    }
                }}
            />
        </Box>
    );
};

export default AssessmentPartA;
