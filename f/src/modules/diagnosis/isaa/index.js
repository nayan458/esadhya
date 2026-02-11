import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Grid,
  Button,
  Dialog,
  DialogContent,
  CircularProgress,
  TextField,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { API_URL } from "../../../config"; // Adjust the path as necessary
// import { TextField } from "@headlessui/react";
import { useUser } from "../../../contexts/UserContext";
import { useTheme, useMediaQuery } from "@mui/material";
import axiosInstance from "../../../services/axiosInterceptor";

const ISAA = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const { selectedUser, clearSelectedUser } = useUser();

  const [selectedUserId, setselectedUserId] = useState("");
  const [questions, setQuestions] = useState({});
  const [responses, setResponses] = useState({});
  const [loading, setLoading] = useState(true);
  const [hasExistingAssessment, setHasExistingAssessment] = useState(false);
  const [showPdfDialog, setShowPdfDialog] = useState(false);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);

  const [recommendation, setRecommendation] = useState("");

  // Fetch initial questions - Using axiosInstance
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const response = await axiosInstance.get(
          `/api/assessments/type/ASSESSTYPE_1`
        );
        setQuestions(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching questions:", error);
        setLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  // Handle child selection change
  // useEffect(() => {
  //   console.log(selectedUser,"selected user in ISAA");
  //   const handleChange = async () => {
  //     try {
  //       setselectedUserId(selectedUser.registrationNo);
  //       setResponses({});
  //       setRecommendation("");
  //       setIsUpdating(false);
  //       await checkExistingAssessment(selectedUser.registrationNo);
  //     } catch (error) {
  //       console.log(error);
  //     }
  //   };
  //   handleChange();
  // }, []);
  
  useEffect(() => {
    console.log('📊 Selected User Object:', selectedUser);
    console.log('📊 Child ID (_id):', selectedUser.id);
    console.log('📊 Child ID (_id alt):', selectedUser._id);
    console.log('📊 Registration No:', selectedUser.registrationNo);

    const handleChange = async () => {
      try {
        const childMongoId = selectedUser.id || selectedUser._id;

        if (!childMongoId) {
          console.error('❌ Child MongoDB ID not found in selectedUser');
          return;
        }

        setselectedUserId(childMongoId);
        setResponses({});
        setRecommendation("");
        setIsUpdating(false);
        await checkExistingAssessment(childMongoId);

        console.log('✅ Using Child MongoDB ID:', childMongoId);
      } catch (error) {
        console.error('❌ Error in handleChange:', error);
      }
    };

    if (selectedUser) {
      handleChange();
    }
  }, [selectedUser]);

  // Check if child has existing assessment
  const checkExistingAssessment = async (selectedUserId) => {
    try {
      const response = await axiosInstance.get(
        `/api/isaa-assessment/child/${selectedUserId}`
      );
      setHasExistingAssessment(response.data && response.data.length > 0);
    } catch (error) {
      console.error("Error checking existing assessment:", error);
    }
  };

  // Handle update button click
  const handleUpdate = async () => {
    setLoading(true);
    try {
      const response = await axiosInstance.get(
        `/api/isaa-assessment/existing-isaaAssessment/${selectedUserId}`
      );

      if (response.data) {
        // Update questions if needed
        if (response.data.questions) {
          setQuestions(response.data.questions);
        }

        // Set existing responses
        if (response.data.responses) {
          const responseObject = {};
          response.data.responses.responses.forEach((response) => {
            responseObject[response.subsecid] = response.option;
          });
          setResponses(responseObject);
        }

        if (response.data.recommendation)
          setRecommendation(response.data.recommendation);

        setIsUpdating(true);
      }
    } catch (error) {
      console.error("Error fetching existing assessment:", error);
      alert("Error loading existing assessment. Please try again.");
    }
    setLoading(false);
  };

  // Handle response selection
  const handleResponseChange = (subsecId, value) => {
    setResponses((prev) => ({
      ...prev,
      [subsecId]: value,
    }));
  };

  // Generate and show PDF report
  const handleViewReport = async () => {
    try {
      const response = await axiosInstance.get(
        `/api/isaa-assessment/generate/${selectedUserId}?childName=${selectedUser.fullname}`,
        { responseType: "blob" }
      );

      const pdfBlob = new Blob([response.data], { type: "application/pdf" });
      const pdfUrl = URL.createObjectURL(pdfBlob);

      if (isMobile) {
        // 👇 On mobile, open in new tab
        window.open(pdfUrl, "_blank");
      } else {
        // 👇 On desktop, open in dialog
        setPdfUrl(pdfUrl);
        setShowPdfDialog(true);
      }
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Error generating report. Please try again.");
    }
  };

  // Handle form submission
  const handleSubmit = async () => {
    const formattedResponses = Object.entries(responses).map(
      ([subsecid, option]) => ({
        subsecid,
        option,
      })
    );

    const submitData = {
      childId: selectedUserId,
      responses: formattedResponses,
      recommendation: recommendation,
    };

    try {
      if (isUpdating)
        await axiosInstance.post(
          `/api/isaa-assessment/updateIsaaAssessment/${selectedUserId}`,
          submitData
        );
      else
        await axiosInstance.post(`/api/isaa-assessment/submit`, submitData);
      alert("Assessment updated successfully!");
      setResponses({});
      setHasExistingAssessment(true);
      setIsUpdating(false);
    } catch (error) {
      console.error("Error updating assessment:", error);
      alert("Error updating assessment. Please try again.");
    }
  };

  // const selectedUser = children.find((child) => child.id === selectedUserId);

  const responseOptions = [
    "Rarely Upto 0-20%",
    "Sometimes 21-40%",
    "Frequently 41-60%",
    "Mostly 61-80%",
    "Always 81-100%",
  ];

  // Stats State Configuration for ISAA
  const [stats, setStats] = useState({
    // Response distribution
    "rarely upto 0-20%": 0,
    "sometimes 21-40%": 0,
    "frequently 41-60%": 0,
    "mostly 61-80%": 0,
    "always 81-100%": 0,
    // Overall completion
    completion: 0,
    // Section-wise completion
    sectionsCompletion: {},
  });

  // Calculate stats whenever responses change
  useEffect(() => {
    const responseValues = Object.values(responses);
    const totalQuestions = Object.values(questions).flat().length;
    const completedResponses = responseValues.filter((r) => r !== "").length;

    // Calculate response distribution
    const responseDistribution = {
      "rarely upto 0-20%": responseValues.filter(
        (r) => r === "rarely upto 0-20%"
      ).length,
      "sometimes 21-40%": responseValues.filter((r) => r === "sometimes 21-40%")
        .length,
      "frequently 41-60%": responseValues.filter(
        (r) => r === "frequently 41-60%"
      ).length,
      "mostly 61-80%": responseValues.filter((r) => r === "mostly 61-80%")
        .length,
      "always 81-100%": responseValues.filter((r) => r === "always 81-100%")
        .length,
    };

    // Calculate section-wise completion
    const sectionsCompletion = {};
    Object.entries(questions).forEach(([section, sectionQuestions]) => {
      const sectionResponses = sectionQuestions.filter(
        (q) => responses[q.subsecid] && responses[q.subsecid] !== ""
      );
      sectionsCompletion[section] =
        sectionQuestions.length > 0
          ? Math.round(
            (sectionResponses.length / sectionQuestions.length) * 100
          )
          : 0;
    });

    setStats({
      ...responseDistribution,
      completion:
        totalQuestions > 0
          ? Math.round((completedResponses / totalQuestions) * 100)
          : 0,
      sectionsCompletion,
    });
  }, [responses, questions]);
  if (!selectedUser) {
    return (
      <Box
        sx={{
          p: 3,
          textAlign: "center",
          color: "text.secondary",
        }}
      >
        <Typography variant="h6">Please select a child to continue.</Typography>
      </Box>
    );
  }

  return (
    // Modern ISAA Design Structure - Key Design Components

    // 1. Main Container with Gradient Background
    <Box
      sx={{
        minHeight: "80vh",
        // p: 1,
        borderRadius: "10px",
      }}
    >
      <Box
        sx={{
          maxWidth: "xl",
          margin: "0 auto",
          // py: 4,
        }}
      >
        <Box
          sx={{
            background: "rgba(255, 255, 255, 0.95)",
            backdropFilter: "blur(20px)",
            borderRadius: "20px",
            boxShadow: "0 25px 50px rgba(0, 0, 0, 0.15)",
            overflow: "hidden",
            border: "1px solid rgba(255, 255, 255, 0.2)",
          }}
        >
          {/* 2. Animated Header Section */}
          <Box
            sx={{
              background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
              color: "white",
              p: 4,
              textAlign: "center",
              position: "relative",
              overflow: "hidden",
              "&::before": {
                content: '""',
                position: "absolute",
                top: "-50%",
                left: "-50%",
                width: "200%",
                height: "200%",
                background:
                  "radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)",
                animation: "shimmer 3s ease-in-out infinite",
              },
              "@keyframes shimmer": {
                "0%, 100%": {
                  transform: "translate(-50%, -50%) rotate(0deg)",
                },
                "50%": {
                  transform: "translate(-50%, -50%) rotate(180deg)",
                },
              },
            }}
          >
            <Typography
              variant="h3"
              sx={{
                fontWeight: 700,
                mb: 1,
                position: "relative",
                zIndex: 1,
                fontSize: { xs: "2rem", md: "2.5rem" },
              }}
            >
              ISAA Assessment
            </Typography>
            <Typography
              variant="h6"
              sx={{
                opacity: 0.9,
                position: "relative",
                zIndex: 1,
              }}
            >
              Indian Scale for Assessment of Autism
            </Typography>
          </Box>

          {/* 3. Content Container */}
          <Box sx={{ p: 4 }}>
            {/* 4. Stats Summary for Multiple Sections */}
            {(isUpdating || !hasExistingAssessment) && (
              <Box
                sx={{
                  background: "linear-gradient(135deg, #f1f5f9, #ffffff)",
                  borderRadius: "16px",
                  p: 3,
                  mb: 4,
                  border: "2px solid #e2e8f0",
                }}
              >
                {/* Response Distribution */}
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 600, mb: 2, color: "#334155" }}
                >
                  Response Distribution
                </Typography>
                <Grid container spacing={2} sx={{ mb: 3 }}>
                  <Grid size={{ xs: 6, sm: 2.4 }}>
                    <Box
                      sx={{
                        textAlign: "center",
                        p: 2,
                        borderRadius: "12px",
                        background: "rgba(255, 255, 255, 0.8)",
                        border: "1px solid #e2e8f0",
                      }}
                    >
                      <Typography
                        variant="h4"
                        sx={{ fontWeight: 700, color: "#dc2626", mb: 0.5 }}
                      >
                        {stats["rarely upto 0-20%"]}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          color: "#64748b",
                          fontWeight: 500,
                          fontSize: "0.7rem",
                        }}
                      >
                        RARELY (0-20%)
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid size={{ xs: 6, sm: 2.4 }}>
                    <Box
                      sx={{
                        textAlign: "center",
                        p: 2,
                        borderRadius: "12px",
                        background: "rgba(255, 255, 255, 0.8)",
                        border: "1px solid #e2e8f0",
                      }}
                    >
                      <Typography
                        variant="h4"
                        sx={{ fontWeight: 700, color: "#f59e0b", mb: 0.5 }}
                      >
                        {stats["sometimes 21-40%"]}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          color: "#64748b",
                          fontWeight: 500,
                          fontSize: "0.7rem",
                        }}
                      >
                        SOMETIMES (21-40%)
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid size={{ xs: 6, sm: 2.4 }}>
                    <Box
                      sx={{
                        textAlign: "center",
                        p: 2,
                        borderRadius: "12px",
                        background: "rgba(255, 255, 255, 0.8)",
                        border: "1px solid #e2e8f0",
                      }}
                    >
                      <Typography
                        variant="h4"
                        sx={{ fontWeight: 700, color: "#3b82f6", mb: 0.5 }}
                      >
                        {stats["frequently 41-60%"]}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          color: "#64748b",
                          fontWeight: 500,
                          fontSize: "0.7rem",
                        }}
                      >
                        FREQUENTLY (41-60%)
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid size={{ xs: 6, sm: 2.4 }}>
                    <Box
                      sx={{
                        textAlign: "center",
                        p: 2,
                        borderRadius: "12px",
                        background: "rgba(255, 255, 255, 0.8)",
                        border: "1px solid #e2e8f0",
                      }}
                    >
                      <Typography
                        variant="h4"
                        sx={{ fontWeight: 700, color: "#7c3aed", mb: 0.5 }}
                      >
                        {stats["mostly 61-80%"]}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          color: "#64748b",
                          fontWeight: 500,
                          fontSize: "0.7rem",
                        }}
                      >
                        MOSTLY (61-80%)
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid size={{ xs: 6, sm: 2.4 }}>
                    <Box
                      sx={{
                        textAlign: "center",
                        p: 2,
                        borderRadius: "12px",
                        background: "rgba(255, 255, 255, 0.8)",
                        border: "1px solid #e2e8f0",
                      }}
                    >
                      <Typography
                        variant="h4"
                        sx={{ fontWeight: 700, color: "#10b981", mb: 0.5 }}
                      >
                        {stats["always 81-100%"]}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          color: "#64748b",
                          fontWeight: 500,
                          fontSize: "0.7rem",
                        }}
                      >
                        ALWAYS (81-100%)
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>

                {/* Section Progress */}
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 600, mb: 2, color: "#334155" }}
                >
                  Section Progress
                </Typography>
                <Grid container spacing={2}>
                  {Object.entries(questions).map(
                    ([section, sectionQuestions], index) => (
                      <Grid size={{ xs: 12, sm: 6, md: 4 }} key={section}>
                        <Box
                          sx={{
                            textAlign: "center",
                            p: 2,
                            borderRadius: "12px",
                            background:
                              index === Object.keys(questions).length - 1
                                ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
                                : "rgba(255, 255, 255, 0.8)",
                            color:
                              index === Object.keys(questions).length - 1
                                ? "white"
                                : "inherit",
                            border: "1px solid #e2e8f0",
                          }}
                        >
                          <Typography
                            variant="body2"
                            sx={{
                              fontWeight: 600,
                              mb: 1,
                              opacity:
                                index === Object.keys(questions).length - 1
                                  ? 0.9
                                  : 1,
                              fontSize: "0.8rem",
                            }}
                          >
                            {section}
                          </Typography>
                          <Typography
                            variant="h4"
                            sx={{
                              fontWeight: 700,
                              color:
                                index === Object.keys(questions).length - 1
                                  ? "white"
                                  : "#6366f1",
                              mb: 0.5,
                            }}
                          >
                            {stats.sectionsCompletion[section] || 0}%
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{
                              fontWeight: 500,
                              opacity:
                                index === Object.keys(questions).length - 1
                                  ? 0.8
                                  : 0.7,
                              fontSize: "0.7rem",
                            }}
                          >
                            {
                              sectionQuestions.filter(
                                (q) =>
                                  responses[q.subsecid] &&
                                  responses[q.subsecid] !== ""
                              ).length
                            }
                            /{sectionQuestions.length}
                          </Typography>
                        </Box>
                      </Grid>
                    )
                  )}

                  {/* Overall Progress */}
                  <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                    <Box
                      sx={{
                        textAlign: "center",
                        p: 2,
                        borderRadius: "12px",
                        background: "linear-gradient(135deg, #10b981, #059669)",
                        color: "white",
                        border: "2px solid #10b981",
                      }}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 600,
                          mb: 1,
                          opacity: 0.9,
                          fontSize: "0.8rem",
                        }}
                      >
                        Overall Progress
                      </Typography>
                      <Typography
                        variant="h4"
                        sx={{ fontWeight: 700, mb: 0.5 }}
                      >
                        {stats.completion}%
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          fontWeight: 500,
                          opacity: 0.8,
                          fontSize: "0.7rem",
                        }}
                      >
                        TOTAL COMPLETED
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
              </Box>
            )}

            {/* 5. Progress Bar */}
            {(isUpdating || !hasExistingAssessment) && (
              <Box
                sx={{
                  background: "#f1f5f9",
                  height: "8px",
                  borderRadius: "4px",
                  mb: 4,
                  overflow: "hidden",
                }}
              >
                <Box
                  sx={{
                    background: "linear-gradient(90deg, #10b981, #3b82f6)",
                    height: "100%",
                    width: `${stats.completion}%`,
                    borderRadius: "4px",
                    transition: "width 0.5s ease",
                  }}
                />
              </Box>
            )}
            {loading && (
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  minHeight: "300px",
                }}
              >
                <CircularProgress size={60} sx={{ color: "#10b981" }} />
              </Box>
            )}
            {/* 6. Sections with Modern Accordion Design */}
            {(isUpdating || !hasExistingAssessment) && (
              <Box sx={{ mb: 4 }}>
                {Object.entries(questions).map(
                  ([section, sectionQuestions], sectionIndex) => (
                    <Accordion
                      key={section}
                      sx={{
                        mb: 3,
                        background:
                          "linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)",
                        border: "2px solid #e2e8f0",
                        borderRadius: "20px",
                        overflow: "hidden",
                        transition: "all 0.3s ease",
                        "&:hover": {
                          transform: "translateY(-2px)",
                          boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)",
                          borderColor: "#6366f1",
                        },
                        "&:before": {
                          display: "none",
                        },
                      }}
                    >
                      {/* Section Header */}
                      <AccordionSummary
                        expandIcon={<ExpandMoreIcon sx={{ color: "white" }} />}
                        sx={{
                          background: `linear-gradient(135deg, ${sectionIndex % 2 === 0
                            ? "#6366f1,rgb(92, 215, 246)"
                            : "#10b981,rgb(116, 235, 197)"
                            })`,
                          color: "white",
                          p: 3,
                          cursor: "pointer",
                          position: "relative",
                          overflow: "hidden",
                          "&::before": {
                            content: '""',
                            position: "absolute",
                            top: 0,
                            left: `-${100 -
                              (sectionQuestions.filter(
                                (q) => responses[q.subsecid]
                              ).length /
                                sectionQuestions.length) *
                              100
                              }%`,
                            width: "100%",
                            height: "100%",
                            background: "rgba(255, 255, 255, 0.1)",
                            transition: "left 0.5s ease",
                          },
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                          }}
                        >
                          <Typography
                            variant="h6"
                            sx={{
                              fontWeight: { xs: 300, md: 600 },
                              position: "relative",
                              zIndex: 1,
                            }}
                          >
                            {section}
                          </Typography>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 2,
                              position: "relative",
                              zIndex: 1,
                              flexDirection: { xs: "column", sm: "row" },
                            }}
                          >
                            <Typography variant="body3" sx={{ opacity: 0.9 }}>
                              {
                                sectionQuestions.filter(
                                  (q) =>
                                    responses[q.subsecid] &&
                                    responses[q.subsecid] !== ""
                                ).length
                              }
                              /{sectionQuestions.length}
                            </Typography>
                            <Typography variant="body2" sx={{ opacity: 0.9 }}>
                              {stats.sectionsCompletion[section] || 0}%
                            </Typography>
                            {/* <ExpandMoreIcon /> */}
                          </Box>
                        </Box>
                      </AccordionSummary>

                      {/* Section Questions */}
                      <AccordionDetails sx={{ p: 3 }}>
                        <Grid container spacing={3}>
                          {sectionQuestions.map((question, qIndex) => (
                            <Grid
                              size={{ xs: 12, md: 12 }}
                              key={question.subsecid}
                            >
                              <Box
                                sx={{
                                  background: "white",
                                  border: "2px solid #e2e8f0",
                                  borderRadius: "16px",
                                  p: 3,
                                  transition: "all 0.3s ease",
                                  position: "relative",
                                  minHeight: "180px",
                                  display: "flex",
                                  flexDirection: "column",
                                  "&:hover": {
                                    transform: "translateY(-4px)",
                                    boxShadow: "0 15px 30px rgba(0, 0, 0, 0.1)",
                                    borderColor: "#6366f1",
                                  },
                                  ...(responses[question.subsecid] && {
                                    borderColor: "#10b981",
                                    background:
                                      "linear-gradient(135deg, #ecfdf5, #ffffff)",
                                  }),
                                }}
                              >
                                {/* Question Number Badge */}
                                <Box
                                  sx={{
                                    position: "absolute",
                                    top: -12,
                                    left: 20,
                                    width: 24,
                                    height: 24,
                                    background: `linear-gradient(135deg, ${sectionIndex % 2 === 0
                                      ? "#6366f1, #8b5cf6"
                                      : "#10b981, #059669"
                                      })`,
                                    color: "white",
                                    borderRadius: "50%",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: "0.8rem",
                                    fontWeight: 700,
                                  }}
                                >
                                  {qIndex + 1}
                                </Box>

                                {/* Question Text */}
                                <Typography
                                  variant="body1"
                                  sx={{
                                    fontWeight: 600,
                                    color: "#1e293b",
                                    mb: 3,
                                    mt: 1,
                                    lineHeight: 1.4,
                                    flexGrow: 1,
                                  }}
                                >
                                  {question.subsecname}
                                </Typography>

                                {/* Response Selector */}
                                <Box>
                                  <Typography
                                    variant="caption"
                                    sx={{
                                      fontWeight: 600,
                                      color: "#64748b",
                                      mb: 1,
                                      display: "block",
                                    }}
                                  >
                                    Select Response
                                  </Typography>
                                  <FormControl fullWidth>
                                    <Select
                                      value={responses[question.subsecid] || ""}
                                      onChange={(e) =>
                                        handleResponseChange(
                                          question.subsecid,
                                          e.target.value
                                        )
                                      }
                                      displayEmpty
                                      sx={{
                                        borderRadius: "10px",
                                        background: "white",
                                        "&.Mui-focused .MuiOutlinedInput-notchedOutline":
                                        {
                                          borderColor: "#6366f1",
                                          boxShadow:
                                            "0 0 0 3px rgba(99, 102, 241, 0.1)",
                                        },
                                      }}
                                    >
                                      <MenuItem value="">
                                        Choose an option
                                      </MenuItem>
                                      {responseOptions.map((option) => (
                                        <MenuItem
                                          key={option}
                                          value={option.toLowerCase()}
                                        >
                                          {option}
                                        </MenuItem>
                                      ))}
                                    </Select>
                                  </FormControl>
                                </Box>
                              </Box>
                            </Grid>
                          ))}
                        </Grid>
                      </AccordionDetails>
                    </Accordion>
                  )
                )}
              </Box>
            )}

            {/* 7. Recommendation Section */}
            {(isUpdating || !hasExistingAssessment) && (
              <Box
                sx={{
                  background:
                    "linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)",
                  border: "2px solid #e2e8f0",
                  borderRadius: "20px",
                  p: 4,
                  mb: 4,
                }}
              >
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 600,
                    color: "#1e293b",
                    mb: 3,
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                  }}
                >
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "white",
                      fontSize: "1.2rem",
                    }}
                  >
                    📝
                  </Box>
                  Recommendation
                </Typography>
                <TextField
                  value={recommendation}
                  onChange={(e) => setRecommendation(e.target.value)}
                  label="Enter your recommendations"
                  multiline
                  rows={4}
                  variant="outlined"
                  fullWidth
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "12px",
                      background: "white",
                      "&.Mui-focused fieldset": {
                        borderColor: "#6366f1",
                        boxShadow: "0 0 0 3px rgba(99, 102, 241, 0.1)",
                      },
                    },
                  }}
                />
              </Box>
            )}

            {/* 8. Action Buttons */}
            {hasExistingAssessment && !isUpdating && (
              <Box
                sx={{
                  display: "flex",
                  gap: 2,
                  justifyContent: "center",
                  mt: 6,
                  flexWrap: "wrap",
                }}
              >
                {/* View Report & Update Buttons for existing assessments */}
                <Button
                  onClick={handleViewReport}
                  sx={{
                    visibility:
                      hasExistingAssessment && !isUpdating
                        ? "visible"
                        : "hidden",
                    background: "white",
                    color: "#4facfe",
                    border: "2px solid #4facfe",
                    fontWeight: 600,
                    px: 4,
                    py: 1.5,
                    borderRadius: "12px",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    minWidth: "150px",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      background: "#4facfe",
                      color: "white",
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  View Report
                </Button>

                <Button
                  onClick={handleUpdate}
                  sx={{
                    visibility:
                      hasExistingAssessment && !isUpdating
                        ? "visible"
                        : "hidden",
                    background: "white",
                    color: "#4facfe",
                    border: "2px solid #4facfe",
                    fontWeight: 600,
                    px: 4,
                    py: 1.5,
                    borderRadius: "12px",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    minWidth: "150px",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      background: "#4facfe",
                      color: "white",
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  Update
                </Button>
              </Box>
            )}
            {/* Form Action Buttons */}
            <Box
              sx={{
                display: "flex",
                gap: 2,
                justifyContent: "center",
                mt: 6,
                flexWrap: "wrap",
              }}
            >
              {isUpdating && (
                <Button
                  onClick={() => {
                    setIsUpdating(false);
                    setResponses({});
                    setRecommendation("");
                  }}
                  sx={{
                    background: "white",
                    color: "#6366f1",
                    border: "2px solid #6366f1",
                    fontWeight: 600,
                    px: 4,
                    py: 2,
                    borderRadius: "12px",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    minWidth: "150px",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      background: "#6366f1",
                      color: "white",
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  Cancel Update
                </Button>
              )}
              {(isUpdating || !hasExistingAssessment) && (
                <Button
                  onClick={handleSubmit}
                  disabled={
                    !selectedUserId || Object.keys(responses).length === 0
                  }
                  sx={{
                    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                    color: "white",
                    fontWeight: 600,
                    px: 4,
                    py: 2,
                    borderRadius: "12px",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    minWidth: "150px",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-2px)",
                      boxShadow: "0 10px 25px rgba(99, 102, 241, 0.4)",
                    },
                    "&:disabled": {
                      background: "#e2e8f0",
                      color: "#94a3b8",
                    },
                  }}
                >
                  {isUpdating ? "Save Updates" : "Submit Assessment"}
                </Button>
              )}
            </Box>
          </Box>
        </Box>
      </Box>
      <Dialog
        open={showPdfDialog}
        onClose={() => {
          setShowPdfDialog(false);
          if (pdfUrl) URL.revokeObjectURL(pdfUrl);
        }}
        maxWidth="lg"
        fullWidth
      >
        <DialogContent>
          <iframe
            src={pdfUrl}
            width="100%"
            height="600px"
            title="Assessment Report"
            style={{ border: "none" }}
          />
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default ISAA;
