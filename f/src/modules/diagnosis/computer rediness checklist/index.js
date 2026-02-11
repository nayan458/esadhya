import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  Select,
  MenuItem,
  FormControl,
  Grid,
  Button,
  Dialog,
  DialogContent,
  CircularProgress,
} from "@mui/material";
import { API_URL } from "../../../config";
import { useUser } from "../../../contexts/UserContext";
import axiosInstance from "../../../services/axiosInterceptor";

const ComputerReadinessChecklist = () => {
  const { selectedUser, clearSelectedUser } = useUser();

  const [selectedUserId, setselectedUserId] = useState("");
  const [questions, setQuestions] = useState({});
  const [responses, setResponses] = useState({});
  const [loading, setLoading] = useState(true);
  const [hasExistingAssessment, setHasExistingAssessment] = useState(false);
  const [showPdfDialog, setShowPdfDialog] = useState(false);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);

  // Stats for the modern UI
  const [stats, setStats] = useState({
    yes: 0,
    sometimes: 0,
    no: 0,
    completion: 0,
  });

  // Calculate stats whenever responses change
  useEffect(() => {
    const responseValues = Object.values(responses);
    const totalQuestions = Object.values(questions).flat().length;
    const completedResponses = responseValues.filter((r) => r !== "").length;

    setStats({
      yes: responseValues.filter((r) => r === "yes").length,
      sometimes: responseValues.filter((r) => r === "sometimes").length,
      no: responseValues.filter((r) => r === "no").length,
      completion:
        totalQuestions > 0
          ? Math.round((completedResponses / totalQuestions) * 100)
          : 0,
    });
  }, [responses, questions]);

  // Fetch initial questions
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const response = await axiosInstance.get(
          `/api/assessments/type/ASSESSTYPE_10`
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
  //   const handleChange = async () => {
  //     try {
  //       setselectedUserId(selectedUser.registrationNo);
  //       setResponses({});
  //       setIsUpdating(false);
  //       await checkExistingAssessment(selectedUser.registrationNo);
  //     } catch (error) {
  //       console.log(error);
  //     }
  //   };
  //   handleChange();
  // }, []);

  useEffect(() => {
    const handleChange = async () => {
      try {
        // Use MongoDB _id instead of registrationNo
        const childMongoId = selectedUser?.id || selectedUser?._id;

        if (!childMongoId) {
          console.error('Child MongoDB ID not found');
          return;
        }

        console.log('Using Child MongoDB ID:', childMongoId);

        setselectedUserId(childMongoId);
        setResponses({});
        setIsUpdating(false);
        await checkExistingAssessment(childMongoId);

      } catch (error) {
        console.error('❌ Error:', error);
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
        `/api/computer-rediness/child/${selectedUserId}`
      );
      setHasExistingAssessment(response.data);
    } catch (error) {
      console.error("Error checking existing assessment:", error);
    }
  };

  // Handle update button click
  const handleUpdate = async () => {
    setLoading(true);
    try {
      const response = await axiosInstance.get(
        `/api/computer-rediness/existing-computer-rediness/${selectedUserId}`
      );

      if (response.data) {
        if (response.data.questions) {
          setQuestions(response.data.questions);
        }

        if (response.data.responses) {
          const responseObject = {};
          response.data.responses.responses.forEach((response) => {
            responseObject[response.subsecid] = response.option;
          });
          setResponses(responseObject);
        }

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
        `/api/computer-rediness/generate/${selectedUserId}?childName=${selectedUser.fullname}`,
        { responseType: "blob" }
      );

      const pdfBlob = new Blob([response.data], { type: "application/pdf" });
      const pdfUrl = URL.createObjectURL(pdfBlob);
      setPdfUrl(pdfUrl);
      setShowPdfDialog(true);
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
    };

    try {
      await axiosInstance.post(`/api/computer-rediness/submit`, submitData);
      if (isUpdating) alert("Assessment updated successfully!");
      else alert("Assessment submitted successfully!");
      setShowPdfDialog(false);
      setPdfUrl(null);
      setResponses({});
      setHasExistingAssessment(true);
      setIsUpdating(false);
    } catch (error) {
      console.error("Error updating assessment:", error);
      alert("Error updating assessment. Please try again.");
    }
  };

  // Clear all responses
  const clearAll = () => {
    if (window.confirm("Are you sure you want to clear all responses?")) {
      setResponses({});
    }
  };

  const responseOptions = ["YES", "NO", "SOMETIMES"];

  if (!selectedUser) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          background:
            // "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #06b6d4 100%)",
            "linear-gradient(135deg, #00f260 0%, #0575e6 50%, #ff3cac 75%, #ff5e62 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: 2,
        }}
      >
        <Box
          sx={{
            background: "rgba(255, 255, 255, 0.95)",
            backdropFilter: "blur(20px)",
            borderRadius: "20px",
            p: 4,
            textAlign: "center",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            boxShadow: "0 25px 50px rgba(0, 0, 0, 0.15)",
          }}
        >
          <Typography variant="h6" sx={{ color: "#334155" }}>
            Please select a child to continue.
          </Typography>
        </Box>
      </Box>
    );
  }

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          background:
            "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #06b6d4 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CircularProgress sx={{ color: "white" }} />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "80vh",
        // background:
        //   "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #06b6d4 100%)",
        borderRadius: "10px",
      }}
    >
      <Box
        sx={{
          maxWidth: "xl",
          margin: "0 auto",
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
          {/* Header */}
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
              Computer Readiness Assessment
            </Typography>
            <Typography
              variant="h6"
              sx={{
                opacity: 0.9,
                position: "relative",
                zIndex: 1,
              }}
            >
              Pre-Requisite Skills
            </Typography>
          </Box>

          {/* Content */}
          <Box sx={{ p: 4 }}>
            {selectedUser && (
              <>
                {/* Stats Summary */}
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
                    <Grid container spacing={2}>
                      <Grid size={{ xs: 6, sm: 3 }}>
                        <Box
                          sx={{
                            textAlign: "center",
                            p: 2,
                            borderRadius: "12px",
                            background: "rgba(255, 255, 255, 0.8)",
                          }}
                        >
                          <Typography
                            variant="h3"
                            sx={{ fontWeight: 700, color: "#10b981", mb: 0.5 }}
                          >
                            {stats.yes}
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{ color: "#64748b", fontWeight: 500 }}
                          >
                            YES
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid size={{ xs: 6, sm: 3 }}>
                        <Box
                          sx={{
                            textAlign: "center",
                            p: 2,
                            borderRadius: "12px",
                            background: "rgba(255, 255, 255, 0.8)",
                          }}
                        >
                          <Typography
                            variant="h3"
                            sx={{ fontWeight: 700, color: "#f59e0b", mb: 0.5 }}
                          >
                            {stats.sometimes}
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{ color: "#64748b", fontWeight: 500 }}
                          >
                            SOMETIMES
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid size={{ xs: 6, sm: 3 }}>
                        <Box
                          sx={{
                            textAlign: "center",
                            p: 2,
                            borderRadius: "12px",
                            background: "rgba(255, 255, 255, 0.8)",
                          }}
                        >
                          <Typography
                            variant="h3"
                            sx={{ fontWeight: 700, color: "#ef4444", mb: 0.5 }}
                          >
                            {stats.no}
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{ color: "#64748b", fontWeight: 500 }}
                          >
                            NO
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid size={{ xs: 6, sm: 3 }}>
                        <Box
                          sx={{
                            textAlign: "center",
                            p: 2,
                            borderRadius: "12px",
                            background: "rgba(255, 255, 255, 0.8)",
                          }}
                        >
                          <Typography
                            variant="h3"
                            sx={{ fontWeight: 700, color: "#334155", mb: 0.5 }}
                          >
                            {stats.completion}%
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{ color: "#64748b", fontWeight: 500 }}
                          >
                            COMPLETED
                          </Typography>
                        </Box>
                      </Grid>
                    </Grid>
                  </Box>
                )}

                {/* Progress Bar */}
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

                {/* Buttons container */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    gap: 2,
                    mb: 4,
                    mt: 4,
                    minHeight: "60px",
                  }}
                >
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

                {/* Form section */}
                {(isUpdating || !hasExistingAssessment) && (
                  <Box>
                    {/* Skills Grid */}
                    <Grid container spacing={3} sx={{ mb: 4 }}>
                      {Object.entries(questions).map(
                        ([section, sectionQuestions]) =>
                          sectionQuestions.map((question, index) => (
                            <Grid
                              size={{ xs: 12, md: 12 }}
                              key={question.subsecid}
                            >
                              <Box
                                sx={{
                                  display: "flex",
                                  flexDirection: "column",
                                  background:
                                    "linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)",
                                  border: "2px solid #e2e8f0",
                                  borderRadius: "16px",
                                  p: 1,
                                  transition: "all 0.3s ease",
                                  position: "relative",
                                  overflow: "hidden",
                                  minHeight: "200px",
                                  "&:hover": {
                                    transform: "translateY(-4px)",
                                    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)",
                                    borderColor: "#6366f1",
                                    "&::before": {
                                      opacity: 1,
                                    },
                                  },
                                  "&::before": {
                                    content: '""',
                                    position: "absolute",
                                    top: 0,
                                    left: 0,
                                    width: "4px",
                                    height: "100%",
                                    background:
                                      "linear-gradient(135deg, #6366f1, #8b5cf6)",
                                    opacity: 0,
                                    transition: "opacity 0.3s ease",
                                  },
                                }}
                              >
                                <Box
                                  sx={{
                                    display: "flex",
                                    flexDirection: "column",
                                    flexGrow: 1,
                                    alignItems: "center",
                                    justifyContent: "center",
                                    width: "32px",
                                    height: "32px",
                                    background:
                                      "linear-gradient(135deg, #6366f1, #8b5cf6)",
                                    color: "white",
                                    borderRadius: "50%",
                                    fontWeight: 700,
                                    fontSize: "0.9rem",
                                    mb: 2,
                                  }}
                                >
                                  {index + 1}
                                </Box>

                                <Typography
                                  variant="body1"
                                  sx={{
                                    fontWeight: 600,
                                    color: "#1e293b",
                                    mb: 2,
                                    lineHeight: 1.4,
                                    fontSize: "1.1rem",
                                  }}
                                >
                                  {question.subsecname}
                                </Typography>

                                <Box sx={{ mt: 2 }}>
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
                                        ...(responses[question.subsecid] ===
                                          "yes" && {
                                          borderColor: "#10b981",
                                          background:
                                            "linear-gradient(135deg, #ecfdf5, #ffffff)",
                                        }),
                                        ...(responses[question.subsecid] ===
                                          "sometimes" && {
                                          borderColor: "#f59e0b",
                                          background:
                                            "linear-gradient(135deg, #fffbeb, #ffffff)",
                                        }),
                                        ...(responses[question.subsecid] ===
                                          "no" && {
                                          borderColor: "#ef4444",
                                          background:
                                            "linear-gradient(135deg, #fef2f2, #ffffff)",
                                        }),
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
                          ))
                      )}
                    </Grid>

                    {/* Action Buttons */}
                    <Box
                      sx={{
                        display: "flex",
                        gap: 2,
                        justifyContent: "center",
                        mt: 6,
                        flexWrap: "wrap",
                      }}
                    >
                      <Button
                        onClick={clearAll}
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
                        Clear All
                      </Button>

                      {isUpdating && (
                        <Button
                          onClick={() => {
                            setIsUpdating(false);
                            setResponses({});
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

                      <Button
                        onClick={handleSubmit}
                        disabled={
                          !selectedUserId || Object.keys(responses).length === 0
                        }
                        sx={{
                          background:
                            "linear-gradient(135deg, #6366f1, #8b5cf6)",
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
                        {isUpdating ? "Save Updates" : "Save Assessment"}
                      </Button>
                    </Box>
                  </Box>
                )}
              </>
            )}
          </Box>
        </Box>
      </Box>

      {/* PDF Dialog */}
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

export default ComputerReadinessChecklist;
