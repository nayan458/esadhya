import React, { useEffect, useState } from "react";
import {
  Container,
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  TextField,
  Fade,
  IconButton,
  Chip,
  useTheme,
  useMediaQuery,
  alpha,
  styled,
  Paper,
  Divider,
  ButtonGroup,
  Stack,
} from "@mui/material";
import {
  Assignment as AssignmentIcon,
  Close as CloseIcon,
  Save as SaveIcon,
  Refresh as RefreshIcon,
  Edit as EditIcon,
  Visibility as VisibilityIcon,
  PhotoCamera as PhotoCameraIcon,
  School as SchoolIcon,
} from "@mui/icons-material";

import TrackChangesIcon from "@mui/icons-material/TrackChanges";
import RecordVoiceOverIcon from "@mui/icons-material/RecordVoiceOver";
import axios from "axios";
import ToastNotification from "./utils/ToastNotification";
import { API_URL } from "../../../config";

import axiosInstance from "../../../services/axiosInterceptor";

// Styled components (keeping existing ones and adding new ones)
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
  // boxShadow: `0 8px 20px ${alpha('#f06d24', 0.3)}`,
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  "&:not(.Mui-disabled):hover": {
    background: "linear-gradient(135deg, #e55b1d, #c13576)",
    transform: "translateY(-2px)",
    // boxShadow: `0 12px 25px ${alpha('#f06d24', 0.4)}`,
  },
  "&.Mui-disabled": {
    background: alpha(theme.palette.action.disabled, 0.12),
    color: theme.palette.action.disabled,
    cursor: "not-allowed",
    pointerEvents: "auto",
  },
}));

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
  color: "#f06d24",
  "& .MuiButton-startIcon, & .MuiButton-endIcon": {
    color: "#f06d24",
    transition: "color 0.3s ease",
  },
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
}));

/* --------------------------------------------------
 *  ScoreButton – neutral by default, coloured when selected
 * -------------------------------------------------- */
const ScoreButton = styled(Button, {
  shouldForwardProp: (prop) =>
    prop !== "selected" &&
    prop !== "score" &&
    prop !== "scoreLevels" &&
    prop !== "isDisabled",
})(({ theme, selected, score, scoreLevels, isDisabled }) => {
  const base = {
    minWidth: 60,
    height: 60,
    borderRadius: "50%",
    fontSize: "18px",
    fontWeight: "bold",
    margin: theme.spacing(1),
    transition: "all 0.25s ease",
    cursor: isDisabled ? "not-allowed" : "pointer",
    opacity: isDisabled ? 0.6 : 1,
    [theme.breakpoints.down("sm")]: {
      minWidth: 50,
      height: 50,
      fontSize: "16px",
    },
  };

  if (selected) {
    const map =
      scoreLevels === 2
        ? {
          0: { bg: "#ef4444", fg: "#fff" },
          1: { bg: "#22c55e", fg: "#fff" },
        }
        : {
          0: { bg: "#ef4444", fg: "#fff" },
          1: { bg: "#f59e0b", fg: "#fff" },
          2: { bg: "#22c55e", fg: "#fff" },
        };

    const { bg, fg } = map[score] ?? {
      bg: theme.palette.primary.main,
      fg: theme.palette.getContrastText(theme.palette.primary.main),
    };

    return {
      ...base,
      backgroundColor: bg,
      color: fg,
      boxShadow: isDisabled ? "none" : `0 0 12px ${alpha(bg, 0.35)}`,
      transform: isDisabled ? "none" : "scale(1.06)",
      "&:hover": {
        backgroundColor: bg,
        transform: isDisabled ? "none" : "scale(1.08)",
      },
    };
  }

  return {
    ...base,
    backgroundColor: "transparent",
    color: theme.palette.text.primary,
    border: `2px solid ${alpha(theme.palette.text.primary, 0.3)}`,
    "&:hover": {
      backgroundColor: isDisabled
        ? "transparent"
        : alpha(theme.palette.primary.main, 0.06),
      transform: isDisabled ? "none" : "scale(1.04)",
    },
  };
});

const AssessmentCard = styled(Card)(({ theme }) => ({
  borderRadius: 20,
  background: `linear-gradient(135deg, 
        ${alpha(theme.palette.background.paper, 0.9)} 0%, 
        ${alpha(theme.palette.background.default, 0.9)} 100%)`,
  backdropFilter: "blur(10px)",
  border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
  boxShadow: `0 8px 24px ${alpha(theme.palette.common.black, 0.08)}`,
  overflow: "hidden",
  position: "relative",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "3px",
    background: "linear-gradient(90deg, #f06d24, #d43a82)",
  },
}));

const WorksheetImage = styled("img")(({ theme }) => ({
  width: "100%",
  height: "auto",
  maxWidth: "100%",
  borderRadius: theme.shape.borderRadius * 2,
  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.1)",
  transition: "transform 0.3s ease",
  display: "block",
  margin: "0 auto",
  cursor: "pointer",
  [theme.breakpoints.up("md")]: {
    maxWidth: 400,
  },
  "&:hover": {
    transform: "scale(1.02)",
  },
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: 16,
    background: alpha(theme.palette.background.paper, 0.8),
    backdropFilter: "blur(10px)",
    transition: "all 0.3s ease",
    "&:hover": {
      background: alpha(theme.palette.background.paper, 0.9),
    },
    "&.Mui-focused": {
      background: alpha(theme.palette.background.paper, 1),
      "& .MuiOutlinedInput-notchedOutline": {
        borderColor: theme.palette.primary.main,
        borderWidth: 2,
      },
    },
  },
  "& .MuiInputLabel-root": {
    fontWeight: 500,
  },
}));

const WorksheetModalContent = ({
  childId,
  row,
  handleCloseModal,
  onClose,
  setRefreshTrigger,
  setAssessmentStatus,
  assessmentData,
  mode = "open",
  selectedSubject,
  selectedClass,
  dataLength,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const isTablet = useMediaQuery(theme.breakpoints.down("lg"));

  // State for assessment
  const [selectedScore, setSelectedScore] = useState(null);
  const [childResponse, setChildResponse] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Determine if fields should be disabled based on mode
  const isViewMode = mode === "view";
  const isEditMode = mode === "edit";
  const isOpenMode = mode === "new";

  // This code should work as-is
  useEffect(() => {
    if (assessmentData) {
      console.log("Assessment Data Received:", assessmentData);
      console.log("Content field:", assessmentData.content);

      // Access child_score and child_response from content object
      const score = assessmentData.content?.child_score ?? 0;
      const response = assessmentData.content?.child_response ?? "";

      setSelectedScore(typeof score === "number" ? score : Number(score) || 0);
      setChildResponse(response);
    } else {
      setSelectedScore(null);
      setChildResponse("");
    }
  }, [assessmentData, row]);

  const generateScoreButtons = () => {
    const levels = row.score_evaluation_levels || 0;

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

  const getScoreColor = (score, theme, scoreLevels) => {
    // Special case: Only two levels (0 and 1) → use Red and Green
    if (scoreLevels === 2) {
      const specialColors = [
        {
          bg: alpha(theme.palette.error.main, 0.1), // 0 → red
          color: theme.palette.error.main,
        },
        {
          bg: alpha(theme.palette.success.main, 0.12), // 1 → green
          color: theme.palette.success.main,
        },
      ];
      return (
        specialColors[score] || {
          bg: theme.palette.grey[300],
          color: theme.palette.grey[800],
        }
      );
    }

    // Default multi-level color scheme
    const colors = [
      {
        bg: alpha(theme.palette.error.main, 0.1),
        color: theme.palette.error.main,
      },
      {
        bg: alpha(theme.palette.warning.main, 0.15),
        color: theme.palette.warning.dark,
      },
      {
        bg: alpha(theme.palette.success.main, 0.12),
        color: theme.palette.success.main,
      },
      // Extend this if levels go beyond 3
    ];

    return (
      colors[score] || {
        bg: theme.palette.grey[300],
        color: theme.palette.grey[800],
      }
    );
  };

  const handleSubmit = async () => {
    if (selectedScore === null) {
      ToastNotification.warning("Please select a score before submitting.");
      return;
    }
    setIsSubmitting(true);

    const assessmentData = {
      child_id: childId,
      dimension_id: row.dimension_id,
      item_no: row.item_no,
      srlno: row.srlno,
      item_type: row.item_type,
      max_score: row.max_score,
      total_questions: row.total_questions,
      max_points_per_question: row.max_points_per_question,
      score_evaluation_levels: row.score_evaluation_levels,
      content: {
        ...row.content,
        child_score: selectedScore,
        child_response: childResponse,
      },
    };

    const endpoint = "/api/niti/assessments";
    const method = isEditMode ? "put" : "post";

    try {
      const response = await axiosInstance[method](endpoint, assessmentData);

      const successMsg = isEditMode
        ? "Assessment updated successfully!"
        : "Assessment submitted successfully!";
      ToastNotification.success(successMsg);

      if (setRefreshTrigger) setRefreshTrigger((rt) => !rt);

      handleCloseModal();
    } catch (error) {
      let message = "Error submitting assessment. Please try again.";
      if (error.response?.data?.message) {
        message = error.response.data.message;
      }
      ToastNotification.error(message);
      console.error("Error submitting assessment:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSelectedScore(null);
    setChildResponse("");
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    console.error("Failed to load image:", row.content.item_file_URL);
  };

  // Modern header with mode indicator
  const getModeConfig = () => {
    switch (mode) {
      case "view":
        return {
          title: "View Assessment",
          icon: <VisibilityIcon sx={{ color: "white", fontSize: 28 }} />,
          gradient: "linear-gradient(135deg, #f06d24, #d43a82)",
          chipLabel: "Read Only",
          chipColor: "#f06d24",
        };
      case "edit":
        return {
          title: "Edit Assessment",
          icon: <EditIcon sx={{ color: "white", fontSize: 28 }} />,
          gradient: "linear-gradient(135deg, #f06d24, #d43a82)",
          chipLabel: "Edit Mode",
          chipColor: "#f06d24",
        };
      default:
        return {
          title: "New Assessment",
          icon: <AssignmentIcon sx={{ color: "white", fontSize: 28 }} />,
          gradient: "linear-gradient(135deg, #f06d24, #d43a82)",
          chipLabel: "Create New",
          chipColor: "#f06d24",
        };
    }
  };

  const modeConfig = getModeConfig();

  return (
    <Container maxWidth="xl" sx={{ py: 2 }}>
      <Fade in timeout={600}>
        <StyledPaper
          sx={{
            background: `linear-gradient(135deg, 
                        ${alpha(theme.palette.primary.light, 0.01)} 0%, 
                        ${alpha(theme.palette.secondary.light, 0.01)} 100%)`,
            backdropFilter: "blur(20px)",
            // borderRadius: 28,
            border: `1px solid ${alpha(theme.palette.primary.main, 0.08)}`,
            boxShadow: `0 25px 50px ${alpha(theme.palette.common.black, 0.08)}`,
          }}
        >
          {/* Modern Header */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mb: 4,
              flexWrap: "wrap",
              gap: 2,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Box
                sx={{
                  background: modeConfig.gradient,
                  borderRadius: "50%",
                  p: 1.5,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: `0 8px 24px ${alpha(modeConfig.chipColor, 0.3)}`,
                }}
              >
                {modeConfig.icon}
              </Box>
              <Box>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    mb: 0.5,
                  }}
                >
                  <Typography
                    variant={isMobile ? "h5" : "h4"}
                    sx={{
                      fontWeight: 700,
                      background: modeConfig.gradient,
                      backgroundClip: "text",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      letterSpacing: "0.5px",
                    }}
                  >
                    Worksheet {row.item_no}
                  </Typography>
                  <Chip
                    label={modeConfig.chipLabel}
                    size="small"
                    sx={{
                      background: alpha(modeConfig.chipColor, 0.1),
                      color: modeConfig.chipColor,
                      fontWeight: 600,
                      borderRadius: "12px",
                      height: 24,
                      fontSize: "0.7rem",
                    }}
                  />
                </Box>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ fontWeight: 500 }}
                >
                  {row.item_type} Assessment • Max Score:{" "}
                  {row.max_points_per_question}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Chip
                icon={<SchoolIcon />}
                label={`${row.total_questions} Questions`}
                color="primary"
                variant="outlined"
                size="small"
                sx={{ borderRadius: "12px" }}
              />
              <IconButton
                onClick={handleCloseModal}
                sx={{
                  background: alpha(theme.palette.error.main, 0.1),
                  color: theme.palette.error.main,
                  borderRadius: "12px",
                  "&:hover": {
                    background: alpha(theme.palette.error.main, 0.2),
                    transform: "scale(1.05)",
                  },
                }}
              >
                <CloseIcon />
              </IconButton>
            </Box>
          </Box>

          <>
            {/* Instructions */}
            <Box sx={{ mb: 3 }}>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 600,
                  mb: 2,
                  color: theme.palette.text.primary,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <PhotoCameraIcon color="primary" />
                Instructions
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  p: 2,
                  background: alpha(theme.palette.info.main, 0.05),
                  borderRadius: 2,
                  border: `1px solid ${alpha(theme.palette.info.main, 0.2)}`,
                  fontStyle: "italic",
                }}
              >
                {row.content.item_instructions}
              </Typography>
            </Box>

            {(row.item_type === "Picture" ||
              row.item_type === "Sentence" ||
              row.item_type === "Design" ||
              row.item_type === "Word" ||
              row.item_type === "Sequence") && (
                <Box sx={{ mb: 1, textAlign: "center" }}>
                  <Typography
                    variant="h4"
                    sx={{
                      fontSize: {
                        xs: "1rem", // Extra small devices (phones)
                        sm: "1.25rem", // Small devices (portrait tablets)
                        md: "1.5rem", // Medium devices (landscape tablets)
                        lg: "1.75rem", // Large devices (desktops)
                        xl: "2rem", // Extra large devices (large desktops)
                      },
                      fontWeight: 600,
                      color: "#1e293b",
                      lineHeight: 1.3,
                      letterSpacing: "0.5px",
                      wordBreak: "break-word",
                    }}
                  >
                    {row.content.item}
                  </Typography>
                </Box>
              )}

            {/* Image Display */}
            {(row.item_type === "Picture" ||
              row.item_type === "Sentence" ||
              row.item_type === "Design") && (
                <Box sx={{ mb: 4, textAlign: "center" }}>
                  <Box sx={{ position: "relative", display: "inline-block" }}>
                    <WorksheetImage
                      src={row.content.item_file_URL}
                      alt={row.content.item}
                      onLoad={handleImageLoad}
                      onError={handleImageError}
                      style={{
                        opacity: imageLoaded ? 1 : 0,
                        transition: "opacity 0.3s ease",
                      }}
                    />
                    {!imageLoaded && (
                      <Box
                        sx={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          background: alpha(theme.palette.grey[300], 0.3),
                          borderRadius: 2,
                          minHeight: 200,
                        }}
                      >
                        <Typography color="text.secondary">
                          Loading image...
                        </Typography>
                      </Box>
                    )}
                  </Box>
                </Box>
              )}

            {row.item_type === "Question" && (
              <Box sx={{ mb: 4, textAlign: "center" }}>
                <Typography
                  variant="h5"
                  sx={{
                    fontSize: {
                      xs: "1.25rem", // Phones
                      sm: "1.5rem", // Small tablets
                      md: "1.75rem", // Tablets / small laptops
                      lg: "2rem", // Desktops
                      xl: "2.25rem", // Large screens
                    },
                    fontWeight: 600,
                    color: "#1e293b",
                    lineHeight: 1.6,
                    // letterSpacing: '0.4px',
                    wordBreak: "break-word",
                    px: { xs: 2, sm: 3 }, // Padding for small screens
                  }}
                >
                  {row.content.item}
                </Typography>
              </Box>
            )}
          </>

          {/* Rest of the component remains the same until the buttons section */}

          {/* Updated Assessment Grid with modern cards */}
          <Grid container spacing={3} alignItems="stretch">
            {/* Score Selection Column */}
            <Grid size={{ xs: 12, md: 6 }} display="flex">
              <AssessmentCard
                sx={{
                  flexGrow: 1,
                  p: { xs: 2, sm: 3 },
                  backdropFilter: "blur(15px)",
                  background: `linear-gradient(135deg, 
                                        ${alpha(
                    theme.palette.background.paper,
                    0.7
                  )}, 
                                        ${alpha(
                    theme.palette.background.default,
                    0.7
                  )})`,
                  boxShadow: `0 12px 35px ${alpha(
                    theme.palette.primary.main,
                    0.12
                  )}`,
                  borderRadius: "20px",
                  border: `1px solid ${alpha(
                    theme.palette.primary.main,
                    0.08
                  )}`,
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  "&:hover": {
                    boxShadow: `0 20px 45px ${alpha(
                      theme.palette.primary.main,
                      0.18
                    )}`,
                    transform: "translateY(-2px)",
                  },
                }}
              >
                <CardContent sx={{ px: { xs: 1, sm: 3 }, py: 2 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      mb: 2,
                      textAlign: "center",
                      color: theme.palette.text.primary,
                      fontSize: { xs: "1.1rem", sm: "1.25rem" },
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 1,
                    }}
                  >
                    <TrackChangesIcon
                      sx={{
                        fontSize: 20,
                        color: isViewMode
                          ? "#6366f1"
                          : theme.palette.text.secondary,
                      }}
                    />
                    Score Assessment
                    {isViewMode && (
                      <Chip
                        label="View Only"
                        size="small"
                        sx={{
                          ml: 1,
                          background: alpha("#6366f1", 0.1),
                          color: "#6366f1",
                          fontSize: "0.65rem",
                          height: 20,
                        }}
                      />
                    )}
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{
                      textAlign: "center",
                      mb: 3,
                      color: theme.palette.text.secondary,
                      maxWidth: 300,
                      mx: "auto",
                      fontSize: { xs: "0.85rem", sm: "0.9rem" },
                    }}
                  >
                    {isViewMode
                      ? "View the recorded score for this assessment."
                      : "Select the score that best reflects the child's response."}
                  </Typography>

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      flexWrap: "wrap",
                      alignItems: "center",
                      gap: 2,
                      mb: 2,
                    }}
                  >
                    {generateScoreButtons()}
                  </Box>

                  {selectedScore !== null && (
                    <Box
                      sx={{
                        mt: 2,
                        py: 1.5,
                        px: 2,
                        background: getScoreColor(
                          selectedScore,
                          theme,
                          row.score_evaluation_levels
                        ).bg,
                        borderRadius: 12,
                        textAlign: "center",
                        transition: "all 0.3s ease",
                        transform: "scale(1.02)",
                      }}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          color: getScoreColor(
                            selectedScore,
                            theme,
                            row.score_evaluation_levels
                          ).color,
                          fontWeight: 600,
                          fontSize: "0.9rem",
                        }}
                      >
                        {isViewMode ? "Recorded Score:" : "Selected Score:"}{" "}
                        {selectedScore} / {row.score_evaluation_levels - 1}
                      </Typography>
                    </Box>
                  )}
                </CardContent>
              </AssessmentCard>
            </Grid>

            {/* Response Input Column */}
            <Grid size={{ xs: 12, md: 6 }} display="flex">
              <AssessmentCard
                sx={{
                  flexGrow: 1,
                  p: { xs: 2, sm: 3 },
                  backdropFilter: "blur(15px)",
                  background: `linear-gradient(135deg, 
                                        ${alpha(
                    theme.palette.background.paper,
                    0.7
                  )}, 
                                        ${alpha(
                    theme.palette.background.default,
                    0.7
                  )})`,
                  boxShadow: `0 12px 35px ${alpha(
                    theme.palette.primary.main,
                    0.12
                  )}`,
                  borderRadius: "20px",
                  border: `1px solid ${alpha(
                    theme.palette.primary.main,
                    0.08
                  )}`,
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  "&:hover": {
                    boxShadow: `0 20px 45px ${alpha(
                      theme.palette.primary.main,
                      0.18
                    )}`,
                    transform: "translateY(-2px)",
                  },
                }}
              >
                <CardContent sx={{ px: { xs: 1, sm: 3 }, py: 2 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      mb: 2,
                      textAlign: "center",
                      color: theme.palette.text.primary,
                      fontSize: { xs: "1.1rem", sm: "1.25rem" },
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 1,
                    }}
                  >
                    <RecordVoiceOverIcon
                      sx={{
                        fontSize: 20,
                        color: isViewMode
                          ? "#6366f1"
                          : theme.palette.text.secondary,
                      }}
                    />
                    Child's Response
                    {isViewMode && (
                      <Chip
                        label="Read Only"
                        size="small"
                        sx={{
                          ml: 1,
                          background: alpha("#6366f1", 0.1),
                          color: "#6366f1",
                          fontSize: "0.65rem",
                          height: 20,
                        }}
                      />
                    )}
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{
                      textAlign: "center",
                      mb: 3,
                      color: theme.palette.text.secondary,
                      maxWidth: 320,
                      mx: "auto",
                      fontSize: { xs: "0.85rem", sm: "0.9rem" },
                    }}
                  >
                    {isViewMode
                      ? "View the recorded response from the child."
                      : "Record the child's exact verbal or non-verbal response for this item."}
                  </Typography>

                  <StyledTextField
                    multiline
                    rows={6}
                    fullWidth
                    placeholder={
                      isViewMode
                        ? "No response recorded"
                        : "E.g., 'This is a pencil. You use it to write.'"
                    }
                    value={childResponse}
                    onChange={(e) =>
                      !isViewMode && setChildResponse(e.target.value)
                    }
                    variant="outlined"
                    disabled={isViewMode}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        minHeight: 150,
                        borderRadius: 16,
                        transition: "all 0.3s ease",
                        background: isViewMode
                          ? alpha(theme.palette.grey[100], 0.5)
                          : alpha(theme.palette.background.paper, 0.8),
                        "&.Mui-disabled": {
                          background: alpha(theme.palette.grey[100], 0.3),
                          "& .MuiOutlinedInput-notchedOutline": {
                            borderColor: alpha(theme.palette.grey[300], 0.5),
                          },
                        },
                      },
                    }}
                  />
                </CardContent>
              </AssessmentCard>
            </Grid>
          </Grid>

          {/* Updated Action Buttons */}
          {/* Updated Action Buttons */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            sx={{ width: 1, mt: 4 }}
            justifyContent="center"
          >
            {/* Debug: Show current mode */}
            {/* <Typography variant="caption">Current mode: {mode}</Typography> */}

            {/* View Mode - Only Cancel Button */}
            {isViewMode && (
              <OutlinedButton fullWidth onClick={handleCloseModal}>
                Close
              </OutlinedButton>
            )}

            {/* Edit Mode - Reset, Cancel, Update */}
            {isEditMode && (
              <>
                <OutlinedButton
                  fullWidth
                  onClick={handleReset}
                  startIcon={<RefreshIcon />}
                  disabled={isSubmitting}
                >
                  Reset
                </OutlinedButton>

                <Button
                  variant="outlined"
                  fullWidth
                  onClick={handleCloseModal}
                  disabled={isSubmitting}
                  sx={{
                    textTransform: "none",
                    fontWeight: 600,
                    borderRadius: 25,
                  }}
                >
                  Cancel
                </Button>

                <GradientButton
                  fullWidth
                  onClick={handleSubmit}
                  disabled={isSubmitting || selectedScore === null}
                  startIcon={<SaveIcon />}
                >
                  {isSubmitting ? "Updating…" : "Update Assessment"}
                </GradientButton>
              </>
            )}

            {/* Open Mode - Reset, Cancel, Submit */}
            {isOpenMode && (
              <>
                <OutlinedButton
                  fullWidth
                  onClick={handleReset}
                  startIcon={<RefreshIcon />}
                  disabled={isSubmitting}
                >
                  Reset
                </OutlinedButton>

                <Button
                  variant="outlined"
                  fullWidth
                  onClick={handleCloseModal}
                  disabled={isSubmitting}
                  sx={{
                    textTransform: "none",
                    fontWeight: 600,
                    borderRadius: 25,
                  }}
                >
                  Cancel
                </Button>

                <GradientButton
                  fullWidth
                  onClick={handleSubmit}
                  disabled={isSubmitting || selectedScore === null}
                  startIcon={<SaveIcon />}
                >
                  {isSubmitting ? "Submitting…" : "Submit Assessment"}
                </GradientButton>
              </>
            )}
          </Stack>
        </StyledPaper>
      </Fade>
    </Container>
  );
};

export default WorksheetModalContent;
