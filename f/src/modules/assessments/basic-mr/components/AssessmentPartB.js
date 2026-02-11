// src/modules/assessments/basic-mr/components/AssessmentPartB.js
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
    Warning as WarningIcon,
    Visibility as BehaviorIcon,
    Group as SocialIcon,
    SelfImprovement as SelfHarmIcon,
    DirectionsRun as HyperactiveIcon,
    EmojiEmotions as StereotypeIcon,
    RecordVoiceOver as SpeechIcon,
    Block as ResistantIcon,
    Psychology as AnxiousIcon,
    PersonOff as OffensiveIcon,
} from '@mui/icons-material';
import { useUser } from '../../../../contexts/UserContext';
import { useBasicMR } from '../contexts/BasicMRContext';
import { behaviouralDomains, assessmentTypes } from '../data/assessmentData';

// Modern scoring colors for Part B (behavioral assessment)
const behavioralScoringColors = {
    0: '#4caf50', // Green - Never occurs (good)
    1: '#ff9800', // Orange - Sometimes occurs (moderate concern)  
    2: '#f44336', // Red - Frequently occurs (high concern)
};

// Updated scoring options with modern colors for Part B
const modernScoringOptions = {
    partB: [
        { value: 0, label: 'Never (0)', description: 'The behavior never occurs', color: behavioralScoringColors[0] },
        { value: 1, label: 'Sometimes (1)', description: 'The behavior occurs occasionally', color: behavioralScoringColors[1] },
        { value: 2, label: 'Frequently (2)', description: 'The behavior occurs often/regularly', color: behavioralScoringColors[2] }
    ]
};

// Helper function to check if assessment type is unlocked
const isAssessmentTypeUnlocked = (assessmentData, domainKey, items, targetAssessmentType) => {
    if (targetAssessmentType === 'baseline') return true;

    const assessmentOrder = ['baseline', 'first', 'second', 'third'];
    const targetIndex = assessmentOrder.indexOf(targetAssessmentType);

    if (targetIndex <= 0) return true;

    const previousAssessmentType = assessmentOrder[targetIndex - 1];
    const previousDomainData = assessmentData[previousAssessmentType]?.[`partB_${domainKey}`] || {};

    // Check if all items in previous assessment are completed
    return items.length > 0 && Object.keys(previousDomainData).length === items.length;
};

// Domain gradients - Beautiful soft pastels matching Part A exactly
const domainGradients = {
    violentDestructive: { bg: 'linear-gradient(145deg, #fce7f3 0%, #fed7d7 100%)', color: '#fce7f3' },
    temperTantrums: { bg: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)', color: '#dbeafe' },
    misbehavesWithOthers: { bg: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)', color: '#d1fae5' },
    selfInjurious: { bg: 'linear-gradient(135deg, #fef3c7 0%, #fed7aa 100%)', color: '#fef3c7' },
    repetitive: { bg: 'linear-gradient(135deg, #ede9fe 0%, #e0e7ff 100%)', color: '#ede9fe' },
    odd: { bg: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)', color: '#ecfdf5' },
    hyperactivity: { bg: 'linear-gradient(135deg, #fff7ed 0%, #fed7aa 100%)', color: '#fff7ed' },
    rebellious: { bg: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)', color: '#f0fdf4' },
    antisocial: { bg: 'linear-gradient(135deg, #fdf2f8 0%, #fce7f3 100%)', color: '#fdf2f8' },
    fears: { bg: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)', color: '#f8fafc' },
};

// Domain icons
const domainIcons = {
    violentDestructive: <WarningIcon sx={{ fontSize: 28 }} />,
    temperTantrums: <BehaviorIcon sx={{ fontSize: 28 }} />,
    misbehavesWithOthers: <OffensiveIcon sx={{ fontSize: 28 }} />,
    selfInjurious: <SelfHarmIcon sx={{ fontSize: 28 }} />,
    repetitive: <StereotypeIcon sx={{ fontSize: 28 }} />,
    odd: <AnxiousIcon sx={{ fontSize: 28 }} />,
    hyperactivity: <HyperactiveIcon sx={{ fontSize: 28 }} />,
    rebellious: <ResistantIcon sx={{ fontSize: 28 }} />,
    antisocial: <SocialIcon sx={{ fontSize: 28 }} />,
    fears: <SpeechIcon sx={{ fontSize: 28 }} />,
};

// Styled components matching Part A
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
        backgroundColor: alpha('#f44336', 0.04),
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

// Updated ModernScoringChip with explicit 0 handling
const ModernScoringChip = styled(Chip)(({ theme, selected, chipcolor }) => ({
    borderRadius: '12px',
    fontWeight: 600,
    minWidth: '38px',
    height: '36px',
    fontSize: '0.875rem',
    cursor: 'pointer',
    // Fixed: Explicit background and color handling
    backgroundColor: selected ? `${chipcolor} !important` : 'rgba(255,255,255,0.9)',
    color: selected ? '#ffffff !important' : chipcolor,
    border: `2px solid ${chipcolor}`,
    boxShadow: selected ? `0 4px 16px ${alpha(chipcolor, 0.4)}` : '0 2px 8px rgba(0,0,0,0.04)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
        transform: 'scale(1.08) translateY(-2px)',
        backgroundColor: `${chipcolor} !important`,
        color: '#ffffff !important',
        boxShadow: `0 8px 24px ${alpha(chipcolor, 0.5)}`,
    },
}));

const ModernLinearProgress = styled(LinearProgress)(({ theme }) => ({
    borderRadius: '8px',
    height: '8px',
    backgroundColor: 'rgba(0,0,0,0.06)',
    '& .MuiLinearProgress-bar': {
        background: 'linear-gradient(90deg, #f44336 0%, #ff9800 100%)',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(244, 67, 54, 0.3)',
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

const AssessmentPartB = () => {
    const { selectedUser } = useUser();
    const { state, dispatch } = useBasicMR();
    const [expanded, setExpanded] = useState(null);
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: '',
        severity: 'success',
    });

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
            ...currentAssessmentData[assessmentType]?.[`partB_${domainKey}`],
            [itemId]: parseInt(score),
        };

        dispatch({
            type: 'UPDATE_ASSESSMENT',
            payload: {
                childId: selectedUser._id,
                assessmentType: assessmentType,
                domain: `partB_${domainKey}`,
                data: updatedData,
            },
        });

        setSnackbar({
            open: true,
            message: `${assessmentTypes.find(t => t.key === assessmentType)?.label} behavioral assessment saved ✓`,
            severity: 'success',
        });
    };

    const calculateDomainProgress = (domainKey, items, assessmentType) => {
        const domainData = currentAssessmentData[assessmentType]?.[`partB_${domainKey}`] || {};
        const totalItems = items.length;
        const completedItems = Object.keys(domainData).length;
        return { completed: completedItems, total: totalItems };
    };

    const calculateDomainScore = (domainKey, items, assessmentType) => {
        const domainData = currentAssessmentData[assessmentType]?.[`partB_${domainKey}`] || {};
        const scores = items.map(item => domainData[item.id] || 0);
        const totalScore = scores.reduce((sum, score) => sum + score, 0);
        const maxScore = items.length * 2;

        let problemLevel = 'No Problems';
        if (totalScore > 0 && totalScore <= maxScore * 0.3) {
            problemLevel = 'Mild';
        } else if (totalScore <= maxScore * 0.6) {
            problemLevel = 'Moderate';
        } else if (totalScore > maxScore * 0.6) {
            problemLevel = 'Severe';
        }

        return {
            raw: totalScore,
            percentage: maxScore > 0 ? (totalScore / maxScore) * 100 : 0,
            level: problemLevel,
        };
    };

    const isAssessmentCompleted = (domainKey, items, assessmentType) => {
        const progress = calculateDomainProgress(domainKey, items, assessmentType);
        return progress.completed === progress.total && progress.total > 0;
    };

    const getItemScore = (domainKey, itemId, assessmentType) => {
        return currentAssessmentData[assessmentType]?.[`partB_${domainKey}`]?.[itemId] || null;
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
                            Behavioral Items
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
                                <Typography
                                    variant="body2"
                                    sx={{
                                        fontWeight: 600,
                                        color: '#1a202c',
                                        lineHeight: 1.4
                                    }}
                                >
                                    {item.text}
                                </Typography>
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
                                                        {modernScoringOptions.partB.map((option) => (
                                                            <FormControlLabel
                                                                key={option.value}
                                                                value={option.value.toString()}
                                                                control={<Radio size="small" sx={{ display: 'none' }} />}
                                                                label={
                                                                    <ModernScoringChip
                                                                        label={option.value}
                                                                        // Fixed: Proper comparison that handles 0 correctly
                                                                        selected={currentScore !== null && currentScore !== undefined && parseInt(currentScore) === option.value}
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
                                                                {modernScoringOptions.partB.map((option) => (
                                                                    <FormControlLabel
                                                                        key={option.value}
                                                                        value={option.value.toString()}
                                                                        control={<Radio size="small" sx={{ display: 'none' }} />}
                                                                        label={
                                                                            <ModernScoringChip
                                                                                label={option.value}
                                                                                // Fixed: Proper comparison that handles 0 correctly
                                                                                selected={currentScore !== null && currentScore !== undefined && parseInt(currentScore) === option.value}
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

    if (!selectedUser) {
        return (
            <Alert severity="info" sx={{ borderRadius: '16px' }}>
                <Typography variant="h6" fontWeight={600}>
                    Please select a child to begin behavioral assessment.
                </Typography>
            </Alert>
        );
    }

    const totalProblematicBehaviors = Object.entries(behaviouralDomains).reduce(
        (acc, [domainKey, domain]) => {
            // Calculate total across all assessment types
            const totalForDomain = assessmentTypes.reduce((typeAcc, assessmentType) => {
                const score = calculateDomainScore(domainKey, domain.items, assessmentType.key);
                return typeAcc + score.raw;
            }, 0);
            return acc + totalForDomain;
        },
        0
    );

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
                Part B - Behavioral Assessment
            </Typography>

            <Alert
                severity="info"
                sx={{
                    mb: 3,
                    borderRadius: '16px',
                    background: 'linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)',
                    border: '1px solid rgba(33, 150, 243, 0.2)'
                }}
            >
                <Typography variant="body1" sx={{ fontWeight: 600, mb: 1 }}>
                    Total Problematic Behaviors Score (All Quarters): <strong>{totalProblematicBehaviors}</strong>
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Higher scores indicate more frequent behavioral concerns requiring attention.
                </Typography>
            </Alert>

            <Grid container spacing={3}>
                {Object.entries(behaviouralDomains).map(([domainKey, domain], index) => {
                    // Calculate overall progress across all assessment types
                    const overallProgress = assessmentTypes.reduce((acc, assessmentType) => {
                        const progress = calculateDomainProgress(domainKey, domain.items, assessmentType.key);
                        acc.completed += progress.completed;
                        acc.total += progress.total;
                        return acc;
                    }, { completed: 0, total: 0 });

                    const isCompleted = overallProgress.completed === overallProgress.total && overallProgress.total > 0;
                    const gradient = domainGradients[domainKey] || domainGradients.violentDestructive;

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
                                                {domainIcons[domainKey] || <BehaviorIcon sx={{ fontSize: 28 }} />}
                                            </IconWrapper>
                                            <Box flex={1}>
                                                <Typography variant="h6" fontWeight="600" sx={{ fontSize: '1.1rem', color: '#2d3748' }}>
                                                    {domain.name}
                                                </Typography>
                                            </Box>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                                                {assessmentTypes.map((assessmentType) => {
                                                    const progress = calculateDomainProgress(domainKey, domain.items, assessmentType.key);
                                                    const score = calculateDomainScore(domainKey, domain.items, assessmentType.key);
                                                    const completed = isAssessmentCompleted(domainKey, domain.items, assessmentType.key);
                                                    const unlocked = isAssessmentTypeUnlocked(currentAssessmentData, domainKey, domain.items, assessmentType.key);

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
                                    <AccordionDetails sx={{ p: 4, backgroundColor: '#f8fafc' }}>
                                        {/* Assessment Type Progress Summary */}
                                        <Box sx={{ mb: 4 }}>
                                            <Typography variant="h6" gutterBottom fontWeight={600} color="#2d3748" sx={{ fontSize: '1rem' }}>
                                                Behavioral Assessment Progress by Quarter
                                            </Typography>
                                            <Grid container spacing={2}>
                                                {assessmentTypes.map((assessmentType) => {
                                                    const progress = calculateDomainProgress(domainKey, domain.items, assessmentType.key);
                                                    const score = calculateDomainScore(domainKey, domain.items, assessmentType.key);
                                                    const percentage = progress.total > 0 ? (progress.completed / progress.total) * 100 : 0;
                                                    const unlocked = isAssessmentTypeUnlocked(currentAssessmentData, domainKey, domain.items, assessmentType.key);

                                                    return (
                                                        <Grid size={{ xs: 6, md: 3 }} key={assessmentType.key}>
                                                            <Card sx={{
                                                                p: 2,
                                                                textAlign: 'center',
                                                                borderRadius: '16px', // Fixed: Consistent border radius
                                                                backgroundColor: unlocked ? '#ffffff' : '#f8f9fa',
                                                                border: `1px solid ${unlocked ? '#e2e8f0' : '#e5e7eb'}`,
                                                                minHeight: '120px', // Fixed: Consistent height
                                                                display: 'flex',
                                                                flexDirection: 'column',
                                                                justifyContent: 'space-between',
                                                                transition: 'all 0.3s ease',
                                                                opacity: unlocked ? 1 : 0.7,
                                                                '&:hover': {
                                                                    transform: unlocked ? 'translateY(-2px)' : 'none',
                                                                    boxShadow: unlocked ? '0 4px 16px rgba(0,0,0,0.1)' : 'none',
                                                                }
                                                            }}>
                                                                <Box>
                                                                    <Typography
                                                                        variant="body2"
                                                                        fontWeight={600}
                                                                        color={unlocked ? '#475569' : '#9ca3af'}
                                                                        sx={{ mb: 1 }}
                                                                    >
                                                                        {assessmentType.label}
                                                                    </Typography>
                                                                    <Typography variant="h6" sx={{
                                                                        color: percentage === 100 ? '#4caf50' : unlocked ? '#f06d24' : '#9ca3af',
                                                                        fontWeight: 700,
                                                                        fontSize: '1.1rem',
                                                                        mb: 1
                                                                    }}>
                                                                        {progress.completed}/{progress.total}
                                                                    </Typography>
                                                                    <Typography variant="caption" sx={{
                                                                        color: score.level === 'No Problems' ? '#4caf50'
                                                                            : score.level === 'Mild' ? '#2196f3'
                                                                                : score.level === 'Moderate' ? '#ff9800'
                                                                                    : '#f44336',
                                                                        fontWeight: 600,
                                                                        display: 'block',
                                                                        mb: 1
                                                                    }}>
                                                                        {unlocked ? `${score.level} (${score.raw})` : 'Locked'}
                                                                    </Typography>
                                                                </Box>

                                                                <Box>
                                                                    <ModernLinearProgress
                                                                        variant="determinate"
                                                                        value={percentage}
                                                                        sx={{
                                                                            opacity: unlocked ? 1 : 0.5,
                                                                            mb: unlocked ? 0 : 1
                                                                        }}
                                                                    />
                                                                    {!unlocked && (
                                                                        <Typography variant="caption" color="#9ca3af" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 1 }}>
                                                                            <LockIcon sx={{ fontSize: 12, mr: 0.5 }} />
                                                                            Locked
                                                                        </Typography>
                                                                    )}
                                                                </Box>
                                                            </Card>
                                                        </Grid>
                                                    );
                                                })}
                                            </Grid>
                                        </Box>

                                        {renderResponsiveTable(domainKey, domain.items)}
                                    </AccordionDetails>
                                </StyledAccordion>
                            </Grow>
                        </Grid>
                    );
                })}
            </Grid>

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
                        {modernScoringOptions.partB.map((option) => (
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
                autoHideDuration={4000}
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

export default AssessmentPartB;
