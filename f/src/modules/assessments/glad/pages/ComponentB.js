// React and related hooks
import React, {
  useRef,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from "react";

// MUI Core Components
import {
  // alpha,
  useTheme,
  Autocomplete,
  Backdrop,
  Box,
  Button,
  Card,
  Checkbox,
  Container,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Fade,
  Grid,
  IconButton,
  InputAdornment,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Modal,
  OutlinedInput,
  Paper,
  Popover,
  SpeedDial,
  SpeedDialAction,
  SpeedDialIcon,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Tooltip,
  Typography,
  Zoom,
  CardContent,
  Chip,
  useMediaQuery,
  LinearProgress,
  ToggleButton,
  ToggleButtonGroup,
  Toolbar,
  DialogContentText,
  Slide,
  Tabs,
  Alert,
} from "@mui/material";

// MUI Lab Components
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";

// MUI Icons
import AutoStoriesRoundedIcon from "@mui/icons-material/AutoStoriesRounded";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import DownloadIcon from "@mui/icons-material/Download";
import EditIcon from "@mui/icons-material/Edit";
import FileDownloadRoundedIcon from "@mui/icons-material/FileDownloadRounded";
import PersonSearchRoundedIcon from "@mui/icons-material/PersonSearchRounded";
import RecommendRoundedIcon from "@mui/icons-material/RecommendRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import SearchIcon from "@mui/icons-material/Search";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import StarIcon from "@mui/icons-material/Star";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import TipsAndUpdatesOutlinedIcon from "@mui/icons-material/TipsAndUpdatesOutlined";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import CheckIcon from "@mui/icons-material/Check";

import {
  Close as CloseIcon,
  Assignment as AssignmentIcon,
  Save as SaveIcon,
} from "@mui/icons-material";

// Styling & Theme
import { styled } from "@mui/system";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { alpha } from "@mui/material/styles";

// Utility Libraries
import axios from "axios";
import he from "he";

// Custom Modules & Constants
import { useUser } from "../../../../contexts/UserContext";
import axiosInstance from "../../../../services/axiosInterceptor";
import gladMock from "../data/gladmock.json";
import { validateName } from "../utils/Validation";
import ToastNotification from "../utils/ToastNotification";

// PDF Utilities
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { Link } from "react-router-dom";

// ***********************************************************************************************************************************************************
//============================================================== WorksheetSubjectAndClassSelection ===========================================================
// ***********************************************************************************************************************************************************
// reccommendation -
const StyledPaperObsRec = styled(Paper)(({ theme }) => ({
  background: `linear-gradient(135deg, 
        ${alpha(theme.palette.primary.light, 0.02)} 0%, 
        ${alpha(theme.palette.secondary.light, 0.02)} 100%)`,
  backdropFilter: "blur(10px)",
  borderRadius: 24,
  padding: 0,
  boxShadow: `0 20px 40px ${alpha(theme.palette.common.black, 0.1)}`,
  border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
  position: "relative",
  overflow: "hidden",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "4px",
    background: "linear-gradient(90deg, #f06d24, #d43a82, #667eea)",
  },
  [theme.breakpoints.down("sm")]: {
    borderRadius: 16,
  },
}));

const GradientButtonObsRec = styled(Button)(({ theme }) => ({
  background: "linear-gradient(135deg, #f06d24, #d43a82)",
  color: "#fff",
  fontWeight: "bold",
  textTransform: "none",
  padding: "12px 24px",
  fontSize: "14px",
  borderRadius: 25,
  boxShadow: `0 8px 20px ${alpha("#f06d24", 0.3)}`,
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  "&:not(.Mui-disabled):hover": {
    background: "linear-gradient(135deg, #e55b1d, #c13576)",
    transform: "translateY(-2px)",
    boxShadow: `0 12px 25px ${alpha("#f06d24", 0.4)}`,
  },
  "&.Mui-disabled": {
    background: alpha(theme.palette.action.disabled, 0.12),
    color: theme.palette.action.disabled,
    cursor: "not-allowed",
    pointerEvents: "auto",
  },
  [theme.breakpoints.down("sm")]: {
    padding: "10px 20px",
    fontSize: "12px",
  },
}));

//observation -
// Styled Components matching your theme
const StyledPaperObs = styled(Paper)(({ theme }) => ({
  background: `linear-gradient(135deg, 
        ${alpha(theme.palette.primary.light, 0.02)} 0%, 
        ${alpha(theme.palette.secondary.light, 0.02)} 100%)`,
  backdropFilter: "blur(10px)",
  borderRadius: 24,
  padding: theme.spacing(3),
  boxShadow: `0 20px 40px ${alpha(theme.palette.common.black, 0.1)}`,
  border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
  position: "relative",
  overflow: "hidden",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "4px",
    background: "linear-gradient(90deg, #f06d24, #d43a82, #667eea)",
  },
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(2),
    borderRadius: 16,
  },
}));

const GradientButtonObs = styled(Button)(({ theme }) => ({
  background: "linear-gradient(135deg, #f06d24, #d43a82)",
  color: "#fff",
  fontWeight: "bold",
  textTransform: "none",
  padding: "12px 24px",
  fontSize: "14px",
  borderRadius: 25,
  boxShadow: `0 8px 20px ${alpha("#f06d24", 0.3)}`,
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  "&:not(.Mui-disabled):hover": {
    background: "linear-gradient(135deg, #e55b1d, #c13576)",
    transform: "translateY(-2px)",
    boxShadow: `0 12px 25px ${alpha("#f06d24", 0.4)}`,
  },
  "&.Mui-disabled": {
    background: alpha(theme.palette.action.disabled, 0.12),
    color: theme.palette.action.disabled,
    cursor: "not-allowed",
    pointerEvents: "auto",
  },
  [theme.breakpoints.down("sm")]: {
    padding: "10px 20px",
    fontSize: "12px",
  },
}));

const OutlineButton = styled(Button)(({ theme }) => ({
  borderColor: alpha(theme.palette.primary.main, 0.5),
  color: theme.palette.primary.main,
  fontWeight: "bold",
  textTransform: "none",
  padding: "12px 24px",
  fontSize: "14px",
  borderRadius: 25,
  borderWidth: 2,
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  "&:hover": {
    borderColor: theme.palette.primary.main,
    background: alpha(theme.palette.primary.main, 0.05),
    transform: "translateY(-1px)",
    borderWidth: 2,
  },
  [theme.breakpoints.down("sm")]: {
    padding: "10px 20px",
    fontSize: "12px",
  },
}));

const ItemCardObs = styled(Card)(({ theme }) => ({
  borderRadius: 16,
  marginBottom: theme.spacing(2),
  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  boxShadow: `0 4px 12px ${alpha(theme.palette.common.black, 0.05)}`,
  transition: "all 0.3s ease",
  background: "rgba(255, 255, 255, 0.8)",
  backdropFilter: "blur(5px)",
  "&:hover": {
    transform: "translateY(-2px)",
    boxShadow: `0 8px 24px ${alpha(theme.palette.common.black, 0.1)}`,
  },
  [theme.breakpoints.down("sm")]: {
    borderRadius: 12,
    marginBottom: theme.spacing(1.5),
  },
}));

const StyledDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialog-paper": {
    borderRadius: 24,
    background: `linear-gradient(135deg, 
            ${alpha(theme.palette.background.paper, 0.95)} 0%, 
            ${alpha(theme.palette.background.default, 0.95)} 100%)`,
    backdropFilter: "blur(20px)",
    border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
    [theme.breakpoints.down("sm")]: {
      borderRadius: 16,
      margin: theme.spacing(1),
      maxHeight: "95vh",
    },
  },
}));

const HeaderSection = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  width: "100%",
  marginBottom: theme.spacing(3),
  position: "relative",
  [theme.breakpoints.down("sm")]: {
    marginBottom: theme.spacing(2),
    flexDirection: "column",
    textAlign: "center",
  },
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  "& .MuiInput-underline:before": {
    borderBottomColor: alpha(theme.palette.primary.main, 0.3),
  },
  "& .MuiInput-underline:hover:before": {
    borderBottomColor: alpha(theme.palette.primary.main, 0.5),
  },
  "& .MuiInput-underline:after": {
    borderBottomColor: theme.palette.primary.main,
  },
  "& .MuiInputLabel-root": {
    color: alpha(theme.palette.text.primary, 0.6),
  },
  "& .MuiInput-input": {
    padding: "8px 0",
  },
}));

// Worksheet
// Styled Components
const StyledPaper = styled(Paper)(({ theme }) => ({
  background: `linear-gradient(135deg, 
        ${alpha(theme.palette.primary.light, 0.02)} 0%, 
        ${alpha(theme.palette.secondary.light, 0.02)} 100%)`,
  backdropFilter: "blur(10px)",
  borderRadius: 24,
  padding: theme.spacing(3),
  boxShadow: `0 20px 40px ${alpha(theme.palette.common.black, 0.1)}`,
  border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
  position: "relative",
  overflow: "hidden",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "4px",
    background: "linear-gradient(90deg, #f06d24, #d43a82, #667eea)",
  },
}));

const GradientButton = styled(Button)(({ theme }) => ({
  background: "linear-gradient(135deg, #f06d24, #d43a82)",
  color: "#fff",
  fontWeight: "bold",
  textTransform: "none",
  padding: "12px 24px",
  fontSize: "14px",
  borderRadius: 25,
  boxShadow: `0 8px 20px ${alpha("#f06d24", 0.3)}`,
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  "&:not(.Mui-disabled):hover": {
    background: "linear-gradient(135deg, #e55b1d, #c13576)",
    transform: "translateY(-2px)",
    boxShadow: `0 12px 25px ${alpha("#f06d24", 0.4)}`,
  },
  "&.Mui-disabled": {
    background: alpha(theme.palette.action.disabled, 0.12),
    color: theme.palette.action.disabled,
    cursor: "not-allowed",
    pointerEvents: "auto",
  },
}));

const ModernTab = styled(Tab)(({ theme }) => ({
  textTransform: "none",
  fontWeight: 600,
  fontSize: "16px",
  borderRadius: 16,
  margin: "0 8px",
  minHeight: 48,
  transition: "all 0.3s ease",
  "&.Mui-selected": {
    background: alpha(theme.palette.primary.main, 0.1),
    color: theme.palette.primary.main,
  },
  "&:hover": {
    background: alpha(theme.palette.primary.main, 0.05),
  },
}));

const ItemCard = styled(Card)(({ theme }) => ({
  borderRadius: 16,
  marginBottom: theme.spacing(2),
  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  boxShadow: `0 4px 12px ${alpha(theme.palette.common.black, 0.05)}`,
  transition: "all 0.3s ease",
  "&:hover": {
    transform: "translateY(-2px)",
    boxShadow: `0 8px 24px ${alpha(theme.palette.common.black, 0.1)}`,
  },
}));

const ActionButton = styled(Button)(
  ({ theme, selected, variant: buttonVariant }) => ({
    minWidth: 80,
    height: 40,
    borderRadius: 20,
    textTransform: "none",
    fontWeight: 600,
    fontSize: "14px",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    ...(buttonVariant === "yes" && {
      background: selected
        ? "linear-gradient(135deg, #4caf50, #81c784)"
        : "transparent",
      color: selected ? "white" : theme.palette.success.main,
      border: `2px solid ${theme.palette.success.main}`,
      "&:hover": {
        background: selected
          ? "linear-gradient(135deg, #388e3c, #66bb6a)"
          : alpha(theme.palette.success.main, 0.1),
        transform: "scale(1.05)",
      },
    }),
    ...(buttonVariant === "no" && {
      background: selected
        ? "linear-gradient(135deg, #f44336, #e57373)"
        : "transparent",
      color: selected ? "white" : theme.palette.error.main,
      border: `2px solid ${theme.palette.error.main}`,
      "&:hover": {
        background: selected
          ? "linear-gradient(135deg, #d32f2f, #ef5350)"
          : alpha(theme.palette.error.main, 0.1),
        transform: "scale(1.05)",
      },
    }),
  })
);

const WorksheetImage = styled("img")(({ theme }) => ({
  width: "100%",
  height: "auto",
  maxWidth: "100%", // prevents overflow
  borderRadius: theme.shape.borderRadius * 2,
  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.1)",
  transition: "transform 0.3s ease",
  display: "block",
  margin: "0 auto",
  [theme.breakpoints.up("md")]: {
    maxWidth: 400, // further limits on desktop
  },
  "&:hover": {
    transform: "scale(1.02)",
  },
}));

// Styled Gradient Button
// const GradientButton = styled(Button)({
//     background: 'linear-gradient(135deg, #f06d24, #d43a82)',
//     color: '#fff',
//     fontWeight: 'bold',
//     textTransform: 'none',
//     padding: '10px 20px',
//     fontSize: '14px',
//     borderRadius: 25,
//     // Apply hover style only when NOT disabled
//     '&:not(.Mui-disabled):hover': {
//         background: 'linear-gradient(135deg, #e55b1d, #c13576)',
//         cursor: 'pointer',
//     },
//     // Style for disabled state
//     '&.Mui-disabled': {
//         background: '#cccccc', // Solid grey background
//         color: '#66666',       // Dimmed text color
//         cursor: 'not-allowed',  // This shows the "disabled" icon
//         pointerEvents: 'auto',
//     },
// });

// const OutlinedButton = styled(Button)(({ theme }) => ({
//     position: 'relative',
//     fontWeight: 'bold',
//     textTransform: 'none',
//     padding: '10px 20px',
//     fontSize: '14px',
//     borderRadius: 25,
//     letterSpacing: '0.05rem',
//     color: 'transparent',
//     zIndex: 1,
//     backgroundClip: 'text',
//     WebkitBackgroundClip: 'text',
//     WebkitTextFillColor: 'transparent',
//     backgroundImage: 'linear-gradient(135deg, #f06d24, #d43a82)',
//     transition: 'all 0.3s ease',
//     overflow: 'hidden',
//     border: 'none',

//     // Gradient border using pseudo-element
//     '&::before': {
//         content: '""',
//         position: 'absolute',
//         inset: 0,
//         padding: '1px', // Border thickness
//         borderRadius: 'inherit',
//         background: 'linear-gradient(135deg, #f06d24, #d43a82)',
//         WebkitMask:
//             'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
//         WebkitMaskComposite: 'xor',
//         maskComposite: 'exclude',
//         zIndex: 0,
//     },

//     // On hover: filled button with white text
//     '&:not(.Mui-disabled):hover': {
//         background: 'linear-gradient(135deg, #f06d24, #d43a82)',
//         color: '#fff',
//         WebkitTextFillColor: 'unset',
//         backgroundClip: 'unset',
//         WebkitBackgroundClip: 'unset',
//         cursor: 'pointer',
//     },

//     // Disabled
//     '&.Mui-disabled': {
//         color: '#999',
//         WebkitTextFillColor: '#999',
//         backgroundClip: 'unset',
//         WebkitBackgroundClip: 'unset',
//         cursor: 'not-allowed',

//         '&::before': {
//             background: '#ccc',
//         },
//     },
// }));

const OutlinedButton = styled(Button)(({ theme }) => ({
  position: "relative",
  fontWeight: "bold",
  textTransform: "none",
  padding: "10px 22px",
  fontSize: "14px",
  borderRadius: 25,
  letterSpacing: "0.03em",
  border: "none",
  overflow: "hidden",
  zIndex: 1,
  display: "inline-flex",
  alignItems: "center",
  gap: "8px",
  transition: "all 0.3s ease",

  // Preserve icon color
  color: "#f06d24", // fallback for icon
  "& .MuiButton-startIcon, & .MuiButton-endIcon": {
    color: "#f06d24",
    transition: "color 0.3s ease",
  },

  // Gradient text only
  backgroundImage: "linear-gradient(135deg, #f06d24, #d43a82)",
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",

  "&::before": {
    content: '""',
    position: "absolute",
    inset: 0,
    padding: "1px",
    borderRadius: "inherit",
    background: "linear-gradient(135deg, #f06d24, #d43a82)",
    WebkitMask:
      "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
    WebkitMaskComposite: "xor",
    maskComposite: "exclude",
    zIndex: 0,
  },

  "&:not(.Mui-disabled):hover": {
    background: "linear-gradient(135deg, #f06d24, #d43a82)",
    color: "#fff",
    WebkitTextFillColor: "#fff",
    backgroundClip: "unset",
    WebkitBackgroundClip: "unset",

    "& .MuiButton-startIcon, & .MuiButton-endIcon": {
      color: "#fff",
    },
  },

  "&.Mui-disabled": {
    color: "#999",
    WebkitTextFillColor: "#999",
    backgroundClip: "unset",
    WebkitBackgroundClip: "unset",
    cursor: "not-allowed",

    "&::before": {
      background: "#ccc",
    },

    "& .MuiButton-startIcon, & .MuiButton-endIcon": {
      color: "#999",
    },
  },
}));

// const GradientChip = styled(Chip)(({ theme }) => ({
//     position: 'relative',
//     fontWeight: 500,
//     borderRadius: '20px',
//     padding: '20px 16px',
//     fontSize: '13px',
//     color: 'transparent',
//     backgroundClip: 'text',
//     WebkitBackgroundClip: 'text',
//     WebkitTextFillColor: 'transparent',
//     backgroundImage: 'linear-gradient(135deg, #f06d24, #d43a82)',
//     border: '1px solid transparent',
//     zIndex: 1,
//     overflow: 'hidden',
//     transition: 'all 0.3s ease',

//     '& .MuiChip-icon': {
//         color: '#f06d24',
//         transition: 'color 0.3s ease',
//     },

//     // Gradient border
//     '&::before': {
//         content: '""',
//         position: 'absolute',
//         top: 0,
//         left: 0,
//         right: 0,
//         bottom: 0,
//         borderRadius: '20px',
//         padding: '1px',
//         background: 'linear-gradient(135deg, #f06d24, #d43a82)',
//         WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
//         WebkitMaskComposite: 'xor',
//         maskComposite: 'exclude',
//         zIndex: 0,
//     },

//     // On hover - fill background
//     '&:hover': {
//         background: 'linear-gradient(135deg, #f06d24, #d43a82)',
//         WebkitTextFillColor: '#fff',
//         backgroundClip: 'unset',
//         WebkitBackgroundClip: 'unset',
//         color: '#fff',
//         cursor: 'pointer',

//         '& .MuiChip-icon': {
//             color: '#fff',
//         },
//     },

//     '&.Mui-disabled': {
//         color: '#aaa',
//         WebkitTextFillColor: '#aaa',
//         backgroundClip: 'unset',
//         WebkitBackgroundClip: 'unset',
//         cursor: 'not-allowed',

//         '&::before': {
//             background: '#ccc',
//         },

//         '& .MuiChip-icon': {
//             color: '#aaa',
//         },
//     },
// }));

// Updated GradientChip with responsive styling
const GradientChip = styled(Chip)(({ theme }) => ({
  position: "relative",
  fontWeight: 500,
  borderRadius: "20px",
  padding: "20px 16px",
  fontSize: "13px",
  color: "transparent",
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundImage: "linear-gradient(135deg, #f06d24, #d43a82)",
  border: "1px solid transparent",
  zIndex: 1,
  overflow: "hidden",
  transition: "all 0.3s ease",
  minHeight: "44px",
  display: "flex",
  alignItems: "center",

  // Mobile-specific styles - filled gradient and thinner
  [theme.breakpoints.down("md")]: {
    background: "linear-gradient(135deg, #f06d24, #d43a82)",
    color: "#fff",
    WebkitTextFillColor: "#fff",
    backgroundClip: "unset",
    WebkitBackgroundClip: "unset",
    padding: "12px 16px", // Thinner padding
    fontSize: "14px",
    borderRadius: "16px",
    minHeight: "40px", // Thinner height
    justifyContent: "center",
    alignItems: "center",
    border: "none",

    "& .MuiChip-label": {
      textAlign: "center",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "4px", // tighter spacing
      width: "100%",
      padding: 0, // fully reset padding
    },

    "& .MuiChip-icon": {
      color: "#fff !important",
      fontSize: "18px",
      margin: "0 !important", // important override
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },

    // Remove the gradient border on mobile since we have filled background
    "&::before": {
      display: "none",
    },
  },

  "& .MuiChip-icon": {
    color: "#f06d24",
    transition: "color 0.3s ease",
  },

  "& .MuiChip-label": {
    display: "flex",
    alignItems: "center",
    paddingLeft: "8px",
    paddingRight: "8px",
  },

  // Gradient border for desktop
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: "20px",
    padding: "1px",
    background: "linear-gradient(135deg, #f06d24, #d43a82)",
    WebkitMask:
      "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
    WebkitMaskComposite: "xor",
    maskComposite: "exclude",
    zIndex: 0,
  },

  // Desktop hover - fill background
  "&:hover": {
    [theme.breakpoints.up("md")]: {
      background: "linear-gradient(135deg, #f06d24, #d43a82)",
      WebkitTextFillColor: "#fff",
      backgroundClip: "unset",
      WebkitBackgroundClip: "unset",
      color: "#fff",
      cursor: "pointer",
      transform: "translateY(-1px)",
      boxShadow: "0 4px 12px rgba(240, 109, 36, 0.3)",

      "& .MuiChip-icon": {
        color: "#fff",
      },
    },

    // Mobile hover - slightly darker gradient
    [theme.breakpoints.down("md")]: {
      background: "linear-gradient(135deg, #e55a1f, #c23074)",
      transform: "translateY(-1px)",
      boxShadow: "0 3px 8px rgba(240, 109, 36, 0.4)",
    },
  },

  // Active/pressed state
  "&:active": {
    transform: "translateY(0)",
    boxShadow: "0 2px 6px rgba(240, 109, 36, 0.2)",
  },

  "&.Mui-disabled": {
    color: "#aaa",
    WebkitTextFillColor: "#aaa",
    backgroundClip: "unset",
    WebkitBackgroundClip: "unset",
    cursor: "not-allowed",
    opacity: 0.6,

    [theme.breakpoints.down("md")]: {
      background: "#e0e0e0",
      color: "#999",
    },

    "&::before": {
      background: "#ccc",
    },

    "& .MuiChip-icon": {
      color: "#aaa",
    },
  },
}));

const getStatusStyles = (status) => {
  switch (status?.toLowerCase()) {
    case "completed":
      return {
        backgroundColor: "#dcfce7", // green-100
        color: "#166534", // green-800
      };
    case "in progress":
      return {
        backgroundColor: "#fef9c3", // yellow-100
        color: "#92400e", // amber-800
      };
    case "pending":
    default:
      return {
        backgroundColor: "#fee2e2", // red-100
        color: "#991b1b", // red-800
      };
  }
};

// const getStatusChipProps = (statusRaw) => {
//   const status = (statusRaw || "Pending").toLowerCase();

//   switch (status) {
//     case "completed":
//       return {
//         label: "Completed",
//         icon: <CheckCircleIcon sx={{ fontSize: 16 }} />,
//         sx: {
//           backgroundColor: "#dcfce7",
//           color: "#166534",
//         },
//       };
//     case "in progress":
//       return {
//         label: "In Progress",
//         icon: <AccessTimeIcon sx={{ fontSize: 16 }} />,
//         sx: {
//           backgroundColor: "#fef9c3",
//           color: "#92400e",
//         },
//       };
//     case "pending":
//     default:
//       return {
//         label: "Pending",
//         icon: <ErrorOutlineIcon sx={{ fontSize: 16 }} />,
//         sx: {
//           backgroundColor: "#fee2e2",
//           color: "#991b1b",
//         },
//       };
//   }
// };

const getStatusChipProps = (statusRaw) => {
  const status = (statusRaw || 'Not Started').toLowerCase();

  switch (status) {
    case 'completed':
      return {
        label: 'Completed',
        icon: <CheckCircleIcon sx={{ fontSize: 16 }} />,
        sx: { backgroundColor: '#dcfce7', color: '#166534' }
      };
    case 'partially completed':
      return {
        label: 'Partially Completed',
        icon: <AccessTimeIcon sx={{ fontSize: 16 }} />,
        sx: { backgroundColor: '#fef9c3', color: '#92400e' }
      };
    case 'not started':
    default:
      return {
        label: 'Not Started',
        icon: <ErrorOutlineIcon sx={{ fontSize: 16 }} />,
        sx: { backgroundColor: '#fee2e2', color: '#991b1b' }
      };
  }
};

const WorksheetSubjectAndClassSelection = ({
  subjects,
  selectedSubject,
  handleSubjectChange,
  classOptions,
  selectedClass,
  handleClassChange,
}) => {
  return (
    <Container maxWidth="lg">
      <Box
        mt={10}
        mb={20}
        sx={{
          display: "flex",
          justifyContent: "center",
          flexDirection: "column",
          textAlign: "center",
        }}
      >
        <Grid container justifyContent="center" spacing={2}>
          <Grid size={{ xs: 12, md: 12 }}>
            <Typography
              variant="h6"
              fontWeight={600}
              fontSize={{ xs: "1rem", sm: "1.25rem", md: "1.5rem" }}
              color="#344767"
              letterSpacing="0.25px"
              sx={{ lineHeight: 1.3 }}
            >
              Select Subject & Class
            </Typography>
            <Typography
              variant="subtitle2"
              sx={{
                color: "text.secondary",
                mt: 1,
                fontSize: { xs: "0.85rem", sm: "0.95rem" },
                letterSpacing: "0.2px",
              }}
            >
              Choose a subject and class from the available options below
            </Typography>
          </Grid>

          <Grid size={{ xs: 10, sm: 8, md: 4, lg: 4 }}>
            <Autocomplete
              options={classOptions}
              value={selectedClass}
              onChange={handleClassChange}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Select Class"
                  variant="outlined"
                  fullWidth
                />
              )}
              sx={{
                mt: 2,
                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                },
                "& .MuiInputLabel-root": {
                  fontWeight: "500",
                },
              }}
            />
          </Grid>

          <Grid size={{ xs: 10, sm: 8, md: 4, lg: 4 }}>
            <Autocomplete
              options={subjects}
              value={selectedSubject}
              onChange={handleSubjectChange}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Select Subject"
                  variant="outlined"
                  fullWidth
                />
              )}
              sx={{
                mt: 2,
                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                },
                "& .MuiInputLabel-root": {
                  fontWeight: "500",
                },
              }}
            />
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

// ***********************************************************************************************************************************************************
//============================================================== WorksheetAssesment ==========================================================================
// ***********************************************************************************************************************************************************
const theme = createTheme({
  palette: {
    primary: {
      main: "#AC8968",
    },
  },
});

// const StyledPaper = styled(Paper)(({ theme }) => ({
//     padding: theme.spacing(3.5),
//     // borderRadius: "12px",
//     boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
//     textAlign: "center",
// }));

const InnerPaper = styled(Paper)(({ theme }) => ({
  maxHeight: "800px",
  overflowY: "auto",
  borderRadius: "10px",
  padding: theme.spacing(2),
  boxShadow: "0px 5px 15px 5px rgba(0, 0, 0, 0.4)",
  "&::-webkit-scrollbar": {
    width: "5px",
  },
  "&::-webkit-scrollbar-track": {
    background: "#f1f1f1",
  },
  "&::-webkit-scrollbar-thumb": {
    background: "#A8A8A8",
    borderRadius: "10px",
    "&:hover": {
      background: "#A8A8A8",
    },
  },
}));

const StyledCard = styled(Card)(({ theme }) => ({
  borderRadius: "16px",
  boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.3)",
  padding: theme.spacing(3),
  minWidth: "80%",
  backgroundColor: "transparent",
  backdropFilter: "blur(20px)",
}));

const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  marginTop: "1rem",
  borderRadius: "12px",
  overflow: "hidden",
  border: "1px solid #E0E0E0",
  backgroundColor: "#FFFFFF",
  maxHeight: 500,
  overflowY: "auto",
  "&::-webkit-scrollbar": {
    width: "5px",
  },
  "&::-webkit-scrollbar-track": {
    background: "#f1f1f1",
  },
  "&::-webkit-scrollbar-thumb": {
    background: "#A8A8A8",
    borderRadius: "10px",
    "&:hover": {
      background: "#A8A8A8",
    },
  },
}));

const ddTabContent = ({
  field1Label,
  field2Label,
  values,
  handleChange,
  disabled = false,
}) => {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          {disabled ? (
            <Paper
              elevation={0}
              sx={{
                padding: "10px",
                border: "1px solid rgba(0, 0, 0, 0.23)",
                borderRadius: "4px",
                minHeight: "130px",
                maxHeight: "130px", // Set a max height for scrollability
                overflow: "auto", // Enables scrolling when content overflows
              }}
            >
              <Typography
                fontSize={17}
                variant="inherit"
                color="primary"
                letterSpacing={1}
                fontStyle="oblique"
                fontWeight="normal"
              >
                {field1Label}
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  whiteSpace: "pre-wrap",
                  marginTop: "5px",
                  overflowWrap: "break-word", // Ensures long words wrap properly
                }}
              >
                {values.field1 || ""}
              </Typography>
            </Paper>
          ) : (
            <TextField
              size="small"
              fullWidth
              label={field1Label}
              multiline
              rows={7}
              variant="outlined"
              placeholder={field1Label}
              value={values.field1}
              onChange={(e) => handleChange("field1", e.target.value)}
              disabled={disabled}
            />
          )}
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          {disabled ? (
            <Paper
              elevation={0}
              sx={{
                padding: "10px",
                border: "1px solid rgba(0, 0, 0, 0.23)",
                borderRadius: "4px",
                minHeight: "130px",
                maxHeight: "130px", // Set a max height for scrollability
                overflow: "auto", // Enables scrolling when content overflows
              }}
            >
              <Typography
                fontSize={17}
                variant="inherit"
                color="primary"
                letterSpacing={1}
                fontStyle="oblique"
                fontWeight="normal"
              >
                {field2Label}
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  whiteSpace: "pre-wrap",
                  marginTop: "5px",
                  overflowWrap: "break-word", // Ensures long words wrap properly
                }}
              >
                {values.field2 || ""}
              </Typography>
            </Paper>
          ) : (
            <TextField
              size="small"
              fullWidth
              label={field2Label}
              multiline
              rows={7}
              variant="outlined"
              placeholder={field2Label}
              value={values.field2}
              onChange={(e) => handleChange("field2", e.target.value)}
              disabled={disabled}
            />
          )}
        </Grid>
      </Grid>
    </Box>
  );
};

// ***********************************************************************************************************************************************************
//============================================================== WorksheetModalContent =======================================================================
// ***********************************************************************************************************************************************************
// const WorksheetModalContent = ({ childId, row, handleCloseModal, onClose, setRefreshTrigger, setAssessmentStatus, isEditMode, selectedSubject, selectedClass, dataLength }) => {

//     const [isUpdateMode, setIsUpdateMode] = useState(false);

//     // const childId = "6065d0b26ebcef4d978b58a7";
//     const instructorId = "6065d0b26ebcef4d978b89a6";

//     const initialValues = {
//         readingStrengths: "",
//         readingProblemAreas: "",
//         writingStrengths: "",
//         writingProblemAreas: "",
//         comprehensionStrengths: "",
//         comprehensionProblemAreas: "",
//     };

//     const [values, setValues] = useState(initialValues);

//     const handleTabChange = (field, value) => {
//         setValues((prev) => ({
//             ...prev,
//             [field]: value,
//         }));
//     };

//     const handleResetAllValues = () => {
//         setValues(initialValues);
//     };

//     const handleSubmit = async () => {
//         const answeredCount = row.items.filter((item) => itemValues[item.itemId] === "yes").length;
//         const marksPerItem = row.totalScore / row.noOfItems;
//         const marksObtainedInWrksheet = Math.round(marksPerItem * answeredCount);

//         const requestBody = {
//             srlno: row.srlno,
//             childId: childId,
//             className: selectedClass,
//             subjectName: selectedSubject.label,
//             marksObtainedInWrksheet,
//             totalMarksInWrksheet: row.totalScore,
//             worksheetId: row.worksheetId,
//             worksheetNumber: row.worksheetNo,
//             scoreSheetId: null,
//             readingStrengths: values.readingStrengths,
//             readingWeaknesses: values.readingProblemAreas,
//             writingStrengths: values.writingStrengths,
//             writingWeaknesses: values.writingProblemAreas,
//             comprehStrengths: values.comprehensionStrengths,
//             comprehWeaknesses: values.comprehensionProblemAreas,
//             computStrengths: null,
//             computWeaknesses: null,
//             items: row.items.map((item) => ({
//                 itemId: item.itemId,
//                 itemName: item.itemName,
//                 whetherAnswered: itemValues[item.itemId] || "no",
//             })),
//         };

//         try {
//             const method = isUpdateMode ? "PUT" : "POST";
//             const endpoint = isUpdateMode
//                 ? `${API_URL}/api/assessments`
//                 : `${API_URL}/api/assessments`;

//             const response = await fetch(endpoint, {
//                 method: method,
//                 headers: {
//                     "Content-Type": "application/json",
//                 },
//                 body: JSON.stringify(requestBody),
//             });

//             const data = await response.json();

//             if (response.ok) {
//                 ToastNotification.success(isUpdateMode
//                     ? "Assessment updated successfully!"
//                     : "Assessment saved successfully!");

//                 setAssessmentStatus({})
//                 setRefreshTrigger(prev => !prev);
//                 handleCloseModal();
//             } else {
//                 ToastNotification.error(isUpdateMode
//                     ? "Failed to update Assessment"
//                     : "Failed to save Assessment");
//                 console.log(`Error: ${data.message}`);
//             }
//         } catch (error) {
//             console.error("Error submitting assessment:", error);
//             ToastNotification.error(isUpdateMode
//                 ? "Failed to update Assessment"
//                 : "Failed to save Assessment");
//         }
//     };

//     const initialItemValues = row.items.reduce((acc, item) => {
//         acc[item.itemId] = "";
//         return acc;
//     }, {});

//     const [itemValues, setItemValues] = useState(initialItemValues);

//     const handleButtonClick = (item, value) => {
//         setItemValues((prev) => ({
//             ...prev,
//             [item]: value,
//         }));
//     };

//     const handleReset = () => {
//         setItemValues(initialItemValues);
//     };

//     const [value, setValue] = React.useState('1');

//     const handleChange = (event, newValue) => {
//         setValue(newValue);
//     };

//     const [selected, setSelected] = useState({});

//     useEffect(() => {
//         const fetchExistingAssessment = async () => {
//             if (row && row.worksheetId) {
//                 try {
//                     const response = await fetch(`${API_URL}/api/assessments/status`, {
//                         method: "POST",
//                         headers: { "Content-Type": "application/json" },
//                         body: JSON.stringify({
//                             childId: childId,
//                             worksheetId: row.worksheetId
//                         }),
//                     });

//                     const result = await response.json();

//                     if (result.status === "OK") {
//                         setIsUpdateMode(true);

//                         setValues({
//                             readingStrengths: result.data.readingStrengths || "",
//                             readingProblemAreas: result.data.readingWeaknesses || "",
//                             writingStrengths: result.data.writingStrengths || "",
//                             writingProblemAreas: result.data.writingWeaknesses || "",
//                             comprehensionStrengths: result.data.comprehStrengths || "",
//                             comprehensionProblemAreas: result.data.comprehWeaknesses || "",
//                         });

//                         const savedItemValues = {};
//                         result.data.items.forEach(item => {
//                             savedItemValues[item.itemId] = item.whetherAnswered;
//                         });
//                         setItemValues(savedItemValues);
//                     }
//                 } catch (error) {
//                     console.error("Error fetching existing assessment:", error);
//                 }
//             }
//         };

//         fetchExistingAssessment();
//     }, [row]);

//     const renderItemButtons = (item) => {

//         if (!isEditMode) {
//             return (
//                 <Typography
//                     sx={{
//                         fontSize: "1rem",
//                         fontWeight: "bold",
//                         color: itemValues[item.itemId] === "yes" ? "#388e3c" : "#d32f2f",
//                         textTransform: "capitalize",
//                     }}
//                 >
//                     {itemValues[item.itemId] ? itemValues[item.itemId] : "N/A"}
//                 </Typography>
//             );
//         }

//         return (
//             <Box sx={{ display: "flex", gap: 1 }}>
//                 <Button
//                     size="small"
//                     variant={itemValues[item.itemId] === "yes" ? "contained" : "outlined"}
//                     startIcon={<CheckCircleOutlineIcon fontSize="small" />}
//                     onClick={() => handleButtonClick(item.itemId, "yes")}
//                     disabled={!isEditMode}
//                     sx={{
//                         minWidth: "70px",
//                         color: itemValues[item.itemId] === "yes" ? "white" : "gray",
//                         borderColor: itemValues[item.itemId] === "yes" ? "green" : "gray",
//                         background:
//                             itemValues[item.itemId] === "yes"
//                                 ? "linear-gradient(45deg, #388e3c, #66bb6a)"
//                                 : "transparent",
//                         borderRadius: "20px",
//                         opacity: !isEditMode ? 0.7 : 1,
//                         "&:hover": {
//                             background:
//                                 itemValues[item.itemId] === "yes"
//                                     ? "linear-gradient(45deg, #66bb6a, #388e3c)"
//                                     : "rgba(128, 128, 128, 0.1)",
//                         },
//                     }}
//                 >
//                     Yes
//                 </Button>

//                 <Button
//                     size="small"
//                     variant={itemValues[item.itemId] === "no" ? "contained" : "outlined"}
//                     startIcon={<CancelOutlinedIcon fontSize="small" />}
//                     onClick={() => handleButtonClick(item.itemId, "no")}
//                     disabled={!isEditMode}
//                     sx={{
//                         minWidth: "70px",
//                         color: itemValues[item.itemId] === "no" ? "white" : "gray",
//                         borderColor: itemValues[item.itemId] === "no" ? "red" : "gray",
//                         background:
//                             itemValues[item.itemId] === "no"
//                                 ? "linear-gradient(45deg, #d32f2f, #e57373)"
//                                 : "transparent",
//                         borderRadius: "20px",
//                         opacity: !isEditMode ? 0.7 : 1,
//                         "&:hover": {
//                             background:
//                                 itemValues[item.itemId] === "no"
//                                     ? "linear-gradient(45deg, #e57373, #d32f2f)"
//                                     : "rgba(128, 128, 128, 0.1)",
//                         },
//                     }}
//                 >
//                     No
//                 </Button>
//             </Box>
//         );
//     };

//     return (
//         <>
//             <StyledPaper>
//                 {/* <InnerPaper elevation={10}> */}
//                 <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
//                     <Divider
//                         sx={{
//                             flexGrow: 1,
//                             mt: 0,
//                             ml: 1,
//                             bgcolor: 'transparent',
//                             border: 'none',
//                             height: '1px',
//                             background: 'linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.2) 25%, rgba(128,128,128,0.7) 50%)',
//                         }}
//                     />
//                     <Box sx={{ display: 'flex', alignItems: 'center', mx: 2 }}>
//                         <Typography
//                             variant="h4"
//                             sx={{ color: 'primary.main', whiteSpace: 'nowrap' }}
//                         >
//                             <span
//                                 style={{
//                                     letterSpacing: '0.1rem',
//                                     fontSize: '1.8rem',
//                                     fontWeight: 'bold',
//                                 }}
//                             >
//                                 {`Worksheet - ${row.worksheetNo}`}
//                             </span>
//                         </Typography>
//                     </Box>

//                     <Divider
//                         sx={{
//                             flexGrow: 1,
//                             mt: 0,
//                             mr: 1,
//                             bgcolor: 'transparent',
//                             border: 'none',
//                             height: '1px',
//                             background: 'linear-gradient(to left, rgba(0,0,0,0) 0%, rgba(0,0,0,0.2) 25%, rgba(128,128,128,0.7) 50%)',
//                         }}
//                     />
//                 </Box>

//                 <Grid container spacing={0} alignItems={'center'} justifyContent={'center'} >

//                     <Grid size={{ md: 9 }}>
//                         <Box>
//                             <img
//                                 src={row.worksheetFileURL}
//                                 alt="Worksheet Page"
//                                 style={{ width: "50%", height: "auto" }}
//                             />
//                         </Box>
//                     </Grid>

//                     <Grid size={{ md: 2 }}>
//                         <Box>
//                             <Grid container spacing={1} sx={{ maxWidth: 500, mx: "auto", mt: 2 }}>
//                                 {row.items.map((item, index) => (
//                                     <Grid size={{ xs: 12 }} key={index}>
//                                         <Box
//                                             sx={{
//                                                 display: "flex",
//                                                 alignItems: "center",
//                                                 justifyContent: "space-between",
//                                                 borderBottom: "1px solid #ddd",
//                                                 pb: 1,
//                                                 pt: 1,
//                                             }}
//                                         >
//                                             <Typography
//                                                 sx={{
//                                                     fontSize: "1rem",
//                                                     fontWeight: "bold",
//                                                     color: "#505050",
//                                                     minWidth: "100px",
//                                                 }}
//                                             >
//                                                 {he.decode(item.itemName)}
//                                             </Typography>

//                                             <Divider
//                                                 orientation="vertical"
//                                                 flexItem
//                                                 sx={{ height: 30, mx: 1, bgcolor: "#bbb" }}
//                                             />
//                                             {renderItemButtons(item)}
//                                         </Box>
//                                     </Grid>
//                                 ))}
//                             </Grid>
//                         </Box>
//                         <Box textAlign="center" mt={4}>
//                             <Button
//                                 variant="contained"
//                                 startIcon={<RefreshRoundedIcon />}
//                                 onClick={handleReset}
//                                 sx={{
//                                     background: "linear-gradient(45deg, #bdbdbd, #e0e0e0)",
//                                     color: "#424242",
//                                     textTransform: "none",
//                                     fontWeight: "bold",
//                                     padding: "8px 16px",
//                                     borderRadius: "30px",
//                                     boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.2)",
//                                     "&:hover": {
//                                         background: "linear-gradient(45deg, #9e9e9e, #bdbdbd)",
//                                         boxShadow: "0px 6px 12px rgba(0, 0, 0, 0.3)",
//                                     },
//                                     "&:active": {
//                                         transform: "scale(0.95)",
//                                     },
//                                 }}
//                             >
//                                 Reset
//                             </Button>
//                         </Box>
//                     </Grid>

//                 </Grid>

//                 <Divider sx={{ my: 2, backgroundColor: "#bdbdbd" }} />

//                 <Box sx={{ width: '100%', typography: 'body1' }}>
//                     <TabContext value={value}>
//                         <Box
//                             sx={{
//                                 borderBottom: 1,
//                                 borderColor: 'divider',
//                                 bgcolor: '#F2E7DF',
//                                 borderRadius: 1,
//                                 px: { xs: 1, sm: 2, md: 4 },
//                             }}
//                         >
//                             <TabList
//                                 onChange={handleChange}
//                                 aria-label="lab API tabs example"
//                                 variant="scrollable"
//                                 scrollButtons="auto"
//                                 allowScrollButtonsMobile
//                                 sx={{
//                                     '& .MuiTabs-flexContainer': {
//                                         justifyContent: { xs: 'flex-start', sm: 'center' },
//                                     },
//                                     '& .MuiTab-root': {
//                                         mx: 2,
//                                         typography: {
//                                             xs: 'body2',
//                                             sm: 'subtitle1',
//                                         },
//                                     },
//                                 }}
//                             >
//                                 <Tab
//                                     label="Reading"
//                                     value="1"
//                                     sx={{
//                                         typography: { xs: 'body2', sm: 'subtitle1' },
//                                         fontStyle: 'italic',
//                                         fontWeight: 'bold !important',
//                                         letterSpacing: 1,
//                                         color: 'primary.main',
//                                         '&.Mui-selected': { color: 'primary.main' },
//                                     }}
//                                 />
//                                 <Tab
//                                     label="Writing"
//                                     value="2"
//                                     sx={{
//                                         typography: { xs: 'body2', sm: 'subtitle1' },
//                                         fontStyle: 'italic',
//                                         fontWeight: 'bold !important',
//                                         letterSpacing: 1,
//                                         color: 'primary.main',
//                                         '&.Mui-selected': { color: 'primary.main' },
//                                     }}
//                                 />
//                                 <Tab
//                                     label="Comprehension"
//                                     value="3"
//                                     sx={{
//                                         typography: { xs: 'body2', sm: 'subtitle1' },
//                                         fontStyle: 'italic',
//                                         fontWeight: 'bold !important',
//                                         letterSpacing: 1,
//                                         color: 'primary.main',
//                                         '&.Mui-selected': { color: 'primary.main' },
//                                     }}
//                                 />
//                             </TabList>
//                         </Box>

//                         <TabPanel value="1">
//                             <TabContent
//                                 field1Label="Reading Strengths"
//                                 field2Label="Reading Problem Areas"
//                                 values={{
//                                     field1: values.readingStrengths,
//                                     field2: values.readingProblemAreas,
//                                 }}
//                                 handleChange={(field, value) => {
//                                     const key =
//                                         field === "field1" ? "readingStrengths" : "readingProblemAreas";
//                                     handleTabChange(key, value);
//                                 }}
//                                 disabled={!isEditMode}
//                             />
//                         </TabPanel>
//                         <TabPanel value="2">
//                             <TabContent
//                                 field1Label="Writing Strengths"
//                                 field2Label="Writing Problem Areas"
//                                 values={{
//                                     field1: values.writingStrengths,
//                                     field2: values.writingProblemAreas,
//                                 }}
//                                 handleChange={(field, value) => {
//                                     const key =
//                                         field === "field1" ? "writingStrengths" : "writingProblemAreas";
//                                     handleTabChange(key, value);
//                                 }}
//                                 disabled={!isEditMode}
//                             />
//                         </TabPanel>
//                         <TabPanel value="3">
//                             <TabContent
//                                 field1Label="Comprehension Strengths"
//                                 field2Label="Comprehension Problem Areas"
//                                 values={{
//                                     field1: values.comprehensionStrengths,
//                                     field2: values.comprehensionProblemAreas,
//                                 }}
//                                 handleChange={(field, value) => {
//                                     const key =
//                                         field === "field1"
//                                             ? "comprehensionStrengths"
//                                             : "comprehensionProblemAreas";
//                                     handleTabChange(key, value);
//                                 }}
//                                 disabled={!isEditMode}
//                             />
//                         </TabPanel>
//                     </TabContext>
//                 </Box>

//                 {isEditMode && (
//                     <Grid container spacing={2} justifyContent={'center'}>
//                         <Grid size={{ xs: 12, md: 2 }} sx={{ mt: 2 }}>
//                             <Button onClick={handleResetAllValues} variant="outlined" fullWidth sx={{ letterSpacing: '0.25rem', fontSize: '1.1rem', fontWeight: 'bold' }}>
//                                 Reset
//                             </Button>
//                         </Grid>
//                         <Grid size={{ xs: 12, md: 2 }} sx={{ mt: 2 }}>
//                             <Button onClick={handleCloseModal} variant="outlined" fullWidth sx={{ letterSpacing: '0.25rem', fontSize: '1.1rem', fontWeight: 'bold' }}>
//                                 Close
//                             </Button>
//                         </Grid>
//                         <Grid size={{ xs: 12, md: 2 }} sx={{ mt: 2 }}>
//                             <Button
//                                 onClick={handleSubmit}
//                                 variant="contained"
//                                 fullWidth
//                                 sx={{ letterSpacing: '0.25rem', fontSize: '1.1rem', fontWeight: 'bold' }}
//                             >
//                                 {isUpdateMode ? "Update" : "Submit"}
//                             </Button>
//                         </Grid>
//                     </Grid>
//                 )}
//                 {!isEditMode && (
//                     <Grid container spacing={2} justifyContent={'center'}>
//                         <Grid size={{ xs: 12, md: 2 }} sx={{ mt: 2 }}>
//                             <Button onClick={handleCloseModal} variant="outlined" fullWidth sx={{ letterSpacing: '0.25rem', fontSize: '1.1rem', fontWeight: 'bold' }}>
//                                 Close
//                             </Button>
//                         </Grid>
//                     </Grid>
//                 )}
//                 {/* </InnerPaper> */}
//             </StyledPaper>
//         </>
//     );
// };

const TabContent = ({
  field1Label,
  field2Label,
  values,
  handleChange,
  disabled = false,
}) => {
  const theme = useTheme();

  return (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12, md: 6 }}>
        {disabled ? (
          <Card sx={{ borderRadius: 3, minHeight: 200 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography
                variant="h6"
                sx={{
                  color: theme.palette.primary.main,
                  fontWeight: 600,
                  mb: 2,
                }}
              >
                {field1Label}
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  whiteSpace: "pre-wrap",
                  overflowWrap: "break-word",
                  lineHeight: 1.6,
                  color: theme.palette.text.secondary,
                }}
              >
                {values.field1 || "No data available"}
              </Typography>
            </CardContent>
          </Card>
        ) : (
          <TextField
            fullWidth
            label={field1Label}
            multiline
            rows={8}
            variant="outlined"
            placeholder={`Enter ${field1Label.toLowerCase()}...`}
            value={values.field1}
            onChange={(e) => handleChange("field1", e.target.value)}
            disabled={disabled}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 3,
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: theme.palette.primary.main,
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: theme.palette.primary.main,
                },
              },
            }}
          />
        )}
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        {disabled ? (
          <Card sx={{ borderRadius: 3, minHeight: 200 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography
                variant="h6"
                sx={{
                  color: theme.palette.primary.main,
                  fontWeight: 600,
                  mb: 2,
                }}
              >
                {field2Label}
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  whiteSpace: "pre-wrap",
                  overflowWrap: "break-word",
                  lineHeight: 1.6,
                  color: theme.palette.text.secondary,
                }}
              >
                {values.field2 || "No data available"}
              </Typography>
            </CardContent>
          </Card>
        ) : (
          <TextField
            fullWidth
            label={field2Label}
            multiline
            rows={8}
            variant="outlined"
            placeholder={`Enter ${field2Label.toLowerCase()}...`}
            value={values.field2}
            onChange={(e) => handleChange("field2", e.target.value)}
            disabled={disabled}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 3,
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: theme.palette.primary.main,
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: theme.palette.primary.main,
                },
              },
            }}
          />
        )}
      </Grid>
    </Grid>
  );
};

const WorksheetModalContent = ({
  childId,
  row,
  handleCloseModal,
  onClose,
  setRefreshTrigger,
  setAssessmentStatus,
  isEditMode,
  selectedSubject,
  selectedClass,
  dataLength,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const isTablet = useMediaQuery(theme.breakpoints.down("lg"));

  const [isUpdateMode, setIsUpdateMode] = useState(false);
  const instructorId = "6065d0b26ebcef4d978b89a6";

  const initialValues = {
    readingStrengths: "",
    readingProblemAreas: "",
    writingStrengths: "",
    writingProblemAreas: "",
    comprehensionStrengths: "",
    comprehensionProblemAreas: "",
  };

  const [values, setValues] = useState(initialValues);
  const [tabValue, setTabValue] = useState("1");

  const handleTabChange = (field, value) => {
    setValues((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleResetAllValues = () => {
    setValues(initialValues);
  };

  // const handleSubmit = async () => {
  //   const answeredCount = row.items.filter(
  //     (item) => itemValues[item.itemId] === "yes"
  //   ).length;
  //   const marksPerItem = row.totalScore / row.noOfItems;
  //   const marksObtainedInWrksheet = Math.round(marksPerItem * answeredCount);

  //   const requestBody = {
  //     srlno: row.srlno,
  //     childId: childId,
  //     className: selectedClass,
  //     subjectName: selectedSubject.label,
  //     marksObtainedInWrksheet,
  //     totalMarksInWrksheet: row.totalScore,
  //     worksheetId: row.worksheetId,
  //     worksheetNumber: row.worksheetNo,
  //     scoreSheetId: null,
  //     readingStrengths: values.readingStrengths,
  //     readingWeaknesses: values.readingProblemAreas,
  //     writingStrengths: values.writingStrengths,
  //     writingWeaknesses: values.writingProblemAreas,
  //     comprehStrengths: values.comprehensionStrengths,
  //     comprehWeaknesses: values.comprehensionProblemAreas,
  //     computStrengths: null,
  //     computWeaknesses: null,
  //     items: row.items.map((item) => ({
  //       itemId: item.itemId,
  //       itemName: item.itemName,
  //       whetherAnswered: itemValues[item.itemId] || "no",
  //     })),
  //   };

  //   try {
  //     const method = isUpdateMode ? "PUT" : "POST";
  //     const endpoint = `${API_URL}/api/assessments`;

  //     const response = await fetch(endpoint, {
  //       method: method,
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify(requestBody),
  //     });

  //     const data = await response.json();

  //     if (response.ok) {
  //       // ToastNotification.success(isUpdateMode ? "Assessment updated successfully!" : "Assessment saved successfully!");
  //       setAssessmentStatus({});
  //       setRefreshTrigger((prev) => !prev);
  //       handleCloseModal();
  //     } else {
  //       // ToastNotification.error(isUpdateMode ? "Failed to update Assessment" : "Failed to save Assessment");
  //       console.log(`Error: ${data.message}`);
  //     }
  //   } catch (error) {
  //     console.error("Error submitting assessment:", error);
  //     // ToastNotification.error(isUpdateMode ? "Failed to update Assessment" : "Failed to save Assessment");
  //   }
  // };

  // const handleSubmit = async () => {
  //   const answeredCount = row.items.filter(
  //     (item) => itemValues[item.itemId] === "yes"
  //   ).length;

  //   const marksPerItem = row.totalScore / row.noOfItems;
  //   const marksObtainedInWrksheet = Math.round(marksPerItem * answeredCount);

  //   const requestBody = {
  //     srlno: row.srlno,
  //     childId: childId,
  //     className: selectedClass,
  //     subjectName: selectedSubject.label,
  //     marksObtainedInWrksheet,
  //     totalMarksInWrksheet: row.totalScore,
  //     worksheetId: row.worksheetId,
  //     worksheetNumber: row.worksheetNo,
  //     scoreSheetId: null,
  //     readingStrengths: values.readingStrengths,
  //     readingWeaknesses: values.readingProblemAreas,
  //     writingStrengths: values.writingStrengths,
  //     writingWeaknesses: values.writingProblemAreas,
  //     comprehStrengths: values.comprehensionStrengths,
  //     comprehWeaknesses: values.comprehensionProblemAreas,
  //     computStrengths: null,
  //     computWeaknesses: null,
  //     items: row.items.map((item) => ({
  //       itemId: item.itemId,
  //       itemName: item.itemName,
  //       whetherAnswered: itemValues[item.itemId] || "no",
  //     })),
  //   };

  //   try {
  //     const method = isUpdateMode ? "put" : "post";

  //     const { data: response } = await axiosInstance({
  //       method,
  //       url: `/api/assessments`,
  //       data: requestBody,
  //     });

  //     if (response.status === "OK") {
  //       setAssessmentStatus({});
  //       setRefreshTrigger((prev) => !prev);
  //       handleCloseModal();
  //     } else {
  //       console.log(`Error: ${response.message}`);
  //     }
  //   } catch (error) {
  //     console.error("Error submitting assessment:", error);
  //   }
  // };

  const handleSubmit = async () => {
    // ✅ Calculate completion metrics
    const totalItems = row.items.length;
    const answeredItems = row.items.filter(item =>
      itemValues[item.itemId] === 'yes' || itemValues[item.itemId] === 'no'
    ).length;
    const answeredCount = row.items.filter(item =>
      itemValues[item.itemId] === 'yes'
    ).length;

    // ✅ Determine completion status
    const isFullyCompleted = answeredItems === totalItems;
    const isPartiallyCompleted = answeredItems > 0 && answeredItems < totalItems;
    const completionStatus = isFullyCompleted ? 'Completed' :
      isPartiallyCompleted ? 'Partially Completed' :
        'Not Started';

    const marksPerItem = row.totalScore / row.noOfItems;
    const marksObtainedInWrksheet = Math.round(marksPerItem * answeredCount);

    const requestBody = {
      srlno: row.srlno,
      childId: childId,
      className: selectedClass,
      subjectName: selectedSubject.label,
      marksObtainedInWrksheet,
      totalMarksInWrksheet: row.totalScore,
      worksheetId: row.worksheetId,
      worksheetNumber: row.worksheetNo,
      scoreSheetId: null,
      readingStrengths: values.readingStrengths,
      readingWeaknesses: values.readingProblemAreas,
      writingStrengths: values.writingStrengths,
      writingWeaknesses: values.writingProblemAreas,
      comprehStrengths: values.comprehensionStrengths,
      comprehWeaknesses: values.comprehensionProblemAreas,
      computStrengths: null,
      computWeaknesses: null,
      completionStatus: completionStatus, // ✅ Add completion status
      answeredCount: answeredItems, // ✅ Track answered items
      totalItemsCount: totalItems, // ✅ Track total items
      items: row.items.map(item => ({
        itemId: item.itemId,
        itemName: item.itemName,
        whetherAnswered: itemValues[item.itemId] || '' // ✅ FIX: Use empty string if undefined
      }))
    };

    try {
      const method = isUpdateMode ? 'put' : 'post';
      const { data: response } = await axiosInstance({
        method,
        url: '/api/assessments',
        data: requestBody
      });

      if (response.status === 'OK') {
        const statusMessage = isFullyCompleted
          ? 'Assessment completed successfully!'
          : `Assessment saved! ${answeredItems}/${totalItems} items completed.`;

        ToastNotification.success(statusMessage);
        setAssessmentStatus();
        setRefreshTrigger(prev => !prev);
        handleCloseModal();
      } else {
        ToastNotification.error(
          isUpdateMode ? 'Failed to update Assessment' : 'Failed to save Assessment'
        );
      }
    } catch (error) {
      console.error('Error submitting assessment:', error);
      ToastNotification.error(
        isUpdateMode ? 'Failed to update Assessment' : 'Failed to save Assessment'
      );
    }
  };

  const initialItemValues = row.items.reduce((acc, item) => {
    acc[item.itemId] = "";
    return acc;
  }, {});

  const [itemValues, setItemValues] = useState(initialItemValues);

  const handleButtonClick = (item, value) => {
    setItemValues((prev) => ({
      ...prev,
      [item]: value,
    }));
  };

  const handleReset = () => {
    setItemValues(initialItemValues);
  };

  const handleChange = (event, newValue) => {
    setTabValue(newValue);
  };

  // useEffect(() => {
  //   const fetchExistingAssessment = async () => {
  //     if (row && row.worksheetId) {
  //       try {
  //         const response = await fetch(`${API_URL}/api/assessments/status`, {
  //           method: "POST",
  //           headers: { "Content-Type": "application/json" },
  //           body: JSON.stringify({
  //             childId: childId,
  //             worksheetId: row.worksheetId,
  //           }),
  //         });

  //         const result = await response.json();

  //         if (result.status === "OK") {
  //           setIsUpdateMode(true);
  //           setValues({
  //             readingStrengths: result.data.readingStrengths || "",
  //             readingProblemAreas: result.data.readingWeaknesses || "",
  //             writingStrengths: result.data.writingStrengths || "",
  //             writingProblemAreas: result.data.writingWeaknesses || "",
  //             comprehensionStrengths: result.data.comprehStrengths || "",
  //             comprehensionProblemAreas: result.data.comprehWeaknesses || "",
  //           });

  //           const savedItemValues = {};
  //           result.data.items.forEach((item) => {
  //             savedItemValues[item.itemId] = item.whetherAnswered;
  //           });
  //           setItemValues(savedItemValues);
  //         }
  //       } catch (error) {
  //         console.error("Error fetching existing assessment:", error);
  //       }
  //     }
  //   };

  //   fetchExistingAssessment();
  // }, [row]);

  useEffect(() => {
    const fetchExistingAssessment = async () => {
      if (row && row.worksheetId) {
        try {
          const { data: result } = await axiosInstance.post(
            `/api/assessments/status`,
            {
              childId: childId,
              worksheetId: row.worksheetId,
            }
          );

          if (result.status === "OK") {
            setIsUpdateMode(true);

            setValues({
              readingStrengths: result.data.readingStrengths || "",
              readingProblemAreas: result.data.readingWeaknesses || "",
              writingStrengths: result.data.writingStrengths || "",
              writingProblemAreas: result.data.writingWeaknesses || "",
              comprehensionStrengths: result.data.comprehStrengths || "",
              comprehensionProblemAreas: result.data.comprehWeaknesses || "",
            });

            const savedItemValues = {};
            result.data.items.forEach((item) => {
              savedItemValues[item.itemId] = item.whetherAnswered;
            });

            setItemValues(savedItemValues);
          }
        } catch (error) {
          console.error("Error fetching existing assessment:", error);
        }
      }
    };

    fetchExistingAssessment();
  }, [row]);

  const renderItemButtons = (item) => {
    if (!isEditMode) {
      return (
        <Chip
          label={itemValues[item.itemId] || "N/A"}
          color={itemValues[item.itemId] === "yes" ? "success" : "error"}
          variant="filled"
          size="small"
          sx={{
            fontWeight: 600,
            textTransform: "capitalize",
            minWidth: 60,
          }}
        />
      );
    }

    return (
      <Box sx={{ display: "flex", gap: 1 }}>
        <ActionButton
          size="small"
          variant="yes"
          selected={itemValues[item.itemId] === "yes"}
          startIcon={<CheckCircleOutlineIcon />}
          onClick={() => handleButtonClick(item.itemId, "yes")}
          disabled={!isEditMode}
        >
          Yes
        </ActionButton>
        <ActionButton
          size="small"
          variant="no"
          selected={itemValues[item.itemId] === "no"}
          startIcon={<CancelOutlinedIcon />}
          onClick={() => handleButtonClick(item.itemId, "no")}
          disabled={!isEditMode}
        >
          No
        </ActionButton>
      </Box>
    );
  };

  return (
    <Container maxWidth="xl" sx={{ py: 2 }}>
      <Fade in timeout={600}>
        <StyledPaper>
          {/* Header */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mb: 3,
              flexWrap: "wrap",
              gap: 2,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Box
                sx={{
                  background: "linear-gradient(135deg, #f06d24, #d43a82)",
                  borderRadius: "50%",
                  p: 1.5,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <AssignmentIcon sx={{ color: "white", fontSize: 28 }} />
              </Box>
              <Box>
                <Typography
                  variant={isMobile ? "h5" : "h4"}
                  sx={{
                    fontWeight: 700,
                    background: "linear-gradient(135deg, #f06d24, #d43a82)",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    letterSpacing: "0.5px",
                  }}
                >
                  Worksheet {row.worksheetNo}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Assessment & Evaluation
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Chip
                icon={isEditMode ? <EditIcon /> : <VisibilityIcon />}
                label={isEditMode ? "Edit Mode" : "View Mode"}
                color={isEditMode ? "primary" : "default"}
                variant="outlined"
              />
              <IconButton
                onClick={handleCloseModal}
                sx={{
                  background: alpha(theme.palette.error.main, 0.1),
                  color: theme.palette.error.main,
                  "&:hover": {
                    background: alpha(theme.palette.error.main, 0.2),
                  },
                }}
              >
                <CloseIcon />
              </IconButton>
            </Box>
          </Box>

          {/* Main Content */}
          <Grid container spacing={3}>
            {/* Worksheet Image */}
            {/* <Grid size={{ xs: 12, md: 8 }}>
                            <Card sx={{ borderRadius: 3, overflow: 'hidden' }}>
                                <CardContent sx={{ p: 2 }}>
                                    <WorksheetImage
                                        src={row.worksheetFileURL}
                                        alt="Worksheet"
                                    />
                                </CardContent>
                            </Card>
                        </Grid> */}

            <Grid
              size={{ xs: 12, md: 8 }}
              display="flex"
              justifyContent="center"
            >
              <Card
                sx={{
                  borderRadius: 3,
                  overflow: "hidden",
                  width: "100%",
                  maxWidth: 500,
                }}
              >
                <CardContent sx={{ p: 2 }}>
                  <WorksheetImage src={row.worksheetFileURL} alt="Worksheet" />
                </CardContent>
              </Card>
            </Grid>

            {/* Items Assessment */}
            <Grid size={{ xs: 12, md: 4 }}>
              <Card sx={{ borderRadius: 3, height: "fit-content" }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                    Item Assessment
                  </Typography>

                  <Box sx={{ maxHeight: 440, overflowY: "auto", pr: 1 }}>
                    {row.items.map((item, index) => (
                      <Slide
                        key={index}
                        direction="left"
                        in
                        timeout={300 + index * 100}
                      >
                        <ItemCard>
                          <CardContent sx={{ p: 2 }}>
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                flexWrap: isMobile ? "wrap" : "nowrap",
                                gap: 2,
                              }}
                            >
                              <Typography
                                variant="body1"
                                sx={{
                                  fontWeight: 500,
                                  color: theme.palette.text.primary,
                                  flex: 1,
                                  minWidth: isMobile ? "100%" : "auto",
                                }}
                              >
                                {/* {he.decode(item.itemName)} */}
                                {he.decode(item.itemName)}
                              </Typography>
                              {renderItemButtons(item)}
                            </Box>
                          </CardContent>
                        </ItemCard>
                      </Slide>
                    ))}
                  </Box>

                  {isEditMode && (
                    <Box sx={{ mt: 3, textAlign: "center" }}>
                      <Button
                        variant="outlined"
                        startIcon={<RefreshRoundedIcon />}
                        onClick={handleReset}
                        sx={{
                          borderRadius: 20,
                          textTransform: "none",
                          fontWeight: 600,
                          px: 3,
                        }}
                      >
                        Reset Items
                      </Button>
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Assessment Tabs */}
          <Box sx={{ mt: 4 }}>
            <TabContext value={tabValue}>
              <Box
                sx={{
                  borderRadius: 3,
                  background: alpha(theme.palette.primary.main, 0.02),
                  p: 1,
                  mb: 3,
                }}
              >
                <Tabs
                  value={tabValue}
                  onChange={handleChange}
                  variant={isMobile ? "scrollable" : "fullWidth"}
                  scrollButtons="auto"
                  allowScrollButtonsMobile
                  sx={{
                    "& .MuiTabs-indicator": {
                      background: "linear-gradient(135deg, #f06d24, #d43a82)",
                      height: 3,
                      borderRadius: 2,
                    },
                  }}
                >
                  <ModernTab label="Reading" value="1" />
                  <ModernTab label="Writing" value="2" />
                  <ModernTab label="Comprehension" value="3" />
                </Tabs>
              </Box>

              <TabPanel value="1" sx={{ p: 0 }}>
                <TabContent
                  field1Label="Reading Strengths"
                  field2Label="Reading Problem Areas"
                  values={{
                    field1: values.readingStrengths,
                    field2: values.readingProblemAreas,
                  }}
                  handleChange={(field, value) => {
                    const key =
                      field === "field1"
                        ? "readingStrengths"
                        : "readingProblemAreas";
                    handleTabChange(key, value);
                  }}
                  disabled={!isEditMode}
                />
              </TabPanel>
              <TabPanel value="2" sx={{ p: 0 }}>
                <TabContent
                  field1Label="Writing Strengths"
                  field2Label="Writing Problem Areas"
                  values={{
                    field1: values.writingStrengths,
                    field2: values.writingProblemAreas,
                  }}
                  handleChange={(field, value) => {
                    const key =
                      field === "field1"
                        ? "writingStrengths"
                        : "writingProblemAreas";
                    handleTabChange(key, value);
                  }}
                  disabled={!isEditMode}
                />
              </TabPanel>
              <TabPanel value="3" sx={{ p: 0 }}>
                <TabContent
                  field1Label="Comprehension Strengths"
                  field2Label="Comprehension Problem Areas"
                  values={{
                    field1: values.comprehensionStrengths,
                    field2: values.comprehensionProblemAreas,
                  }}
                  handleChange={(field, value) => {
                    const key =
                      field === "field1"
                        ? "comprehensionStrengths"
                        : "comprehensionProblemAreas";
                    handleTabChange(key, value);
                  }}
                  disabled={!isEditMode}
                />
              </TabPanel>
            </TabContext>
          </Box>

          {/* Action Buttons */}

          {/* Action Buttons */}

          {/* Progress Info */}
          {(() => {
            const totalItems = row.items.length;
            const answeredItems = row.items.filter(item =>
              itemValues[item.itemId] === 'yes' || itemValues[item.itemId] === 'no'
            ).length;
            const completionPercentage = Math.round((answeredItems / totalItems) * 100);

            return (
              <>
                {isEditMode && (
                  <>
                    {/* Progress Alert */}
                    <Box sx={{ mb: 2, mt: 4 }}> {/* Changed mt: 2 to mt: 4 for better spacing */}
                      <Alert
                        severity={answeredItems === totalItems ? 'success' : 'info'}
                        sx={{ borderRadius: 2 }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            Progress: {answeredItems}/{totalItems} items ({completionPercentage}%)
                          </Typography>
                        </Box>
                        {answeredItems < totalItems && (
                          <LinearProgress
                            variant="determinate"
                            value={completionPercentage}
                            sx={{ mt: 1, borderRadius: 1 }}
                          />
                        )}
                      </Alert>
                    </Box>

                    {/* Button Section */}
                    <Grid container spacing={2} justifyContent="center">
                      <Grid size={{ xs: 12, md: 2 }} sx={{ mt: 2 }}>
                        <Button
                          onClick={handleResetAllValues}
                          variant="outlined"
                          fullWidth
                          startIcon={<RefreshRoundedIcon />}
                          sx={{
                            borderRadius: 20, // Added rounded corners for consistency
                            textTransform: 'none',
                            fontWeight: 600,
                            px: 3,
                          }}
                        >
                          Reset All
                        </Button>
                      </Grid>
                      <Grid size={{ xs: 12, md: 2 }} sx={{ mt: 2 }}>
                        <Button
                          onClick={handleCloseModal}
                          variant="outlined"
                          fullWidth
                          sx={{
                            borderRadius: 20,
                            textTransform: 'none',
                            fontWeight: 600,
                            px: 3,
                          }}
                        >
                          Close
                        </Button>
                      </Grid>
                      <Grid size={{ xs: 12, md: 2 }} sx={{ mt: 2 }}>
                        <Button
                          onClick={handleSubmit}
                          variant="contained"
                          fullWidth
                          disabled={answeredItems === 0}
                          startIcon={<SaveIcon />}
                          sx={{
                            borderRadius: 20,
                            textTransform: 'none',
                            fontWeight: 600,
                            px: 3,
                            background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                            '&:hover': {
                              background: 'linear-gradient(135deg, #e55b1d, #c13576)',
                            },
                            '&:disabled': {
                              background: '#ccc',
                              color: '#666',
                            },
                          }}
                        >
                          {isUpdateMode ? 'Update' : 'Submit'}
                        </Button>
                      </Grid>
                    </Grid>
                  </>
                )}

                {!isEditMode && (
                  <Grid container spacing={2} justifyContent="center">
                    <Grid size={{ xs: 12, md: 2 }} sx={{ mt: 4 }}>
                      <Button
                        onClick={handleCloseModal}
                        variant="outlined"
                        fullWidth
                        sx={{
                          borderRadius: 20,
                          textTransform: 'none',
                          fontWeight: 600,
                          px: 4,
                        }}
                      >
                        Close
                      </Button>
                    </Grid>
                  </Grid>
                )}
              </>
            );
          })()}


          {/* <Box
            sx={{
              mt: 4,
              display: "flex",
              justifyContent: "center",
              gap: 2,
              flexWrap: "wrap",
            }}
          >
            {isEditMode ? (
              <>
                <Button
                  variant="outlined"
                  onClick={handleResetAllValues}
                  sx={{
                    borderRadius: 20,
                    textTransform: "none",
                    fontWeight: 600,
                    px: 3,
                  }}
                >
                  Reset All
                </Button>
                <Button
                  variant="outlined"
                  onClick={handleCloseModal}
                  sx={{
                    borderRadius: 20,
                    textTransform: "none",
                    fontWeight: 600,
                    px: 3,
                  }}
                >
                  Cancel
                </Button>
                <GradientButton onClick={handleSubmit} startIcon={<SaveIcon />}>
                  {isUpdateMode ? "Update Assessment" : "Save Assessment"}
                </GradientButton>
              </>
            ) : (
              <Button
                variant="outlined"
                onClick={handleCloseModal}
                sx={{
                  borderRadius: 20,
                  textTransform: "none",
                  fontWeight: 600,
                  px: 4,
                }}
              >
                Close
              </Button>
            )}
          </Box> */}



        </StyledPaper>
      </Fade>
    </Container>
  );
};

// ***********************************************************************************************************************************************************
//============================================================== Recommendations =============================================================================
// ***********************************************************************************************************************************************************
const Recommendatddions = ({ childId, handleCloseModalRec }) => {
  const [formData, setFormData] = useState({
    generalRecommendation: "",
    englishRecommendation: "",
    hindiRecommendation: "",
    mathsRecommendation: "",
    gradeLevelAssesmentReport: "",
  });

  const [isUpdateMode, setIsUpdateMode] = useState(false);

  // const childId = "6065d0b26ebcef4d978b58a7";
  const instructorId = "6065d0b26ebcef4d978b89a6";

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        // const response = await axios.get(
        //   `${API_URL}/api/gladRecommendations/getByChildId/${childId}`
        // );
        const response = await axiosInstance.get(
          `/api/gladRecommendations/getByChildId/${childId}`
        );
        if (response.data.status === "OK" && response.data.data?.length > 0) {
          const recommendation = response.data.data[0];
          setFormData({
            generalRecommendation: recommendation.generalRecommendation,
            englishRecommendation: recommendation.englishRecommendation,
            hindiRecommendation: recommendation.hindiRecommendation,
            mathsRecommendation: recommendation.mathsRecommendation,
            gradeLevelAssesmentReport: recommendation.gradeLevelAssesmentReport,
          });
          setIsUpdateMode(true);
        }
      } catch (error) {
        if (error.response?.data?.status === "NOT_FOUND") {
          setIsUpdateMode(false);
        } else {
          console.error("Error fetching recommendations:", error);
        }
      }
    };
    fetchRecommendations();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleReset = () => {
    setFormData({
      generalRecommendation: "",
      englishRecommendation: "",
      hindiRecommendation: "",
      mathsRecommendation: "",
      gradeLevelAssesmentReport: "",
    });
  };

  const handleSubmit = async () => {
    const payload = {
      childId,
      instructorId,
      ...formData,
    };
    try {
      // const response = await axios.post(
      //   `${API_URL}/api/gladRecommendations/save`,
      //   payload
      // );
      const response = await axiosInstance.post(
        `/api/gladRecommendations/save`,
        payload
      );
      ToastNotification.success("Recommendation saved successfully!");
      handleReset();
      handleCloseModalRec();
    } catch (error) {
      console.error("Error saving recommendation:", error.response || error);
      ToastNotification.error(
        "Failed to save recommendation. Please try again."
      );
    }
  };

  const handleUpdate = async () => {
    const payload = {
      childId,
      instructorId,
      ...formData,
    };
    try {
      // const response = await axios.put(
      //   `${API_URL}/api/gladRecommendations/update/${childId}/${instructorId}`,
      //   payload
      // );
      const response = await axiosInstance.put(
        `/api/gladRecommendations/update/${childId}/${instructorId}`,
        payload
      );
      ToastNotification.success("Recommendation updated successfully!");
      console.log("Response:", response.data);
      handleReset();
      handleCloseModalRec();
    } catch (error) {
      console.error("Error updating recommendation:", error.response || error);
      ToastNotification.error(
        "Failed to update recommendation. Please try again."
      );
    }
  };

  return (
    <InnerPaper elevation={10}>
      <Box sx={{ display: "flex", alignItems: "center", width: "100%" }}>
        <Divider
          sx={{
            flexGrow: 1,
            mt: 0,
            ml: 1,
            bgcolor: "transparent",
            border: "none",
            height: "1px",
            background:
              "linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.2) 25%, rgba(128,128,128,0.7) 50%)",
          }}
        />
        <Box sx={{ display: "flex", alignItems: "center", mx: 2 }}>
          <img
            src={`${process.env.PUBLIC_URL}/images/glad/recommendation.png`}
            alt="Icon"
            style={{ width: "40px", height: "auto", marginRight: "8px" }}
          />
          <Typography
            variant="h4"
            sx={{ color: "primary.main", whiteSpace: "nowrap" }}
          >
            <span
              style={{
                letterSpacing: "0.1rem",
                fontSize: "1.8rem",
                fontWeight: "bold",
              }}
            >
              Recommendations
            </span>
          </Typography>
        </Box>
        <Divider
          sx={{
            flexGrow: 1,
            mt: 0,
            mr: 1,
            bgcolor: "transparent",
            border: "none",
            height: "1px",
            background:
              "linear-gradient(to left, rgba(0,0,0,0) 0%, rgba(0,0,0,0.2) 25%, rgba(128,128,128,0.7) 50%)",
          }}
        />
      </Box>

      <Container maxWidth="lg">
        <Paper
          elevation={10}
          sx={{
            padding: 3,
            borderRadius: 3,
            margin: "auto",
            mt: 0.5,
          }}
        >
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                name="generalRecommendation"
                label="General Recommendation"
                multiline
                rows={4}
                fullWidth
                value={formData.generalRecommendation}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                name="englishRecommendation"
                label="English Recommendation"
                multiline
                rows={4}
                fullWidth
                value={formData.englishRecommendation}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                name="hindiRecommendation"
                label="Hindi Recommendation"
                multiline
                rows={4}
                fullWidth
                value={formData.hindiRecommendation}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                name="mathsRecommendation"
                label="Maths Recommendation"
                multiline
                rows={4}
                fullWidth
                value={formData.mathsRecommendation}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                name="gradeLevelAssesmentReport"
                label="Grade Level Assessment Report"
                multiline
                rows={4}
                fullWidth
                value={formData.gradeLevelAssesmentReport}
                onChange={handleChange}
              />
            </Grid>
          </Grid>
          <Grid container spacing={2} justifyContent="center" mt={3}>
            <Grid item xs={4}>
              <Button
                variant="outlined"
                fullWidth
                onClick={handleReset}
                sx={{
                  letterSpacing: "0.25rem",
                  fontSize: "1.1rem",
                  fontWeight: "bold",
                }}
              >
                Reset
              </Button>
            </Grid>
            <Grid item xs={4}>
              <Button
                variant="outlined"
                fullWidth
                onClick={handleCloseModalRec}
                sx={{
                  letterSpacing: "0.25rem",
                  fontSize: "1.1rem",
                  fontWeight: "bold",
                }}
              >
                Close
              </Button>
            </Grid>
            <Grid item xs={4}>
              <Button
                variant="contained"
                fullWidth
                onClick={isUpdateMode ? handleUpdate : handleSubmit}
                sx={{
                  letterSpacing: "0.25rem",
                  fontSize: "1.1rem",
                  fontWeight: "bold",
                }}
              >
                {isUpdateMode ? "Update" : "Submit"}
              </Button>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </InnerPaper>
  );
};

const Recommendations = ({ childId, handleCloseModalRec }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.down("md"));

  const [formData, setFormData] = useState({
    generalRecommendation: "",
    englishRecommendation: "",
    hindiRecommendation: "",
    mathsRecommendation: "",
    gradeLevelAssesmentReport: "",
  });

  const [isUpdateMode, setIsUpdateMode] = useState(false);

  // const childId = "6065d0b26ebcef4d978b58a7";
  const instructorId = "6065d0b26ebcef4d978b89a6";

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        // const response = await axios.get(
        //   `${API_URL}/api/gladRecommendations/getByChildId/${childId}`
        // );
        const response = await axiosInstance.get(
          `/api/gladRecommendations/getByChildId/${childId}`
        );
        if (response.data.status === "OK" && response.data.data?.length > 0) {
          const recommendation = response.data.data[0];
          setFormData({
            generalRecommendation: recommendation.generalRecommendation,
            englishRecommendation: recommendation.englishRecommendation,
            hindiRecommendation: recommendation.hindiRecommendation,
            mathsRecommendation: recommendation.mathsRecommendation,
            gradeLevelAssesmentReport: recommendation.gradeLevelAssesmentReport,
          });
          setIsUpdateMode(true);
        }
      } catch (error) {
        if (error.response?.data?.status === "NOT_FOUND") {
          setIsUpdateMode(false);
        } else {
          console.error("Error fetching recommendations:", error);
        }
      }
    };
    fetchRecommendations();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleReset = () => {
    setFormData({
      generalRecommendation: "",
      englishRecommendation: "",
      hindiRecommendation: "",
      mathsRecommendation: "",
      gradeLevelAssesmentReport: "",
    });
  };

  const handleSubmit = async () => {
    const payload = {
      childId,
      instructorId,
      ...formData,
    };
    try {
      // const response = await axios.post(
      //   `${API_URL}/api/gladRecommendations/save`,
      //   payload
      // );
      const response = await axiosInstance.post(
        `/api/gladRecommendations/save`,
        payload
      );
      ToastNotification.success("Recommendation saved successfully!");
      handleReset();
      handleCloseModalRec();
    } catch (error) {
      console.error("Error saving recommendation:", error.response || error);
      ToastNotification.error(
        "Failed to save recommendation. Please try again."
      );
    }
  };

  const handleUpdate = async () => {
    const payload = {
      childId,
      instructorId,
      ...formData,
    };
    try {
      // const response = await axios.put(
      //   `${API_URL}/api/gladRecommendations/update/${childId}/${instructorId}`,
      //   payload
      // );
      const response = await axiosInstance.put(
        `/api/gladRecommendations/update/${childId}/${instructorId}`,
        payload
      );
      ToastNotification.success("Recommendation updated successfully!");
      console.log("Response:", response.data);
      handleReset();
      handleCloseModalRec();
    } catch (error) {
      console.error("Error updating recommendation:", error.response || error);
      ToastNotification.error(
        "Failed to update recommendation. Please try again."
      );
    }
  };

  return (
    <>
      <StyledPaperObsRec
        elevation={0}
        sx={{
          borderRadius: { xs: 1, sm: 2 },
          background: "linear-gradient(145deg, #ffffff 0%, #fafafa 100%)",
          border: "1px solid rgba(240, 109, 36, 0.1)",
          display: "flex",
          flexDirection: "column",
          maxHeight: "90vh",
        }}
      >
        {/* Updated Header with New Design */}
        <Box
          sx={{
            p: { xs: 2, sm: 3 },
            // borderBottom: '1px solid rgba(240, 109, 36, 0.1)',
            // background: 'linear-gradient(135deg, rgba(240, 109, 36, 0.02) 0%, rgba(212, 58, 130, 0.02) 100%)'
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: { xs: "flex-start", sm: "center" },
              justifyContent: "space-between",
              flexDirection: { xs: "column", sm: "row" },
              gap: { xs: 2, sm: 1 },
            }}
          >
            {/* Left Side: Icon + Text */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: { xs: 1.5, sm: 2 },
                flex: 1,
                minWidth: 0,
              }}
            >
              <Box
                sx={{
                  background: "linear-gradient(135deg, #f06d24, #d43a82)",
                  borderRadius: "50%",
                  p: { xs: 1, sm: 1.5 },
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <TipsAndUpdatesOutlinedIcon
                  sx={{
                    color: "white",
                    fontSize: { xs: 20, sm: 24, md: 28 },
                  }}
                />
              </Box>
              <Box sx={{ minWidth: 0, flex: 1 }}>
                <Typography
                  variant={isMobile ? "h6" : isTablet ? "h5" : "h4"}
                  sx={{
                    fontWeight: 700,
                    background: "linear-gradient(135deg, #f06d24, #d43a82)",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    letterSpacing: "0.5px",
                    wordBreak: "break-word",
                    hyphens: "auto",
                    fontSize: { xs: "1.1rem", sm: "1.5rem", md: "2rem" },
                  }}
                >
                  Recommendations
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ fontSize: { xs: "0.75rem", sm: "0.875rem" } }}
                >
                  Personalized learning recommendations
                </Typography>
              </Box>
            </Box>

            {/* Right Side: Mode Chip + Close Button */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                flexShrink: 0,
                alignSelf: { xs: "flex-end", sm: "center" },
              }}
            >
              <IconButton
                onClick={handleCloseModalRec}
                size={isMobile ? "small" : "medium"}
                sx={{
                  background: alpha(theme.palette.error.main, 0.1),
                  color: theme.palette.error.main,
                  "&:hover": {
                    background: alpha(theme.palette.error.main, 0.2),
                  },
                }}
              >
                <CloseIcon fontSize={isMobile ? "small" : "medium"} />
              </IconButton>
            </Box>
          </Box>
        </Box>

        {/* Main Content - Form Fields */}
        <Box
          sx={{
            flex: 1,
            overflow: "auto",
            p: { xs: 2, sm: 3 },
          }}
        >
          <Grid container spacing={{ xs: 2, sm: 3 }}>
            {/* General Recommendation - Full Width */}
            <Grid size={{ xs: 12 }}>
              <StyledTextField
                name="generalRecommendation"
                label="General Recommendation"
                multiline
                rows={4}
                fullWidth
                value={formData.generalRecommendation}
                onChange={handleChange}
                placeholder="Enter general learning recommendations..."
              />
            </Grid>

            {/* Subject-specific Recommendations */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <StyledTextField
                name="englishRecommendation"
                label="English Recommendation"
                multiline
                rows={4}
                fullWidth
                value={formData.englishRecommendation}
                onChange={handleChange}
                placeholder="Enter English subject recommendations..."
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <StyledTextField
                name="hindiRecommendation"
                label="Hindi Recommendation"
                multiline
                rows={4}
                fullWidth
                value={formData.hindiRecommendation}
                onChange={handleChange}
                placeholder="Enter Hindi subject recommendations..."
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <StyledTextField
                name="mathsRecommendation"
                label="Maths Recommendation"
                multiline
                rows={4}
                fullWidth
                value={formData.mathsRecommendation}
                onChange={handleChange}
                placeholder="Enter Mathematics recommendations..."
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <StyledTextField
                name="gradeLevelAssesmentReport"
                label="Grade Level Assessment Report"
                multiline
                rows={4}
                fullWidth
                value={formData.gradeLevelAssesmentReport}
                onChange={handleChange}
                placeholder="Enter grade level assessment details..."
              />
            </Grid>
          </Grid>

          {/* Action Buttons */}
          <Grid container spacing={2} sx={{ mt: 3 }} justifyContent="center">
            <Grid item xs={12} sm={4}>
              <OutlineButton
                variant="outlined"
                fullWidth
                onClick={handleReset}
                // disabled={isSubmitting}
                sx={{
                  letterSpacing: "0.25rem",
                  fontSize: { xs: "0.9rem", sm: "1.1rem" },
                  fontWeight: "bold",
                }}
              >
                Reset
              </OutlineButton>
            </Grid>
            {!isMobile && (
              <Grid item xs={12} sm={4}>
                <OutlineButton
                  variant="outlined"
                  fullWidth
                  onClick={handleCloseModalRec}
                  // disabled={isSubmitting}
                  sx={{
                    letterSpacing: "0.25rem",
                    fontSize: { xs: "0.9rem", sm: "1.1rem" },
                    fontWeight: "bold",
                  }}
                >
                  Close
                </OutlineButton>
              </Grid>
            )}
            <Grid item xs={12} sm={4}>
              <GradientButtonObs
                variant="contained"
                fullWidth
                onClick={isUpdateMode ? handleUpdate : handleSubmit}
                sx={{
                  letterSpacing: "0.25rem",
                  fontSize: { xs: "0.9rem", sm: "1.1rem" },
                  fontWeight: "bold",
                }}
              >
                {isUpdateMode ? "Update" : "Submit"}
              </GradientButtonObs>
            </Grid>
          </Grid>

          {/* Action Buttons */}
          {/* <Box sx={{
                        mt: { xs: 3, sm: 4 },
                        pt: { xs: 2, sm: 3 },
                        borderTop: '1px solid rgba(240, 109, 36, 0.1)',
                        background: 'linear-gradient(135deg, rgba(240, 109, 36, 0.01) 0%, rgba(212, 58, 130, 0.01) 100%)',
                        borderRadius: '12px',
                        mx: -1
                    }}>
                        <Grid container spacing={{ xs: 1, sm: 2 }} justifyContent="center">
                            <Grid size={{ xs: 12, sm: 4, md: 3 }}>
                                <GradientButtonObs
                                    variant="outlined"
                                    fullWidth
                                    onClick={handleReset}
                                    sx={{
                                        background: 'transparent',
                                        color: '#f06d24',
                                        border: '2px solid #f06d24',
                                        '&:hover': {
                                            background: 'linear-gradient(135deg, rgba(240, 109, 36, 0.1), rgba(212, 58, 130, 0.1))',
                                            border: '2px solid #d43a82',
                                            color: '#d43a82'
                                        }
                                    }}
                                >
                                    Reset
                                </GradientButtonObs>
                            </Grid>
                            <Grid size={{ xs: 12, sm: 4, md: 3 }}>
                                <GradientButtonObsRec
                                    variant="outlined"
                                    fullWidth
                                    onClick={handleCloseModalRec}
                                    sx={{
                                        background: 'transparent',
                                        color: theme.palette.text.secondary,
                                        border: `2px solid ${alpha(theme.palette.text.secondary, 0.3)}`,
                                        '&:hover': {
                                            background: alpha(theme.palette.text.secondary, 0.1),
                                            border: `2px solid ${theme.palette.text.secondary}`,
                                            color: theme.palette.text.primary
                                        }
                                    }}
                                >
                                    Close
                                </GradientButtonObsRec>
                            </Grid>
                            <Grid size={{ xs: 12, sm: 4, md: 3 }}>
                                <GradientButtonObsRec
                                    variant="contained"
                                    fullWidth
                                    onClick={isUpdateMode ? handleUpdate : handleSubmit}
                                >
                                    {isUpdateMode ? "Update" : "Submit"}
                                </GradientButtonObsRec>
                            </Grid>
                        </Grid>
                    </Box> */}
        </Box>
      </StyledPaperObsRec>
    </>
  );
};

// ***********************************************************************************************************************************************************
//============================================================== Observation =================================================================================
// ***********************************************************************************************************************************************************
// const SubjectObservation = ({ childId, observationData, selectedSubject, selectedClass, handleCloseModalObs }) => {

//     const [fieldsEnabled, setFieldsEnabled] = useState({});
//     const [comments, setComments] = useState({});
//     const [isUpdate, setIsUpdate] = useState(false);
//     const [existingDataId, setExistingDataId] = useState(null);

//     // const childId = "6065d0b26ebcef4d978b58a7";
//     const instructorId = "6065d0b26ebcef4d978b89a6";

//     useEffect(() => {
//         if (selectedSubject) {
//             const fetchData = async () => {
//                 try {
//                     const response = await axios.post(
//                         `${API_URL}/api/gladobservation/findByChildIdAndSubjectId`,
//                         {
//                             childId,
//                             subjectId: selectedSubject.id,
//                         },
//                         { headers: { "Content-Type": "application/json" } }
//                     );

//                     if (response.data.status === "OK" && response.data.data) {
//                         const fetchedData = response.data.data.responses;

//                         const fetchedFieldsEnabled = {};
//                         const fetchedComments = {};

//                         fetchedData.forEach((section) => {
//                             section.responseData.forEach((subsec) => {
//                                 fetchedFieldsEnabled[subsec.subsecid] = true;
//                                 fetchedComments[subsec.subsecid] = subsec.response || "";
//                             });
//                         });

//                         setFieldsEnabled(fetchedFieldsEnabled);
//                         setComments(fetchedComments);
//                         setIsUpdate(true);
//                         setExistingDataId(response.data.data.id);
//                     } else {
//                         setIsUpdate(false);
//                     }
//                 } catch (error) {
//                     console.error("Error fetching observation data:", error);
//                 }
//             };

//             fetchData();
//         }
//     }, [selectedSubject]);

//     const handleCheckboxChange = (subsecid) => (event) => {
//         setFieldsEnabled({
//             ...fieldsEnabled,
//             [subsecid]: event.target.checked,
//         });

//         if (!event.target.checked) {
//             setComments({ ...comments, [subsecid]: "" });
//         }
//     };

//     const handleCommentChange = (subsecid) => (event) => {
//         setComments({
//             ...comments,
//             [subsecid]: event.target.value,
//         });
//     };

//     const handleSubmit = async () => {
//         const responses = observationData.map((section) => {
//             const responseData = section.subsection_details
//                 .filter((subsection) => fieldsEnabled[subsection.subsecid])
//                 .map((subsection) => ({
//                     subsecid: subsection.subsecid,
//                     subsecname: subsection.subsecname,
//                     response: comments[subsection.subsecid] || "",
//                 }));

//             return {
//                 sectionid: section.sectionid,
//                 sectionname: section.sectionname,
//                 responseData: responseData,
//             };
//         });

//         const requestData = {
//             childId,
//             subjectId: selectedSubject.id,
//             instructorId,
//             responses: responses,
//         };

//         try {
//             const response = await axios({
//                 method: isUpdate ? "put" : "post",
//                 url: isUpdate
//                     ? `${API_URL}/api/gladobservation/update`
//                     : `${API_URL}/api/gladobservation/save`,
//                 data: requestData,
//                 headers: { "Content-Type": "application/json" },
//             });
//             if (response.data.status === "OK") {
//                 console.log(`${isUpdate ? "Updated" : "Submitted"} data:`, response.data);
//                 handleCloseModalObs();
//                 if (isUpdate) {
//                     ToastNotification.success("Observations updated successfully!");
//                 } else {
//                     ToastNotification.success("Observations saved successfully!");
//                 }
//             } else {
//                 console.error("Error in response:", response.data.message);
//                 if (isUpdate) {
//                     ToastNotification.error("Failed to update Observations");
//                 } else {
//                     ToastNotification.error("Failed to save Observations");
//                 }
//             }
//         } catch (error) {
//             console.error(`Error ${isUpdate ? "updating" : "submitting"} observation:`, error);
//             if (isUpdate) {
//                 ToastNotification.error("Failed to update Observations");
//             } else {
//                 ToastNotification.error("Failed to save Observations");
//             }
//         }
//     };

//     const handleReset = () => {
//         setFieldsEnabled({});
//         setComments({});
//     };

//     return (
//         <InnerPaper elevation={10}>
//             <Box sx={{ display: "flex", alignItems: "center", width: "100%" }}>
//                 <Divider
//                     sx={{
//                         flexGrow: 1,
//                         mt: 0,
//                         ml: 1,
//                         bgcolor: "transparent",
//                         border: "none",
//                         height: "1px",
//                         background:
//                             "linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.2) 25%, rgba(128,128,128,0.7) 50%)",
//                     }}
//                 />
//                 <Box sx={{ display: "flex", alignItems: "center", mx: 2 }}>
//                     <img
//                         src={`${process.env.PUBLIC_URL}/images/glad/Observation.png`}
//                         alt="Icon"
//                         style={{ width: "40px", height: "auto", marginRight: "8px" }}
//                     />
//                     <Typography variant="h4" sx={{ color: "primary.main", whiteSpace: "nowrap" }}>
//                         <span
//                             style={{
//                                 letterSpacing: "0.1rem",
//                                 fontSize: "1.8rem",
//                                 fontWeight: "bold",
//                             }}
//                         >
//                             Observation
//                         </span>
//                         <span
//                             style={{
//                                 fontStyle: "oblique",
//                                 fontSize: "1.8rem",
//                                 fontWeight: "normal",
//                             }}
//                         >
//                             ({selectedSubject ? selectedSubject.label : ""})
//                         </span>
//                     </Typography>
//                 </Box>
//                 <Divider
//                     sx={{
//                         flexGrow: 1,
//                         mt: 0,
//                         mr: 1,
//                         bgcolor: "transparent",
//                         border: "none",
//                         height: "1px",
//                         background:
//                             "linear-gradient(to left, rgba(0,0,0,0) 0%, rgba(0,0,0,0.2) 25%, rgba(128,128,128,0.7) 50%)",
//                     }}
//                 />
//             </Box>

//             <Container maxWidth="lg">
//                 <Paper
//                     elevation={10}
//                     sx={{ padding: 3, borderRadius: 3, margin: "auto", mt: 0.5 }}
//                 >
//                     <Grid container spacing={1} justifyContent="center">
//                         {observationData &&
//                             observationData.map((section, sectionIndex) => (
//                                 <React.Fragment key={sectionIndex}>
//                                     <Grid mt={1} item xs={12}>
//                                         <Box sx={{ display: "flex", alignItems: "center" }}>
//                                             <Typography
//                                                 fontSize={19}
//                                                 variant="inherit"
//                                                 color="primary"
//                                                 letterSpacing={1}
//                                                 fontStyle="oblique"
//                                                 fontWeight="normal"
//                                                 sx={{ whiteSpace: "nowrap", marginRight: 1 }}
//                                             >
//                                                 {section.sectionname}
//                                             </Typography>
//                                             <Divider sx={{ mt: 0, flexGrow: 1, bgcolor: "#AC8968" }} />
//                                         </Box>
//                                     </Grid>
//                                     {section.subsection_details.map((subsection, subsectionIndex) => (
//                                         <Grid
//                                             container
//                                             item
//                                             xs={12}
//                                             spacing={2}
//                                             key={subsectionIndex}
//                                             alignItems="center"
//                                         >
//                                             <Grid item xs={1}>
//                                                 <Checkbox
//                                                     checked={fieldsEnabled[subsection.subsecid] || false}
//                                                     onChange={handleCheckboxChange(subsection.subsecid)}
//                                                 />
//                                             </Grid>
//                                             <Grid item xs={5} sx={{ textAlign: "left" }}>
//                                                 <Typography sx={{ fontWeight: "medium", color: "#4A4A4A" }}>
//                                                     {he.decode(subsection.subsecname)}
//                                                 </Typography>
//                                             </Grid>
//                                             <Grid
//                                                 item
//                                                 xs={6}
//                                                 sx={{ display: "flex", justifyContent: "flex-end" }}
//                                             >
//                                                 <TextField
//                                                     size="small"
//                                                     fullWidth
//                                                     disabled={!fieldsEnabled[subsection.subsecid]}
//                                                     label="Enter your comments if any"
//                                                     placeholder={`Enter your comments for ${subsection.subsecname}`}
//                                                     variant="standard"
//                                                     value={comments[subsection.subsecid]}
//                                                     onChange={handleCommentChange(subsection.subsecid)}
//                                                 />
//                                             </Grid>
//                                         </Grid>
//                                     ))}
//                                 </React.Fragment>
//                             ))}

//                         <Grid container spacing={2} mt={3} justifyContent="center">
//                             <Grid item xs={4}>
//                                 <Button
//                                     variant="outlined"
//                                     fullWidth
//                                     onClick={handleReset}
//                                     sx={{ letterSpacing: "0.25rem", fontSize: "1.1rem", fontWeight: "bold" }}
//                                 >
//                                     Reset
//                                 </Button>
//                             </Grid>
//                             <Grid item xs={4}>
//                                 <Button
//                                     variant="outlined"
//                                     fullWidth
//                                     onClick={handleCloseModalObs}
//                                     sx={{ letterSpacing: "0.25rem", fontSize: "1.1rem", fontWeight: "bold" }}
//                                 >
//                                     Close
//                                 </Button>
//                             </Grid>
//                             <Grid item xs={4}>
//                                 <Button
//                                     variant="contained"
//                                     fullWidth
//                                     onClick={handleSubmit}
//                                     sx={{ letterSpacing: "0.25rem", fontSize: "1.1rem", fontWeight: "bold" }}
//                                 >
//                                     {isUpdate ? "Update" : "Submit"}
//                                 </Button>
//                             </Grid>
//                         </Grid>
//                     </Grid>
//                 </Paper>
//             </Container>
//         </InnerPaper>
//     );
// };

// Optimized Dialog Component
const ObservationDialog = ({
  openModalObs,
  handleCloseModalObs,
  childId,
  observationData,
  selectedSubject,
  selectedClass,
  handleSubjectChange,
  subjects,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <StyledDialog
      open={openModalObs}
      onClose={handleCloseModalObs}
      TransitionComponent={Zoom}
      scroll="body"
      maxWidth="xl"
      fullWidth
      fullScreen={isMobile}
      PaperProps={{
        sx: {
          maxHeight: isMobile ? "100vh" : "90vh",
          overflowY: "auto",
        },
      }}
    >
      <DialogContent sx={{ p: 0 }}>
        <SubjectObservation
          childId={childId}
          observationData={observationData}
          selectedSubject={selectedSubject}
          selectedClass={selectedClass}
          handleSubjectChange={handleSubjectChange}
          subjects={subjects}
          handleCloseModalObs={handleCloseModalObs}
        />
      </DialogContent>
    </StyledDialog>
  );
};

// Optimized Subsection Item Component
const SubsectionItem = React.memo(
  ({ subsection, isEnabled, comment, onCheckboxChange, onCommentChange }) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
    const isTablet = useMediaQuery(theme.breakpoints.down("md"));

    return (
      <ItemCard
        sx={{
          mb: { xs: 1, sm: 1.5 },
          borderRadius: { xs: 1.5, sm: 2 },
          transition: "all 0.2s ease-in-out",
          "&:hover": {
            transform: "translateY(-1px)",
            boxShadow: "0 4px 12px rgba(240, 109, 36, 0.1)",
          },
        }}
      >
        <CardContent
          sx={{
            p: { xs: 1, sm: 1.5, md: 2 },
            "&:last-child": { pb: { xs: 1, sm: 1.5, md: 2 } },
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "flex-start", sm: "center" },
            gap: { xs: 1.5, sm: 2 },
          }}
        >
          {/* Checkbox and Title Row for Mobile */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              width: { xs: "100%", sm: "auto" },
              flex: { sm: "0 0 40%", md: "0 0 35%" },
            }}
          >
            {/* Custom Gradient Checkbox */}
            <Box
              onClick={onCheckboxChange}
              sx={{
                width: { xs: 18, sm: 20 },
                height: { xs: 18, sm: 20 },
                borderRadius: 1,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: isEnabled
                  ? "linear-gradient(135deg, #f06d24, #d43a82)"
                  : "transparent",
                border: isEnabled ? "none" : "2px solid #e0e0e0",
                transition: "all 0.2s ease-in-out",
                flexShrink: 0,
                "&:hover": {
                  background: isEnabled
                    ? "linear-gradient(135deg, #f06d24, #d43a82)"
                    : "linear-gradient(135deg, rgba(240, 109, 36, 0.1), rgba(212, 58, 130, 0.1))",
                  borderColor: isEnabled ? "transparent" : "#f06d24",
                },
              }}
            >
              {isEnabled && (
                <CheckIcon
                  sx={{
                    color: "white",
                    fontSize: { xs: 12, sm: 14 },
                    fontWeight: "bold",
                  }}
                />
              )}
            </Box>

            {/* Subsection Name */}
            <Typography
              sx={{
                fontWeight: 500,
                color: isEnabled ? "#2c2c2c" : "#666",
                fontSize: { xs: "0.8rem", sm: "0.875rem", md: "0.95rem" },
                lineHeight: 1.3,
                transition: "color 0.2s ease-in-out",
                wordBreak: "break-word",
                hyphens: "auto",
              }}
            >
              {he.decode(subsection.subsecname)}
            </Typography>
          </Box>

          {/* Comment Field */}
          <Box
            sx={{
              flex: 1,
              width: { xs: "100%", sm: "auto" },
              minWidth: 0, // Prevents flex overflow
            }}
          >
            <StyledTextField
              size="small"
              fullWidth
              disabled={!isEnabled}
              placeholder="Add comments..."
              variant="outlined"
              value={comment || ""}
              onChange={onCommentChange}
              multiline={isMobile}
              maxRows={isMobile ? 3 : 1}
              sx={{
                "& .MuiOutlinedInput-root": {
                  minHeight: { xs: 32, sm: 36 },
                  fontSize: { xs: "0.8rem", sm: "0.875rem" },
                  backgroundColor: isEnabled
                    ? "rgba(255, 255, 255, 0.9)"
                    : "rgba(0, 0, 0, 0.02)",
                  transition: "all 0.2s ease-in-out",
                  "& fieldset": {
                    borderColor: "#e5e5e5",
                    borderWidth: 1,
                  },
                  "&:hover fieldset": {
                    borderColor: isEnabled ? "#f06d24" : "#e5e5e5",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#f06d24",
                    borderWidth: 2,
                    boxShadow: "0 0 0 3px rgba(240, 109, 36, 0.1)",
                  },
                  "&.Mui-disabled": {
                    backgroundColor: "rgba(0, 0, 0, 0.02)",
                  },
                },
                "& .MuiInputBase-input": {
                  padding: { xs: "6px 10px", sm: "8px 12px" },
                },
                "& .MuiInputBase-input::placeholder": {
                  color: "#999",
                  opacity: 1,
                },
              }}
            />
          </Box>
        </CardContent>
      </ItemCard>
    );
  }
);

// Optimized Section Component
const SectionComponent = React.memo(
  ({ section, fieldsEnabled, comments, onCheckboxChange, onCommentChange }) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

    return (
      <Box sx={{ mb: { xs: 2, sm: 3 } }}>
        {/* Modern Section Header */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            mb: 1,
          }}
        >
          <Typography
            variant="subtitle2"
            sx={{
              fontWeight: 600,
              fontSize: 13,
              textTransform: "uppercase",
              letterSpacing: 1,
              color: "#64748B", // slate-500 tone
              whiteSpace: "nowrap",
            }}
          >
            {section.sectionname}
          </Typography>
          <Divider
            sx={{
              flexGrow: 1,
              borderBottomWidth: 1,
              borderColor: "#E2E8F0",
              opacity: 1,
            }}
          />
        </Box>

        {/* Subsections */}
        <Box sx={{ pl: { xs: 0, sm: 0.5, md: 1 } }}>
          {section.subsection_details.map((subsection) => (
            <SubsectionItem
              key={subsection.subsecid}
              subsection={subsection}
              isEnabled={fieldsEnabled[subsection.subsecid]}
              comment={comments[subsection.subsecid]}
              onCheckboxChange={onCheckboxChange(subsection.subsecid)}
              onCommentChange={onCommentChange(subsection.subsecid)}
            />
          ))}
        </Box>
      </Box>
    );
  }
);

// Main Subject Observation Component
const SubjectObservation = ({
  childId,
  observationData,
  selectedSubject,
  selectedClass,
  handleCloseModalObs,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.down("md"));

  const [fieldsEnabled, setFieldsEnabled] = useState({});
  const [comments, setComments] = useState({});
  const [isUpdate, setIsUpdate] = useState(false);
  const [existingDataId, setExistingDataId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isEditMode] = useState(true); // You can add edit/view mode logic here

  const instructorId = "6065d0b26ebcef4d978b89a6";

  // Optimized data fetching with cleanup
  // useEffect(() => {
  //   let isMounted = true;

  //   if (selectedSubject) {
  //     const fetchData = async () => {
  //       setIsLoading(true);
  //       try {
  //         const response = await axios.post(
  //           `${process.env.REACT_APP_API_URL || "http://localhost:3000"
  //           }/api/gladobservation/findByChildIdAndSubjectId`,
  //           {
  //             childId,
  //             subjectId: selectedSubject.id,
  //           },
  //           {
  //             headers: { "Content-Type": "application/json" },
  //             timeout: 10000,
  //           }
  //         );

  //         if (!isMounted) return;

  //         if (response.data.status === "OK" && response.data.data) {
  //           const fetchedData = response.data.data.responses;
  //           const fetchedFieldsEnabled = {};
  //           const fetchedComments = {};

  //           fetchedData.forEach((section) => {
  //             section.responseData.forEach((subsec) => {
  //               fetchedFieldsEnabled[subsec.subsecid] = true;
  //               fetchedComments[subsec.subsecid] = subsec.response || "";
  //             });
  //           });

  //           setFieldsEnabled(fetchedFieldsEnabled);
  //           setComments(fetchedComments);
  //           setIsUpdate(true);
  //           setExistingDataId(response.data.data.id);
  //         } else {
  //           setIsUpdate(false);
  //         }
  //       } catch (error) {
  //         if (isMounted) {
  //           console.error("Error fetching observation data:", error);
  //         }
  //       } finally {
  //         if (isMounted) {
  //           setIsLoading(false);
  //         }
  //       }
  //     };

  //     fetchData();
  //   }

  //   return () => {
  //     isMounted = false;
  //   };
  // }, [selectedSubject, childId]);

  useEffect(() => {
    let isMounted = true;

    if (selectedSubject) {
      const fetchData = async () => {
        setIsLoading(true);

        try {
          const response = await axiosInstance.post(
            "/api/gladobservation/findByChildIdAndSubjectId",
            {
              childId,
              subjectId: selectedSubject.id,
            },
            {
              headers: { "Content-Type": "application/json" },
              timeout: 10000,
            }
          );

          if (!isMounted) return;

          if (response.data.status === "OK" && response.data.data) {
            const fetchedData = response.data.data.responses;
            const fetchedFieldsEnabled = {};
            const fetchedComments = {};

            fetchedData.forEach((section) => {
              section.responseData.forEach((subsec) => {
                fetchedFieldsEnabled[subsec.subsecid] = true;
                fetchedComments[subsec.subsecid] = subsec.response || "";
              });
            });

            setFieldsEnabled(fetchedFieldsEnabled);
            setComments(fetchedComments);
            setIsUpdate(true);
            setExistingDataId(response.data.data.id);
          } else {
            setIsUpdate(false);
          }
        } catch (error) {
          if (isMounted) {
            console.error("Error fetching observation data:", error);
          }
        } finally {
          if (isMounted) {
            setIsLoading(false);
          }
        }
      };

      fetchData();
    }

    return () => {
      isMounted = false;
    };
  }, [selectedSubject, childId]);

  // Optimized event handlers with useCallback
  const handleCheckboxChange = useCallback(
    (subsecid) => (event) => {
      const isChecked = event?.target?.checked ?? !fieldsEnabled[subsecid];

      setFieldsEnabled((prev) => ({
        ...prev,
        [subsecid]: isChecked,
      }));

      if (!isChecked) {
        setComments((prev) => ({
          ...prev,
          [subsecid]: "",
        }));
      }
    },
    [fieldsEnabled]
  );

  const handleCommentChange = useCallback(
    (subsecid) => (event) => {
      const value = event.target.value;
      setComments((prev) => ({
        ...prev,
        [subsecid]: value,
      }));
    },
    []
  );

  // Optimized submit handler
  const handleSubmit = useCallback(async () => {
    if (isSubmitting) return;

    setIsSubmitting(true);

    try {
      const responses = observationData.map((section) => {
        const responseData = section.subsection_details
          .filter((subsection) => fieldsEnabled[subsection.subsecid])
          .map((subsection) => ({
            subsecid: subsection.subsecid,
            subsecname: subsection.subsecname,
            response: comments[subsection.subsecid] || "",
          }));

        return {
          sectionid: section.sectionid,
          sectionname: section.sectionname,
          responseData: responseData,
        };
      });

      const requestData = {
        childId,
        subjectId: selectedSubject.id,
        instructorId,
        responses: responses,
      };

      // const response = await axios({
      //   method: isUpdate ? "put" : "post",
      //   url: isUpdate
      //     ? `${process.env.REACT_APP_API_URL || "http://localhost:3000"
      //     }/api/gladobservation/update`
      //     : `${process.env.REACT_APP_API_URL || "http://localhost:3000"
      //     }/api/gladobservation/save`,
      //   data: requestData,
      //   headers: { "Content-Type": "application/json" },
      //   timeout: 15000,
      // });

      const response = await axiosInstance({
        method: isUpdate ? "put" : "post",
        url: isUpdate
          ? "/api/gladobservation/update"
          : "/api/gladobservation/save",
        data: requestData,
        timeout: 15000
      });

      if (response.data.status === "OK") {
        console.log(
          `${isUpdate ? "Updated" : "Submitted"} data:`,
          response.data
        );
        handleCloseModalObs();

        if (window.ToastNotification) {
          if (isUpdate) {
            window.ToastNotification.success(
              "Observations updated successfully!"
            );
          } else {
            window.ToastNotification.success(
              "Observations saved successfully!"
            );
          }
        }
      } else {
        throw new Error(response.data.message || "Unknown error occurred");
      }
    } catch (error) {
      console.error(
        `Error ${isUpdate ? "updating" : "submitting"} observation:`,
        error
      );

      if (window.ToastNotification) {
        if (isUpdate) {
          window.ToastNotification.error("Failed to update Observations");
        } else {
          window.ToastNotification.error("Failed to save Observations");
        }
      }
    } finally {
      setIsSubmitting(false);
    }
  }, [
    isSubmitting,
    observationData,
    fieldsEnabled,
    comments,
    childId,
    selectedSubject,
    instructorId,
    isUpdate,
    handleCloseModalObs,
  ]);

  const handleReset = useCallback(() => {
    setFieldsEnabled({});
    setComments({});
  }, []);

  // Memoized sections to prevent unnecessary re-renders
  const memoizedSections = useMemo(() => {
    if (!observationData) return null;

    return observationData.map((section, sectionIndex) => (
      <SectionComponent
        key={`${section.sectionid}-${sectionIndex}`}
        section={section}
        fieldsEnabled={fieldsEnabled}
        comments={comments}
        onCheckboxChange={handleCheckboxChange}
        onCommentChange={handleCommentChange}
      />
    ));
  }, [
    observationData,
    fieldsEnabled,
    comments,
    handleCheckboxChange,
    handleCommentChange,
  ]);

  return (
    <StyledPaperObs
      elevation={0}
      sx={{
        borderRadius: { xs: 1, sm: 2 },
        background: "linear-gradient(145deg, #ffffff 0%, #fafafa 100%)",
        border: "1px solid rgba(240, 109, 36, 0.1)",
        // overflow: 'hidden',
        // maxHeight: '100vh',
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Updated Header with New Design */}
      <Box
        sx={{
          p: { xs: 2, sm: 3 },
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: { xs: "flex-start", sm: "center" },
            justifyContent: "space-between",
            flexDirection: { xs: "column", sm: "row" },
            gap: { xs: 2, sm: 1 },
          }}
        >
          {/* Left Side: Icon + Text */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: { xs: 1.5, sm: 2 },
              flex: 1,
              minWidth: 0,
            }}
          >
            <Box
              sx={{
                background: "linear-gradient(135deg, #f06d24, #d43a82)",
                borderRadius: "50%",
                p: { xs: 1, sm: 1.5 },
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <SearchRoundedIcon
                sx={{
                  color: "white",
                  fontSize: { xs: 20, sm: 24, md: 28 },
                }}
              />
            </Box>
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography
                variant={isMobile ? "h6" : isTablet ? "h5" : "h4"}
                sx={{
                  fontWeight: 700,
                  background: "linear-gradient(135deg, #f06d24, #d43a82)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  letterSpacing: "0.5px",
                  wordBreak: "break-word",
                  hyphens: "auto",
                  fontSize: { xs: "1.1rem", sm: "1.5rem", md: "2rem" },
                }}
              >
                {selectedSubject ? `${selectedSubject.label}` : ""} Observation
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ fontSize: { xs: "0.75rem", sm: "0.875rem" } }}
              >
                Subject-wise Observation
              </Typography>
            </Box>
          </Box>

          {/* Right Side: Mode Chip + Close Button */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              flexShrink: 0,
              alignSelf: { xs: "flex-end", sm: "center" },
            }}
          >
            <IconButton
              onClick={handleCloseModalObs}
              size={isMobile ? "small" : "medium"}
              sx={{
                background: alpha(theme.palette.error.main, 0.1),
                color: theme.palette.error.main,
                "&:hover": {
                  background: alpha(theme.palette.error.main, 0.2),
                },
              }}
            >
              <CloseIcon fontSize={isMobile ? "small" : "medium"} />
            </IconButton>
          </Box>
        </Box>
      </Box>

      {/* Main Content - Scrollable */}
      <Box
        sx={{
          flex: 1,
          overflow: "auto",
          px: { xs: 1, sm: 2 },
          py: { xs: 1, sm: 2 },
        }}
      >
        {isLoading ? (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              py: { xs: 4, sm: 6 },
              gap: 2,
            }}
          >
            <CircularProgress
              sx={{
                color: "#f06d24",
                "& .MuiCircularProgress-circle": {
                  strokeLinecap: "round",
                },
              }}
            />
            <Typography
              color="text.secondary"
              sx={{ fontSize: { xs: "0.875rem", sm: "1rem" } }}
            >
              Loading observation data...
            </Typography>
          </Box>
        ) : (
          <>
            {memoizedSections}

            {/* Action Buttons */}
            <Grid container spacing={2} sx={{ mt: 3 }} justifyContent="center">
              <Grid item xs={12} sm={4}>
                <OutlineButton
                  variant="outlined"
                  fullWidth
                  onClick={handleReset}
                  disabled={isSubmitting}
                  sx={{
                    letterSpacing: "0.25rem",
                    fontSize: { xs: "0.9rem", sm: "1.1rem" },
                    fontWeight: "bold",
                  }}
                >
                  Reset
                </OutlineButton>
              </Grid>
              {!isMobile && (
                <Grid item xs={12} sm={4}>
                  <OutlineButton
                    variant="outlined"
                    fullWidth
                    onClick={handleCloseModalObs}
                    disabled={isSubmitting}
                    sx={{
                      letterSpacing: "0.25rem",
                      fontSize: { xs: "0.9rem", sm: "1.1rem" },
                      fontWeight: "bold",
                    }}
                  >
                    Close
                  </OutlineButton>
                </Grid>
              )}
              <Grid item xs={12} sm={4}>
                <GradientButtonObs
                  variant="contained"
                  fullWidth
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  sx={{
                    letterSpacing: "0.25rem",
                    fontSize: { xs: "0.9rem", sm: "1.1rem" },
                    fontWeight: "bold",
                  }}
                >
                  {isSubmitting
                    ? isUpdate
                      ? "Updating..."
                      : "Submitting..."
                    : isUpdate
                      ? "Update"
                      : "Submit"}
                </GradientButtonObs>
              </Grid>
            </Grid>
          </>
        )}
      </Box>
    </StyledPaperObs>
  );
};

// ***********************************************************************************************************************************************************
//============================================================== Report ======================================================================================
// ***********************************************************************************************************************************************************
const Report = ({
  reportError,
  childId,
  selectedSubject,
  reportData,
  openModalRep,
  handleCloseModalRep,
}) => {
  const scoringSheetRef = useRef(null);

  const formatToIST = (utcDateTime) => {
    return new Date(utcDateTime).toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
  };

  const handleDownloadPDF = async () => {
    if (!scoringSheetRef.current) return;
    try {
      const options = {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff",
      };
      const canvas = await html2canvas(scoringSheetRef.current, options);
      const imgData = canvas.toDataURL("image/png");
      const imgWidth = 210;
      const pageHeight = 297;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      const pdf = new jsPDF("p", "mm", "a4");
      let heightLeft = imgHeight;
      let position = 0;
      let pageNumber = 1;
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
      while (heightLeft > 0) {
        position = -pageHeight * pageNumber;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
        pageNumber++;
      }
      const fileName = `${reportData.name}_${reportData.subjectName}_Report.pdf`;
      pdf.save(fileName);
    } catch (error) {
      console.error("Error generating PDF:", error);
    } finally {
    }
  };

  return (
    <div>
      {reportData ? (
        <InnerPaper elevation={10}>
          <div ref={scoringSheetRef}>
            <Box sx={{ display: "flex", alignItems: "center", width: "100%" }}>
              <Divider
                sx={{
                  flexGrow: 1,
                  mt: 0,
                  ml: 1,
                  bgcolor: "transparent",
                  border: "none",
                  height: "1px",
                  background:
                    "linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.2) 25%, rgba(128,128,128,0.7) 50%)",
                }}
              />
              <Box sx={{ display: "flex", alignItems: "center", mx: 2 }}>
                <img
                  src={`${process.env.PUBLIC_URL}/images/glad/report.png`}
                  alt="Icon"
                  style={{ width: "35px", height: "auto", marginRight: "8px" }}
                />
                <Typography
                  variant="h4"
                  sx={{ color: "primary.main", whiteSpace: "nowrap" }}
                >
                  <span
                    style={{
                      letterSpacing: "0.1rem",
                      fontSize: "1.8rem",
                      fontWeight: "bold",
                    }}
                  >
                    Report
                  </span>
                </Typography>
              </Box>
              <Divider
                sx={{
                  flexGrow: 1,
                  mt: 0,
                  mr: 1,
                  bgcolor: "transparent",
                  border: "none",
                  height: "1px",
                  background:
                    "linear-gradient(to left, rgba(0,0,0,0) 0%, rgba(0,0,0,0.2) 25%, rgba(128,128,128,0.7) 50%)",
                }}
              />
            </Box>

            <Container maxWidth="xl">
              <Paper
                elevation={10}
                sx={{ padding: 3, borderRadius: 3, margin: "auto", mt: 0.5 }}
              >
                <Container maxWidth="xl">
                  <Box mb={1} sx={{ display: "flex", alignItems: "center" }}>
                    <Typography
                      fontSize={19}
                      variant="inherit"
                      color="primary"
                      letterSpacing={1}
                      fontStyle="oblique"
                      fontWeight="bold"
                      sx={{ whiteSpace: "nowrap", marginRight: 1 }}
                    >
                      Personal Details
                    </Typography>
                    <Divider
                      sx={{
                        flexGrow: 1,
                        mt: 0,
                        mr: 1,
                        bgcolor: "transparent",
                        border: "none",
                        height: "1px",
                        background:
                          "linear-gradient(to left, rgba(0,0,0,0) 0%, rgba(0,0,0,0.2) 25%, rgba(128,128,128,0.7) 50%)",
                      }}
                    />
                  </Box>

                  <Typography
                    fontStyle={""}
                    letterSpacing={0}
                    fontWeight={"normal"}
                    fontSize={17}
                    variant="h4"
                    sx={{ color: "GrayText", whiteSpace: "nowrap" }}
                  >
                    Name :{" "}
                    <span
                      style={{ fontWeight: "bold", letterSpacing: "0.5px" }}
                    >
                      {reportData.name}
                    </span>
                  </Typography>
                  <Typography
                    fontStyle={""}
                    letterSpacing={0}
                    fontWeight={"normal"}
                    fontSize={17}
                    variant="h4"
                    sx={{ color: "GrayText", whiteSpace: "nowrap" }}
                  >
                    Age :{" "}
                    <span
                      style={{ fontWeight: "bold", letterSpacing: "0.5px" }}
                    >
                      {reportData.age}
                    </span>
                  </Typography>
                  <Typography
                    fontStyle={""}
                    letterSpacing={0}
                    fontWeight={"normal"}
                    fontSize={17}
                    variant="h4"
                    sx={{ color: "GrayText", whiteSpace: "nowrap" }}
                  >
                    Gender :{" "}
                    <span
                      style={{ fontWeight: "bold", letterSpacing: "0.5px" }}
                    >
                      {reportData.gender.charAt(0).toUpperCase() +
                        reportData.gender.slice(1).toLowerCase()}
                    </span>
                  </Typography>
                  <Typography
                    fontStyle={""}
                    letterSpacing={0}
                    fontWeight={"normal"}
                    fontSize={17}
                    variant="h4"
                    sx={{ color: "GrayText", whiteSpace: "nowrap" }}
                  ></Typography>

                  <Box mt={1} sx={{ display: "flex", alignItems: "center" }}>
                    <Typography
                      fontSize={19}
                      variant="inherit"
                      color="primary"
                      letterSpacing={1}
                      fontStyle="oblique"
                      fontWeight="bold"
                      sx={{ whiteSpace: "nowrap", marginRight: 1 }}
                    >
                      Academic Details
                    </Typography>
                    <Divider
                      sx={{
                        flexGrow: 1,
                        mt: 0,
                        mr: 1,
                        bgcolor: "transparent",
                        border: "none",
                        height: "1px",
                        background:
                          "linear-gradient(to left, rgba(0,0,0,0) 0%, rgba(0,0,0,0.2) 25%, rgba(128,128,128,0.7) 50%)",
                      }}
                    />
                  </Box>

                  <Typography
                    fontStyle={""}
                    letterSpacing={0}
                    fontWeight={"normal"}
                    fontSize={17}
                    variant="h4"
                    sx={{ color: "GrayText", whiteSpace: "nowrap" }}
                  >
                    Registration Number :{" "}
                    <span
                      style={{ fontWeight: "bold", letterSpacing: "0.5px" }}
                    >
                      {reportData.registrationNo}
                    </span>
                  </Typography>
                  <Typography
                    fontStyle={""}
                    letterSpacing={0}
                    fontWeight={"normal"}
                    fontSize={17}
                    variant="h4"
                    sx={{ color: "GrayText", whiteSpace: "nowrap" }}
                  >
                    Class :{" "}
                    <span
                      style={{ fontWeight: "bold", letterSpacing: "0.5px" }}
                    >
                      {reportData.className}
                    </span>
                  </Typography>

                  <Box
                    mt={1}
                    mb={1}
                    sx={{ display: "flex", alignItems: "center" }}
                  >
                    <Typography
                      fontSize={19}
                      variant="inherit"
                      color="primary"
                      letterSpacing={1}
                      fontStyle="oblique"
                      fontWeight="bold"
                      sx={{ whiteSpace: "nowrap", marginRight: 1 }}
                    >
                      Report Timestamp
                    </Typography>
                    <Divider
                      sx={{
                        flexGrow: 1,
                        mt: 0,
                        mr: 1,
                        bgcolor: "transparent",
                        border: "none",
                        height: "1px",
                        background:
                          "linear-gradient(to left, rgba(0,0,0,0) 0%, rgba(0,0,0,0.2) 25%, rgba(128,128,128,0.7) 50%)",
                      }}
                    />
                  </Box>

                  <Typography
                    fontStyle={""}
                    letterSpacing={0}
                    fontWeight={"normal"}
                    fontSize={17}
                    variant="h4"
                    sx={{ color: "GrayText", whiteSpace: "nowrap" }}
                  >
                    Date & Time :{" "}
                    <span
                      style={{ fontWeight: "bold", letterSpacing: "0.5px" }}
                    >
                      {formatToIST(reportData.dateOfReportGeneration)}
                    </span>
                  </Typography>
                </Container>

                <Box
                  sx={{
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    mt: 5,
                    mb: 1,
                  }}
                >
                  <Typography
                    fontSize={22}
                    color="primary"
                    sx={{
                      position: "absolute",
                      left: "50%",
                      transform: "translateX(-50%)",
                      bgcolor: "background.paper",
                      px: 1,
                      fontWeight: "normal",
                    }}
                  >
                    Worksheet Details
                  </Typography>
                </Box>

                {Object.keys(reportData?.worksheetData || {}).map((subject) => (
                  <Box mt={2} key={subject} sx={{ marginBottom: 4 }}>
                    <Box
                      sx={{
                        position: "relative",
                        display: "flex",
                        alignItems: "center",
                        mt: 0,
                        mb: 1,
                      }}
                    >
                      <Divider
                        sx={{
                          flexGrow: 1,
                          bgcolor: "transparent",
                          border: "none",
                          height: "1px",
                          background:
                            "linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.2) 25%, rgba(128,128,128,0.7) 50%, rgba(0,0,0,0.2) 75%, rgba(0,0,0,0) 100%)",
                        }}
                      />
                      <Typography
                        fontSize={19}
                        variant="inherit"
                        color="primary"
                        letterSpacing={1}
                        fontWeight="bold"
                        sx={{ whiteSpace: "nowrap" }}
                      >
                        ( {subject} )
                      </Typography>
                      <Divider
                        sx={{
                          flexGrow: 1,
                          bgcolor: "transparent",
                          border: "none",
                          height: "1px",
                          background:
                            "linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.2) 25%, rgba(128,128,128,0.7) 50%, rgba(0,0,0,0.2) 75%, rgba(0,0,0,0) 100%)",
                        }}
                      />
                    </Box>

                    <TableContainer
                      elevation={10}
                      sx={{ borderRadius: 3, overflowX: "auto" }}
                    >
                      <Table>
                        <TableHead
                          sx={{
                            backgroundColor: "#F2E7DF",
                            position: "sticky",
                            top: 0,
                            zIndex: 1,
                          }}
                        >
                          <TableRow>
                            <TableCell
                              sx={{
                                fontWeight: "bold",
                                color: "#4A4A4A",
                                textAlign: "center",
                                borderRight: "1px solid #E0E0E0",
                                width: "10%",
                              }}
                            >
                              Worksheet Number
                            </TableCell>
                            <TableCell
                              sx={{
                                fontWeight: "bold",
                                color: "#4A4A4A",
                                textAlign: "center",
                                borderRight: "1px solid #E0E0E0",
                                width: "10%",
                              }}
                            >
                              Score / Total
                            </TableCell>
                            <TableCell
                              colSpan={3}
                              sx={{
                                fontWeight: "bold",
                                color: "#4A4A4A",
                                textAlign: "center",
                                borderRight: "1px solid #E0E0E0",
                                width: "40%",
                                position: "relative",
                              }}
                            >
                              Strengths
                              <Box
                                sx={{
                                  position: "absolute",
                                  bottom: -20,
                                  left: 0,
                                  width: "100%",
                                  display: "flex",
                                }}
                              >
                                <TableCell
                                  sx={{
                                    flex: 1,
                                    textAlign: "center",
                                    fontWeight: "bold",
                                    borderBottom: "none",
                                  }}
                                >
                                  Reading
                                </TableCell>
                                <TableCell
                                  sx={{
                                    flex: 1,
                                    textAlign: "center",
                                    fontWeight: "bold",
                                    borderBottom: "none",
                                  }}
                                >
                                  Writing
                                </TableCell>
                                <TableCell
                                  sx={{
                                    flex: 1,
                                    textAlign: "center",
                                    fontWeight: "bold",
                                    borderBottom: "none",
                                    borderRight: "1px solid #E0E0E0",
                                  }}
                                >
                                  Comprehension
                                </TableCell>
                              </Box>
                            </TableCell>

                            <TableCell
                              colSpan={3}
                              sx={{
                                fontWeight: "bold",
                                color: "#4A4A4A",
                                textAlign: "center",
                                width: "40%",
                                position: "relative",
                              }}
                            >
                              Problem Areas
                              <Box
                                sx={{
                                  position: "absolute",
                                  bottom: -20,
                                  left: 0,
                                  width: "100%",
                                  display: "flex",
                                }}
                              >
                                <TableCell
                                  sx={{
                                    flex: 1,
                                    textAlign: "center",
                                    fontWeight: "bold",
                                    borderBottom: "none",
                                  }}
                                >
                                  Reading
                                </TableCell>
                                <TableCell
                                  sx={{
                                    flex: 1,
                                    textAlign: "center",
                                    fontWeight: "bold",
                                    borderBottom: "none",
                                  }}
                                >
                                  Writing
                                </TableCell>
                                <TableCell
                                  sx={{
                                    flex: 1,
                                    textAlign: "center",
                                    fontWeight: "bold",
                                    borderBottom: "none",
                                  }}
                                >
                                  Comprehension
                                </TableCell>
                              </Box>
                            </TableCell>
                          </TableRow>
                        </TableHead>

                        <TableBody>
                          {reportData?.worksheetData?.[subject]?.map(
                            (worksheet, index) => (
                              <TableRow key={index}>
                                <TableCell
                                  sx={{
                                    fontWeight: "bold",
                                    color: "#4A4A4A",
                                    textAlign: "center",
                                    borderRight: "1px solid #E0E0E0",
                                    whiteSpace: "normal",
                                    wordBreak: "break-word",
                                  }}
                                >
                                  {worksheet.worksheetNumber}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontWeight: "bold",
                                    color: "#4A4A4A",
                                    textAlign: "center",
                                    borderRight: "1px solid #E0E0E0",
                                    whiteSpace: "normal",
                                    wordBreak: "break-word",
                                  }}
                                >
                                  {worksheet.marksObtained} /{" "}
                                  {worksheet.totalMarks}
                                </TableCell>

                                <TableCell
                                  sx={{
                                    fontWeight: "bold",
                                    color: "#4A4A4A",
                                    textAlign: "justify",
                                    borderRight: "1px solid #E0E0E0",
                                    whiteSpace: "normal",
                                    wordBreak: "break-word",
                                    hyphens: "auto",
                                    lineHeight: 1.5,
                                    wordSpacing: "0.1px",
                                    letterSpacing: "0.1px",
                                  }}
                                >
                                  {worksheet.readingStrengths}
                                </TableCell>

                                <TableCell
                                  sx={{
                                    fontWeight: "bold",
                                    color: "#4A4A4A",
                                    textAlign: "justify",
                                    borderRight: "1px solid #E0E0E0",
                                    whiteSpace: "normal",
                                    wordBreak: "break-word",
                                    hyphens: "auto",
                                    lineHeight: 1.5,
                                    wordSpacing: "0.1px",
                                    letterSpacing: "0.1px",
                                  }}
                                >
                                  {worksheet.writingStrengths}
                                </TableCell>

                                <TableCell
                                  sx={{
                                    fontWeight: "bold",
                                    color: "#4A4A4A",
                                    textAlign: "justify",
                                    borderRight: "1px solid #E0E0E0",
                                    whiteSpace: "normal",
                                    wordBreak: "break-word",
                                    hyphens: "auto",
                                    lineHeight: 1.5,
                                    wordSpacing: "0.1px",
                                    letterSpacing: "0.1px",
                                  }}
                                >
                                  {worksheet.comprehStrengths}
                                </TableCell>

                                <TableCell
                                  sx={{
                                    fontWeight: "bold",
                                    color: "#4A4A4A",
                                    textAlign: "justify",
                                    borderRight: "1px solid #E0E0E0",
                                    whiteSpace: "normal",
                                    wordBreak: "break-word",
                                    hyphens: "auto",
                                    lineHeight: 1.5,
                                    wordSpacing: "0.1px",
                                    letterSpacing: "0.1px",
                                  }}
                                >
                                  {worksheet.readingWeaknesses}
                                </TableCell>

                                <TableCell
                                  sx={{
                                    fontWeight: "bold",
                                    color: "#4A4A4A",
                                    textAlign: "justify",
                                    borderRight: "1px solid #E0E0E0",
                                    whiteSpace: "normal",
                                    wordBreak: "break-word",
                                    hyphens: "auto",
                                    lineHeight: 1.5,
                                    wordSpacing: "0.1px",
                                    letterSpacing: "0.1px",
                                  }}
                                >
                                  {worksheet.writingWeaknesses}
                                </TableCell>

                                <TableCell
                                  sx={{
                                    fontWeight: "bold",
                                    color: "#4A4A4A",
                                    textAlign: "justify",
                                    borderRight: "1px solid #E0E0E0",
                                    whiteSpace: "normal",
                                    wordBreak: "break-word",
                                    hyphens: "auto",
                                    lineHeight: 1.5,
                                    wordSpacing: "0.1px",
                                    letterSpacing: "0.1px",
                                  }}
                                >
                                  {worksheet.comprehWeaknesses}
                                </TableCell>
                              </TableRow>
                            )
                          )}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </Box>
                ))}

                <Box
                  sx={{
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    mt: 10,
                    mb: 1,
                  }}
                >
                  <Typography
                    fontSize={22}
                    color="primary"
                    sx={{
                      position: "absolute",
                      left: "50%",
                      transform: "translateX(-50%)",
                      bgcolor: "background.paper",
                      px: 1,
                      fontWeight: "normal",
                    }}
                  >
                    Observations
                  </Typography>
                </Box>

                {Object.entries(reportData?.observations || {}).map(
                  ([subject, sections]) => (
                    <Box key={subject} mt={1}>
                      <Box
                        sx={{
                          position: "relative",
                          display: "flex",
                          alignItems: "center",
                          mt: 2,
                          mb: 1,
                        }}
                      >
                        <Divider
                          sx={{
                            flexGrow: 1,
                            bgcolor: "transparent",
                            border: "none",
                            height: "1px",
                            background:
                              "linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.2) 25%, rgba(128,128,128,0.7) 50%, rgba(0,0,0,0.2) 75%, rgba(0,0,0,0) 100%)",
                          }}
                        />
                        <Typography
                          fontSize={19}
                          variant="inherit"
                          color="primary"
                          letterSpacing={1}
                          fontWeight="bold"
                          sx={{ whiteSpace: "nowrap" }}
                        >
                          ( {subject} )
                        </Typography>
                        <Divider
                          sx={{
                            flexGrow: 1,
                            bgcolor: "transparent",
                            border: "none",
                            height: "1px",
                            background:
                              "linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.2) 25%, rgba(128,128,128,0.7) 50%, rgba(0,0,0,0.2) 75%, rgba(0,0,0,0) 100%)",
                          }}
                        />
                      </Box>

                      <TableContainer
                        elevation={10}
                        sx={{ borderRadius: 3, overflowX: "auto" }}
                      >
                        <Table>
                          <TableHead
                            sx={{
                              backgroundColor: "#F2E7DF",
                              position: "sticky",
                              top: 0,
                              zIndex: 1,
                            }}
                          >
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontWeight: "bold",
                                  color: "#4A4A4A",
                                  textAlign: "center",
                                  borderRight: "1px solid #E0E0E0",
                                  width: "30%",
                                }}
                              >
                                Section
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontWeight: "bold",
                                  color: "#4A4A4A",
                                  textAlign: "center",
                                  borderRight: "1px solid #E0E0E0",
                                  width: "35%",
                                }}
                              >
                                Question
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontWeight: "bold",
                                  color: "#4A4A4A",
                                  textAlign: "center",
                                  width: "35%",
                                }}
                              >
                                Comments
                              </TableCell>
                            </TableRow>
                          </TableHead>

                          <TableBody>
                            {sections.map((section) =>
                              section.responseData.map((response) => (
                                <TableRow key={response.subSecId}>
                                  <TableCell
                                    sx={{
                                      fontWeight: "bold",
                                      color: "#4A4A4A",
                                      textAlign: "center",
                                      borderRight: "1px solid #E0E0E0",
                                      whiteSpace: "normal",
                                      wordBreak: "break-word",
                                      width: "30%",
                                    }}
                                  >
                                    {section.sectionName}
                                  </TableCell>
                                  <TableCell
                                    sx={{
                                      fontWeight: "bold",
                                      color: "#4A4A4A",
                                      textAlign: "center",
                                      borderRight: "1px solid #E0E0E0",
                                      whiteSpace: "normal",
                                      wordBreak: "break-word",
                                      width: "35%",
                                    }}
                                  >
                                    {response.subSecName}
                                  </TableCell>
                                  <TableCell
                                    sx={{
                                      fontWeight: "bold",
                                      color: "#4A4A4A",
                                      textAlign: "center",
                                      whiteSpace: "normal",
                                      wordBreak: "break-word",
                                      width: "35%",
                                    }}
                                  >
                                    {response.response}
                                  </TableCell>
                                </TableRow>
                              ))
                            )}
                          </TableBody>
                        </Table>
                      </TableContainer>
                    </Box>
                  )
                )}

                <Box
                  sx={{
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    mt: 10,
                    mb: 2,
                  }}
                >
                  <Typography
                    fontSize={22}
                    color="primary"
                    sx={{
                      position: "absolute",
                      left: "50%",
                      transform: "translateX(-50%)",
                      bgcolor: "background.paper",
                      px: 1,
                      fontWeight: "normal",
                    }}
                  >
                    Recommendations
                  </Typography>
                </Box>

                <TableContainer
                  elevation={10}
                  sx={{ borderRadius: 3, overflowX: "auto", mt: 1 }}
                >
                  <Table>
                    <TableHead
                      sx={{
                        backgroundColor: "#F2E7DF",
                        position: "sticky",
                        top: 0,
                        zIndex: 1,
                      }}
                    >
                      <TableRow>
                        <TableCell
                          sx={{
                            fontWeight: "bold",
                            color: "#4A4A4A",
                            textAlign: "center",
                            borderRight: "1px solid #E0E0E0",
                            width: "30%",
                          }}
                        >
                          Subject
                        </TableCell>
                        <TableCell
                          sx={{
                            fontWeight: "bold",
                            color: "#4A4A4A",
                            textAlign: "center",
                            width: "70%",
                          }}
                        >
                          Comments
                        </TableCell>
                      </TableRow>
                    </TableHead>

                    <TableBody>
                      {Object.entries(reportData?.recommendations || {}).map(
                        ([subject, comments]) => (
                          <TableRow key={subject}>
                            <TableCell
                              sx={{
                                fontWeight: "bold",
                                color: "#4A4A4A",
                                textAlign: "center",
                                borderRight: "1px solid #E0E0E0",
                                whiteSpace: "normal",
                                wordBreak: "break-word",
                                width: "30%",
                              }}
                            >
                              {subject}
                            </TableCell>
                            <TableCell
                              sx={{
                                fontWeight: "bold",
                                color: "#4A4A4A",
                                textAlign: "center",
                                whiteSpace: "normal",
                                wordBreak: "break-word",
                                width: "70%",
                              }}
                            >
                              {comments}
                            </TableCell>
                          </TableRow>
                        )
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </Container>
          </div>
          <Button
            variant="contained"
            color="primary"
            onClick={handleDownloadPDF}
            sx={{
              position: "sticky",
              bottom: 0,
              zIndex: 1000,
              textTransform: "none",
              fontWeight: "bold",
              borderRadius: 3,
              width: "200px",
              backgroundColor: "primary.main",
              boxShadow: "0 -2px 5px rgba(0,0,0,0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "20px auto 0 auto",
            }}
            startIcon={<DownloadIcon />}
          >
            Download PDF
          </Button>
        </InnerPaper>
      ) : (
        <Dialog
          open={openModalRep}
          onClose={handleCloseModalRep}
          maxWidth="sm"
          fullWidth
          sx={{
            "& .MuiPaper-root": {
              borderRadius: 4,
              padding: 1,
            },
          }}
        >
          <DialogTitle
            sx={{
              textAlign: "center",
              fontWeight: "bold",
              fontSize: "1.5rem",
              color: "text.primary",
            }}
          >
            Assesment Incomplete
          </DialogTitle>
          <DialogContent
            sx={{
              textAlign: "center",
              color: "text.secondary",
            }}
          >
            <Typography variant="body1" sx={{ mb: 3 }}>
              {reportError}
            </Typography>
          </DialogContent>
          <DialogActions
            sx={{
              justifyContent: "center",
              gap: 2,
            }}
          >
            <Button
              onClick={handleCloseModalRep}
              variant="outlined"
              color="primary"
              sx={{
                textTransform: "none",
                fontWeight: "bold",
                borderRadius: 3,
                width: "150px",
              }}
            >
              Cancel
            </Button>
          </DialogActions>
        </Dialog>
      )}
    </div>
  );
};

// ***********************************************************************************************************************************************************
//============================================================== ScoringSheet ================================================================================
// ***********************************************************************************************************************************************************
const ScoringSheet = ({
  childId,
  selectedSubject,
  scoringSheetData,
  openModalSco,
  handleCloseModalSco,
}) => {
  const scoringSheetRef = useRef(null);

  const formatToIST = (utcDateTime) => {
    return new Date(utcDateTime).toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
  };

  const handleDownloadPDF = async () => {
    if (!scoringSheetRef.current) return;

    try {
      // Set some options for better quality
      const options = {
        scale: 2, // Higher scale for better quality
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff",
      };

      const canvas = await html2canvas(scoringSheetRef.current, options);
      const imgData = canvas.toDataURL("image/png");

      // Calculate PDF dimensions based on content aspect ratio
      const imgWidth = 210; // A4 width in mm (210mm)
      const pageHeight = 297; // A4 height in mm (297mm)
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      const pdf = new jsPDF("p", "mm", "a4");

      // Split into pages if content is longer than A4
      let heightLeft = imgHeight;
      let position = 0;
      let pageNumber = 1;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      // Add more pages if content exceeds one page
      while (heightLeft > 0) {
        position = -pageHeight * pageNumber;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
        pageNumber++;
      }

      // Generate filename with student name and subject
      const fileName = `${scoringSheetData.name}_${scoringSheetData.subjectName}_ScoringSheet.pdf`;
      pdf.save(fileName);
    } catch (error) {
      console.error("Error generating PDF:", error);
      // Handle error state
    } finally {
      // Hide loading state if needed
      // setIsLoading(false);
    }
  };

  return (
    <div>
      {scoringSheetData ? (
        <InnerPaper elevation={10}>
          <div ref={scoringSheetRef}>
            <Box sx={{ display: "flex", alignItems: "center", width: "100%" }}>
              <Divider
                sx={{
                  flexGrow: 1,
                  mt: 0,
                  ml: 1,
                  bgcolor: "transparent",
                  border: "none",
                  height: "1px",
                  background:
                    "linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.2) 25%, rgba(128,128,128,0.7) 50%)",
                }}
              />
              <Box sx={{ display: "flex", alignItems: "center", mx: 2 }}>
                <img
                  src={`${process.env.PUBLIC_URL}/images/glad/scoresheet.png`}
                  alt="Icon"
                  style={{ width: "35px", height: "auto", marginRight: "8px" }}
                />
                <Typography
                  variant="h4"
                  sx={{ color: "primary.main", whiteSpace: "nowrap" }}
                >
                  <span
                    style={{
                      letterSpacing: "0.1rem",
                      fontSize: "1.8rem",
                      fontWeight: "bold",
                    }}
                  >
                    Scoring Sheet
                  </span>
                  <span
                    style={{
                      fontStyle: "oblique",
                      fontSize: "1.8rem",
                      fontWeight: "normal",
                    }}
                  >
                    ({selectedSubject ? selectedSubject.label : ""})
                  </span>
                </Typography>
              </Box>
              <Divider
                sx={{
                  flexGrow: 1,
                  mt: 0,
                  mr: 1,
                  bgcolor: "transparent",
                  border: "none",
                  height: "1px",
                  background:
                    "linear-gradient(to left, rgba(0,0,0,0) 0%, rgba(0,0,0,0.2) 25%, rgba(128,128,128,0.7) 50%)",
                }}
              />
            </Box>

            <Container maxWidth="lg">
              <Paper
                elevation={10}
                sx={{ padding: 3, borderRadius: 3, margin: "auto", mt: 0.5 }}
              >
                <Container maxWidth="lg">
                  <Box mb={1} sx={{ display: "flex", alignItems: "center" }}>
                    <Typography
                      fontSize={19}
                      variant="inherit"
                      color="primary"
                      letterSpacing={1}
                      fontStyle="oblique"
                      fontWeight="bold"
                      sx={{ whiteSpace: "nowrap", marginRight: 1 }}
                    >
                      Personal Details
                    </Typography>
                    <Divider
                      sx={{
                        flexGrow: 1,
                        mt: 0,
                        mr: 1,
                        bgcolor: "transparent",
                        border: "none",
                        height: "1px",
                        background:
                          "linear-gradient(to left, rgba(0,0,0,0) 0%, rgba(0,0,0,0.2) 25%, rgba(128,128,128,0.7) 50%)",
                      }}
                    />
                  </Box>

                  <Typography
                    fontStyle={""}
                    letterSpacing={0}
                    fontWeight={"normal"}
                    fontSize={17}
                    variant="h4"
                    sx={{ color: "GrayText", whiteSpace: "nowrap" }}
                  >
                    Name :{" "}
                    <span
                      style={{ fontWeight: "bold", letterSpacing: "0.5px" }}
                    >
                      {scoringSheetData.name}
                    </span>
                  </Typography>
                  <Typography
                    fontStyle={""}
                    letterSpacing={0}
                    fontWeight={"normal"}
                    fontSize={17}
                    variant="h4"
                    sx={{ color: "GrayText", whiteSpace: "nowrap" }}
                  >
                    Age :{" "}
                    <span
                      style={{ fontWeight: "bold", letterSpacing: "0.5px" }}
                    >
                      {scoringSheetData.age}
                    </span>
                  </Typography>
                  <Typography
                    fontStyle={""}
                    letterSpacing={0}
                    fontWeight={"normal"}
                    fontSize={17}
                    variant="h4"
                    sx={{ color: "GrayText", whiteSpace: "nowrap" }}
                  >
                    Class :{" "}
                    <span
                      style={{ fontWeight: "bold", letterSpacing: "0.5px" }}
                    >
                      {scoringSheetData.className}
                    </span>
                  </Typography>
                  <Typography
                    fontStyle={""}
                    letterSpacing={0}
                    fontWeight={"normal"}
                    fontSize={17}
                    variant="h4"
                    sx={{ color: "GrayText", whiteSpace: "nowrap" }}
                  >
                    Subject :{" "}
                    <span
                      style={{ fontWeight: "bold", letterSpacing: "0.5px" }}
                    >
                      {scoringSheetData.subjectName}
                    </span>
                  </Typography>
                  <Typography
                    fontStyle={""}
                    letterSpacing={0}
                    fontWeight={"normal"}
                    fontSize={17}
                    variant="h4"
                    sx={{ color: "GrayText", whiteSpace: "nowrap" }}
                  ></Typography>

                  <Box
                    mb={1}
                    mt={2}
                    sx={{ display: "flex", alignItems: "center" }}
                  >
                    <Typography
                      fontSize={19}
                      variant="inherit"
                      color="primary"
                      letterSpacing={1}
                      fontStyle="oblique"
                      fontWeight="bold"
                      sx={{ whiteSpace: "nowrap", marginRight: 1 }}
                    >
                      Assesment Duration
                    </Typography>
                    <Divider
                      sx={{
                        flexGrow: 1,
                        mt: 0,
                        mr: 1,
                        bgcolor: "transparent",
                        border: "none",
                        height: "1px",
                        background:
                          "linear-gradient(to left, rgba(0,0,0,0) 0%, rgba(0,0,0,0.2) 25%, rgba(128,128,128,0.7) 50%)",
                      }}
                    />
                  </Box>
                  <Typography
                    fontStyle={""}
                    letterSpacing={0}
                    fontWeight={"normal"}
                    fontSize={17}
                    variant="h4"
                    sx={{ color: "GrayText", whiteSpace: "nowrap" }}
                  >
                    Start Date & Time :{" "}
                    <span
                      style={{ fontWeight: "bold", letterSpacing: "0.5px" }}
                    >
                      {formatToIST(scoringSheetData.startDateTime)}
                    </span>
                  </Typography>

                  <Typography
                    fontStyle={""}
                    letterSpacing={0}
                    fontWeight={"normal"}
                    fontSize={17}
                    variant="h4"
                    sx={{ color: "GrayText", whiteSpace: "nowrap" }}
                  >
                    Finish Date & Time :{" "}
                    <span
                      style={{ fontWeight: "bold", letterSpacing: "0.5px" }}
                    >
                      {formatToIST(scoringSheetData.endDateTime)}
                    </span>
                  </Typography>

                  <Box
                    mb={1}
                    mt={2}
                    sx={{ display: "flex", alignItems: "center" }}
                  >
                    <Typography
                      fontSize={19}
                      variant="inherit"
                      color="primary"
                      letterSpacing={1}
                      fontStyle="oblique"
                      fontWeight="bold"
                      sx={{ whiteSpace: "nowrap", marginRight: 1 }}
                    >
                      Marks
                    </Typography>
                    <Divider
                      sx={{
                        flexGrow: 1,
                        mt: 0,
                        mr: 1,
                        bgcolor: "transparent",
                        border: "none",
                        height: "1px",
                        background:
                          "linear-gradient(to left, rgba(0,0,0,0) 0%, rgba(0,0,0,0.2) 25%, rgba(128,128,128,0.7) 50%)",
                      }}
                    />
                  </Box>
                  <Typography
                    fontStyle={""}
                    letterSpacing={0}
                    fontWeight={"normal"}
                    fontSize={17}
                    variant="h4"
                    sx={{ color: "GrayText", whiteSpace: "nowrap" }}
                  >
                    Marks Obtained :{" "}
                    <span
                      style={{ fontWeight: "bold", letterSpacing: "0.5px" }}
                    >
                      {scoringSheetData.marksObtained}
                    </span>
                  </Typography>
                  <Typography
                    fontStyle={""}
                    letterSpacing={0}
                    fontWeight={"normal"}
                    fontSize={17}
                    variant="h4"
                    sx={{ color: "GrayText", whiteSpace: "nowrap" }}
                  >
                    Total Marks :{" "}
                    <span
                      style={{ fontWeight: "bold", letterSpacing: "0.5px" }}
                    >
                      {scoringSheetData.totalMarks}
                    </span>
                  </Typography>
                  <Typography
                    fontStyle={""}
                    letterSpacing={0}
                    fontWeight={"normal"}
                    fontSize={17}
                    variant="h4"
                    sx={{ color: "GrayText", whiteSpace: "nowrap" }}
                  >
                    Percentage :{" "}
                    <span
                      style={{ fontWeight: "bold", letterSpacing: "0.5px" }}
                    >
                      {scoringSheetData.percentage.toFixed(2)}%
                    </span>
                  </Typography>
                </Container>

                <Divider
                  sx={{
                    mb: 1,
                    flexGrow: 1,
                    mt: 2,
                    mr: 1,
                    bgcolor: "transparent",
                    border: "none",
                    height: "1px",
                    background:
                      "linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.2) 25%, rgba(128,128,128,0.7) 50%, rgba(0,0,0,0.2) 75%, rgba(0,0,0,0) 100%)",
                  }}
                />

                <TableContainer
                  elevation={10}
                  sx={{ borderRadius: 3, overflowX: "auto" }}
                >
                  <Table>
                    <TableHead
                      sx={{
                        backgroundColor: "#F2E7DF",
                        position: "sticky",
                        top: 0,
                        zIndex: 1,
                      }}
                    >
                      <TableRow>
                        <TableCell
                          sx={{
                            fontWeight: "bold",
                            color: "#4A4A4A",
                            textAlign: "center",
                            borderRight: "1px solid #E0E0E0",
                          }}
                        >
                          Worksheet Number
                        </TableCell>
                        <TableCell
                          sx={{
                            fontWeight: "bold",
                            color: "#4A4A4A",
                            textAlign: "center",
                            borderRight: "1px solid #E0E0E0",
                          }}
                        >
                          Marks Obtained
                        </TableCell>
                        <TableCell
                          sx={{
                            fontWeight: "bold",
                            color: "#4A4A4A",
                            textAlign: "center",
                            borderRight: "1px solid #E0E0E0",
                          }}
                        >
                          Total Marks
                        </TableCell>
                        <TableCell
                          sx={{
                            fontWeight: "bold",
                            color: "#4A4A4A",
                            textAlign: "center",
                          }}
                        >
                          Items
                        </TableCell>
                      </TableRow>
                    </TableHead>

                    <TableBody>
                      {scoringSheetData?.worksheetDetails?.map(
                        (worksheet, index) => (
                          <TableRow key={index}>
                            <TableCell
                              sx={{
                                fontWeight: "bold",
                                color: "#4A4A4A",
                                textAlign: "center",
                                borderRight: "1px solid #E0E0E0",
                              }}
                            >
                              {worksheet.worksheetNumber}
                            </TableCell>
                            <TableCell
                              sx={{
                                fontWeight: "bold",
                                color: "#4A4A4A",
                                textAlign: "center",
                                borderRight: "1px solid #E0E0E0",
                              }}
                            >
                              {worksheet.marksObtainedInWrksheet}
                            </TableCell>
                            <TableCell
                              sx={{
                                fontWeight: "bold",
                                color: "#4A4A4A",
                                textAlign: "center",
                                borderRight: "1px solid #E0E0E0",
                              }}
                            >
                              {worksheet.totalMarksInWrksheet}
                            </TableCell>
                            <TableCell
                              sx={{ textAlign: "center", padding: "4px" }}
                            >
                              <Table
                                size="small"
                                sx={{
                                  border: "1px solid #E0E0E0",
                                  width: "100%",
                                }}
                              >
                                <TableHead>
                                  <TableRow sx={{ backgroundColor: "#F8F8F8" }}>
                                    <TableCell
                                      sx={{
                                        fontWeight: "bold",
                                        padding: "4px",
                                        textAlign: "center",
                                        fontSize: "12px",
                                        borderRight: "1px solid #E0E0E0",
                                      }}
                                    >
                                      Item
                                    </TableCell>
                                    <TableCell
                                      sx={{
                                        fontWeight: "bold",
                                        padding: "4px",
                                        textAlign: "center",
                                        fontSize: "12px",
                                        borderRight: "1px solid #E0E0E0",
                                      }}
                                    >
                                      Answered
                                    </TableCell>
                                  </TableRow>
                                </TableHead>
                                <TableBody>
                                  {worksheet.items.map((item, itemIndex) => (
                                    <TableRow key={itemIndex}>
                                      <TableCell
                                        sx={{
                                          padding: "4px",
                                          textAlign: "center",
                                          fontSize: "12px",
                                          borderRight: "1px solid #E0E0E0",
                                        }}
                                      >
                                        {item.itemName}
                                      </TableCell>
                                      <TableCell
                                        sx={{
                                          padding: "4px",
                                          textAlign: "center",
                                          fontSize: "12px",
                                          borderRight: "1px solid #E0E0E0",
                                        }}
                                      >
                                        {item.whetherAnswered}
                                      </TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            </TableCell>
                          </TableRow>
                        )
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </Container>
          </div>
          <Button
            variant="contained"
            color="primary"
            onClick={handleDownloadPDF}
            sx={{
              position: "sticky",
              bottom: 0,
              textTransform: "none",
              fontWeight: "bold",
              borderRadius: 3,
              width: "200px",
              backgroundColor: "primary.main",
              boxShadow: "0 -2px 5px rgba(0,0,0,0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "20px auto 0 auto",
            }}
            startIcon={<DownloadIcon />}
          >
            Download PDF
          </Button>
        </InnerPaper>
      ) : (
        <Dialog
          open={openModalSco}
          onClose={handleCloseModalSco}
          maxWidth="sm"
          fullWidth
          sx={{
            "& .MuiPaper-root": {
              borderRadius: 4,
              padding: 1,
            },
          }}
        >
          <DialogTitle
            sx={{
              textAlign: "center",
              fontWeight: "bold",
              fontSize: "1.5rem",
              color: "text.primary",
            }}
          >
            Assesment Incomplete
          </DialogTitle>
          <DialogContent
            sx={{
              textAlign: "center",
              color: "text.secondary",
            }}
          >
            <Typography variant="body1" sx={{ mb: 3 }}>
              {`Please complete all the worksheet assesment of ${selectedSubject.label} subject.`}
            </Typography>
          </DialogContent>
          <DialogActions
            sx={{
              justifyContent: "center",
              gap: 2,
            }}
          >
            <Button
              onClick={handleCloseModalSco}
              variant="outlined"
              color="primary"
              sx={{
                textTransform: "none",
                fontWeight: "bold",
                borderRadius: 3,
                width: "150px",
              }}
            >
              Cancel
            </Button>
          </DialogActions>
        </Dialog>
      )}
    </div>
  );
};

const WorksheetAssesment = ({
  childId,
  subjects,
  selectedSubject,
  selectedClass,
  classOptions,
  handleSubjectChange,
  handleClassChange,
  observationData,
}) => {

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const isTablet = useMediaQuery(theme.breakpoints.down("lg"));

  const getStatusColor = (status) => {
    return status === "Completed" ? "success" : "warning";
  };

  // Mobile Card View
  // const MobileCard = ({ row }) => (
  //     <Card
  //         sx={{
  //             mb: 2,
  //             borderRadius: 3,
  //             boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
  //             border: '1px solid',
  //             borderColor: 'divider',
  //             overflow: 'hidden',
  //             transition: 'all 0.3s ease',
  //             '&:hover': {
  //                 boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
  //                 transform: 'translateY(-2px)'
  //             }
  //         }}
  //     >
  //         <CardContent sx={{ p: 3 }}>
  //             <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
  //                 <Box>
  //                     <Typography variant="h6" sx={{ fontWeight: 600, color: 'text.primary', mb: 0.5 }}>
  //                         {row.worksheetNo}
  //                     </Typography>
  //                     <Typography variant="body2" sx={{ color: 'text.secondary' }}>
  //                         Serial: {row.srlno}
  //                     </Typography>
  //                 </Box>
  //                 <Chip
  //                     label={assessmentStatus[row.worksheetId]?.completed || 'Pending'}
  //                     color={getStatusColor(assessmentStatus[row.worksheetId]?.completed)}
  //                     size="small"
  //                     sx={{ fontWeight: 500 }}
  //                 />
  //             </Box>

  //             <Typography variant="body1" sx={{ mb: 2, fontWeight: 500, color: 'text.primary' }}>
  //                 {row.questionDesc}
  //             </Typography>

  //             <Box sx={{ mb: 2 }}>
  //                 <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
  //                     Items:
  //                 </Typography>
  //                 <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
  //                     {row.items.map((item, index) => (
  //                         <Chip
  //                             key={index}
  //                             label={item.itemName}
  //                             size="small"
  //                             variant="outlined"
  //                             sx={{ fontSize: '0.75rem' }}
  //                         />
  //                     ))}
  //                 </Box>
  //             </Box>

  //             <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
  //                 <Typography variant="body2" sx={{ color: 'text.secondary' }}>
  //                     Score: <strong>{assessmentStatus[row.worksheetId]?.score || `0 / ${row.totalScore}`}</strong>
  //                 </Typography>
  //             </Box>

  //             <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
  //                 {assessmentStatus[row.worksheetId]?.completed === 'Pending' ? (
  //                     <Button
  //                         size="small"
  //                         variant="contained"
  //                         startIcon={<AutoStoriesRoundedIcon />}
  //                         onClick={() => handleOpenModal(row, true)}
  //                         sx={{
  //                             background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  //                             borderRadius: 2,
  //                             textTransform: 'none',
  //                             fontWeight: 500,
  //                             flex: 1,
  //                             minWidth: 120
  //                         }}
  //                     >
  //                         Open
  //                     </Button>
  //                 ) : (
  //                     <>
  //                         <Button
  //                             size="small"
  //                             variant="contained"
  //                             startIcon={<VisibilityIcon />}
  //                             onClick={() => handleOpenModal(row, false)}
  //                             sx={{
  //                                 background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  //                                 borderRadius: 2,
  //                                 textTransform: 'none',
  //                                 fontWeight: 500,
  //                                 flex: 1,
  //                                 minWidth: 80
  //                             }}
  //                         >
  //                             View
  //                         </Button>
  //                         <Button
  //                             size="small"
  //                             variant="outlined"
  //                             startIcon={<EditIcon />}
  //                             onClick={() => handleOpenModal(row, true)}
  //                             sx={{
  //                                 borderRadius: 2,
  //                                 textTransform: 'none',
  //                                 fontWeight: 500,
  //                                 flex: 1,
  //                                 minWidth: 80,
  //                                 borderColor: '#667eea',
  //                                 color: '#667eea',
  //                                 '&:hover': {
  //                                     borderColor: '#764ba2',
  //                                     backgroundColor: alpha('#667eea', 0.04)
  //                                 }
  //                             }}
  //                         >
  //                             Edit
  //                         </Button>
  //                     </>
  //                 )}
  //             </Box>
  //         </CardContent>
  //     </Card>
  // );

  const MobileCard = ({ row }) => (
    <Card
      sx={{
        mb: 2,
        borderRadius: 3,
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
        border: '1px solid',
        borderColor: 'divider',
        overflow: 'hidden',
        transition: 'all 0.3s ease',
        '&:hover': {
          boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
          transform: 'translateY(-2px)',
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        {/* Header with Status */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 600, color: 'text.primary', mb: 0.5 }}>
              {row.worksheetNo}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Serial: {row.srlno}
            </Typography>
          </Box>

          {/* ✅ Status Chip with Safety Checks */}
          {(() => {
            const statusData = assessmentStatus?.[row?.worksheetId];
            const completionStatus = statusData?.completionStatus || statusData?.completed || 'Not Started';
            const { label, icon, sx: chipSx } = getStatusChipProps(completionStatus);

            return (
              <Chip
                label={label}
                icon={icon}
                size="small"
                sx={{ ...chipSx, fontWeight: 600 }}
              />
            );
          })()}
        </Box>

        {/* Question Description */}
        <Typography variant="body1" sx={{ mb: 2, fontWeight: 500, color: 'text.primary' }}>
          {he.decode(row.questionDesc)}
        </Typography>

        {/* Items */}
        <Box sx={{ mb: 2 }}>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
            Items
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
            {row.items.map((item, index) => (
              <Chip
                key={index}
                label={he.decode(item.itemName)}
                size="small"
                variant="outlined"
                sx={{ fontSize: '0.75rem' }}
              />
            ))}
          </Box>
        </Box>

        {/* Score */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Score: <strong>
              {/* ✅ Add safety checks */}
              {assessmentStatus?.[row?.worksheetId]?.score || `0 / ${row?.totalScore || 0}`}
            </strong>
          </Typography>
        </Box>

        {/* Action Buttons */}
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          {(() => {
            const statusData = assessmentStatus?.[row?.worksheetId];
            const completionStatus = statusData?.completionStatus || statusData?.completed || 'Not Started';
            const isPending = completionStatus === 'Not Started' || completionStatus === 'Pending';

            return isPending ? (
              <Button
                size="small"
                variant="contained"
                startIcon={<AutoStoriesRoundedIcon />}
                onClick={() => handleOpenModal(row, true)}
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  borderRadius: 2,
                  textTransform: 'none',
                  fontWeight: 500,
                  flex: 1,
                  minWidth: 120,
                }}
              >
                Open
              </Button>
            ) : (
              <Button
                size="small"
                variant="contained"
                startIcon={<VisibilityIcon />}
                onClick={() => handleOpenModal(row, false)}
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  borderRadius: 2,
                  textTransform: 'none',
                  fontWeight: 500,
                  flex: 1,
                  minWidth: 80,
                }}
              >
                View
              </Button>
            );
          })()}
        </Box>
      </CardContent>
    </Card>
  );

  const ActionChips = ({
    isDisabled,
    onScoresheetClick,
    onObservationsClick,
    onRecommendationsClick,
  }) => {
    return (
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={{ xs: 1.5, md: 1 }}
        sx={{ width: "100%" }}
      >
        <GradientChip
          icon={<DescriptionOutlinedIcon fontSize="small" />}
          label="Scoresheet"
          onClick={onScoresheetClick}
          disabled={isDisabled}
          sx={{ width: { xs: "100%", md: "auto" } }}
        />
        <GradientChip
          icon={<SearchRoundedIcon fontSize="small" />}
          label="Observations"
          onClick={onObservationsClick}
          disabled={isDisabled}
          sx={{ width: { xs: "100%", md: "auto" } }}
        />
        <GradientChip
          icon={<TipsAndUpdatesOutlinedIcon fontSize="small" />}
          label="Recommendations"
          onClick={onRecommendationsClick}
          disabled={isDisabled}
          sx={{ width: { xs: "100%", md: "auto" } }}
        />
      </Stack>
    );
  };

  const [loading, setLoading] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [data, setData] = useState([]);
  const [headers, setHeaders] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searchQuery, setSearchQuery] = useState("");

  const [openModal, setOpenModal] = useState(false);
  const [openModalObs, setOpenModalObs] = useState(false);
  const [openModalRec, setOpenModalRec] = useState(false);
  const [openModalSco, setOpenModalSco] = useState(false);
  const [openModalRep, setOpenModalRep] = useState(false);

  const [row, SetRow] = useState();
  const [assessmentStatus, setAssessmentStatus] = useState({});
  const [isEditMode, setIsEditMode] = useState(false);
  const [reportError, setReportError] = useState("");
  const [value, setValue] = useState(null);
  const [isDisabled, setIsDisabled] = useState(false);
  const [scoringSheetData, setScoringSheetData] = useState(null);
  const [reportData, setReportData] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(false);

  const [actionDialogOpen, setActionDialogOpen] = useState(false);

  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  const options = [
    {
      label: "Generate Report",
      icon: <FileDownloadRoundedIcon />,
      action: "generate",
    },
    { label: "View Report", icon: <VisibilityRoundedIcon />, action: "view" },
  ];

  const containerStyles = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
  };

  // useEffect(() => {
  //   setHeaders(gladMock.headers);
  //   if (selectedSubject && selectedClass) {
  //     fetch(`${API_URL}/api/worksheets/fetch`, {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({
  //         subid: selectedSubject.id,
  //         classNo: selectedClass,
  //       }),
  //     })
  //       .then((res) => res.json())
  //       .then((result) => {
  //         if (result.status === "OK") setData(result.data);
  //       })
  //       .catch((err) => console.error("Error fetching worksheets:", err));
  //   } else {
  //     setData([]);
  //   }
  // }, [selectedClass, selectedSubject]);

  useEffect(() => {
    setHeaders(gladMock.headers);

    const fetchWorksheets = async () => {
      if (!selectedSubject || !selectedClass) {
        setData([]);
        return;
      }

      try {
        const { data: result } = await axiosInstance.post(
          `/api/worksheets/fetch`,
          {
            subid: selectedSubject.id,
            classNo: selectedClass,
          }
        );

        if (result.status === "OK") {
          setData(result.data);
        }
      } catch (err) {
        console.error("Error fetching worksheets:", err);
      }
    };

    fetchWorksheets();
  }, [selectedClass, selectedSubject]);

  // useEffect(() => {
  //   const fetchAssessmentStatuses = async () => {
  //     const statusMap = { ...assessmentStatus };
  //     const promises = data.map((row) => {
  //       if (!statusMap[row.worksheetId]) {
  //         return fetch(`${API_URL}/api/assessments/status`, {
  //           method: "POST",
  //           headers: { "Content-Type": "application/json" },
  //           body: JSON.stringify({ childId, worksheetId: row.worksheetId }),
  //         })
  //           .then((res) => res.json())
  //           .then((result) => {
  //             if (result.status === "OK") {
  //               statusMap[row.worksheetId] = {
  //                 completed: "Completed",
  //                 score: `${result.data.marksObtainedInWrksheet} / ${result.data.totalMarksInWrksheet}`,
  //               };
  //             } else {
  //               statusMap[row.worksheetId] = {
  //                 completed: "Pending",
  //                 score: `_ / ${row.totalScore}`,
  //               };
  //             }
  //           })
  //           .catch(() => {
  //             statusMap[row.worksheetId] = {
  //               completed: "Pending",
  //               score: `_ / ${row.totalScore}`,
  //             };
  //           });
  //       }
  //       return null;
  //     });

  //     await Promise.all(promises);
  //     setAssessmentStatus(statusMap);
  //   };

  //   if (data.length) fetchAssessmentStatuses();
  // }, [data, refreshTrigger]);

  // useEffect(() => {
  //   const fetchAssessmentStatuses = async () => {
  //     const statusMap = { ...assessmentStatus };

  //     const promises = data.map(async (row) => {
  //       if (statusMap[row.worksheetId]) return null;

  //       try {
  //         const { data: result } = await axiosInstance.post(
  //           `/api/assessments/status`,
  //           {
  //             childId,
  //             worksheetId: row.worksheetId,
  //           }
  //         );

  //         if (result.status === "OK") {
  //           statusMap[row.worksheetId] = {
  //             completed: "Completed",
  //             score: `${result.data.marksObtainedInWrksheet} / ${result.data.totalMarksInWrksheet}`,
  //           };
  //         } else {
  //           statusMap[row.worksheetId] = {
  //             completed: "Pending",
  //             score: `_ / ${row.totalScore}`,
  //           };
  //         }
  //       } catch (error) {
  //         statusMap[row.worksheetId] = {
  //           completed: "Pending",
  //           score: `_ / ${row.totalScore}`,
  //         };
  //       }
  //     });

  //     await Promise.all(promises);
  //     setAssessmentStatus(statusMap);
  //   };

  //   if (data.length) fetchAssessmentStatuses();
  // }, [data, refreshTrigger]);

  useEffect(() => {
    const fetchAssessmentStatuses = async () => {
      const statusMap = { ...assessmentStatus };

      const promises = data.map(async (row) => {
        if (statusMap[row.worksheetId]) return null;

        try {
          const { data: result } = await axiosInstance.post(`/api/assessments/status`, {
            childId,
            worksheetId: row.worksheetId,
          });

          if (result.status === 'OK') {
            statusMap[row.worksheetId] = {
              completed: result.data.completionStatus || 'Completed', // ✅ Use completionStatus
              completionStatus: result.data.completionStatus || 'Completed', // ✅ Add this field
              score: `${result.data.marksObtainedInWrksheet || 0} / ${result.data.totalMarksInWrksheet || 0}`,
            };
          } else {
            statusMap[row.worksheetId] = {
              completed: 'Not Started',
              completionStatus: 'Not Started',
              score: `0 / ${row.totalScore || 0}`,
            };
          }
        } catch (error) {
          statusMap[row.worksheetId] = {
            completed: 'Not Started',
            completionStatus: 'Not Started',
            score: `0 / ${row.totalScore || 0}`,
          };
        }
      });

      await Promise.all(promises);
      setAssessmentStatus(statusMap);
    };

    if (data.length > 0) {
      fetchAssessmentStatuses();
    }
  }, [data, refreshTrigger]);

  const handleSearchChange = (e) =>
    setSearchQuery(e.target.value.toLowerCase());
  const handleChangePage = (e, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (e) => {
    setRowsPerPage(parseInt(e.target.value, 10));
    setPage(0);
  };

  const handleChange = (newValue) => setValue(newValue);

  const handleOpenModal = (row, isEdit) => {
    SetRow(row);
    setIsEditMode(isEdit);
    setOpenModal(true);
  };

  const handleOpenModalObs = () =>
    selectedSubject ? setOpenModalObs(true) : setOpenDialog(true);
  const handleOpenModalRec = () => setOpenModalRec(true);

  const handleCloseModal = () => setOpenModal(false);
  const handleCloseDialog = () => setOpenDialog(false);
  const handleCloseModalObs = () => setOpenModalObs(false);
  const handleCloseModalSco = () => setOpenModalSco(false);
  const handleCloseModalRep = () => setOpenModalRep(false);
  const handleCloseModalRec = () => setOpenModalRec(false);

  const handleOpen = (e) => setAnchorEl(e.currentTarget);
  const handleClose = () => setAnchorEl(null);

  // const handleButtonClick = async () => {
  //   if (!selectedSubject) return setOpenDialog(true);
  //   setOpenModalSco(true);

  //   const requestBody = {
  //     childId,
  //     className: selectedClass,
  //     subjectName: selectedSubject.label,
  //     dataLength: data.length,
  //   };

  //   try {
  //     const { data: response } = await axios.post(
  //       `${API_URL}/api/scoresheet/generate`,
  //       requestBody
  //     );
  //     response.status === "OK"
  //       ? setScoringSheetData(response.data)
  //       : setScoringSheetData(null);
  //   } catch {
  //     setScoringSheetData(null);
  //   }
  // };

  const handleButtonClick = async () => {
    if (!selectedSubject) return setOpenDialog(true);
    setOpenModalSco(true);

    const requestBody = {
      childId,
      className: selectedClass,
      subjectName: selectedSubject.label,
      dataLength: data.length,
    };

    try {
      const { data: response } = await axiosInstance.post(
        "/api/scoresheet/generate",
        requestBody
      );

      response.status === "OK"
        ? setScoringSheetData(response.data)
        : setScoringSheetData(null);

    } catch (error) {
      console.error("Scoresheet generation error:", error);
      setScoringSheetData(null);
    }
  };

  // const handleButtonClickReport = async ({ handleClose, action }) => {
  //   if (!selectedSubject) return setOpenDialog(true);
  //   setOpenModalRep(true);

  //   const requestBody = { childId, className: selectedClass };
  //   const apiUrl = `${API_URL}/api/scoresheet/report/${action}`;

  //   try {
  //     const { data: response } = await axios.post(apiUrl, requestBody);
  //     if (response.status === "OK") {
  //       setReportData(response.data);
  //       setReportError("");
  //     } else {
  //       setReportData(null);
  //     }
  //   } catch (err) {
  //     if (err.response?.data?.status === "NOT_FOUND") {
  //       setReportError(err.response.data.message);
  //     }
  //     setReportData(null);
  //   }
  //   handleClose();
  // };

  const handleButtonClickReport = async ({ handleClose, action }) => {
    if (!selectedSubject) return setOpenDialog(true);
    setOpenModalRep(true);

    const requestBody = { childId, className: selectedClass };

    try {
      const { data: response } = await axiosInstance.post(
        `/api/scoresheet/report/${action}`,
        requestBody
      );

      if (response.status === "OK") {
        setReportData(response.data);
        setReportError("");
      } else {
        setReportData(null);
      }
    } catch (err) {
      if (err.response?.data?.status === "NOT_FOUND") {
        setReportError(err.response.data.message);
      }
      setReportData(null);
    }

    handleClose();
  };

  const filteredData = data.filter((row) =>
    Object.entries(row).some(([key, value]) => {
      if (Array.isArray(value) && key === "items") {
        return value.some((item) =>
          item.itemName.toLowerCase().includes(searchQuery)
        );
      }
      return String(value).toLowerCase().includes(searchQuery);
    })
  );

  if (loading) {
    return (
      <Box sx={containerStyles}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      {/* header with icons, search, dropdowns, and actions */}
      <Box paddingX={{ xs: 1, sm: 2, md: 1 }} paddingY={{ xs: 1, sm: 0 }}>
        {/* Mobile and Tablet Layout */}
        <Box sx={{ display: { xs: "block", md: "none" } }}>
          {/* First Row: Pen Icon + Search + Action Button */}
          <Grid
            container
            spacing={{ xs: 1, sm: 1.5 }}
            alignItems="center"
            sx={{ mb: { xs: 1, sm: 1.5 } }}
          >
            {/* Pen Icon */}
            <Grid size={{ xs: 1.5, sm: 1.5 }}>
              <img
                src={`${process.env.PUBLIC_URL}/images/glad/pen.png`}
                alt="Icon"
                style={{
                  width: "30px",
                  height: "auto",
                  // maxWidth: '100%'
                }}
              />
            </Grid>

            {/* Search Bar */}
            <Grid size={{ xs: 9, sm: 9 }}>
              <OutlinedInput
                size="small"
                placeholder="S.No / Worksheet No / Question / Item"
                value={searchQuery}
                onChange={handleSearchChange}
                endAdornment={
                  <InputAdornment position="end">
                    <Box display="flex" alignItems="center">
                      <Divider orientation="vertical" flexItem sx={{ mx: 1 }} />
                      <SearchIcon sx={{ color: "#64748B" }} />
                    </Box>
                  </InputAdornment>
                }
                sx={{
                  width: "100%",
                  borderRadius: "12px",
                  paddingRight: 1.2,
                  backgroundColor: "#F9FAFB",
                  "&:hover .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#CBD5E1",
                  },
                  fontSize: { xs: 13, sm: 14 },
                  "& .MuiOutlinedInput-input": {
                    padding: { xs: "8px 12px", sm: "10px 14px" },
                  },
                  "& .MuiOutlinedInput-input::placeholder": {
                    fontSize: { xs: "12px", sm: "14px" },
                    opacity: 0.7,
                  },
                }}
              />
            </Grid>

            {/* Action Button */}
            <Grid
              size={{ xs: 1.5, sm: 1.5 }}
              display="flex"
              justifyContent="center"
            >
              <Tooltip title="Report Actions" placement="top" arrow>
                <IconButton
                  onClick={handleOpen}
                  sx={{
                    width: { xs: 30, sm: 40 },
                    height: { xs: 30, sm: 40 },
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #f06d24, #d43a82)",
                    color: "#fff",
                    transition: "all 0.3s ease",
                    backdropFilter: "blur(4px)",
                    "&:hover": {
                      background: "linear-gradient(135deg, #e55b1d, #c13576)",
                      transform: "scale(1.05)",
                    },
                  }}
                >
                  <MoreHorizIcon sx={{ fontSize: { xs: 18, sm: 20 } }} />
                </IconButton>
              </Tooltip>
            </Grid>
          </Grid>

          {/* Second Row: Class and Subject Dropdowns */}
          <Grid container spacing={{ xs: 1, sm: 1.5 }}>
            <Grid size={{ xs: 6, sm: 6 }}>
              <Autocomplete
                size="small"
                disablePortal
                value={selectedClass}
                options={classOptions}
                onChange={handleClassChange}
                sx={{
                  width: "100%",
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",
                    backgroundColor: "#F9FAFB",
                    fontSize: { xs: 13, sm: 14 },
                    "& .MuiOutlinedInput-input": {
                      padding: { xs: "6px 8px", sm: "8px 12px" },
                    },
                    "&:hover fieldset": {
                      borderColor: "#CBD5E1",
                    },
                  },
                  "& .MuiInputLabel-root": {
                    fontSize: { xs: "13px", sm: "14px" },
                    transform: {
                      xs: "translate(12px, 6px) scale(1)",
                      sm: "translate(14px, 9px) scale(1)",
                    },
                    "&.MuiInputLabel-shrink": {
                      transform: {
                        xs: "translate(12px, -9px) scale(0.75)",
                        sm: "translate(14px, -9px) scale(0.75)",
                      },
                    },
                  },
                }}
                renderInput={(params) => (
                  <TextField {...params} label="Class" variant="outlined" />
                )}
              />
            </Grid>

            <Grid size={{ xs: 6, sm: 6 }}>
              <Autocomplete
                size="small"
                disablePortal
                value={selectedSubject}
                options={subjects}
                onChange={handleSubjectChange}
                sx={{
                  width: "100%",
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",
                    backgroundColor: "#F9FAFB",
                    fontSize: { xs: 13, sm: 14 },
                    "& .MuiOutlinedInput-input": {
                      padding: { xs: "6px 8px", sm: "8px 12px" },
                    },
                    "&:hover fieldset": {
                      borderColor: "#CBD5E1",
                    },
                  },
                  "& .MuiInputLabel-root": {
                    fontSize: { xs: "12px", sm: "14px" },
                    transform: {
                      xs: "translate(12px, 6px) scale(1)",
                      sm: "translate(14px, 9px) scale(1)",
                    },
                    "&.MuiInputLabel-shrink": {
                      transform: {
                        xs: "translate(12px, -9px) scale(0.75)",
                        sm: "translate(14px, -9px) scale(0.75)",
                      },
                    },
                  },
                }}
                renderInput={(params) => (
                  <TextField {...params} label="Subject" variant="outlined" />
                )}
              />
            </Grid>
          </Grid>
        </Box>

        {/* Desktop Layout */}
        <Box sx={{ display: { xs: "none", md: "block" } }}>
          <Grid container spacing={1} alignItems="center">
            {/* Pen Icon */}
            <Grid size={{ md: 0.5 }}>
              <img
                src={`${process.env.PUBLIC_URL}/images/glad/pen.png`}
                alt="Icon"
                style={{
                  width: "40px",
                  height: "auto",
                  maxWidth: "100%",
                }}
              />
            </Grid>

            {/* Search */}
            <Grid size={{ md: 6 }}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "flex-start",
                  width: "100%",
                }}
              >
                <OutlinedInput
                  size="small"
                  placeholder="S.No / Worksheet No / Question / Item"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  endAdornment={
                    <InputAdornment position="end">
                      <Box display="flex" alignItems="center">
                        <Divider
                          orientation="vertical"
                          flexItem
                          sx={{ mx: 1 }}
                        />
                        <SearchIcon sx={{ color: "#64748B" }} />
                      </Box>
                    </InputAdornment>
                  }
                  sx={{
                    width: "100%",
                    // maxWidth: '800px',
                    borderRadius: "12px",
                    paddingRight: 1.2,
                    backgroundColor: "#F9FAFB",
                    "&:hover .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#CBD5E1",
                    },
                    fontSize: 14,
                  }}
                />
              </Box>
            </Grid>

            {/* Class Dropdown */}
            <Grid size={{ md: 2.5 }}>
              <Autocomplete
                size="small"
                disablePortal
                value={selectedClass}
                options={classOptions}
                onChange={handleClassChange}
                sx={{
                  width: "100%",
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",
                    backgroundColor: "#F9FAFB",
                    fontSize: 14,
                    "&:hover fieldset": {
                      borderColor: "#CBD5E1",
                    },
                  },
                }}
                renderInput={(params) => (
                  <TextField {...params} label="Class" variant="outlined" />
                )}
              />
            </Grid>

            {/* Subject Dropdown */}
            <Grid size={{ md: 2.5 }}>
              <Autocomplete
                size="small"
                disablePortal
                value={selectedSubject}
                options={subjects}
                onChange={handleSubjectChange}
                sx={{
                  width: "100%",
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",
                    backgroundColor: "#F9FAFB",
                    fontSize: 14,
                    "&:hover fieldset": {
                      borderColor: "#CBD5E1",
                    },
                  },
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Select Subject"
                    variant="outlined"
                  />
                )}
              />
            </Grid>
            <Grid size={{ md: 0.5 }}>
              <IconButton
                onClick={() => setActionDialogOpen(true)}
                sx={{
                  width: { xs: 40, sm: 44 },
                  height: { xs: 40, sm: 44 },
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #f06d24, #d43a82)",
                  color: "#fff",
                  transition: "all 0.3s ease",
                  backdropFilter: "blur(4px)",
                  "&:hover": {
                    background: "linear-gradient(135deg, #e55b1d, #c13576)",
                    transform: "scale(1.05)",
                  },
                }}
              >
                <MoreHorizIcon sx={{ fontSize: { xs: 20, sm: 24 } }} />
              </IconButton>
            </Grid>
          </Grid>
        </Box>
      </Box>

      {/* typo header */}
      <Box mt={1} sx={{ display: "flex", alignItems: "center", width: "100%" }}>
        <Box
          sx={{ display: "flex", alignItems: "center", gap: 1.5, flexGrow: 1 }}
        >
          <Divider
            sx={{
              flexGrow: 1,
              borderBottomWidth: 1,
              borderColor: "#E2E8F0",
              opacity: 1,
            }}
          />
          <Typography
            variant="subtitle2"
            sx={{
              fontWeight: 600,
              fontSize: 15,
              textTransform: "uppercase",
              letterSpacing: 1,
              color: "#64748B",
              whiteSpace: "nowrap",
            }}
          >
            {`${selectedSubject.label} Worksheet`}
          </Typography>
          <Divider
            sx={{
              flexGrow: 1,
              borderBottomWidth: 1,
              borderColor: "#E2E8F0",
              opacity: 1,
            }}
          />
        </Box>
      </Box>

      {/* table & mmobile card */}
      <Box sx={{ width: "100%", p: { xs: 1, sm: 2, md: 3 } }}>
        {isMobile ? (
          <>
            <Box>
              {filteredData
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((row) => (
                  <MobileCard key={row.id} row={row} />
                ))}
              {filteredData.length === 0 && (
                <Card sx={{ p: 4, textAlign: "center", borderRadius: 3 }}>
                  <Typography variant="body1" sx={{ color: "text.secondary" }}>
                    No results found.
                  </Typography>
                </Card>
              )}
            </Box>
          </>
        ) : (
          <>
            {/* table */}
            <TableContainer sx={{ overflowX: "auto", mt: 1 }}>
              <Table>
                <TableHead sx={{ backgroundColor: "#f8fafc" }}>
                  <TableRow>
                    {headers.map((header, index) => (
                      <TableCell
                        align="center"
                        sx={{
                          fontWeight: 600,
                          color: "#64748b",
                          fontSize: "13px",
                          py: 2,
                          pl: 3,
                          width: "60px",
                          borderRight: "1px solid #e2e8f0",
                        }}
                        key={index}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                          }}
                        >
                          {header.title}
                        </Box>
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>

                <TableBody>
                  {filteredData
                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                    .map((row, rowIndex) => (
                      <TableRow
                        key={row.id}
                        sx={{
                          "&:nth-of-type(odd)": {
                            backgroundColor: alpha("#667eea", 0.02),
                          },
                          "&:hover": {
                            backgroundColor: alpha("#667eea", 0.08),
                          },
                          transition: "all 0.2s ease",
                        }}
                      >
                        <TableCell
                          align="center"
                          sx={{ fontWeight: 600, py: 2 }}
                        >
                          <Chip
                            label={row.srlno}
                            size="small"
                            sx={{
                              background:
                                "linear-gradient(135deg, #f06d24, #d43a82)",
                              color: "white",
                              fontWeight: 600,
                              borderRadius: "12px",
                              px: 1.5,
                              py: 0.5,
                              fontSize: "0.75rem",
                              boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
                              textTransform: "uppercase",
                              letterSpacing: "0.5px",
                            }}
                          />
                        </TableCell>

                        <TableCell
                          align="center"
                          sx={{ fontWeight: 600, py: 2 }}
                        >
                          <Typography
                            variant="body2"
                            sx={{
                              fontWeight: 600,
                              color: "text.primary",
                              fontSize: "0.875rem",
                              letterSpacing: "0.3px",
                              lineHeight: 1.4,
                              textTransform: "uppercase",
                              transition: "color 0.2s ease",
                              "&:hover": {
                                color: "#1e293b",
                              },
                            }}
                          >
                            {row.worksheetNo}
                          </Typography>
                        </TableCell>

                        <TableCell
                          sx={{ py: 2, maxWidth: isTablet ? 200 : 300 }}
                        >
                          <Typography
                            variant="body2"
                            sx={{
                              fontWeight: 500,
                              color: "#334155",
                              fontSize: "0.875rem",
                              lineHeight: 1.5,
                              letterSpacing: "0.2px",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              display: "-webkit-box",
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: "vertical",
                              transition: "color 0.2s ease",
                              "&:hover": {
                                color: "#1e293b",
                                fontWeight: 500,
                              },
                            }}
                          >
                            {he.decode(row.questionDesc)}
                          </Typography>
                        </TableCell>

                        <TableCell
                          sx={{ py: 2, maxWidth: isTablet ? 150 : 200 }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              flexWrap: "wrap",
                              gap: 0.5,
                              alignItems: "center",
                            }}
                          >
                            {row.items
                              .slice(0, isTablet ? 2 : 3)
                              .map((item, index) => (
                                <Chip
                                  key={index}
                                  label={he.decode(item.itemName)}
                                  size="small"
                                  variant="outlined"
                                  sx={{
                                    fontSize: "0.7rem",
                                    height: 24,
                                    px: 1.2,
                                    borderRadius: "12px",
                                    color: "#1e293b",
                                    borderColor: "#cbd5e1",
                                    backgroundColor: "#f8fafc",
                                    transition: "all 0.2s ease",
                                    "&:hover": {
                                      backgroundColor: "#e2e8f0",
                                      borderColor: "#94a3b8",
                                    },
                                  }}
                                />
                              ))}

                            {row.items.length > (isTablet ? 2 : 3) && (
                              <Tooltip
                                title={row.items
                                  .slice(isTablet ? 2 : 3)
                                  .map((item) => item.itemName)
                                  .join(", ")}
                              >
                                <Chip
                                  label={`+${row.items.length - (isTablet ? 2 : 3)
                                    }`}
                                  size="small"
                                  sx={{
                                    fontSize: "0.7rem",
                                    height: 24,
                                    px: 1.2,
                                    borderRadius: "12px",
                                    backgroundColor: "#e2e8f0",
                                    color: "#1e293b",
                                    fontWeight: 600,
                                    boxShadow:
                                      "inset 0 1px 1px rgba(0, 0, 0, 0.04)",
                                    "&:hover": {
                                      backgroundColor: "#cbd5e1",
                                    },
                                  }}
                                />
                              </Tooltip>
                            )}
                          </Box>
                        </TableCell>

                        {/* <TableCell align="center" sx={{ py: 2 }}>

                          {(() => {
                            const {
                              label,
                              icon,
                              sx: chipSx,
                            } = getStatusChipProps(
                              assessmentStatus[row.worksheetId]?.completed
                            );

                            return (
                              <Chip
                                label={label}
                                icon={icon}
                                sx={{
                                  ...chipSx,
                                  fontWeight: 600,
                                  minWidth: 100,
                                  px: 1.5,
                                  height: 28,
                                  fontSize: "0.75rem",
                                  borderRadius: "999px",
                                  textTransform: "capitalize",
                                  boxShadow: "inset 0 1px 2px rgba(0,0,0,0.05)",
                                  "& .MuiChip-icon": {
                                    marginLeft: 0,
                                    marginRight: 0.5,
                                  },
                                }}
                              />
                            );
                          })()}
                        </TableCell> */}

                        <TableCell align="center" sx={{ py: 2 }}>
                          {(() => {
                            // ✅ Add safety checks
                            const statusData = assessmentStatus?.[row.worksheetId];
                            const completionStatus = statusData?.completionStatus || statusData?.completed || 'Not Started';

                            const { label, icon, sx: chipSx } = getStatusChipProps(completionStatus);

                            return (
                              <Chip
                                label={label}
                                icon={icon}
                                sx={{
                                  ...chipSx,
                                  fontWeight: 600,
                                  minWidth: 100,
                                  px: 1.5,
                                  height: 28,
                                  fontSize: '0.75rem',
                                  borderRadius: '999px',
                                  textTransform: 'capitalize',
                                  boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.05)',
                                  '& .MuiChip-icon': {
                                    marginLeft: 0,
                                    marginRight: 0.5,
                                  },
                                }}
                              />
                            );
                          })()}
                        </TableCell>

                        {/* <TableCell align="center" sx={{ py: 2 }}>
                          {(() => {
                            const worksheetId = row?.worksheetId;
                            const scoreData = assessmentStatus?.[worksheetId];
                            const scoreString = scoreData?.score || "0 / 1";

                            const isPending =
                              scoreData?.completed === "Pending";

                            if (isPending) {
                              return (
                                <Box
                                  sx={{
                                    minWidth: 100,
                                    py: 0.5,
                                    px: 1.5,
                                    borderRadius: "999px",
                                    backgroundColor: "#f1f5f9",
                                    display: "inline-block",
                                    fontWeight: 600,
                                    fontSize: "0.75rem",
                                    color: "#64748b",
                                    fontFamily: "inherit",
                                  }}
                                >
                                  Not Assessed
                                </Box>
                              );
                            }

                            const [rawScoreStr, rawTotalStr] = scoreString
                              .split("/")
                              .map((s) => s.trim());
                            const score = parseInt(rawScoreStr, 10) || 0;
                            const total = parseInt(rawTotalStr, 10) || 1;
                            const percent = Math.round((score / total) * 100);

                            const getColor = () => {
                              if (percent > 75) return "#22c55e";
                              if (percent > 40) return "#f59e0b";
                              return "#ef4444";
                            };

                            return (
                              <Box sx={{ minWidth: 100 }}>
                                <LinearProgress
                                  variant="determinate"
                                  value={percent}
                                  sx={{
                                    height: 8,
                                    borderRadius: 999,
                                    backgroundColor: "#e2e8f0",
                                    "& .MuiLinearProgress-bar": {
                                      backgroundColor: getColor(),
                                      borderRadius: 999,
                                    },
                                  }}
                                />
                                <Typography
                                  variant="caption"
                                  sx={{
                                    mt: 0.5,
                                    fontWeight: 600,
                                    fontSize: "0.75rem",
                                    color: getColor(),
                                    display: "block",
                                  }}
                                >
                                  {`${score} / ${total}`}
                                </Typography>
                              </Box>
                            );
                          })()}
                        </TableCell> */}

                        <TableCell align="center" sx={{ py: 2 }}>
                          {(() => {
                            // ✅ Add safety checks
                            const worksheetId = row?.worksheetId;
                            const statusData = assessmentStatus?.[worksheetId];
                            const scoreString = statusData?.score || `0 / ${row.totalScore || 0}`;
                            const completionStatus = statusData?.completionStatus || statusData?.completed || 'Not Started';

                            const isPending = completionStatus === 'Not Started' || completionStatus === 'Pending';

                            if (isPending) {
                              return (
                                <Box
                                  sx={{
                                    minWidth: 100,
                                    py: 0.5,
                                    px: 1.5,
                                    borderRadius: '999px',
                                    backgroundColor: '#f1f5f9',
                                    display: 'inline-block',
                                    fontWeight: 600,
                                    fontSize: '0.75rem',
                                    color: '#64748b',
                                    fontFamily: 'inherit',
                                  }}
                                >
                                  Not Assessed
                                </Box>
                              );
                            }

                            const [rawScoreStr, rawTotalStr] = scoreString
                              .split('/')
                              .map((s) => s.trim());

                            const score = parseInt(rawScoreStr, 10) || 0;
                            const total = parseInt(rawTotalStr, 10) || 1;
                            const percent = Math.round((score / total) * 100);

                            const getColor = () => {
                              if (percent >= 75) return '#22c55e';
                              if (percent >= 40) return '#f59e0b';
                              return '#ef4444';
                            };

                            return (
                              <Box sx={{ minWidth: 100 }}>
                                <LinearProgress
                                  variant="determinate"
                                  value={percent}
                                  sx={{
                                    height: 8,
                                    borderRadius: '999px',
                                    backgroundColor: '#e2e8f0',
                                    '& .MuiLinearProgress-bar': {
                                      backgroundColor: getColor(),
                                      borderRadius: '999px',
                                    },
                                  }}
                                />
                                <Typography
                                  variant="caption"
                                  sx={{
                                    mt: 0.5,
                                    fontWeight: 600,
                                    fontSize: '0.75rem',
                                    color: getColor(),
                                    display: 'block',
                                  }}
                                >
                                  {score} / {total}
                                </Typography>
                              </Box>
                            );
                          })()}
                        </TableCell>

                        <TableCell align="center" sx={{ py: 2 }}>
                          <Stack
                            direction="row"
                            spacing={1}
                            justifyContent="center"
                          >
                            {assessmentStatus?.[row?.worksheetId]?.completed ===
                              "Pending" ? (
                              <Button
                                size="small"
                                variant="contained"
                                startIcon={
                                  <AutoStoriesRoundedIcon
                                    sx={{ fontSize: 16 }}
                                  />
                                }
                                onClick={() => handleOpenModal(row, true)}
                                sx={{
                                  background:
                                    "linear-gradient(135deg, #f06d24, #d43a82)",
                                  color: "#fff",
                                  borderRadius: "999px",
                                  textTransform: "none",
                                  fontWeight: 500,
                                  fontSize: "0.75rem",
                                  px: 2,
                                  py: 0.5,
                                  minHeight: 30,
                                  boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                                  "&:hover": {
                                    background:
                                      "linear-gradient(135deg, #e55b0d, #b82d68)",
                                  },
                                }}
                              >
                                Open
                              </Button>
                            ) : (
                              <>
                                <Button
                                  size="small"
                                  variant="contained"
                                  startIcon={
                                    <VisibilityIcon sx={{ fontSize: 16 }} />
                                  }
                                  onClick={() => handleOpenModal(row, false)}
                                  sx={{
                                    background:
                                      "linear-gradient(135deg, #f06d24, #d43a82)",
                                    color: "#fff",
                                    borderRadius: "999px",
                                    textTransform: "none",
                                    fontWeight: 500,
                                    fontSize: "0.75rem",
                                    px: 2,
                                    py: 0.5,
                                    minHeight: 30,
                                    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                                    "&:hover": {
                                      background:
                                        "linear-gradient(135deg, #e55b0d, #b82d68)",
                                    },
                                  }}
                                >
                                  {isTablet ? "" : "View"}
                                </Button>

                                <Button
                                  size="small"
                                  variant="outlined"
                                  startIcon={<EditIcon sx={{ fontSize: 16 }} />}
                                  onClick={() => handleOpenModal(row, true)}
                                  sx={{
                                    borderRadius: "999px",
                                    textTransform: "none",
                                    fontWeight: 500,
                                    fontSize: "0.75rem",
                                    px: 2,
                                    py: 0.5,
                                    minHeight: 30,
                                    border: "1px solid #d43a82",
                                    color: "#d43a82",
                                    "&:hover": {
                                      borderColor: "#f06d24",
                                      backgroundColor: alpha("#f06d24", 0.05),
                                    },
                                  }}
                                >
                                  {isTablet ? "" : "Edit"}
                                </Button>
                              </>
                            )}
                          </Stack>
                        </TableCell>
                      </TableRow>
                    ))}

                  {filteredData.length === 0 && (
                    <TableRow>
                      <TableCell
                        colSpan={7}
                        sx={{ textAlign: "center", py: 8 }}
                      >
                        <Typography
                          variant="h6"
                          sx={{ color: "text.secondary", mb: 1 }}
                        >
                          No results found
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{ color: "text.secondary" }}
                        >
                          Try adjusting your search criteria
                        </Typography>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </>
        )}
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "stretch", md: "center" },
          justifyContent: "space-between",
          // mt: 4,
          gap: 2,
        }}
      >
        <Box
          sx={{
            order: { xs: 1, md: 2 },
            width: { xs: "100%", md: "auto" },
          }}
        >
          <Paper
            elevation={0}
            sx={{
              borderRadius: 3,
              border: "1px solid",
              borderColor: "divider",
              overflow: "hidden",
            }}
          >
            <TablePagination
              rowsPerPageOptions={[5, 10, 15]}
              component="div"
              count={filteredData.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              showFirstButton
              showLastButton
              sx={{
                "& .MuiTablePagination-toolbar": {
                  px: 2,
                  minHeight: { xs: "48px", md: "52px" },
                },
                "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows":
                {
                  fontWeight: 500,
                  color: "text.secondary",
                  fontSize: { xs: "0.875rem", md: "1rem" },
                },
                "& .MuiTablePagination-select": {
                  fontSize: { xs: "0.875rem", md: "1rem" },
                },
              }}
            />
          </Paper>
        </Box>

        <Box
          sx={{
            order: { xs: 2, md: 1 },
            width: { xs: "100%", md: "auto" },
          }}
        >
          <ActionChips
            isDisabled={false}
            onScoresheetClick={handleButtonClick}
            onObservationsClick={handleOpenModalObs}
            onRecommendationsClick={handleOpenModalRec}
          />
        </Box>
      </Box>

      {/* WorksheetModalContent */}
      {/* <Modal
                open={openModal}
                onClose={handleCloseModal}
                closeAfterTransition
                BackdropComponent={Backdrop}
                BackdropProps={{
                    timeout: 500,
                }}
            >
                <Fade in={openModal}>
                    <Box
                        sx={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            width: '100%',
                            maxWidth: '80%',
                        }}
                    >
                        <WorksheetModalContent
                            childId={childId}
                            row={row}
                            handleCloseModal={handleCloseModal}
                            onClose={handleCloseModal}
                            setRefreshTrigger={setRefreshTrigger}
                            setAssessmentStatus={setAssessmentStatus}
                            isEditMode={isEditMode}
                            selectedSubject={selectedSubject}
                            selectedClass={selectedClass}
                            dataLength={data.length}
                        />
                    </Box>
                </Fade>
            </Modal> */}

      <Dialog
        open={openModal}
        onClose={handleCloseModal}
        TransitionComponent={Zoom}
        scroll="body"
        maxWidth="xl"
        fullWidth
        PaperProps={{
          sx: {
            // borderRadius: 3,
            // p: { xs: 2, sm: 3 },
            // mx: { xs: 2, sm: 'auto' },
            // boxShadow: '0 12px 40px rgba(0,0,0,0.1)',
            // border: '1px solid rgba(0,0,0,0.05)',
            // bgcolor: 'rgba(255,255,255,0.97)',
            // backdropFilter: 'blur(8px)',
            maxHeight: "90vh",
            overflowY: "auto",
          },
        }}
      >
        {/* Dialog Header */}
        {/* <DialogTitle
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        pb: 0,
                        fontWeight: 700,
                        fontSize: '1.1rem',
                        color: '#334155',
                    }}
                >
                    Worksheet
                </DialogTitle> */}

        {/* <Divider sx={{ mb: 2 }} /> */}

        {/* Dialog Content */}
        <DialogContent sx={{ p: 0 }}>
          <WorksheetModalContent
            childId={childId}
            row={row}
            handleCloseModal={handleCloseModal}
            onClose={handleCloseModal}
            setRefreshTrigger={setRefreshTrigger}
            setAssessmentStatus={setAssessmentStatus}
            isEditMode={isEditMode}
            selectedSubject={selectedSubject}
            selectedClass={selectedClass}
            dataLength={data.length}
          />
        </DialogContent>
      </Dialog>

      {/* SubjectObservation */}
      {/* <Modal
                open={openModalObs}
                onClose={handleCloseModalObs}
                closeAfterTransition
                BackdropComponent={Backdrop}
                BackdropProps={{
                    timeout: 500,
                }}
            >
                <Fade in={openModalObs}>
                    <Box
                        sx={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            width: '100%',
                            maxWidth: '80%',
                        }}
                    >
                        <SubjectObservation
                            childId={childId}
                            observationData={observationData}
                            selectedSubject={selectedSubject}
                            selectedClass={selectedClass}
                            handleSubjectChange={handleSubjectChange}
                            subjects={subjects}
                            handleCloseModalObs={handleCloseModalObs}
                        />
                    </Box>
                </Fade>
            </Modal> */}

      <Dialog
        open={openModalObs}
        onClose={handleCloseModalObs}
        TransitionComponent={Zoom}
        scroll="body"
        maxWidth="xl"
        fullWidth
        PaperProps={{
          sx: {
            // borderRadius: 3,
            p: { xs: 2, sm: 3 },
            // mx: { xs: 2, sm: 'auto' },
            // boxShadow: '0 12px 40px rgba(0,0,0,0.1)',
            // border: '1px solid rgba(0,0,0,0.05)',
            // bgcolor: 'rgba(255,255,255,0.97)',
            // backdropFilter: 'blur(8px)',
            maxHeight: "90vh",
            overflowY: "auto",
          },
        }}
      >
        {/* Dialog Header */}
        {/* <DialogTitle
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        pb: 0,
                        fontWeight: 700,
                        fontSize: '1.1rem',
                        color: '#334155',
                    }}
                >
                    Worksheet
                </DialogTitle> */}

        {/* <Divider sx={{ mb: 2 }} /> */}

        {/* Dialog Content */}
        <DialogContent sx={{ p: 0 }}>
          <SubjectObservation
            childId={childId}
            observationData={observationData}
            selectedSubject={selectedSubject}
            selectedClass={selectedClass}
            handleSubjectChange={handleSubjectChange}
            subjects={subjects}
            handleCloseModalObs={handleCloseModalObs}
          />
        </DialogContent>
      </Dialog>

      {/* ScoringSheet */}
      <Modal
        open={openModalSco}
        onClose={handleCloseModalSco}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
        }}
      >
        <Fade in={openModalSco}>
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "100%",
              maxWidth: "80%",
            }}
          >
            <ScoringSheet
              childId={childId}
              selectedSubject={selectedSubject}
              scoringSheetData={scoringSheetData}
              openModalSco={openModalSco}
              handleCloseModalSco={handleCloseModalSco}
            />
          </Box>
        </Fade>
      </Modal>

      {/* Report */}
      <Modal
        open={openModalRep}
        onClose={handleCloseModalRep}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
        }}
      >
        <Fade in={openModalRep}>
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "100%",
              maxWidth: "80%",
            }}
          >
            <Report
              reportError={reportError}
              childId={childId}
              selectedSubject={selectedSubject}
              reportData={reportData}
              openModalRep={openModalRep}
              handleCloseModalRep={handleCloseModalRep}
            />
          </Box>
        </Fade>
      </Modal>

      {/* Recommendations */}
      {/* <Modal
                open={openModalRec}
                onClose={handleCloseModalRec}
                closeAfterTransition
                BackdropComponent={Backdrop}
                BackdropProps={{
                    timeout: 500,
                }}
            >
                <Fade in={openModalRec}>
                    <Box
                        sx={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            width: '100%',
                            maxWidth: '80%',
                        }}
                    >
                        <Recommendations childId={childId} handleCloseModalRec={handleCloseModalRec} />
                    </Box>
                </Fade>
            </Modal> */}

      <Dialog
        open={openModalRec}
        onClose={handleCloseModalRec}
        TransitionComponent={Zoom}
        scroll="body"
        maxWidth="xl"
        fullWidth
        PaperProps={{
          sx: {
            padding: { xs: 1, sm: 2 },
            maxHeight: "90vh",
            overflowY: "auto",
          },
        }}
      >
        <DialogContent sx={{ p: 0 }}>
          <Recommendations
            childId={childId}
            handleCloseModalRec={handleCloseModalRec}
          />
        </DialogContent>
      </Dialog>

      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        maxWidth="xs"
        fullWidth
        sx={{
          "& .MuiPaper-root": {
            borderRadius: 4,
            padding: 1,
          },
        }}
      >
        <DialogTitle
          color="primary"
          mb={-1}
          sx={{
            textAlign: "center",
            fontWeight: "bold",
            fontSize: "1.5rem",
          }}
        >
          Select Subject
        </DialogTitle>

        <DialogContent
          sx={{
            textAlign: "center",
            color: "text.secondary",
          }}
        >
          <Typography variant="body1" sx={{ mb: 1 }}>
            Please select the subject before proceed.
          </Typography>
        </DialogContent>
        <DialogActions
          sx={{
            justifyContent: "center",
          }}
        >
          <Button
            onClick={handleCloseDialog}
            variant="contained"
            color="primary"
            sx={{
              textTransform: "none",
              fontWeight: "bold",
              borderRadius: 3,
              width: "150px",
            }}
          >
            OK
          </Button>
        </DialogActions>
      </Dialog>

      {/* Report Dialog */}
      <Dialog
        open={actionDialogOpen}
        onClose={() => setActionDialogOpen(false)}
        TransitionComponent={Zoom}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 2,
            p: { xs: 2, sm: 3 },
            mx: { xs: 2, sm: "auto" },
            boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
            border: "1px solid rgba(0,0,0,0.05)",
            bgcolor: "rgba(255,255,255,0.98)",
            backdropFilter: "blur(6px)",
          },
        }}
      >
        <DialogTitle
          sx={{
            pb: 1,
            textAlign: "center",
            fontWeight: 700,
            fontSize: "1.1rem",
            color: "#334155",
          }}
        >
          Report Actions
        </DialogTitle>

        <DialogContent>
          <DialogContentText
            sx={{
              color: "#64748b",
              textAlign: "center",
              fontSize: { xs: "14px", sm: "15px" },
              mb: 1.5,
            }}
          >
            Choose an action to perform on this report.
          </DialogContentText>
        </DialogContent>

        <DialogActions
          sx={{ display: "flex", flexDirection: "column", gap: 2, p: 0 }}
        >
          {/* Buttons Stack */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.5}
            px={2}
            pt={1}
            width="100%"
            alignItems="stretch"
          >
            {options.map((option, idx) => (
              <GradientButton
                key={idx}
                startIcon={React.cloneElement(option.icon, {
                  sx: { fontSize: 18 },
                })}
                onClick={() =>
                  handleButtonClickReport({
                    handleClose: () => setActionDialogOpen(false),
                    action: option.action,
                  })
                }
                sx={{
                  flex: 1,
                  minWidth: 0,
                  borderRadius: "12px",
                  py: 1.3,
                  px: 2,
                  fontSize: "14px",
                  whiteSpace: "nowrap",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: { xs: "100%", sm: "auto" },
                }}
              >
                {option.label}
              </GradientButton>
            ))}
          </Stack>

          {/* Cancel Button */}
          <Button
            variant="outlined"
            onClick={() => setActionDialogOpen(false)}
            sx={{
              mt: 0.5,
              width: { xs: "100%", sm: "calc(100% - 32px)" },
              mx: { xs: 2, sm: 0 },
              borderRadius: "12px",
              textTransform: "none",
              fontWeight: 500,
              fontSize: "14px",
              color: "#64748b",
              borderColor: "#e2e8f0",
              backgroundColor: "#fff",
              px: 2,
              py: 1.2,
              "&:hover": {
                backgroundColor: "#f1f5f9",
                borderColor: "#cbd5e1",
              },
            }}
          >
            Cancel
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

// ***********************************************************************************************************************************************************
//============================================================== Main ========================================================================================
// ***********************************************************************************************************************************************************
const ComponentB = () => {

  const { selectedUser, clearSelectedUser } = useUser();
  const childId = selectedUser.id;
  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState();
  const [selectedClass, setSelectedClass] = useState(null);
  const classOptions = ["I", "II", "III", "IV"];
  const [observationData, setObservationData] = useState([]);

  const fetchSubjects = async () => {
    try {
      // const response = await axios.get(`${API_URL}/api/subjects/all`);
      const response = await axiosInstance.get(`/api/subjects/all`);
      if (response.status === 200 && response.data.data) {
        const subjectOptions = response.data.data.map((subject) => ({
          label: subject.subjectName,
          id: subject.id,
        }));
        setSubjects(subjectOptions);
      }
    } catch (error) {
      console.error("Error fetching subjects:", error);
    }
  };

  const handleSubjectChange = async (event, newValue) => {
    setSelectedSubject(newValue);
    if (newValue) {
      try {
        const data = JSON.stringify({ language: newValue.label });
        // const response = await axios.post(
        //   `${API_URL}/api/assessdetails/subsections`,
        //   data,
        //   {
        //     headers: {
        //       "Content-Type": "application/json",
        //     },
        //   }
        // );
        const response = await axiosInstance.post(
          `/api/assessdetails/subsections`,
          data,
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        setObservationData(response.data.data);
        console.log("API Response:", response.data);
      } catch (error) {
        console.error("Error fetching observation data:", error);
      }
    } else {
      setObservationData([]);
    }
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  const handleClassChange = (event, newValue) => {
    setSelectedClass(newValue);
    if (newValue == null) {
      setSelectedSubject();
    }
  };

  return (
    <>
      <div>
        {selectedSubject && selectedClass ? (
          <>
            <WorksheetAssesment
              childId={childId}
              subjects={subjects}
              selectedSubject={selectedSubject}
              setSelectedSubject={setSelectedSubject}
              selectedClass={selectedClass}
              setSelectedClass={setSelectedClass}
              classOptions={classOptions}
              handleSubjectChange={handleSubjectChange}
              handleClassChange={handleClassChange}
              observationData={observationData}
            />
          </>
        ) : (
          <WorksheetSubjectAndClassSelection
            subjects={subjects}
            selectedSubject={selectedSubject}
            handleSubjectChange={handleSubjectChange}
            classOptions={classOptions}
            selectedClasss={selectedClass}
            handleClassChange={handleClassChange}
          />
        )}
      </div>
    </>
  );
};

export default ComponentB;
