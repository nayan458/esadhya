import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Grid,
  Button,
  Dialog,
  DialogContent,
  CircularProgress,
  TextField,
  Checkbox,
  FormGroup,
  FormControlLabel,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { API_URL } from "../../../config";
import { useUser } from "../../../contexts/UserContext";
import axiosInstance from "../../../services/axiosInterceptor";

const ReinforceAssessment = () => {

  const { selectedUser, clearSelectedUser } = useUser();
  const [selectedUserId, setselectedUserId] = useState("");
  const [questions, setQuestions] = useState({});
  const [responses, setResponses] = useState({});
  const [loading, setLoading] = useState(true);
  const [hasExistingAssessment, setHasExistingAssessment] = useState(false);
  const [showPdfDialog, setShowPdfDialog] = useState(false);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);

  // Fetch questions from backend
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const response = await axiosInstance.get(
          `/api/assessments/type/ASSESSTYPE_6`
        );
        setQuestions(response.data);
        console.log(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching questions:", error);
        setLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  // useEffect(() => {
  //   const handlechange = async () => {
  //     try {
  //       setselectedUserId(selectedUser.registrationNo);
  //       setResponses({});
  //       setIsUpdating(false);
  //       console.log("id is:", selectedUserId);
  //       await checkExistingAssessment(selectedUser.registrationNo);
  //     } catch (error) {
  //       console.log(error);
  //     }
  //   };
  //   handlechange();
  // }, []);
  
  useEffect(() => {
    const handlechange = async () => {
      try {
        // Use MongoDB _id instead of registrationNo
        const childMongoId = selectedUser?.id || selectedUser?._id;

        if (!childMongoId) {
          console.error('Child MongoDB ID not found');
          return;
        }

        setselectedUserId(childMongoId);
        setResponses({});
        setIsUpdating(false);

        console.log("Child MongoDB ID:", childMongoId);
        console.log("Registration No:", selectedUser?.registrationNo);

        await checkExistingAssessment(childMongoId);

      } catch (error) {
        console.error('Error:', error);
      }
    };
    if (selectedUser) {
      handlechange();
    }
  }, [selectedUser]);

  // Fetch existing assessment for a child
  const fetchExistingAssessment = async (selectedUserId) => {
    try {
      const response = await axiosInstance.get(
        `/api/reinforce-assessments/child/${selectedUserId}`
      );

      if (response.data.responses) {
        const responseObject = {};
        response.data.responses.response.forEach((response) => {
          responseObject[response.subsecid] = response.option;
        });
        setResponses(responseObject);
        setHasExistingAssessment(true);
      } else {
        setResponses({});
        setHasExistingAssessment(false);
      }
    } catch (error) {
      console.error("Error fetching existing assessment:", error);
      setHasExistingAssessment(false);
    }
  };

  // Check if child has existing assessment
  const checkExistingAssessment = async (selectedUserId) => {
    try {
      const response = await axiosInstance.get(
        `/api/reinforce-assessments/child/${selectedUserId}`
      );
      const hasExisting = response.data.responses.response.length > 0;
      setHasExistingAssessment(hasExisting);
      console.log(hasExisting, response.data);
    } catch (error) {
      console.error("Error checking existing assessment:", error);
      setHasExistingAssessment(false);
    }
  };

  const handleChange = async (event) => {
    const childId = event.target.value;
    setselectedUserId(childId);
    setResponses({});
    setIsUpdating(false);
    console.log("id is:", childId);
    await checkExistingAssessment(childId);
  };

  const handleStartUpdate = async () => {
    setIsUpdating(true);
    await fetchExistingAssessment(selectedUserId);
  };

  const handleResponseChange = (subsecId, value, type) => {
    setResponses((prev) => ({
      ...prev,
      [subsecId]: type === "selective" ? (value ? "yes" : "no") : value,
    }));
  };

  const handleViewReport = async () => {
    try {
      const response = await axiosInstance.get(
        `/api/reinforce-assessments/generate/${selectedUserId}?childName=${selectedUser.fullname}`,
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

  const handleSubmit = async () => {
    // Convert responses object back to array format
    const formattedResponses = Object.entries(responses).map(
      ([subsecid, option]) => ({
        subsecid,
        option,
      })
    );

    const submitData = {
      childId: selectedUserId,
      response: formattedResponses,
    };

    try {
      if (isUpdating) {
        console.log("this is the data before submission", submitData);
        await axiosInstance.post(
          `/api/reinforce-assessments/update/${selectedUserId}`,
          submitData
        );
        alert("Assessment updated successfully!");
      } else {
        await axiosInstance.post(
          `/api/reinforce-assessments/submit`,
          submitData
        );
        alert("Assessment submitted successfully!");
      }
      setResponses({});
      setHasExistingAssessment(true);
      setIsUpdating(false);
      await checkExistingAssessment(selectedUserId);
    } catch (error) {
      console.error("Error submitting assessment:", error);
      alert("Error submitting assessment. Please try again.");
    }
  };

  // Render descriptive question with text input
  const renderDescriptiveQuestion = (question, questionIndex) => (
    <Grid size={{ xs: 12, md: 12 }} key={question.subsecid}>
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
            background: "linear-gradient(135deg, #ecfdf5, #ffffff)",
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
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            color: "white",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "0.8rem",
            fontWeight: 700,
          }}
        >
          {questionIndex + 1}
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

        {/* Response Input */}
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
            Enter Response
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={2}
            variant="outlined"
            value={responses[question.subsecid] || ""}
            onChange={(e) =>
              handleResponseChange(
                question.subsecid,
                e.target.value,
                "descriptive"
              )
            }
            placeholder="Enter your response here"
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "10px",
                background: "white",
                "&.Mui-focused fieldset": {
                  borderColor: "#6366f1",
                  boxShadow: "0 0 0 3px rgba(99, 102, 241, 0.1)",
                },
              },
            }}
          />
        </Box>
      </Box>
    </Grid>
  );

  // Render selective questions as checkboxes
  const renderSelectiveQuestions = (questions) => (
    <Box
      sx={{
        background: "white",
        border: "2px solid #e2e8f0",
        borderRadius: "16px",
        p: 4,
        transition: "all 0.3s ease",
        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: "0 15px 30px rgba(0, 0, 0, 0.1)",
          borderColor: "#6366f1",
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 2,
          mb: 3,
        }}
      >
        <Box
          sx={{
            width: 32,
            height: 32,
            background: "linear-gradient(135deg, #10b981, #059669)",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontSize: "1.2rem",
          }}
        >
          ✓
        </Box>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            color: "#1e293b",
          }}
        >
          Use a Check mark to indicate the items preferred
        </Typography>
      </Box>

      <FormGroup>
        <Grid container spacing={2}>
          {questions.map((question, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={question.subsecid}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={responses[question.subsecid] === "yes"}
                    onChange={(e) =>
                      handleResponseChange(
                        question.subsecid,
                        e.target.checked,
                        "selective"
                      )
                    }
                    sx={{
                      color: "#6366f1",
                      "&.Mui-checked": {
                        color: "#10b981",
                      },
                      "&:hover": {
                        backgroundColor: "rgba(99, 102, 241, 0.1)",
                      },
                    }}
                  />
                }
                label={
                  <Typography
                    variant="body2"
                    sx={{
                      fontWeight: 500,
                      color: "#334155",
                      lineHeight: 1.4,
                    }}
                  >
                    {question.subsecname}
                  </Typography>
                }
                sx={{
                  margin: 0,
                  padding: 2,
                  borderRadius: "12px",
                  transition: "all 0.2s ease",
                  "&:hover": {
                    background: "rgba(99, 102, 241, 0.05)",
                  },
                  ...(responses[question.subsecid] === "yes" && {
                    background: "rgba(16, 185, 129, 0.1)",
                    borderLeft: "4px solid #10b981",
                  }),
                }}
              />
            </Grid>
          ))}
        </Grid>
      </FormGroup>
    </Box>
  );

  // Group questions by type within each section
  const renderSectionQuestions = (sectionQuestions) => {
    const descriptiveQuestions = sectionQuestions.filter(
      (q) => q.typeofsubsection === "descriptive"
    );
    const selectiveQuestions = sectionQuestions.filter(
      (q) => q.typeofsubsection === "selective"
    );

    return (
      <Box sx={{ p: 1 }}>
        {/* Descriptive Questions */}
        {descriptiveQuestions.length > 0 && (
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {descriptiveQuestions.map((question, index) =>
              renderDescriptiveQuestion(question, index)
            )}
          </Grid>
        )}

        {/* Selective Questions */}
        {selectiveQuestions.length > 0 && (
          <Box sx={{ mt: descriptiveQuestions.length > 0 ? 4 : 0 }}>
            {renderSelectiveQuestions(selectiveQuestions)}
          </Box>
        )}
      </Box>
    );
  };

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
    <Box
      sx={{
        minHeight: "80vh",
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
          {/* Animated Header Section */}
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
              Reinforcer Assessment
            </Typography>
            <Typography
              variant="h6"
              sx={{
                opacity: 0.9,
                position: "relative",
                zIndex: 1,
              }}
            >
              Knowing the Reinforcements for the child
            </Typography>
          </Box>

          {/* Content Container */}
          <Box sx={{ p: 4 }}>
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

            {/* Action Buttons for Existing Assessment */}
            {hasExistingAssessment && !isUpdating && !loading && (
              <Box
                sx={{
                  display: "flex",
                  gap: 2,
                  justifyContent: "center",
                  mb: 4,
                  flexWrap: "wrap",
                }}
              >
                <Button
                  onClick={handleViewReport}
                  sx={{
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
                  onClick={handleStartUpdate}
                  sx={{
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

            {/* Assessment Sections */}
            {(!hasExistingAssessment || isUpdating) && !loading && (
              <Box sx={{ mb: 4 }}>
                {Object.entries(questions).map(
                  ([section, sectionQuestions], sectionIndex) => (
                    <Accordion
                      key={section}
                      // defaultExpanded={isUpdating}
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
                        }}
                      >
                        <Typography
                          variant="h5"
                          sx={{
                            fontWeight: 600,
                            position: "relative",
                            zIndex: 1,
                          }}
                        >
                          {section}
                        </Typography>
                      </AccordionSummary>

                      {/* Section Questions */}
                      <AccordionDetails sx={{ p: 3 }}>
                        {renderSectionQuestions(sectionQuestions)}
                      </AccordionDetails>
                    </Accordion>
                  )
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
                      variant="outlined"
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
                      Cancel
                    </Button>
                  )}
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={handleSubmit}
                    disabled={Object.keys(responses).length === 0}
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
                    {isUpdating ? "Update Assessment" : "Submit Assessment"}
                  </Button>
                </Box>
              </Box>
            )}
          </Box>
        </Box>
      </Box>

      {/* PDF Dialog */}
      <Dialog
        open={showPdfDialog}
        onClose={() => {
          setShowPdfDialog(false);
          URL.revokeObjectURL(pdfUrl);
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

export default ReinforceAssessment;
