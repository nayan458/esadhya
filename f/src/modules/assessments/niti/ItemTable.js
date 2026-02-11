import React, { useEffect, useState, useMemo } from 'react';
import {
    Box,
    Container,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Typography,
    Chip,
    Button,
    IconButton,
    Stack,
    TextField,
    LinearProgress,
    InputAdornment,
    OutlinedInput,
    Divider,
    Paper,
    Card,
    CardContent,
    Fade,
    alpha,
    styled,
    useTheme,
    useMediaQuery,
} from '@mui/material';

import Grid from '@mui/material/Grid';

import InfoIcon from '@mui/icons-material/Info';

import {
    Close as CloseIcon,
} from '@mui/icons-material';

import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import SearchIcon from '@mui/icons-material/Search';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ScheduleIcon from '@mui/icons-material/Schedule';
import AutoStoriesRoundedIcon from '@mui/icons-material/AutoStoriesRounded';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import RefreshIcon from '@mui/icons-material/Refresh';
import ImageIcon from '@mui/icons-material/Image';
import TextFieldsIcon from '@mui/icons-material/TextFields';
import QuizIcon from '@mui/icons-material/Quiz';
import NotesIcon from '@mui/icons-material/Notes';
import ShortTextIcon from '@mui/icons-material/ShortText';
import BrushIcon from '@mui/icons-material/Brush';
import TimelineIcon from '@mui/icons-material/Timeline';
import TrackChangesIcon from '@mui/icons-material/TrackChanges';
import RecordVoiceOverIcon from '@mui/icons-material/RecordVoiceOver';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import ModeEditIcon from '@mui/icons-material/ModeEdit';

import axiosInstance from "../../../services/axiosInterceptor";
import ToastNotification from "./utils/ToastNotification";
import { ArrowBack } from '@mui/icons-material';

// ===== STYLED COMPONENTS =====

const StyledAccordion = styled(Accordion)(({ theme }) => ({
    borderRadius: '16px !important',
    marginBottom: theme.spacing(2),
    overflow: 'hidden',
    border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
    boxShadow: `0 2px 8px ${alpha(theme.palette.common.black, 0.04)}`,
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:before': {
        display: 'none',
    },
    '&.Mui-expanded': {
        margin: `${theme.spacing(2)} 0`,
        boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.12)}`,
        border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
    },
    '&:hover': {
        boxShadow: `0 4px 16px ${alpha(theme.palette.common.black, 0.08)}`,
    },
}));

const StyledAccordionSummary = styled(AccordionSummary)(({ theme }) => ({
    padding: theme.spacing(2, 3),
    minHeight: 72,
    background: `linear-gradient(135deg, 
        ${alpha(theme.palette.primary.light, 0.02)} 0%, 
        ${alpha(theme.palette.secondary.light, 0.02)} 100%)`,
    '&.Mui-expanded': {
        minHeight: 72,
        borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
    },
    '& .MuiAccordionSummary-content': {
        margin: theme.spacing(1, 0),
        alignItems: 'center',
        '&.Mui-expanded': {
            margin: theme.spacing(1, 0),
        },
    },
    '& .MuiAccordionSummary-expandIconWrapper': {
        marginLeft: theme.spacing(1),
    },
    [theme.breakpoints.down('md')]: {
        padding: theme.spacing(1.5, 2),
        minHeight: 'auto',
    },
}));

const StyledAccordionDetails = styled(AccordionDetails)(({ theme }) => ({
    padding: theme.spacing(3),
    background: alpha(theme.palette.background.paper, 0.5),
    [theme.breakpoints.down('sm')]: {
        padding: theme.spacing(2),
    },
}));

const GradientButton = styled(Button)(({ theme }) => ({
    background: 'linear-gradient(135deg, #f06d24, #d43a82)',
    color: '#fff',
    fontWeight: 'bold',
    textTransform: 'none',
    padding: '10px 24px',
    fontSize: '14px',
    borderRadius: 25,
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:not(.Mui-disabled):hover': {
        background: 'linear-gradient(135deg, #e55b1d, #c13576)',
        transform: 'translateY(-2px)',
        boxShadow: `0 8px 20px ${alpha('#f06d24', 0.3)}`,
    },
    '&.Mui-disabled': {
        background: alpha(theme.palette.action.disabled, 0.12),
        color: theme.palette.action.disabled,
    },
}));

const OutlinedButton = styled(Button)(({ theme }) => ({
    position: 'relative',
    fontWeight: 'bold',
    textTransform: 'none',
    padding: '10px 22px',
    fontSize: '14px',
    borderRadius: 25,
    border: 'none',
    overflow: 'hidden',
    color: '#f06d24',
    backgroundImage: 'linear-gradient(135deg, #f06d24, #d43a82)',
    backgroundClip: 'text',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    '&::before': {
        content: '""',
        position: 'absolute',
        inset: 0,
        padding: '1px',
        borderRadius: 'inherit',
        background: 'linear-gradient(135deg, #f06d24, #d43a82)',
        WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
        WebkitMaskComposite: 'xor',
        maskComposite: 'exclude',
    },
    '&:hover': {
        background: 'linear-gradient(135deg, #f06d24, #d43a82)',
        color: '#fff',
        WebkitTextFillColor: '#fff',
        backgroundClip: 'unset',
        WebkitBackgroundClip: 'unset',
    },
}));

const ScoreButton = styled(Button)(({ theme, selected, score, scoreLevels, isDisabled }) => {
    const base = {
        minWidth: 56,
        height: 56,
        borderRadius: '50%',
        fontSize: '18px',
        fontWeight: 'bold',
        margin: theme.spacing(1),
        transition: 'all 0.25s ease',
        cursor: isDisabled ? 'not-allowed' : 'pointer',
        opacity: isDisabled ? 0.6 : 1,
        [theme.breakpoints.down('sm')]: {
            minWidth: 48,
            height: 48,
            fontSize: '16px',
        },
    };

    if (selected) {
        const map = scoreLevels === 2
            ? { 0: { bg: '#ef4444', fg: '#fff' }, 1: { bg: '#22c55e', fg: '#fff' } }
            : { 0: { bg: '#ef4444', fg: '#fff' }, 1: { bg: '#f59e0b', fg: '#fff' }, 2: { bg: '#22c55e', fg: '#fff' } };

        const { bg, fg } = map[score] ?? { bg: theme.palette.primary.main, fg: '#fff' };

        return {
            ...base,
            backgroundColor: bg,
            color: fg,
            boxShadow: isDisabled ? 'none' : `0 0 12px ${alpha(bg, 0.35)}`,
            transform: isDisabled ? 'none' : 'scale(1.06)',
            '&:hover': {
                backgroundColor: bg,
                transform: isDisabled ? 'none' : 'scale(1.08)',
            },
        };
    }

    return {
        ...base,
        backgroundColor: 'transparent',
        color: theme.palette.text.primary,
        border: `2px solid ${alpha(theme.palette.text.primary, 0.3)}`,
        '&:hover': {
            backgroundColor: isDisabled ? 'transparent' : alpha(theme.palette.primary.main, 0.06),
            transform: isDisabled ? 'none' : 'scale(1.04)',
        },
    };
});

const AssessmentCard = styled(Card)(({ theme }) => ({
    borderRadius: 20,
    background: `linear-gradient(135deg, 
        ${alpha(theme.palette.background.paper, 0.9)} 0%, 
        ${alpha(theme.palette.background.default, 0.9)} 100%)`,
    backdropFilter: 'blur(10px)',
    border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
    boxShadow: `0 4px 16px ${alpha(theme.palette.common.black, 0.06)}`,
    height: '100%',
}));

const WorksheetImage = styled('img')(({ theme }) => ({
    width: '100%',
    height: 'auto',
    maxWidth: '100%',
    borderRadius: theme.shape.borderRadius * 2,
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1)',
    transition: 'transform 0.3s ease',
    display: 'block',
    margin: '0 auto',
    [theme.breakpoints.up('md')]: {
        maxWidth: 400,
    },
    '&:hover': {
        transform: 'scale(1.02)',
    },
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
    '& .MuiOutlinedInput-root': {
        borderRadius: 16,
        background: alpha(theme.palette.background.paper, 0.8),
        transition: 'all 0.3s ease',
        '&:hover': {
            background: alpha(theme.palette.background.paper, 0.9),
        },
        '&.Mui-focused': {
            background: alpha(theme.palette.background.paper, 1),
            '& .MuiOutlinedInput-notchedOutline': {
                borderColor: theme.palette.primary.main,
                borderWidth: 2,
            },
        },
        '&.Mui-disabled': {
            background: alpha(theme.palette.grey[100], 0.3),
        },
    },
}));

// ===== MAIN COMPONENT =====

const ItemTable = ({
    childId,
    itemData,
    sub,
    onAssessmentUpdate,
    onBackClick, // New prop
    section, // New prop
    sectionConfig // New prop
}) => {

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    const [expandedId, setExpandedId] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [assessmentStatusMap, setAssessmentStatusMap] = useState({});
    const [refreshTrigger, setRefreshTrigger] = useState(false);

    // Worksheet-specific states
    const [selectedScore, setSelectedScore] = useState(null);
    const [childResponse, setChildResponse] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [currentMode, setCurrentMode] = useState('view');
    const [imageLoaded, setImageLoaded] = useState(false);
    const [assessmentData, setAssessmentData] = useState(null);

    // Filter data based on search
    const filteredData = useMemo(() => {
        if (!searchQuery.trim()) return itemData;
        const query = searchQuery.toLowerCase();
        return itemData.filter(item =>
            item.item_no.toLowerCase().includes(query) ||
            item.content.item.toLowerCase().includes(query) ||
            item.content.item_instructions.toLowerCase().includes(query) ||
            item.item_type.toLowerCase().includes(query)
        );
    }, [searchQuery, itemData]);

    // Fetch assessment statuses
    useEffect(() => {
        const fetchStatuses = async () => {
            const newStatusMap = {};
            await Promise.all(filteredData.map(async (item) => {
                const payload = {
                    child_id: childId,
                    dimension_id: item.dimension_id ?? item.dimensionId,
                    item_no: item.item_no ?? item.itemNo,
                };
                try {
                    const res = await axiosInstance.post(`/api/niti/assessments/status`, payload);
                    if (res.data.status === "OK" && res.data.data) {
                        const assessment = res.data.data;
                        const childScore = assessment.content?.child_score ?? 0;
                        newStatusMap[item._id] = {
                            status: 'completed',
                            score: `${childScore} / ${assessment.max_points_per_question ?? 1}`,
                        };
                    } else {
                        newStatusMap[item._id] = {
                            status: 'pending',
                            score: `0 / ${item.max_points_per_question ?? 1}`,
                        };
                    }
                } catch (e) {
                    newStatusMap[item._id] = {
                        status: 'pending',
                        score: `0 / ${item.max_points_per_question ?? 1}`,
                    };
                }
            }));
            setAssessmentStatusMap(newStatusMap);
        };

        if (filteredData && filteredData.length > 0) {
            fetchStatuses();
        }
    }, [filteredData, childId, refreshTrigger]);

    // Handle accordion expand
    const handleAccordionChange = async (itemId, item, mode) => {
        if (expandedId === itemId) {
            setExpandedId(null);
            return;
        }

        setExpandedId(itemId);
        setCurrentMode(mode);
        setImageLoaded(false);

        const payload = {
            child_id: childId,
            dimension_id: item.dimension_id ?? item.dimensionId,
            item_no: item.item_no ?? item.itemNo,
        };

        let fetchedData = null;
        try {
            const res = await axiosInstance.post(`/api/niti/assessments/status`, payload);
            if (res.data.status === "OK" && res.data.data) {
                fetchedData = res.data.data;
            }
        } catch (error) {
            console.error('Error fetching assessment data:', error);
        }

        setAssessmentData(fetchedData);

        if (fetchedData) {
            const score = fetchedData.content?.child_score ?? 0;
            const response = fetchedData.content?.child_response ?? '';
            setSelectedScore(typeof score === 'number' ? score : Number(score) || 0);
            setChildResponse(response);
        } else {
            setSelectedScore(null);
            setChildResponse('');
        }
    };

    // Handle worksheet submission
    const handleSubmit = async (item) => {
        if (selectedScore === null) {
            ToastNotification.warning("Please select a score before submitting.");
            return;
        }
        setIsSubmitting(true);

        const assessmentPayload = {
            child_id: childId,
            dimension_id: item.dimension_id,
            item_no: item.item_no,
            srlno: item.srlno,
            item_type: item.item_type,
            max_score: item.max_score,
            total_questions: item.total_questions,
            max_points_per_question: item.max_points_per_question,
            score_evaluation_levels: item.score_evaluation_levels,
            content: {
                ...item.content,
                child_score: selectedScore,
                child_response: childResponse,
            },
        };

        const endpoint = '/api/niti/assessments';
        const method = currentMode === 'edit' ? 'put' : 'post';

        try {
            await axiosInstance[method](endpoint, assessmentPayload);
            const successMsg = currentMode === 'edit'
                ? 'Assessment updated successfully!'
                : 'Assessment submitted successfully!';
            ToastNotification.success(successMsg);
            setRefreshTrigger(rt => !rt);
            setExpandedId(null);

            // Call the parent callback to refresh assessment status
            if (onAssessmentUpdate) {
                onAssessmentUpdate();
            }
        } catch (error) {
            let message = 'Error submitting assessment. Please try again.';
            if (error.response?.data?.message) {
                message = error.response.data.message;
            }
            ToastNotification.error(message);
            console.error('Error submitting assessment:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleReset = () => {
        setSelectedScore(null);
        setChildResponse('');
    };

    // Helper functions
    const getTypeChipConfig = (type) => {
        const configs = {
            Picture: { icon: <ImageIcon sx={{ fontSize: 16 }} />, color: '#0284c7', bg: '#e0f2fe' },
            Word: { icon: <TextFieldsIcon sx={{ fontSize: 16 }} />, color: '#b91c1c', bg: '#fee2e2' },
            Question: { icon: <QuizIcon sx={{ fontSize: 16 }} />, color: '#ea580c', bg: '#ffedd5' },
            Paragraph: { icon: <NotesIcon sx={{ fontSize: 16 }} />, color: '#10b981', bg: '#d1fae5' },
            Sentence: { icon: <ShortTextIcon sx={{ fontSize: 16 }} />, color: '#6366f1', bg: '#e0e7ff' },
            Design: { icon: <BrushIcon sx={{ fontSize: 16 }} />, color: '#db2777', bg: '#fce7f3' },
            Sequence: { icon: <TimelineIcon sx={{ fontSize: 16 }} />, color: '#0ea5e9', bg: '#e0f2fe' },
        };
        return configs[type] || { icon: <TextFieldsIcon sx={{ fontSize: 16 }} />, color: '#334155', bg: '#f8fafc' };
    };

    const generateScoreButtons = (item) => {
        const levels = item.score_evaluation_levels || 0;
        const isViewMode = currentMode === 'view';

        return Array.from({ length: levels }, (_, score) => (
            <ScoreButton
                key={score}
                score={score}
                scoreLevels={levels}
                selected={selectedScore === score}
                isDisabled={isViewMode}
                onClick={() => !isViewMode && setSelectedScore(score)}
            >
                {score}
            </ScoreButton>
        ));
    };

    const getScoreColor = (score, scoreLevels) => {
        if (scoreLevels === 2) {
            const colors = [
                { bg: alpha(theme.palette.error.main, 0.1), color: theme.palette.error.main },
                { bg: alpha(theme.palette.success.main, 0.12), color: theme.palette.success.main },
            ];
            return colors[score] || { bg: theme.palette.grey[300], color: theme.palette.grey[800] };
        }

        const colors = [
            { bg: alpha(theme.palette.error.main, 0.1), color: theme.palette.error.main },
            { bg: alpha(theme.palette.warning.main, 0.15), color: theme.palette.warning.dark },
            { bg: alpha(theme.palette.success.main, 0.12), color: theme.palette.success.main },
        ];
        return colors[score] || { bg: theme.palette.grey[300], color: theme.palette.grey[800] };
    };

    // Get dynamic progress bar color based on percentage
    // const getProgressBarColor = (percent) => {
    //     if (percent >= 75) return '#22c55e'; // green
    //     if (percent >= 40) return '#f59e0b'; // amber
    //     return '#ef4444'; // red
    // };

    const getProgressBarColor = (percent) => {
        if (!percent || percent === 0) return '#ef4444'; // red for 0 or NaN
        if (percent >= 75) return '#22c55e'; // green
        if (percent >= 40) return '#f59e0b'; // amber
        return '#ef4444'; // red
    };

    return (
        <Container maxWidth="xl" sx={{ py: 2 }}>
            {/* ✅ PROFESSIONAL SEARCH BAR - Perfectly Aligned */}
            <Box
                sx={{
                    mb: 3,
                    background: "white",
                    borderRadius: "12px",
                    border: "1px solid #e2e8f0",
                    p: 2,
                    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.04)",
                }}
            >
                <Stack
                    direction="row"
                    spacing={2}
                    alignItems="center"
                    sx={{ width: '100%' }}
                >
                    {/* Back Button - Professional Style */}
                    <Button
                        startIcon={<ArrowBack sx={{ fontSize: 18 }} />}
                        onClick={onBackClick}
                        sx={{
                            px: 2.5,
                            py: 1.25,
                            borderRadius: "8px",
                            textTransform: "none",
                            fontWeight: 600,
                            fontSize: "0.875rem",
                            border: "1px solid #e2e8f0",
                            background: "white",
                            color: "#475569",
                            flexShrink: 0,
                            transition: "all 0.2s ease",
                            "&:hover": {
                                background: "#f8fafc",
                                borderColor: "#cbd5e1",
                            },
                            [theme.breakpoints.down('sm')]: {
                                px: 1.5,
                                minWidth: "auto",
                                "& .MuiButton-startIcon": {
                                    marginRight: 0,
                                },
                                "& .MuiButton-startIcon + *": {
                                    display: "none",
                                },
                            },
                        }}
                    >
                        <Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}>
                            Back
                        </Box>
                    </Button>

                    {/* Breadcrumb Chip - Compact & Professional */}
                    {section && sectionConfig && (
                        <Chip
                            label={sub}
                            size="small"
                            sx={{
                                display: { xs: "none", md: "flex" },
                                height: 36,
                                px: 1.5,
                                background: "#f1f5f9",
                                border: "1px solid #e2e8f0",
                                borderRadius: "8px",
                                fontWeight: 600,
                                fontSize: "0.875rem",
                                color: "#475569",
                                "& .MuiChip-label": {
                                    px: 1,
                                },
                            }}
                        />
                    )}

                    {/* Search Bar - Professional Input */}
                    <TextField
                        placeholder="Search questions, items, or keywords..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        variant="outlined"
                        size="small"
                        fullWidth
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon
                                        sx={{
                                            color: "#94a3b8",
                                            fontSize: 20,
                                        }}
                                    />
                                </InputAdornment>
                            ),
                            ...(searchQuery && {
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            size="small"
                                            onClick={() => setSearchQuery('')}
                                            sx={{
                                                color: "#64748b",
                                                padding: "4px",
                                                "&:hover": {
                                                    color: "#ef4444",
                                                    background: "#fee2e2",
                                                },
                                            }}
                                        >
                                            <CloseIcon sx={{ fontSize: 16 }} />
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }),
                        }}
                        sx={{
                            flex: 1,
                            "& .MuiOutlinedInput-root": {
                                borderRadius: "8px",
                                backgroundColor: "#f8fafc",
                                border: "none",
                                fontSize: "0.875rem",
                                height: 40,
                                transition: "all 0.2s ease",
                                "& fieldset": {
                                    borderColor: "#e2e8f0",
                                    borderWidth: "1px",
                                },
                                "&:hover": {
                                    backgroundColor: "#f1f5f9",
                                    "& fieldset": {
                                        borderColor: "#cbd5e1",
                                    },
                                },
                                "&.Mui-focused": {
                                    backgroundColor: "white",
                                    "& fieldset": {
                                        borderColor: "#64748b",
                                        borderWidth: "1px",
                                    },
                                },
                            },
                            "& .MuiOutlinedInput-input": {
                                padding: "8px 12px",
                                height: "auto",
                                "&::placeholder": {
                                    color: "#94a3b8",
                                    opacity: 1,
                                    fontSize: "0.875rem",
                                },
                            },
                        }}
                    />

                    {/* Questions Count - Compact Badge */}
                    <Box
                        sx={{
                            display: { xs: "none", lg: "flex" },
                            alignItems: "center",
                            gap: 1,
                            px: 2,
                            py: 1,
                            background: "#f8fafc",
                            borderRadius: "8px",
                            border: "1px solid #e2e8f0",
                            flexShrink: 0,
                            minWidth: 90,
                        }}
                    >
                        <Typography
                            variant="caption"
                            sx={{
                                color: "#64748b",
                                fontSize: "0.7rem",
                                fontWeight: 600,
                                textTransform: "uppercase",
                                letterSpacing: "0.5px",
                            }}
                        >
                            Items
                        </Typography>
                        <Typography
                            variant="body2"
                            sx={{
                                fontWeight: 700,
                                color: "#0f172a",
                                fontSize: "1rem",
                            }}
                        >
                            {filteredData.length}
                        </Typography>
                    </Box>
                </Stack>

                {/* Search Results Info - Compact */}
                {searchQuery && (
                    <Box
                        sx={{
                            mt: 2,
                            px: 2,
                            py: 1,
                            background: filteredData.length > 0 ? "#f0f9ff" : "#fef3c7",
                            borderRadius: "6px",
                            border: filteredData.length > 0 ? "1px solid #bae6fd" : "1px solid #fde68a",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                        }}
                    >
                        <Typography
                            variant="body2"
                            sx={{
                                color: filteredData.length > 0 ? "#0c4a6e" : "#78350f",
                                fontSize: "0.813rem",
                                fontWeight: 500,
                            }}
                        >
                            {filteredData.length > 0
                                ? `${filteredData.length} result${filteredData.length !== 1 ? 's' : ''} found`
                                : "No results found"
                            }
                        </Typography>
                        <IconButton
                            size="small"
                            onClick={() => setSearchQuery('')}
                            sx={{
                                color: "#64748b",
                                padding: "4px",
                                "&:hover": {
                                    background: "rgba(0,0,0,0.05)",
                                },
                            }}
                        >
                            <CloseIcon sx={{ fontSize: 16 }} />
                        </IconButton>
                    </Box>
                )}
            </Box>

            {/* Accordions */}
            {filteredData.length === 0 ? (
                <Box
                    sx={{
                        textAlign: "center",
                        py: 8,
                        background: "white",
                        borderRadius: "12px",
                        border: "1px solid #e2e8f0",
                    }}
                >
                    <Box
                        sx={{
                            width: 64,
                            height: 64,
                            borderRadius: "12px",
                            background: "#f1f5f9",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            mx: "auto",
                            mb: 2,
                        }}
                    >
                        <SearchIcon sx={{ fontSize: 32, color: "#94a3b8" }} />
                    </Box>
                    <Typography
                        variant="h6"
                        sx={{
                            color: "#475569",
                            fontWeight: 600,
                            fontSize: "1rem",
                            mb: 0.5,
                        }}
                    >
                        {searchQuery ? "No matching items found" : "No items available"}
                    </Typography>
                    <Typography
                        variant="body2"
                        sx={{
                            color: "#94a3b8",
                            fontSize: "0.875rem",
                        }}
                    >
                        {searchQuery ? "Try adjusting your search terms" : "Items will appear here"}
                    </Typography>
                </Box>
            ) : (
                filteredData.map((item, index) => {
                    const chipConfig = getTypeChipConfig(item.item_type);
                    const status = assessmentStatusMap[item._id];
                    const isCompleted = status?.status === 'completed';
                    const isExpanded = expandedId === item._id;

                    return (
                        <StyledAccordion
                            key={item._id}
                            expanded={isExpanded}
                            onChange={() => {
                                if (!isExpanded) {
                                    handleAccordionChange(item._id, item, isCompleted ? 'view' : 'new');
                                } else {
                                    setExpandedId(null);
                                }
                            }}
                        >
                            <StyledAccordionSummary expandIcon={<ExpandMoreIcon />}>
                                {/* Mobile Layout */}
                                {isMobile ? (
                                    <Box sx={{ width: '100%', display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                        {/* Serial Number */}
                                        <Chip
                                            label={index + 1}
                                            size="small"
                                            sx={{
                                                background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                                                color: 'white',
                                                fontWeight: 700,
                                                fontSize: '0.75rem',
                                                minWidth: 32,
                                                height: 32,
                                            }}
                                        />

                                        {/* Item Info */}
                                        <Box sx={{ flex: 1, minWidth: 0 }}>
                                            <Typography variant="body2" fontWeight={600} noWrap>
                                                Item {item.item_no}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary" noWrap>
                                                {item.content.item}
                                            </Typography>
                                        </Box>

                                        {/* Status & Type - Stacked */}
                                        <Stack spacing={0.5} alignItems="flex-end">
                                            <Chip
                                                icon={chipConfig.icon}
                                                label={item.item_type}
                                                size="small"
                                                sx={{
                                                    backgroundColor: chipConfig.bg,
                                                    color: chipConfig.color,
                                                    fontWeight: 600,
                                                    fontSize: '0.7rem',
                                                    height: 24,
                                                }}
                                            />
                                            <Chip
                                                icon={isCompleted ? <CheckCircleIcon sx={{ fontSize: 14 }} /> : <ScheduleIcon sx={{ fontSize: 14 }} />}
                                                label={isCompleted ? 'Done' : 'Pending'}
                                                size="small"
                                                sx={{
                                                    backgroundColor: isCompleted ? '#e8f5e8' : '#ffebee',
                                                    color: isCompleted ? '#2e7d32' : '#c62828',
                                                    fontWeight: 600,
                                                    fontSize: '0.7rem',
                                                    height: 24,
                                                }}
                                            />
                                        </Stack>

                                        {/* Action Icon with Edit Mode Indicator */}
                                        <Box sx={{ position: 'relative' }}>
                                            <IconButton
                                                size="small"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleAccordionChange(item._id, item, isCompleted ? 'edit' : 'new');
                                                }}
                                                sx={{
                                                    background: isCompleted
                                                        ? 'linear-gradient(135deg, #f59e0b, #ea580c)'
                                                        : 'linear-gradient(135deg, #f06d24, #d43a82)',
                                                    color: '#fff',
                                                    width: 36,
                                                    height: 36,
                                                    '&:hover': {
                                                        background: isCompleted
                                                            ? 'linear-gradient(135deg, #d97706, #c2410c)'
                                                            : 'linear-gradient(135deg, #e55b1d, #c13576)',
                                                        transform: 'scale(1.05)',
                                                    },
                                                }}
                                            >
                                                {isCompleted ? <ModeEditIcon fontSize="small" /> : <AutoStoriesRoundedIcon fontSize="small" />}
                                            </IconButton>
                                            {isCompleted && isExpanded && currentMode === 'edit' && (
                                                <Box
                                                    sx={{
                                                        position: 'absolute',
                                                        top: -4,
                                                        right: -4,
                                                        width: 10,
                                                        height: 10,
                                                        borderRadius: '50%',
                                                        background: '#22c55e',
                                                        border: '2px solid white',
                                                        animation: 'pulse 2s infinite',
                                                        '@keyframes pulse': {
                                                            '0%, 100%': { opacity: 1 },
                                                            '50%': { opacity: 0.5 },
                                                        },
                                                    }}
                                                />
                                            )}
                                        </Box>
                                    </Box>
                                ) : (
                                    /* Desktop Layout */
                                    <Box sx={{ width: '100%', display: 'flex', alignItems: 'center', gap: 2 }}>
                                        {/* Left Section */}
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: '0 0 auto', minWidth: 0, maxWidth: '40%' }}>
                                            <Chip
                                                label={index + 1}
                                                size="small"
                                                sx={{
                                                    background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                                                    color: 'white',
                                                    fontWeight: 700,
                                                    fontSize: '0.8rem',
                                                    minWidth: 36,
                                                    height: 36,
                                                }}
                                            />
                                            <Box sx={{ minWidth: 0, flex: 1 }}>
                                                <Typography variant="body1" fontWeight={600} noWrap>
                                                    Item {item.item_no}
                                                </Typography>
                                                <Typography variant="caption" color="text.secondary" noWrap>
                                                    {item.content.item}
                                                </Typography>
                                            </Box>
                                        </Box>

                                        {/* Spacer */}
                                        <Box sx={{ flex: 1 }} />

                                        {/* Right Section */}
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flex: '0 0 auto' }}>
                                            {/* Type Chip */}
                                            <Chip
                                                icon={chipConfig.icon}
                                                label={item.item_type}
                                                size="small"
                                                sx={{
                                                    backgroundColor: chipConfig.bg,
                                                    color: chipConfig.color,
                                                    fontWeight: 600,
                                                    fontSize: '0.75rem',
                                                    height: 28,
                                                }}
                                            />

                                            {/* Status Chip */}
                                            <Chip
                                                icon={isCompleted ? <CheckCircleIcon sx={{ fontSize: 16 }} /> : <ScheduleIcon sx={{ fontSize: 16 }} />}
                                                label={isCompleted ? 'Completed' : 'Pending'}
                                                size="small"
                                                sx={{
                                                    backgroundColor: isCompleted ? '#e8f5e8' : '#ffebee',
                                                    color: isCompleted ? '#2e7d32' : '#c62828',
                                                    fontWeight: 600,
                                                    fontSize: '0.75rem',
                                                    height: 28,
                                                    minWidth: 100,
                                                }}
                                            />

                                            {/* Score Display with Dynamic Color */}
                                            {/* <Box sx={{ minWidth: 150, textAlign: 'center' }}>
                                                {isCompleted ? (
                                                    <Box>
                                                        <Typography variant="body2" fontWeight={700} color="primary" sx={{ lineHeight: 1.2 }}>
                                                            {status?.score}
                                                        </Typography>
                                                        <LinearProgress
                                                            variant="determinate"
                                                            value={(() => {
                                                                const [score, total] = (status?.score || '0/1').split('/').map(s => Number(s.trim()));
                                                                return Math.round((score / total) * 100);
                                                            })()}
                                                            sx={{
                                                                height: 5,
                                                                borderRadius: 999,
                                                                backgroundColor: '#e2e8f0',
                                                                mt: 0.2,
                                                                '& .MuiLinearProgress-bar': {
                                                                    backgroundColor: getProgressBarColor((() => {
                                                                        const [score, total] = (status?.score || '0/1').split('/').map(s => Number(s.trim()));
                                                                        return Math.round((score / total) * 100);
                                                                    })()),
                                                                    borderRadius: 999,
                                                                },
                                                            }}
                                                        />
                                                    </Box>
                                                ) : (
                                                    <Typography variant="caption" color="text.secondary" fontWeight={500}>
                                                        Not Assessed
                                                    </Typography>
                                                )}
                                            </Box> */}

                                            <Box sx={{ minWidth: 150, textAlign: 'center' }}>
                                                {(() => {
                                                    const scoreString = status?.score || '0 / 0';

                                                    // completion check (same idea as above)
                                                    if (!isCompleted) {
                                                        return (
                                                            <Typography variant="caption" color="text.secondary" fontWeight={500}>
                                                                Not Assessed
                                                            </Typography>
                                                        );
                                                    }

                                                    const [rawScoreStr, rawTotalStr] = scoreString
                                                        .split('/')
                                                        .map((s) => s.trim());

                                                    const score = parseInt(rawScoreStr, 10) || 0;
                                                    const total = parseInt(rawTotalStr, 10) || 1;

                                                    // ✅ safe percent calculation
                                                    const percent = score === 0 ? 0 : Math.round((score / total) * 100);

                                                    // ✅ same color logic
                                                    const getColor = () => {
                                                        if (percent >= 75) return '#22c55e'; // green
                                                        if (percent >= 40) return '#f59e0b'; // amber
                                                        return '#ef4444'; // red (includes 0)
                                                    };

                                                    return (
                                                        <Box>
                                                            <Typography
                                                                variant="body2"
                                                                fontWeight={700}
                                                                sx={{ lineHeight: 1.2, color: getColor() }}
                                                            >
                                                                {score} / {total}
                                                            </Typography>

                                                            <LinearProgress
                                                                variant="determinate"
                                                                value={percent}
                                                                sx={{
                                                                    height: 5,
                                                                    borderRadius: 999,
                                                                    backgroundColor: '#e2e8f0',
                                                                    mt: 0.2,
                                                                    '& .MuiLinearProgress-bar': {
                                                                        backgroundColor: getColor(),
                                                                        borderRadius: 999,
                                                                    },
                                                                }}
                                                            />
                                                        </Box>
                                                    );
                                                })()}
                                            </Box>

                                            {/* Action Button with Edit Mode Indicator */}
                                            <Box sx={{ position: 'relative' }}>
                                                <IconButton
                                                    size="small"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        handleAccordionChange(item._id, item, isCompleted ? 'edit' : 'new');
                                                    }}
                                                    sx={{
                                                        background: isCompleted
                                                            ? 'linear-gradient(135deg, #f59e0b, #ea580c)'
                                                            : 'linear-gradient(135deg, #f06d24, #d43a82)',
                                                        color: '#fff',
                                                        width: 40,
                                                        height: 40,
                                                        '&:hover': {
                                                            background: isCompleted
                                                                ? 'linear-gradient(135deg, #d97706, #c2410c)'
                                                                : 'linear-gradient(135deg, #e55b1d, #c13576)',
                                                            transform: 'scale(1.05)',
                                                        },
                                                    }}
                                                >
                                                    {isCompleted ? <ModeEditIcon /> : <AutoStoriesRoundedIcon />}
                                                </IconButton>
                                                {/* Edit Mode Indicator - Green Pulse Dot */}
                                                {isCompleted && isExpanded && currentMode === 'edit' && (
                                                    <Box
                                                        sx={{
                                                            position: 'absolute',
                                                            top: -4,
                                                            right: -4,
                                                            width: 12,
                                                            height: 12,
                                                            borderRadius: '50%',
                                                            background: '#22c55e',
                                                            border: '2px solid white',
                                                            boxShadow: '0 0 8px rgba(34, 197, 94, 0.6)',
                                                            animation: 'pulse 2s infinite',
                                                            '@keyframes pulse': {
                                                                '0%, 100%': {
                                                                    opacity: 1,
                                                                    transform: 'scale(1)',
                                                                },
                                                                '50%': {
                                                                    opacity: 0.6,
                                                                    transform: 'scale(1.1)',
                                                                },
                                                            },
                                                        }}
                                                    />
                                                )}
                                            </Box>
                                        </Box>
                                    </Box>
                                )}
                            </StyledAccordionSummary>

                            <StyledAccordionDetails>
                                <Fade in={isExpanded} timeout={400}>
                                    <Box>
                                        {/* Edit Mode Banner */}
                                        {currentMode === 'edit' && (
                                            <Box
                                                sx={{
                                                    mb: 3,
                                                    p: 2,
                                                    background: 'linear-gradient(135deg, #fef3c7, #fed7aa)',
                                                    borderRadius: 2,
                                                    border: '2px solid #f59e0b',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: 2,
                                                }}
                                            >
                                                <Box
                                                    sx={{
                                                        width: 40,
                                                        height: 40,
                                                        borderRadius: '50%',
                                                        background: 'linear-gradient(135deg, #f59e0b, #ea580c)',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        color: 'white',
                                                    }}
                                                >
                                                    <ModeEditIcon />
                                                </Box>
                                                <Box sx={{ flex: 1 }}>
                                                    <Typography variant="body1" fontWeight={700} color="#92400e">
                                                        Edit Mode Active
                                                    </Typography>
                                                    <Typography variant="caption" color="#92400e">
                                                        You can now modify the score and response for this assessment
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        )}

                                        {/* Instructions */}
                                        <Box sx={{ mb: 3 }}>
                                            <Typography variant="h6" fontWeight={600} sx={{ mb: 1.5, display: 'flex', alignItems: 'center', gap: 1 }}>
                                                <PhotoCameraIcon color="primary" />
                                                Instructions
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                sx={{
                                                    p: 2,
                                                    background: alpha(theme.palette.info.main, 0.05),
                                                    borderRadius: 2,
                                                    border: `1px solid ${alpha(theme.palette.info.main, 0.2)}`,
                                                }}
                                            >
                                                {item.content.item_instructions}
                                            </Typography>
                                        </Box>

                                        {/* Item Display */}
                                        {(item.item_type === 'Picture' || item.item_type === 'Sentence' || item.item_type === 'Design') && (
                                            <Box sx={{ mb: 3, textAlign: 'center' }}>
                                                <Typography variant="h5" fontWeight={600} sx={{ mb: 2 }}>
                                                    {item.content.item}
                                                </Typography>
                                                <WorksheetImage
                                                    src={item.content.item_file_URL}
                                                    alt={item.content.item}
                                                    onLoad={() => setImageLoaded(true)}
                                                />
                                            </Box>
                                        )}

                                        {item.item_type === 'Question' && (
                                            <Box sx={{ mb: 3, textAlign: 'center' }}>
                                                <Typography variant="h5" fontWeight={600}>
                                                    {item.content.item}
                                                </Typography>
                                            </Box>
                                        )}

                                        {(item.item_type === 'Word' || item.item_type === 'Sequence') && (
                                            <Box sx={{ mb: 3, textAlign: 'center' }}>
                                                <Typography variant="h4" fontWeight={600}>
                                                    {item.content.item}
                                                </Typography>
                                            </Box>
                                        )}

                                        {/* Assessment Section */}
                                        <Grid container spacing={3}>
                                            {/* Score Selection */}
                                            <Grid size={{ xs: 12, md: 6 }}>
                                                <AssessmentCard>
                                                    <CardContent sx={{ p: 3 }}>
                                                        <Typography variant="h6" fontWeight={700} sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                                                            <TrackChangesIcon />
                                                            Score Assessment
                                                            {currentMode === 'view' && (
                                                                <Chip label="View Only" size="small" sx={{ ml: 1, background: alpha('#6366f1', 0.1), color: '#6366f1', height: 20 }} />
                                                            )}
                                                            {currentMode === 'edit' && (
                                                                <Chip label="Editing" size="small" sx={{ ml: 1, background: alpha('#f59e0b', 0.15), color: '#ea580c', height: 20, fontWeight: 600 }} />
                                                            )}
                                                        </Typography>
                                                        <Box sx={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', mb: 2 }}>
                                                            {generateScoreButtons(item)}
                                                        </Box>
                                                        {selectedScore !== null && (
                                                            <Box
                                                                sx={{
                                                                    mt: 2,
                                                                    py: 1.5,
                                                                    px: 2,
                                                                    background: getScoreColor(selectedScore, item.score_evaluation_levels).bg,
                                                                    borderRadius: 12,
                                                                    textAlign: 'center',
                                                                }}
                                                            >
                                                                <Typography variant="body2" fontWeight={600} sx={{ color: getScoreColor(selectedScore, item.score_evaluation_levels).color }}>
                                                                    {currentMode === 'view' ? 'Recorded Score:' : currentMode === 'edit' ? 'Updated Score:' : 'Selected Score:'} {selectedScore} / {item.score_evaluation_levels - 1}
                                                                </Typography>
                                                            </Box>
                                                        )}
                                                    </CardContent>
                                                </AssessmentCard>
                                            </Grid>

                                            {/* Response Input */}
                                            <Grid size={{ xs: 12, md: 6 }}>
                                                <AssessmentCard>
                                                    <CardContent sx={{ p: 3 }}>
                                                        <Typography variant="h6" fontWeight={700} sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                                                            <RecordVoiceOverIcon />
                                                            Child's Response
                                                            {currentMode === 'view' && (
                                                                <Chip label="Read Only" size="small" sx={{ ml: 1, background: alpha('#6366f1', 0.1), color: '#6366f1', height: 20 }} />
                                                            )}
                                                            {currentMode === 'edit' && (
                                                                <Chip label="Editable" size="small" sx={{ ml: 1, background: alpha('#f59e0b', 0.15), color: '#ea580c', height: 20, fontWeight: 600 }} />
                                                            )}
                                                        </Typography>
                                                        <StyledTextField
                                                            multiline
                                                            rows={6}
                                                            fullWidth
                                                            placeholder={currentMode === 'view' ? 'No response recorded' : "E.g., 'This is a pencil. You use it to write.'"}
                                                            value={childResponse}
                                                            onChange={(e) => currentMode !== 'view' && setChildResponse(e.target.value)}
                                                            disabled={currentMode === 'view'}
                                                            sx={{
                                                                '& .MuiOutlinedInput-root': {
                                                                    minHeight: 150,
                                                                },
                                                            }}
                                                        />
                                                    </CardContent>
                                                </AssessmentCard>
                                            </Grid>
                                        </Grid>

                                        {/* Action Buttons */}
                                        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 3 }} justifyContent="center">
                                            {currentMode === 'view' ? (
                                                <OutlinedButton fullWidth onClick={() => setExpandedId(null)}>
                                                    Close
                                                </OutlinedButton>
                                            ) : (
                                                <>
                                                    <OutlinedButton fullWidth onClick={handleReset} startIcon={<RefreshIcon />} disabled={isSubmitting}>
                                                        Reset
                                                    </OutlinedButton>
                                                    <Button
                                                        variant="outlined"
                                                        fullWidth
                                                        onClick={() => setExpandedId(null)}
                                                        disabled={isSubmitting}
                                                        sx={{ textTransform: 'none', fontWeight: 600, borderRadius: 25 }}
                                                    >
                                                        Cancel
                                                    </Button>
                                                    <GradientButton fullWidth onClick={() => handleSubmit(item)} disabled={isSubmitting || selectedScore === null} startIcon={<SaveIcon />}>
                                                        {isSubmitting ? (currentMode === 'edit' ? 'Updating…' : 'Submitting…') : (currentMode === 'edit' ? 'Update Assessment' : 'Submit Assessment')}
                                                    </GradientButton>
                                                </>
                                            )}
                                        </Stack>
                                    </Box>
                                </Fade>
                            </StyledAccordionDetails>
                        </StyledAccordion>
                    );
                })
            )}
        </Container>
    );
};

export default ItemTable;
