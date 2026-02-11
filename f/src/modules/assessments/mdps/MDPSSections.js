import React, {
  useEffect,
  useState,
  useRef,
  useCallback,
  useMemo,
  startTransition,
} from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Button,
  CircularProgress,
  Box,
  Paper,
  TextField,
  Tabs,
  Tab,
  AppBar,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Card,
  CardContent,
  IconButton,
  Chip,
  Alert,
  Snackbar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Container,
  Grid,
  LinearProgress,
  Tooltip,
  Fade,
  Zoom,
  Badge,
  Avatar,
  Stack,
  Divider,
  Switch,
  FormControlLabel,
  Skeleton,
  alpha,
} from "@mui/material";
import {
  ExpandMore as ExpandMoreIcon,
  Edit as EditIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Save as SaveIcon,
  Refresh as RefreshIcon,
  GetApp as GetAppIcon,
  Assessment as AssessmentIcon,
  Schedule as ScheduleIcon,
  Person as PersonIcon,
  TrendingUp as TrendingUpIcon,
  FilterList as FilterListIcon,
  Search as SearchIcon,
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
  DateRange as DateRangeIcon,
  Analytics as AnalyticsIcon,
} from "@mui/icons-material";
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { useNavigate } from "react-router-dom";
import { useTheme, styled, ThemeProvider, createTheme } from "@mui/material/styles";
import dayjs from "dayjs";
import axios from "axios";
import jsPDF from "jspdf";
import "jspdf-autotable";
import qs from "qs";
import { API_URL } from "../../../config";
import { useUser } from "../../../contexts/UserContext";
import axiosInstance from "../../../services/axiosInterceptor";

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  background: 'linear-gradient(135deg, #f37a3f, #c14f8a)', // softened orange-pink
  boxShadow: '0 8px 24px rgba(212, 100, 154, 0.25)', // lighter shadow
  backdropFilter: 'blur(6px)',
  borderRadius: '0 0 20px 20px',
}));

// Create a styled gradient icon component
const GradientScheduleIcon = styled(ScheduleIcon)(({ theme, active }) => ({
  fontSize: '1.2rem',
  ...(active && {
    background: 'linear-gradient(135deg, #f06d24, #d43a82)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    color: 'transparent',
    filter: 'drop-shadow(0 0 1px rgba(240, 109, 36, 0.3))',
  }),
  ...(!active && {
    color: theme.palette.text.secondary,
  }),
}));

const GradientSwitch = styled(Switch)(({ theme }) => ({
  width: 40,
  height: 20,
  padding: 0,
  '& .MuiSwitch-switchBase': {
    padding: 1,
    transform: 'translateX(2px)',
    '&.Mui-checked': {
      transform: 'translateX(20px)',
      color: '#fff',
      '& + .MuiSwitch-track': {
        background: 'linear-gradient(135deg, #f06d24, #d43a82)',
        opacity: 1,
      },
    },
  },
  '& .MuiSwitch-thumb': {
    width: 18,
    height: 18,
    borderRadius: '50%',
    boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
  },
  '& .MuiSwitch-track': {
    borderRadius: 20 / 2,
    backgroundColor: '#ccc',
    opacity: 1,
    transition: theme.transitions.create(['background-color'], {
      duration: 300,
    }),
  },
}));

const StyledAccordion = styled(Accordion)(({ theme }) => ({
  marginBottom: theme.spacing(2),
  borderRadius: '12px',
  boxShadow: '0 4px 20px 0 rgba(0, 0, 0, 0.1)',
  border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
  '&:before': { display: 'none' },
  '&.Mui-expanded': {
    margin: `${theme.spacing(1)} 0`,
    boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.2)',
  },
}));

const StyledAccordionSummary = styled(AccordionSummary)(({ theme }) => ({
  background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.05)} 0%, ${alpha(theme.palette.primary.main, 0.1)} 100%)`,
  borderRadius: '12px 12px 0 0',
  minHeight: '64px',
  '&.Mui-expanded': { minHeight: '64px', },
  '& .MuiAccordionSummary-content': {
    margin: `${theme.spacing(1)} 0`,
    alignItems: 'center',
  },
}));

const StyledCard = styled(Card)(({ theme }) => ({
  borderRadius: '16px',
  boxShadow: '0 4px 20px 0 rgba(0, 0, 0, 0.1)',
  border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
  transition: 'all 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.15)',
  },
}));

const StyledTable = styled(Table)(({ theme }) => ({
  '& .MuiTableHead-root': {
    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
    '& .MuiTableCell-head': {
      color: theme.palette.common.white,
      fontWeight: 600,
      fontSize: '0.875rem',
    },
  },
  '& .MuiTableRow-root': {
    transition: 'all 0.2s ease-in-out',
    '&:hover': {
      backgroundColor: alpha(theme.palette.primary.main, 0.05),
    },
  },
  '& .MuiTableCell-root': {
    borderBottom: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
    padding: theme.spacing(1.5),
  },
}));

const ResponseButton = styled(Button, {
  shouldForwardProp: prop => prop !== 'selected' && prop !== 'responseType',
})(({ theme, selected, responseType }) => ({
  minWidth: '68px',
  height: '34px',
  borderRadius: '17px',
  textTransform: 'none',
  fontWeight: 600,
  fontSize: '0.75rem',
  letterSpacing: '0.3px',
  margin: theme.spacing(0.25),
  padding: theme.spacing(0.5, 1.25),
  position: 'relative',
  border: '1.5px solid',
  transition: 'all 0.25s ease-in-out',

  // Default grey state for all buttons
  backgroundColor: selected
    ? (responseType === 'yes' ? '#22c55e' : '#ef4444')  // Green/Red when selected
    : '#f8fafc',                                        // Light grey when not selected
  color: selected
    ? '#ffffff'                                         // White text when selected
    : '#64748b',                                        // Grey text when not selected
  borderColor: selected
    ? (responseType === 'yes' ? '#22c55e' : '#ef4444')  // Green/Red border when selected
    : '#cbd5e1',                                        // Grey border when not selected

  '&:hover': {
    backgroundColor: selected
      ? (responseType === 'yes' ? '#16a34a' : '#dc2626')  // Darker green/red when selected
      : '#f1f5f9',                                        // Slightly darker grey when not selected
    borderColor: selected
      ? (responseType === 'yes' ? '#16a34a' : '#dc2626')  // Darker border when selected
      : '#94a3b8',                                        // Darker grey border when not selected
    transform: 'translateY(-1px)',
    boxShadow: selected
      ? `0 4px 12px ${alpha(responseType === 'yes' ? '#22c55e' : '#ef4444', 0.2)}`
      : '0 2px 8px rgba(0, 0, 0, 0.1)',
  },

  '&:active': {
    transform: 'translateY(0px)',
    transition: 'all 0.1s ease',
  },

  // Enhanced selected state
  ...(selected && {
    fontWeight: 700,
    boxShadow: `0 2px 8px ${alpha(
      responseType === 'yes' ? '#22c55e' : '#ef4444',
      0.3
    )}`,
  }),

  // Disabled state
  '&:disabled': {
    backgroundColor: alpha(theme.palette.action.disabled, 0.12),
    color: theme.palette.action.disabled,
    borderColor: alpha(theme.palette.action.disabled, 0.23),
    boxShadow: 'none',
    transform: 'none',
    cursor: 'not-allowed',
  },

  // Clean focus state for accessibility
  '&:focus-visible': {
    outline: `2px solid ${alpha('#64748b', 0.5)}`,
    outlineOffset: '2px',
  },
}));

const ModernResponseButton = styled(Button, {
  shouldForwardProp: prop => prop !== 'selected' && prop !== 'responseType',
})(({ theme, selected, responseType }) => ({
  minWidth: '80px',
  height: '40px',
  borderRadius: '20px',
  textTransform: 'none',
  fontWeight: 700,
  fontSize: '0.75rem',
  letterSpacing: '1px',
  margin: theme.spacing(0.25),
  padding: theme.spacing(1, 2),
  position: 'relative',
  overflow: 'hidden',
  border: 'none',
  backdropFilter: 'blur(20px)',
  transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',

  // Glassmorphism effect
  background: selected
    ? (responseType === 'yes'
      ? `linear-gradient(135deg, rgba(52, 211, 153, 0.9) 0%, rgba(16, 185, 129, 0.9) 100%)`
      : `linear-gradient(135deg, rgba(248, 113, 113, 0.9) 0%, rgba(239, 68, 68, 0.9) 100%)`)
    : `linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)`,

  color: selected ? '#ffffff' : (responseType === 'yes' ? '#059669' : '#dc2626'),

  boxShadow: selected
    ? `0 8px 32px ${alpha(responseType === 'yes' ? '#10b981' : '#ef4444', 0.4)}, 
       inset 0 1px 0 rgba(255, 255, 255, 0.2)`
    : `0 4px 16px ${alpha('#000000', 0.1)}, 
       inset 0 1px 0 rgba(255, 255, 255, 0.1)`,

  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `linear-gradient(135deg, 
      ${alpha(responseType === 'yes' ? '#10b981' : '#ef4444', 0.1)} 0%, 
      ${alpha(responseType === 'yes' ? '#059669' : '#dc2626', 0.1)} 100%)`,
    opacity: selected ? 1 : 0,
    transition: 'opacity 0.3s ease',
    borderRadius: 'inherit',
  },

  '&:hover': {
    transform: 'translateY(-3px) scale(1.05)',
    boxShadow: `0 12px 40px ${alpha(responseType === 'yes' ? '#10b981' : '#ef4444', 0.5)}, 
                inset 0 1px 0 rgba(255, 255, 255, 0.3)`,

    '&::before': {
      opacity: 1,
    },
  },

  '&:active': {
    transform: 'translateY(-1px) scale(1.02)',
    transition: 'all 0.1s ease',
  },

  // Add sparkle effect for selected state
  ...(selected && {
    '&::after': {
      content: '"✓"',
      position: 'absolute',
      top: '2px',
      right: '4px',
      fontSize: '0.6rem',
      color: 'rgba(255, 255, 255, 0.8)',
      fontWeight: 'bold',
    },
  }),
}));

const ProgressChip = styled(Chip, {
  shouldForwardProp: (prop) => prop !== 'completed',
})(({ theme, completed }) => ({
  borderRadius: '20px',
  fontWeight: 500,
  ...(completed && {
    background: `linear-gradient(135deg, ${theme.palette.success.main} 0%, ${theme.palette.success.dark} 100%)`,
    color: theme.palette.common.white,
  }),
}));

// Modern theme configuration
const modernTheme = createTheme({
  palette: {
    primary: { main: '#667eea', dark: '#5a6fd8', light: '#8fa4f3', },
    secondary: { main: '#764ba2', dark: '#6a4190', light: '#9575cd', },
    success: { main: '#4caf50', dark: '#388e3c', light: '#81c784', },
    error: { main: '#f44336', dark: '#d32f2f', light: '#e57373', },
    background: { default: '#f8fafc', paper: '#ffffff', },
    text: { primary: '#2d3748', secondary: '#4a5568', },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: { fontWeight: 600, },
    h6: { fontWeight: 500, },
    button: { textTransform: 'none', fontWeight: 500, },
  },
  shape: { borderRadius: 12, },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          textTransform: 'none',
          fontWeight: 500,
          boxShadow: 'none',
          '&:hover': { boxShadow: '0 4px 12px 0 rgba(0, 0, 0, 0.15)', },
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 500,
          fontSize: '1rem',
        },
      },
    },
  },
});

const BASE_URL = `/api/mdps`;

// Custom hooks
const useLocalStorage = (key, initialValue) => {
  const [value, setValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });
  const setStoredValue = (value) => {
    try {
      setValue(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error saving to localStorage:`, error);
    }
  };
  return [value, setStoredValue];
};

const useSnackbar = () => {
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'info',
  });

  const showSnackbar = useCallback((message, severity = 'info') => {
    setSnackbar({ open: true, message, severity });
  }, []);

  const hideSnackbar = useCallback(() => {
    setSnackbar(s => ({ ...s, open: false }));
  }, []);

  return { snackbar, showSnackbar, hideSnackbar };
};

// Custom debounce hook
const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

const MemoizedAccordionSummary = React.memo(({ section, isCompleted, isLoading, progressData }) => {
  const sectionProgress = progressData?.[section.sectionid];

  return (
    <StyledAccordionSummary expandIcon={<ExpandMoreIcon />}>
      <Grid container alignItems="center" spacing={2}>
        <Grid>
          <Stack direction="row" spacing={2} alignItems="center">
            {isLoading ? (
              <Avatar sx={{ bgcolor: 'grey.300' }}>
                <CircularProgress size={20} />
              </Avatar>
            ) : (
              <Avatar
                sx={{
                  bgcolor: isCompleted ? 'success.main' :
                    sectionProgress?.status === 'partial' ? 'warning.main' : 'grey.300',
                  color: 'white'
                }}
              >
                {isCompleted ? <CheckCircleIcon /> : <AssessmentIcon />}
              </Avatar>
            )}

            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                {section.sectionname}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Section ID: {section.sectionid}
              </Typography>
            </Box>
          </Stack>
        </Grid>

        <Grid>
          <Stack direction="row" spacing={1} alignItems="center">
            {/* ✅ Show status chip with count */}
            {isCompleted ? (
              <ProgressChip
                label="Completed"
                completed={true}
                size="small"
              />
            ) : sectionProgress?.status === 'partial' ? (
              <Chip
                label={`Partial (${sectionProgress.answeredQuestions}/${sectionProgress.totalQuestions})`}
                color="warning"
                size="small"
                sx={{ fontWeight: 500 }}
              />
            ) : (
              <ProgressChip
                label="Pending"
                completed={false}
                size="small"
              />
            )}
          </Stack>
        </Grid>
      </Grid>
    </StyledAccordionSummary>
  );
});

const MDPSSections = () => {
  // State
  const [sections, setSections] = useState([]);
  const [completedSections, setCompletedSections] = useState({});
  const [sectionStatusLoading, setSectionStatusLoading] = useState({});
  const [accordionLoading, setAccordionLoading] = useState({});
  const [expanded, setExpanded] = useState(false);
  const [questions, setQuestions] = useState({});
  const [loading, setLoading] = useState({});
  const [error, setError] = useState({});
  const [itemValues, setItemValues] = useState({});
  const [dateRanges, setDateRanges] = useState({});
  const [activeTerm, setActiveTerm] = useState(0);
  const [editingSections, setEditingSections] = useState({});
  const [assessmentDates, setAssessmentDates] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [showCompletedOnly, setShowCompletedOnly] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState({ open: false, action: null });
  const [progressData, setProgressData] = useState({});
  const [dataExist, setDataExist] = useState([]);
  const [dataExistTerm2, setDataExistTerm2] = useState([]);
  const [dataExistTerm3, setDataExistTerm3] = useState([]);

  const accordionRefs = useRef({});
  const navigate = useNavigate();
  const theme = useTheme();
  const { snackbar, showSnackbar, hideSnackbar } = useSnackbar();
  const [preferences, setPreferences] = useLocalStorage('mdpsPreferences', { autoSave: true, compactView: false });
  const { selectedUser } = useUser();
  const selectedChildName = selectedUser?.fullname || "Unknown";
  const childId = selectedUser?.id;

  // Debounced search term
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  const checkSectionCompletionStatus = useCallback(async (sectionId, term) => {
    try {
      setSectionStatusLoading(prev => ({ ...prev, [`${sectionId}-${term}`]: true }));

      const response = await axiosInstance.get(`${BASE_URL}/section-completion-status`, {
        params: { childId, sectionId, term }
      });

      const statusData = response.data;

      // Store dates
      if (statusData.completedOn) {
        setAssessmentDates(prev => ({
          ...prev,
          [`${sectionId}-term${term}`]: statusData.completedOn
        }));
      }

      // ✅ Check status - only "completed" is truly complete
      return {
        isCompleted: statusData.status === "completed",  // ✅ Only "completed", not "partial"
        data: statusData
      };
    } catch (error) {
      console.error(`Error checking section ${sectionId} status for term ${term}:`, error);
      return { isCompleted: false, data: null };
    } finally {
      setSectionStatusLoading(prev => ({ ...prev, [`${sectionId}-${term}`]: false }));
    }
  }, [childId]);

  const checkAllSectionsStatus = useCallback(async () => {
    if (!sections.length || !childId) return;

    console.log('Checking all sections status for term', activeTerm + 1);

    try {
      const statusPromises = sections.map(section =>
        checkSectionCompletionStatus(section.sectionid, activeTerm + 1)
      );

      const statusResults = await Promise.all(statusPromises);

      startTransition(() => {
        setCompletedSections(prev => {
          const newCompleted = { ...prev };

          sections.forEach((section, index) => {
            const result = statusResults[index];
            const key = activeTerm === 0
              ? section.sectionid
              : `${section.sectionid}-${activeTerm + 1}`;

            if (result.isCompleted) {
              newCompleted[key] = true;
            } else {
              delete newCompleted[key];
            }
          });

          return newCompleted;
        });

        // ✅ Store progress data for all sections
        setProgressData(prev => {
          const newProgress = { ...prev };

          sections.forEach((section, index) => {
            const result = statusResults[index];
            if (result.data) {
              newProgress[section.sectionid] = {
                completed: result.data.status === 'completed',
                status: result.data.status,  // ✅ "pending", "partial", or "completed"
                answeredQuestions: result.data.answeredQuestions || 0,
                totalQuestions: result.data.totalQuestions || 0,
                date: result.data.completedOn,
                responseBreakdown: result.data.responseBreakdown
              };
            }
          });

          return newProgress;
        });
      });
    } catch (error) {
      console.error('Error checking all sections status:', error);
      showSnackbar('Failed to load section completion status', 'error');
    }
  }, [sections, childId, activeTerm, checkSectionCompletionStatus, showSnackbar]);

  // Helpers
  const isCurrentTermCompleted = useCallback((sectionId) => {
    if (activeTerm === 0) { return completedSections[sectionId]; }
    if (activeTerm === 1) { return completedSections[`${sectionId}-2`]; }
    return completedSections[`${sectionId}-3`];
  }, [completedSections, activeTerm]);

  // Memoized filtered sections
  const filteredSections = useMemo(() => {
    return sections.filter(section => {
      const matchesSearch = section.sectionname.toLowerCase().includes(debouncedSearchTerm.toLowerCase());
      const isCompleted = isCurrentTermCompleted(section.sectionid);
      return matchesSearch && (showCompletedOnly ? isCompleted : true);
    });
  }, [sections, debouncedSearchTerm, showCompletedOnly, isCurrentTermCompleted]);

  // Progress calculation
  const calculateProgress = useMemo(() => {
    const totalSections = sections.length;
    const completedCount = Object.keys(completedSections).filter(
      key =>
        (key.includes(`-${activeTerm + 1}`) ||
          (activeTerm === 0 && !key.includes("-"))) &&
        completedSections[key]
    ).length;
    return {
      total: totalSections,
      completed: completedCount,
      percentage: totalSections ? (completedCount / totalSections) * 100 : 0,
    };
  }, [sections, completedSections, activeTerm]);

  // Update completed section
  const updateCompletedSections = useCallback((sectionId, termData, term2Data, term3Data) => {
    startTransition(() => {
      setCompletedSections(prev => {
        const newCompleted = { ...prev };
        if (activeTerm === 0 && termData?.length > 0) {
          newCompleted[sectionId] = true;
        } else if (activeTerm === 1) {
          if (termData?.length > 0) newCompleted[`${sectionId}-1`] = true;
          if (term2Data?.length > 0) newCompleted[`${sectionId}-2`] = true;
        } else if (activeTerm === 2) {
          if (termData?.length > 0) newCompleted[`${sectionId}-1`] = true;
          if (term2Data?.length > 0) newCompleted[`${sectionId}-2`] = true;
          if (term3Data?.length > 0) newCompleted[`${sectionId}-3`] = true;
        }
        return newCompleted;
      });
    });
  }, [activeTerm]);

  // Fetch functions
  const fetchSections = useCallback(async () => {
    try {
      setLoading(prev => ({ ...prev, main: true }));
      const response = await axiosInstance.get(`${BASE_URL}/sections`, {
        params: { startId: "sec_26", endId: "sec_43" },
      });
      setSections(response.data);
    } catch (err) {
      setError(prev => ({ ...prev, main: "Failed to fetch sections" }));
      showSnackbar("Failed to fetch sections", "error");
    } finally {
      setLoading(prev => ({ ...prev, main: false }));
    }
  }, [showSnackbar]);

  // Optimized fetchQuestions function
  const fetchQuestions = useCallback(async (sectionid) => {
    // Check if questions are already loaded
    if (questions[sectionid] && questions[sectionid].length > 0) {
      return questions[sectionid];
    }

    try {
      setLoading(prev => ({ ...prev, [sectionid]: true }));
      const response = await axiosInstance.get(`${BASE_URL}/sections/${sectionid}/questions`);
      const questionsData = response.data || [];
      setQuestions(prev => ({ ...prev, [sectionid]: questionsData }));
      return questionsData;
    } catch (err) {
      setError(prev => ({ ...prev, [sectionid]: "Failed to load questions" }));
      showSnackbar('Failed to load questions', 'error');
      return [];
    } finally {
      setLoading(prev => ({ ...prev, [sectionid]: false }));
    }
  }, [showSnackbar, questions]);

  const fetchTermData = useCallback(async (sectionId, term) => {
    try {
      const data = qs.stringify({ childID: childId, sectionId, term });
      const config = {
        method: "post",
        url: `${API_URL}/api/mdps/mdps-term-response`,
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        data,
      };
      const response = await axiosInstance.request(config);
      return response.data.responses || [];
    } catch (error) {
      console.error(`Error fetching term ${term} data:`, error);
      return [];
    }
  }, [childId]);

  // Optimized handleAccordionChange
  const handleAccordionChange = (sectionid) => async (event, isExpanded) => {
    if (isExpanded) {
      // Set expanded state immediately for better UX
      setExpanded(sectionid);
      setAccordionLoading(prev => ({ ...prev, [sectionid]: true }));

      // Check prerequisites for terms > 0 optimized with early return
      // if (activeTerm > 0) {
      //   const prevTermData = await fetchTermData(sectionid, activeTerm);
      //   if (!prevTermData || prevTermData.length === 0) {
      //     showSnackbar(`Please complete this section in Term ${activeTerm} first`, 'warning');
      //     setExpanded(false);
      //     setAccordionLoading(prev => ({ ...prev, [sectionid]: false }));
      //     return;
      //   }
      // }
      if (activeTerm > 0) {
        // Check if previous term is FULLY completed
        const statusResult = await checkSectionCompletionStatus(sectionid, activeTerm);

        if (!statusResult || statusResult.data?.status !== 'completed') {
          const statusText = statusResult?.data?.status === 'partial'
            ? `partially completed (${statusResult.data.answeredQuestions}/${statusResult.data.totalQuestions})`
            : 'not completed';

          showSnackbar(
            `Please complete this section in Term ${activeTerm} first. Currently ${statusText}.`,
            'warning'
          );
          setExpanded(false);
          setAccordionLoading(prev => ({ ...prev, [sectionid]: false }));
          return;
        }
      }

      // Use Promise.all for parallel API calls instead of sequential
      try {
        const [questionsData, termData, term1Data, term2Data, term3Data] = await Promise.all([
          fetchQuestions(sectionid),
          fetchTermData(sectionid, activeTerm + 1),
          activeTerm >= 1 ? fetchTermData(sectionid, 1) : Promise.resolve([]),
          activeTerm >= 1 ? fetchTermData(sectionid, 2) : Promise.resolve([]),
          activeTerm >= 2 ? fetchTermData(sectionid, 3) : Promise.resolve([])
        ]);

        // Batch state updates using startTransition
        startTransition(() => {
          if (activeTerm >= 1) {
            setDataExist(term1Data);
            setDataExistTerm2(term2Data);
          }
          if (activeTerm >= 2) {
            setDataExistTerm3(term3Data);
          }

          // ❌ REMOVE THIS LINE - it incorrectly marks as completed
          // updateCompletedSections(sectionid, termData, term2Data, term3Data);

          // ✅ FIX: Merge saved responses with existing itemValues
          // setItemValues(prev => {
          //   // Start with existing values
          //   const merged = { ...prev };

          //   // Only update with saved values from database
          //   termData.forEach(item => {
          //     merged[item.subsecname] = item.response;
          //   });

          //   return merged;
          // });
          // ✅ FIXED: Clear previous values and load only current term's data
          setItemValues(() => {
            const newValues = {};  // Start fresh, not spreading prev

            // Only populate with current term's saved responses
            termData.forEach(item => {
              newValues[item.subsecname] = item.response;
            });

            return newValues;
          });

        });

        // Defer scrolling to next tick to avoid blocking
        setTimeout(() => {
          if (accordionRefs.current[sectionid]) {
            accordionRefs.current[sectionid].scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 100);

      } catch (error) {
        console.error('Error loading section data:', error);
        showSnackbar('Failed to load section data', 'error');
        setExpanded(false);
      } finally {
        setAccordionLoading(prev => ({ ...prev, [sectionid]: false }));
      }
    } else {
      setExpanded(false);
    }
  };

  // useEffect hooks
  useEffect(() => {
    fetchSections();
  }, [fetchSections]);

  useEffect(() => {
    if (sections.length > 0 && childId) {
      checkAllSectionsStatus();
    }
  }, [sections, activeTerm, childId, checkAllSectionsStatus]);

  // Enhanced response handler with auto-save
  const handleResponse = useCallback(
    (question) => (value) => {
      setItemValues(prev => ({ ...prev, [question]: value }));
      if (preferences.autoSave) {
        const timeoutId = setTimeout(() => {
          console.log(`Auto-saving: ${question} = ${value}`);
        }, 2000);
        return () => clearTimeout(timeoutId);
      }
    },
    [preferences.autoSave]
  );

  // Date change
  const handleDateChange = (sectionid, field, newValue) => {
    setDateRanges(prev => {
      const currentDates = prev[sectionid] || {};
      const updatedDates = { ...currentDates };

      if (field === "fromDate") {
        updatedDates.fromDate = newValue;
        if (updatedDates.toDate && dayjs(updatedDates.toDate).isBefore(newValue)) {
          updatedDates.toDate = null;
        }
      } else if (field === "toDate") {
        if (!currentDates.fromDate || dayjs(newValue).isAfter(currentDates.fromDate)) {
          updatedDates.toDate = newValue;
        } else {
          showSnackbar("To Date must be after From Date", "error");
          return prev;
        }
      }
      return { ...prev, [sectionid]: updatedDates };
    });
  };

  const handleSubmit = async (sectionid) => {
    const sectionDates = dateRanges[sectionid];

    // Validation...
    if (!sectionDates?.fromDate || !sectionDates?.toDate) {
      showSnackbar('Please select both From Date and To Date', 'warning');
      return;
    }

    if (dayjs(sectionDates.toDate).isBefore(sectionDates.fromDate)) {
      showSnackbar('To Date must be after From Date', 'error');
      return;
    }

    // Count answered questions
    const answeredCount = questions[sectionid]?.filter(q => itemValues[q])?.length || 0;
    const totalQuestions = questions[sectionid]?.length || 0;

    if (answeredCount === 0) {
      showSnackbar('Please answer at least one question before submitting', 'warning');
      return;
    }

    // Only send answered questions
    const responses = questions[sectionid]
      ?.filter(question => itemValues[question]) // Only answered
      .map(question => ({
        subsecname: question,
        response: itemValues[question]
      })) || [];

    try {
      const todayDate = new Date().toISOString().split('T')[0];

      const sectionResponses = {
        childId,
        sectionid,
        term: activeTerm + 1,
        fromDate: sectionDates.fromDate,
        toDate: sectionDates.toDate,
        assessmentDate: todayDate,
        responses  // Only answered questions
      };

      const response = await axiosInstance.post(`${BASE_URL}/assessment-response`, sectionResponses);

      if (response.status === 201 || response.status === 200) {
        // Show appropriate message
        const status = answeredCount === totalQuestions ? 'completed' : 'partially saved';
        showSnackbar(`Assessment ${status} (${answeredCount}/${totalQuestions} questions)`, 'success');

        setExpanded(false);

        // ✅ Fetch fresh status and update UI immediately
        const statusResult = await checkSectionCompletionStatus(sectionid, activeTerm + 1);

        // ✅ Update progressData immediately with the fresh data
        if (statusResult && statusResult.data) {
          startTransition(() => {
            setProgressData(prev => ({
              ...prev,
              [sectionid]: {
                completed: statusResult.data.status === 'completed',
                status: statusResult.data.status,
                answeredQuestions: statusResult.data.answeredQuestions || 0,
                totalQuestions: statusResult.data.totalQuestions || 0,
                date: statusResult.data.completedOn,
                responseBreakdown: statusResult.data.responseBreakdown
              }
            }));

            // ✅ Update completedSections based on status
            setCompletedSections(prev => {
              const newCompleted = { ...prev };
              const key = activeTerm === 0
                ? sectionid
                : `${sectionid}-${activeTerm + 1}`;

              if (statusResult.data.status === 'completed') {
                newCompleted[key] = true;
              } else {
                delete newCompleted[key];
              }

              return newCompleted;
            });
          });
        }
      }
    } catch (err) {
      showSnackbar('Failed to submit responses', 'error');
      console.error('Submit error:', err);
    }
  };

  const handleEditSave = async (sectionid) => {
    try {
      const sectionQuestions = questions[sectionid];
      const sectionDates = dateRanges[sectionid];

      if (!sectionDates?.fromDate || !sectionDates?.toDate) {
        showSnackbar('Please select both From Date and To Date', 'warning');
        return;
      }

      if (dayjs(sectionDates.toDate).isBefore(sectionDates.fromDate)) {
        showSnackbar('To Date must be after From Date', 'error');
        return;
      }

      const todayDate = new Date().toISOString().split('T')[0];

      // Only send answered questions
      const responses = sectionQuestions
        ?.filter(question => itemValues[question])
        .map(question => ({
          subsecname: question,
          response: itemValues[question]
        })) || [];

      const updatedData = {
        childId,
        sectionid,
        term: activeTerm + 1,
        fromDate: sectionDates.fromDate,
        toDate: sectionDates.toDate,
        assessmentDate: todayDate,
        responses  // Only answered
      };

      const response = await axiosInstance.post(`${BASE_URL}/assessment-response`, updatedData);

      if (response.status === 200 || response.status === 201) {
        showSnackbar('Changes saved successfully!', 'success');

        startTransition(() => {
          const updatedResponses = updatedData.responses;
          if (activeTerm === 0) {
            setDataExist(updatedResponses);
          }
          if (activeTerm === 1) {
            setDataExistTerm2(updatedResponses);
          }
          if (activeTerm === 2) {
            setDataExistTerm3(updatedResponses);
          }
        });

        setEditingSections(prev => ({ ...prev, [sectionid]: false }));
        setExpanded(false);

        // ✅ Fetch fresh status and update UI immediately
        const statusResult = await checkSectionCompletionStatus(sectionid, activeTerm + 1);

        // ✅ Update progressData immediately
        if (statusResult && statusResult.data) {
          startTransition(() => {
            setProgressData(prev => ({
              ...prev,
              [sectionid]: {
                completed: statusResult.data.status === 'completed',
                status: statusResult.data.status,
                answeredQuestions: statusResult.data.answeredQuestions || 0,
                totalQuestions: statusResult.data.totalQuestions || 0,
                date: statusResult.data.completedOn,
                responseBreakdown: statusResult.data.responseBreakdown
              }
            }));

            setCompletedSections(prev => {
              const newCompleted = { ...prev };
              const key = activeTerm === 0
                ? sectionid
                : `${sectionid}-${activeTerm + 1}`;

              if (statusResult.data.status === 'completed') {
                newCompleted[key] = true;
              } else {
                delete newCompleted[key];
              }

              return newCompleted;
            });
          });
        }
      } else {
        showSnackbar('Failed to save changes', 'error');
      }
    } catch (error) {
      console.error('Error saving changes:', error);
      showSnackbar('Failed to save changes. Please try again.', 'error');
    }
  };

  const handleGenerateReport = async () => {
    if (!childId) {
      showSnackbar("Child ID is required to generate the report", "warning");
      return;
    }

    try {
      setLoading((prev) => ({ ...prev, report: true }));
      const response = await axiosInstance.get(`${BASE_URL}/generate-report`, {
        params: { childId },
      });

      // ✅ Updated: Backend now returns an object with childName, registrationNo, and reportData
      const responseData = response.data;

      if (!responseData || !responseData.reportData || responseData.reportData.length === 0) {
        showSnackbar("No data available for the report", "warning");
        return;
      }

      // ✅ Extract child details from response
      const childName = responseData.childName || selectedChildName;
      const registrationNo = responseData.registrationNo || childId;
      const reportData = responseData.reportData;

      console.log("✅ Generating PDF for:", childName, "Reg No:", registrationNo);

      const doc = new jsPDF();

      // Header
      doc.setFillColor(102, 126, 234);
      doc.rect(0, 0, 210, 30, "F");
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(20);
      doc.text("MDPS Assessment Report", 105, 20, { align: "center" });

      // ✅ Child details - Use registration number instead of MongoDB ID
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(12);
      doc.text(`Child Name: ${childName}`, 20, 45);
      doc.text(`Registration Number: ${registrationNo}`, 20, 55);  // ✅ NEW
      doc.text(`Report Generated: ${new Date().toLocaleDateString()}`, 20, 65);

      // Process and organize data
      const sectionWiseData = {};
      reportData.forEach((termData) => {  // Use reportData from responseData
        const term = termData.term;
        termData.sections.forEach((section) => {
          if (!sectionWiseData[section.sectionName]) {
            sectionWiseData[section.sectionName] = {
              questions: [],
              responses: {},
            };
          }

          section.questionsAndResponses.forEach((qr) => {
            if (!sectionWiseData[section.sectionName].questions.includes(qr.question)) {
              sectionWiseData[section.sectionName].questions.push(qr.question);
            }

            if (!sectionWiseData[section.sectionName].responses[term]) {
              sectionWiseData[section.sectionName].responses[term] = {};
            }

            sectionWiseData[section.sectionName].responses[term][qr.question] = qr.response;
          });
        });
      });

      let yPosition = 80;
      const pageHeight = doc.internal.pageSize.height;
      const margin = 20;

      Object.entries(sectionWiseData).forEach(([sectionName, data]) => {
        if (yPosition + 50 > pageHeight - margin) {
          doc.addPage();
          yPosition = margin;
        }
        doc.setFontSize(14);
        doc.setTextColor(102, 126, 234);
        doc.text(sectionName, margin, yPosition);
        yPosition += 10;
        const terms = Object.keys(data.responses).sort();
        const tableHeaders = ["Question", ...terms.map(term => `Term ${term}`)];
        const tableData = data.questions.map(question => {
          const row = [question];
          terms.forEach(term => {
            row.push(data.responses[term]?.[question] || '-');
          });
          return row;
        });
        doc.autoTable({
          startY: yPosition,
          head: [tableHeaders],
          body: tableData,
          headStyles: {
            fillColor: [102, 126, 234],
            textColor: 255,
            fontSize: 10,
            fontStyle: 'bold',
          },
          bodyStyles: {
            fontSize: 9,
            alternateRowStyles: { fillColor: [248, 250, 252] },
          },
          columnStyles: {
            0: { cellWidth: 80 },
            ...terms.reduce((acc, _, index) => {
              acc[index + 1] = { cellWidth: 30 };
              return acc;
            }, {}),
          },
          margin: { left: margin },
          theme: 'striped',
        });
        yPosition = doc.lastAutoTable.finalY + 15;
      });

      doc.setFontSize(10);
      doc.setTextColor(128);
      doc.text(
        `Report Generated: ${new Date().toLocaleString()}`,
        margin,
        doc.internal.pageSize.height - 10
      );

      doc.save(`MDPS_Assessment_Report_${registrationNo}_${new Date().toISOString().split("T")[0]}.pdf`);
      showSnackbar("Report generated successfully!", "success");
    } catch (error) {
      showSnackbar("Failed to generate report", "error");
      console.error("Report generation error:", error);
    } finally {
      setLoading((prev) => ({ ...prev, report: false }));
    }
  };

  // Render date pickers
  const renderDatePickers = (sectionid) => {
    const dates = dateRanges[sectionid] || {};
    const isCompleted = isCurrentTermCompleted(sectionid);
    if (isCompleted) return null;
    return (
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <Card sx={{ p: 2, mb: 2, background: alpha(theme.palette.primary.main, 0.02) }}>
          <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
            <DateRangeIcon sx={{ mr: 1 }} />
            Assessment Period
          </Typography>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 6 }}>
              <DatePicker
                label="From Date"
                value={dates.fromDate || null}
                onChange={(newValue) => handleDateChange(sectionid, 'fromDate', newValue)}
                maxDate={dayjs()}
                slotProps={{ textField: { fullWidth: true } }}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <DatePicker
                label="To Date"
                value={dates.toDate || null}
                onChange={(newValue) => handleDateChange(sectionid, 'toDate', newValue)}
                minDate={dates.fromDate || undefined}
                maxDate={dayjs()}
                disabled={!dates.fromDate}
                slotProps={{ textField: { fullWidth: true } }}
              />
            </Grid>
          </Grid>
        </Card>
      </LocalizationProvider>
    );
  };

  // Render questions table
  // Render questions table
  const renderQuestionsTable = (sectionid) => {
    if (loading[sectionid]) {
      return (
        <Box sx={{ p: 3 }}>
          <Stack spacing={1}>
            <Skeleton variant="rectangular" height={40} />
            <Skeleton variant="rectangular" height={40} />
            <Skeleton variant="rectangular" height={40} />
          </Stack>
        </Box>
      );
    }

    if (error[sectionid]) {
      return (
        <Alert severity="error" sx={{ m: 2 }}>
          {error[sectionid]}
        </Alert>
      );
    }

    if (!questions[sectionid]?.length) {
      return (
        <Alert severity="info" sx={{ m: 2 }}>
          No questions available for this section.
        </Alert>
      );
    }

    // Updated getAssessmentDate function to properly use API data
    const getAssessmentDate = (term) => {
      console.log('Assessment date debug for term', term, ':', {
        sectionid,
        assessmentDates,
        progressData: progressData[sectionid],
        dateRanges: dateRanges[sectionid],
        activeTerm: activeTerm + 1
      });

      // Check if we have stored assessment date from API (priority 1)
      const sectionTermKey = `${sectionid}-term${term}`;
      if (assessmentDates[sectionTermKey]) {
        return dayjs(assessmentDates[sectionTermKey]).format('DD/MM/YYYY');
      }

      // Check progress data from section completion status (priority 2)
      if (progressData[sectionid]?.date) {
        return dayjs(progressData[sectionid].date).format('DD/MM/YYYY');
      }

      // Check if this is the current active term and user has selected dates (priority 3)
      if (term === activeTerm + 1) {
        const sectionDates = dateRanges[sectionid];
        if (sectionDates?.toDate) {
          return dayjs(sectionDates.toDate).format('DD/MM/YYYY');
        }
      }

      // Check global assessment dates (priority 4)
      const termKey = `term${term}`;
      if (assessmentDates[termKey]) {
        return dayjs(assessmentDates[termKey]).format('DD/MM/YYYY');
      }

      // Check if we have existing response data with dates (priority 5)
      let responseData = [];
      if (term === 1) responseData = dataExist;
      else if (term === 2) responseData = dataExistTerm2;
      else if (term === 3) responseData = dataExistTerm3;

      if (responseData && responseData.length > 0) {
        // Check if the response data has assessment date
        if (responseData[0]?.assessmentDate) {
          return dayjs(responseData[0].assessmentDate).format('DD/MM/YYYY');
        }
        // Check for timestamp fields
        if (responseData[0]?.completedOn) {
          return dayjs(responseData[0].completedOn).format('DD/MM/YYYY');
        }
        if (responseData[0]?.createdAt) {
          return dayjs(responseData[0].createdAt).format('DD/MM/YYYY');
        }
      }

      return '-';
    };

    return (
      <StyledTable>
        <TableHead>
          <TableRow>
            <TableCell>Assessment Date</TableCell>
            <TableCell align="center">
              {getAssessmentDate(1)}
            </TableCell>
            {activeTerm >= 1 && (
              <TableCell align="center">
                {getAssessmentDate(2)}
              </TableCell>
            )}
            {activeTerm >= 2 && (
              <TableCell align="center">
                {getAssessmentDate(3)}
              </TableCell>
            )}
          </TableRow>
          <TableRow>
            <TableCell>
              <strong>Questions</strong>
            </TableCell>
            <TableCell align="center">Term 1</TableCell>
            {activeTerm >= 1 && <TableCell align="center">Term 2</TableCell>}
            {activeTerm >= 2 && <TableCell align="center">Term 3</TableCell>}
          </TableRow>
        </TableHead>
        <TableBody>
          {questions[sectionid].map((question, index) => {
            const term1Response = dataExist?.find(q => q.subsecname === question)?.response;
            const term2Response = dataExistTerm2?.find(q => q.subsecname === question)?.response;
            const term3Response = dataExistTerm3?.find(q => q.subsecname === question)?.response;
            const isEditing = editingSections[sectionid];

            return (
              <TableRow key={index}>
                <TableCell>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {question}
                  </Typography>
                </TableCell>

                {/* Term 1 */}
                <TableCell align="center">
                  {activeTerm === 0 && isEditing ? (
                    <Stack direction="row" spacing={0.5} justifyContent="center">
                      <ResponseButton
                        variant={itemValues[question] === 'yes' ? 'contained' : 'outlined'}
                        selected={itemValues[question] === 'yes'}
                        onClick={() => handleResponse(question)('yes')}
                        responseType="yes"
                        startIcon={<CheckCircleIcon />}
                      >
                        YES
                      </ResponseButton>
                      <ResponseButton
                        variant={itemValues[question] === 'no' ? 'contained' : 'outlined'}
                        selected={itemValues[question] === 'no'}
                        onClick={() => handleResponse(question)('no')}
                        responseType="no"
                        startIcon={<CancelIcon />}
                      >
                        NO
                      </ResponseButton>
                    </Stack>
                  ) : term1Response ? (
                    <Chip
                      label={term1Response.toUpperCase()}
                      color={term1Response === 'yes' ? 'success' : 'error'}
                      variant="outlined"
                    />
                  ) : (
                    <Stack direction="row" spacing={0.5} justifyContent="center">
                      <ResponseButton
                        variant={itemValues[question] === 'yes' ? 'contained' : 'outlined'}
                        selected={itemValues[question] === 'yes'}
                        onClick={() => handleResponse(question)('yes')}
                        responseType="yes"
                        startIcon={<CheckCircleIcon />}
                      >
                        YES
                      </ResponseButton>
                      <ResponseButton
                        variant={itemValues[question] === 'no' ? 'contained' : 'outlined'}
                        selected={itemValues[question] === 'no'}
                        onClick={() => handleResponse(question)('no')}
                        responseType="no"
                        startIcon={<CancelIcon />}
                      >
                        NO
                      </ResponseButton>
                    </Stack>
                  )}
                </TableCell>

                {/* Term 2 */}
                {activeTerm >= 1 && (
                  <TableCell align="center">
                    {activeTerm === 1 && isEditing ? (
                      <Stack direction="row" spacing={0.5} justifyContent="center">
                        <ResponseButton
                          variant={itemValues[question] === 'yes' ? 'contained' : 'outlined'}
                          selected={itemValues[question] === 'yes'}
                          onClick={() => handleResponse(question)('yes')}
                          responseType="yes"
                          startIcon={<CheckCircleIcon />}
                        >
                          YES
                        </ResponseButton>
                        <ResponseButton
                          variant={itemValues[question] === 'no' ? 'contained' : 'outlined'}
                          selected={itemValues[question] === 'no'}
                          onClick={() => handleResponse(question)('no')}
                          responseType="no"
                          startIcon={<CancelIcon />}
                        >
                          NO
                        </ResponseButton>
                      </Stack>
                    ) : term2Response ? (
                      <Chip
                        label={term2Response.toUpperCase()}
                        color={term2Response === 'yes' ? 'success' : 'error'}
                        variant="outlined"
                      />
                    ) : (
                      <Stack direction="row" spacing={0.5} justifyContent="center">
                        <ResponseButton
                          variant={itemValues[question] === 'yes' ? 'contained' : 'outlined'}
                          selected={itemValues[question] === 'yes'}
                          onClick={() => handleResponse(question)('yes')}
                          responseType="yes"
                          startIcon={<CheckCircleIcon />}
                        >
                          YES
                        </ResponseButton>
                        <ResponseButton
                          variant={itemValues[question] === 'no' ? 'contained' : 'outlined'}
                          selected={itemValues[question] === 'no'}
                          onClick={() => handleResponse(question)('no')}
                          responseType="no"
                          startIcon={<CancelIcon />}
                        >
                          NO
                        </ResponseButton>
                      </Stack>
                    )}
                  </TableCell>
                )}

                {/* Term 3 */}
                {activeTerm >= 2 && (
                  <TableCell align="center">
                    {activeTerm === 2 && isEditing ? (
                      <Stack direction="row" spacing={0.5} justifyContent="center">
                        <ResponseButton
                          variant={itemValues[question] === 'yes' ? 'contained' : 'outlined'}
                          selected={itemValues[question] === 'yes'}
                          onClick={() => handleResponse(question)('yes')}
                          responseType="yes"
                          startIcon={<CheckCircleIcon />}
                        >
                          YES
                        </ResponseButton>
                        <ResponseButton
                          variant={itemValues[question] === 'no' ? 'contained' : 'outlined'}
                          selected={itemValues[question] === 'no'}
                          onClick={() => handleResponse(question)('no')}
                          responseType="no"
                          startIcon={<CancelIcon />}
                        >
                          NO
                        </ResponseButton>
                      </Stack>
                    ) : term3Response ? (
                      <Chip
                        label={term3Response.toUpperCase()}
                        color={term3Response === 'yes' ? 'success' : 'error'}
                        variant="outlined"
                      />
                    ) : (
                      <Stack direction="row" spacing={0.5} justifyContent="center">
                        <ResponseButton
                          variant={itemValues[question] === 'yes' ? 'contained' : 'outlined'}
                          selected={itemValues[question] === 'yes'}
                          onClick={() => handleResponse(question)('yes')}
                          responseType="yes"
                          startIcon={<CheckCircleIcon />}
                        >
                          YES
                        </ResponseButton>
                        <ResponseButton
                          variant={itemValues[question] === 'no' ? 'contained' : 'outlined'}
                          selected={itemValues[question] === 'no'}
                          onClick={() => handleResponse(question)('no')}
                          responseType="no"
                          startIcon={<CancelIcon />}
                        >
                          NO
                        </ResponseButton>
                      </Stack>
                    )}
                  </TableCell>
                )}



              </TableRow>
            );
          })}
        </TableBody>
      </StyledTable>
    );
  };

  return (
    <ThemeProvider theme={modernTheme}>
      <Box sx={{ minHeight: "100vh", backgroundColor: "background.default" }}>
        <Container
          maxWidth={false}
          disableGutters
          sx={{ width: '100%', py: 0 }}
        >
          {/* Header */}
          <StyledAppBar position="static" elevation={0}>
            <Box sx={{ p: 3 }}>
              <Grid container spacing={2} alignItems="center">
                <Grid size={{ xs: 12, md: 8 }}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Avatar
                      sx={{
                        background: 'linear-gradient(135deg, #f48c4e, #d2649a)',
                        color: 'white',
                        border: '2px solid white',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.15)'
                      }}
                    >
                      <AssessmentIcon />
                    </Avatar>

                    <Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
                        <Typography variant="h4" color="white" sx={{ fontWeight: 600 }}>
                          MDPS Assessment
                        </Typography>

                        <Typography
                          variant="subtitle2"
                          color="white"
                          sx={{
                            fontWeight: 400,
                            opacity: 0.85,
                            fontSize: '1.5rem',
                            fontFamily: `'Cedarville Cursive', cursive`,
                          }}
                        >
                          (Madras Developmental Programming System)
                        </Typography>

                      </Box>

                      <Typography
                        variant="subtitle2"
                        color="white"
                        sx={{ opacity: 0.9, mt: 0.5 }}
                      >
                        {selectedChildName}
                      </Typography>
                    </Box>


                  </Stack>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <Stack direction="row" spacing={2} justifyContent="flex-end">
                    <Button
                      variant="contained"
                      startIcon={loading.report ? <CircularProgress size={18} /> : <GetAppIcon />}
                      onClick={handleGenerateReport}
                      disabled={loading.report}
                      sx={{
                        border: '2px solid white',
                        backgroundColor: 'rgba(255, 255, 255, 0.15)',
                        color: '#fff',
                        textTransform: 'none',
                        fontWeight: 500,
                        borderRadius: '20px',
                        padding: '6px 16px',
                        boxShadow: '0 2px 6px rgba(0, 0, 0, 0.15)',
                        backdropFilter: 'blur(6px)',
                        '&:hover': {
                          backgroundColor: 'rgba(255, 255, 255, 0.25)',
                        },
                      }}
                    >
                      {loading.report ? "Generating..." : "Generate Report"}
                    </Button>
                  </Stack>
                </Grid>
              </Grid>
            </Box>
          </StyledAppBar>

          {/* Progress and Controls */}
          <StyledCard sx={{ mt: 3, mb: 3 }}>
            <CardContent>
              <Grid container spacing={3} alignItems="center">
                <Grid size={{ xs: 12, md: 4 }}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Box
                      sx={{
                        background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                        borderRadius: '50%',
                        p: 0.5,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                      }}
                    >
                      <TrendingUpIcon sx={{ fontSize: 20 }} />
                    </Box>

                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        Term Progress
                      </Typography>

                      <Box
                        sx={{
                          position: 'relative',
                          height: 8,
                          borderRadius: 4,
                          backgroundColor: '#eee',
                          overflow: 'hidden',
                          mt: 1,
                        }}
                      >
                        <Box
                          sx={{
                            position: 'absolute',
                            left: 0,
                            top: 0,
                            bottom: 0,
                            width: `${calculateProgress.percentage}%`,
                            minWidth: '16px',
                            background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                            transition: 'width 0.3s ease',
                            borderRadius: 4,
                          }}
                        />
                      </Box>

                      <Typography variant="caption" sx={{ color: 'text.secondary', mt: 0.5, display: 'block' }}>
                        {calculateProgress.completed} of {calculateProgress.total} sections completed
                      </Typography>
                    </Box>
                  </Stack>

                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <TextField
                    fullWidth
                    placeholder="Search sections..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    InputProps={{
                      startAdornment: <SearchIcon color="action" sx={{ mr: 1 }} />,
                    }}
                    variant="outlined"
                    size="small"
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <Stack direction="row" spacing={2} justifyContent="flex-end">
                    <FormControlLabel
                      label="Show completed only"
                      labelPlacement="end"
                      control={
                        <GradientSwitch
                          checked={showCompletedOnly}
                          onChange={(e) => setShowCompletedOnly(e.target.checked)}
                        />
                      }
                      sx={{
                        '& .MuiFormControlLabel-label': {
                          marginLeft: '4px', // tighten space between switch and label
                        },
                      }}
                    />
                  </Stack>
                </Grid>
              </Grid>
            </CardContent>
          </StyledCard>

          {/* Term Tabs */}
          <StyledCard sx={{ mb: 3 }}>
            <Tabs
              value={activeTerm}
              onChange={(e, newValue) => setActiveTerm(newValue)}
              variant="fullWidth"
              TabIndicatorProps={{
                sx: {
                  height: 3,
                  background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                  borderRadius: 2,
                },
              }}
            >
              {[1, 2, 3].map((term, index) => (
                <Tab
                  key={index}
                  label={
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Typography
                        sx={activeTerm === index ? {
                          background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          fontWeight: 600,
                        } : {}}
                      >
                        {`${term}st Term`.replace('2st', '2nd').replace('3st', '3rd')}
                      </Typography>
                      <Badge
                        badgeContent={activeTerm === index ? calculateProgress.completed : null}
                        sx={activeTerm === index ? {
                          '& .MuiBadge-badge': {
                            background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                            color: '#fff',
                            fontWeight: 'bold',
                          }
                        } : {}}
                      >
                        <ScheduleIcon
                          sx={{
                            fontSize: '1.4rem',
                            color: activeTerm === index ? '#f06d24' : 'text.secondary',
                            transition: 'color 0.3s ease',
                            filter: activeTerm === index
                              ? 'drop-shadow(0 0 4px rgba(240, 109, 36, 0.4))'
                              : 'none',
                          }}
                        />
                      </Badge>
                    </Stack>
                  }
                />
              ))}
            </Tabs>
          </StyledCard>

          {/* Sections List */}
          <Stack spacing={2}>
            {loading.main ? (
              <Stack spacing={2}>
                {[...Array(5)].map((_, index) => (
                  <Skeleton key={index} variant="rectangular" height={80} />
                ))}
              </Stack>
            ) : filteredSections.length === 0 ? (
              <Alert severity="info" sx={{ textAlign: "center", py: 4 }}>
                No sections found. Try adjusting your search or filters.
              </Alert>
            ) : (
              filteredSections.map(section => (
                <Zoom in key={section.sectionid} style={{ transitionDelay: "100ms" }}>
                  <StyledAccordion
                    expanded={expanded === section.sectionid}
                    onChange={handleAccordionChange(section.sectionid)}
                    ref={el => (accordionRefs.current[section.sectionid] = el)}
                  >

                    <MemoizedAccordionSummary
                      section={section}
                      isCompleted={isCurrentTermCompleted(section.sectionid)}
                      isLoading={sectionStatusLoading[`${section.sectionid}-${activeTerm + 1}`] || accordionLoading[section.sectionid]}
                      progressData={progressData}  // ✅ Pass progressData prop
                    />

                    <AccordionDetails>
                      {accordionLoading[section.sectionid] ? (
                        <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
                          <CircularProgress />
                        </Box>
                      ) : (
                        <Stack spacing={3}>
                          {/* Edit Controls */}
                          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 1 }}>
                            <Tooltip title="Edit Section">
                              <IconButton
                                onClick={() => {
                                  setEditingSections(prev => ({
                                    ...prev,
                                    [section.sectionid]: !prev[section.sectionid],
                                  }));
                                }}
                                sx={{
                                  color: editingSections[section.sectionid]
                                    ? "error.main"
                                    : "grey.500",
                                }}
                              >
                                <EditIcon />
                              </IconButton>
                            </Tooltip>
                          </Box>

                          {renderDatePickers(section.sectionid)}
                          {renderQuestionsTable(section.sectionid)}

                          {questions[section.sectionid]?.length > 0 && (
                            <Box sx={{ display: "flex", gap: 2, justifyContent: "flex-end" }}>
                              {editingSections[section.sectionid] ? (
                                <>
                                  <Button
                                    variant="contained"
                                    startIcon={<SaveIcon />}
                                    onClick={() => handleEditSave(section.sectionid)}
                                    color="primary"
                                  >
                                    Save Changes
                                  </Button>
                                  <Button
                                    variant="outlined"
                                    startIcon={<CancelIcon />}
                                    onClick={() => {
                                      setEditingSections(prev => ({
                                        ...prev,
                                        [section.sectionid]: false,
                                      }));
                                    }}
                                    color="secondary"
                                  >
                                    Cancel
                                  </Button>
                                </>
                              ) : (
                                !isCurrentTermCompleted(section.sectionid) && (
                                  <>
                                    <Button
                                      variant="contained"
                                      startIcon={<SaveIcon />}
                                      onClick={() => handleSubmit(section.sectionid)}
                                      color="primary"
                                    >
                                      Submit Assessment
                                    </Button>
                                    <Button
                                      variant="outlined"
                                      startIcon={<RefreshIcon />}
                                      onClick={() => {
                                        setItemValues({});
                                        setDateRanges(prev => ({
                                          ...prev,
                                          [section.sectionid]: {},
                                        }));
                                      }}
                                      color="secondary"
                                    >
                                      Reset
                                    </Button>
                                  </>
                                )
                              )}
                            </Box>
                          )}
                        </Stack>
                      )}
                    </AccordionDetails>
                  </StyledAccordion>
                </Zoom>
              ))
            )}
          </Stack>
        </Container>

        {/* Snackbar */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={6000}
          onClose={hideSnackbar}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        >
          <Alert onClose={hideSnackbar} severity={snackbar.severity} sx={{ width: "100%" }}>
            {snackbar.message}
          </Alert>
        </Snackbar>

        {/* Confirmation Dialog */}
        <Dialog
          open={confirmDialog.open}
          onClose={() => setConfirmDialog({ open: false, action: null })}
          aria-labelledby="confirm-dialog-title"
        >
          <DialogTitle id="confirm-dialog-title">Confirm Action</DialogTitle>
          <DialogContent>
            <Typography>
              Are you sure you want to proceed with this action?
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setConfirmDialog({ open: false, action: null })}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                if (confirmDialog.action) confirmDialog.action();
                setConfirmDialog({ open: false, action: null });
              }}
              color="primary"
              variant="contained"
            >
              Confirm
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </ThemeProvider>
  );
};

export default MDPSSections;
