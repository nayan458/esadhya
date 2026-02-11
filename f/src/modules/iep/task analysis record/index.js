import {
  TextField,
  MenuItem,
  TableContainer,
  Table,
  TableRow,
  TableCell,
  TableHead,
  Paper,
  TableBody,
  Button,
  Box,
  Typography,
  CircularProgress,
  useMediaQuery,
  useTheme,
  Grid,
  Card,
  CardContent,
  Chip,
  Stack,
  Container,
  IconButton,
  Tooltip,
  Alert,
  AlertTitle,
} from "@mui/material";
import {
  Assessment as AssessmentIcon,
  School as SchoolIcon,
  Task as TaskIcon,
  Timeline as TimelineIcon,
  CheckCircle as CheckCircleIcon,
  Warning as WarningIcon,
  Info as InfoIcon,
  Assignment as AssignmentIcon,
} from "@mui/icons-material";
import React, { useEffect, useState } from "react";
import { API_URL } from "../../../config";
import axios, { all } from "axios";
import { useUser } from "../../../contexts/UserContext";
import axiosInstance from "../../../services/axiosInterceptor";

function TaskAnalysisRecord() {
  // const { selectedUser, clearSelectedUser } = useUser();
  // const registrationNo = selectedUser?.registrationNo;
  const { selectedUser, clearSelectedUser } = useUser();
  const childId = selectedUser?.id;  // ✅ Use MongoDB ID
  const registrationNo = selectedUser?.registrationNo;  // Keep for display if needed
  const [allgoals, setAllGoals] = useState([]);
  const [subtasks, setSubtasks] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formdata, setFormData] = useState({});
  const [selectedgoaldata, setSelectedGoalData] = useState({
    domain: "",
    annualgoal: "",
    shorttermgoal: "",
  });
  const [currentResponses, setCurrentResponses] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [candone, setCanDone] = useState(true);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const isTablet = useMediaQuery(theme.breakpoints.down("lg"));

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Color scheme
  const colors = {
    primary: "#667eea",
    secondary: "#764ba2",
    success: "#10b981",
    warning: "#f59e0b",
    error: "#ef4444",
    info: "#3b82f6",
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    cardGradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    successGradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    warningGradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
  };

  // Response options with colors
  const responseOptions = [
    { value: "+", label: "Yes", color: "#10b981", icon: "✓" },
    { value: "C", label: "Occasional cues", color: "#3b82f6", icon: "💡" },
    { value: "VP", label: "Verbal Prompt", color: "#8b5cf6", icon: "🗣️" },
    { value: "GP", label: "Gestural Prompt", color: "#f59e0b", icon: "👋" },
    { value: "MP", label: "Modelling Prompt", color: "#ef4444", icon: "👥" },
    { value: "PP", label: "Physical Prompt", color: "#06b6d4", icon: "🤝" },
  ];

  // Fetch all goals when component mounts or registrationNo changes
  useEffect(() => {
    // if (!registrationNo) return;

    // setLoading(true);
    // let config = {
    //   method: "get",
    //   maxBodyLength: Infinity,
    //   url: `/api/getieppartb/shorttermgoals/completed/${registrationNo}`,
    //   headers: {},
    // };

    if (!childId) return;  // ✅ Changed

    setLoading(true);
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: `/api/getieppartb/shorttermgoals/completed/${childId}`,  // ✅ Use childId
      headers: {},
    };

    axiosInstance
      .request(config)
      .then((response) => {
        console.log("API Response:", response.data);
        setAllGoals(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("API Error:", error);
        setLoading(false);
      });
  }, [childId]);

  // Fetch subtasks whenever the selectedgoaldata.shorttermgoal changes
  useEffect(() => {
    // if (!registrationNo || !selectedgoaldata.shorttermgoal) return;

    // console.log("Fetching subtasks for:", selectedgoaldata.shorttermgoal);

    // let config = {
    //   method: "get",
    //   maxBodyLength: Infinity,
    //   url: `/api/get/iep/shorttermgoal/completetiondate/${registrationNo}/${selectedgoaldata.shorttermgoal}`,
    //   headers: {},
    // };

    if (!childId || !selectedgoaldata.shorttermgoal) return;  // ✅ Changed

    console.log("Fetching subtasks for:", selectedgoaldata.shorttermgoal);

    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: `/api/get/iep/shorttermgoal/completetiondate/${childId}/${selectedgoaldata.shorttermgoal}`,  // ✅ Use childId
      headers: {},
    };

    axiosInstance
      .request(config)
      .then((response) => {
        console.log(JSON.stringify(response.data));
        const completionDate = new Date(response.data);
        completionDate.setHours(0, 0, 0, 0);
        if (today > completionDate) {
          setCanDone(false);
        } else {
          setCanDone(true);
        }
      })
      .catch((error) => {
        console.log(error);
      });

    setLoading(true);
    setCurrentResponses({});

    // let config1 = {
    //   method: "get",
    //   maxBodyLength: Infinity,
    //   url: `/api/iepsubtasks/getsubtasks/${registrationNo}/${selectedgoaldata.shorttermgoal}`,
    //   headers: {},
    // };
    let config1 = {
      method: "get",
      maxBodyLength: Infinity,
      url: `/api/iepsubtasks/getsubtasks/${childId}/${selectedgoaldata.shorttermgoal}`,  // ✅ Use childId
      headers: {},
    };

    axiosInstance
      .request(config1)
      .then((response) => {
        const responseData = response.data;
        console.log("Subtasks response:", JSON.stringify(responseData));

        if (Array.isArray(responseData)) {
          setSubtasks(responseData);
        } else if (responseData && typeof responseData === "object") {
          setSubtasks(responseData.data || []);
        } else {
          setSubtasks([]);
        }

        fetchPreviousSessions();
      })
      .catch((error) => {
        console.log("Error fetching subtasks:", error);
        setSubtasks([]);
        setLoading(false);
      });
    // }, [registrationNo, selectedgoaldata.shorttermgoal]);
  }, [childId, selectedgoaldata.shorttermgoal]);  // ✅ Changed

  const fetchPreviousSessions = () => {
    // if (!registrationNo || !selectedgoaldata.shorttermgoal) {
    //   setLoading(false);
    //   return;
    // }

    if (!childId || !selectedgoaldata.shorttermgoal) {  // ✅ Changed
      setLoading(false);
      return;
    }

    axiosInstance
      // .get(
      //   `/api/sessions/${registrationNo}/${selectedgoaldata.shorttermgoal}`
      // )
      .get(
        `/api/sessions/${childId}/${selectedgoaldata.shorttermgoal}`  // ✅ Use childId
      )
      .then((response) => {
        console.log("Previous sessions:", response.data);
        setSessions(response.data || []);
        setLoading(false);
      })
      .catch((error) => {
        console.log("Error fetching previous sessions:", error);
        setSessions([]);
        setLoading(false);
      });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleGoalSelection = (e) => {
    const { value } = e.target;
    const selectedGoal = allgoals.find((goal) => goal.shorttermgoal === value);

    if (selectedGoal) {
      setSelectedGoalData({
        domain: selectedGoal.domain || "",
        annualgoal: selectedGoal.annualgoal || "",
        shorttermgoal: selectedGoal.shorttermgoal || "",
      });

      setFormData((prev) => ({
        ...prev,
        domain: selectedGoal.domain || "",
        annualgoal: selectedGoal.annualgoal || "",
        shorttermgoal: selectedGoal.shorttermgoal || "",
      }));
    } else {
      setSelectedGoalData({
        domain: "",
        annualgoal: "",
        shorttermgoal: "",
      });
    }

    setCurrentResponses({});
  };

  const handleResponseChange = (subtaskId, value) => {
    setCurrentResponses((prev) => ({
      ...prev,
      [subtaskId]: value,
    }));
  };

  const handleSubmitSession = () => {
    // if (!registrationNo || !selectedgoaldata.shorttermgoal) return;

    // const hasAtLeastOneResponse = Object.keys(currentResponses).length > 0;

    // if (!hasAtLeastOneResponse) {
    //   alert("Please provide at least one response");
    //   return;
    // }

    // setIsSubmitting(true);

    // const sessionData = {
    //   registrationNo: registrationNo,
    //   shorttermgoal: selectedgoaldata.shorttermgoal,
    //   sessionDate: new Date().toISOString(),
    //   responses: subtasks
    //     .map((subtask) => {
    //       const subtaskId = getSubtaskId(subtask);
    //       return {
    //         subtaskId: subtaskId,
    //         subtaskText: getSubtaskText(subtask),
    //         response: currentResponses[subtaskId] || "",
    //       };
    //     })
    //     .filter((response) => response.response),
    // };

    if (!childId || !selectedgoaldata.shorttermgoal) return;  // ✅ Changed

    const hasAtLeastOneResponse = Object.keys(currentResponses).length > 0;

    if (!hasAtLeastOneResponse) {
      alert("Please provide at least one response");
      return;
    }

    setIsSubmitting(true);

    const sessionData = {
      childId: childId,  // ✅ Use childId instead of registrationNo
      shorttermgoal: selectedgoaldata.shorttermgoal,
      sessionDate: new Date().toISOString(),
      responses: subtasks
        .map((subtask) => {
          const subtaskId = getSubtaskId(subtask);
          return {
            subtaskId: subtaskId,
            subtaskText: getSubtaskText(subtask),
            response: currentResponses[subtaskId] || "",
          };
        })
        .filter((response) => response.response),
    };

    console.log("✅ Session data to submit:", sessionData);

    axiosInstance
      .post(`/api/submit-session`, sessionData)
      .then((response) => {
        console.log("Session submitted successfully:", response.data);
        fetchPreviousSessions();
        setCurrentResponses({});
        setIsSubmitting(false);
      })
      .catch((error) => {
        console.error("Error submitting session:", error);
        alert("Failed to submit session. Please try again.");
        setIsSubmitting(false);
      });
  };

  const getSubtaskId = (subtask) => {
    if (typeof subtask === "string") return subtask;
    return (
      subtask._id || subtask.id || subtask.subtaskId || JSON.stringify(subtask)
    );
  };

  const getSubtaskText = (subtask) => {
    if (typeof subtask === "string") return subtask;
    return subtask.subtask || subtask.name || subtask.text || "N/A";
  };

  const getResponseColor = (response) => {
    const option = responseOptions.find((opt) => opt.value === response);
    return option ? option.color : "#6b7280";
  };

  const getResponseIcon = (response) => {
    const option = responseOptions.find((opt) => opt.value === response);
    return option ? option.icon : "";
  };

  if (allgoals.length === 0) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Card
          sx={{
            background: colors.warningGradient,
            borderRadius: 4,
            boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
            border: "1px solid rgba(255,255,255,0.2)",
          }}
        >
          <CardContent sx={{ textAlign: "center", py: 6 }}>
            <WarningIcon sx={{ fontSize: 80, color: "white", mb: 2 }} />
            <Typography
              variant="h5"
              sx={{ color: "white", fontWeight: "bold", mb: 2 }}
            >
              No Short Term Goals Available
            </Typography>
            <Typography variant="body1" sx={{ color: "rgba(255,255,255,0.9)" }}>
              Please complete IEP Part-B first to access task analysis records.
            </Typography>
          </CardContent>
        </Card>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4, textAlign: "center" }}>
        <Typography
          variant={isMobile ? "h5" : "h4"}
          sx={{
            background: colors.gradient,
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontWeight: "bold",
            mb: 1,
          }}
        >
          Task Analysis Record
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Track progress and manage assessment sessions
        </Typography>
      </Box>

      {/* Goal Selection Card */}
      <Card
        sx={{
          mb: 3,
          borderRadius: 3,
          background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
          boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
          border: "1px solid rgba(102, 126, 234, 0.1)",
        }}
      >
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
            <AssessmentIcon
              sx={{ color: colors.primary, mr: 2, fontSize: 28 }}
            />
            <Typography
              variant="h6"
              sx={{ fontWeight: "bold", color: colors.primary }}
            >
              Goal Selection & Information
            </Typography>
          </Box>

          <Grid container spacing={3}>
            <Grid size={{ xs: 12 }}>
              <TextField
                label="Short Term Goal"
                name="shorttermgoal"
                select
                value={selectedgoaldata.shorttermgoal || ""}
                onChange={handleGoalSelection}
                fullWidth
                variant="outlined"
                disabled={loading}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    "&:hover fieldset": {
                      borderColor: colors.primary,
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: colors.primary,
                    },
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    color: colors.primary,
                  },
                }}
              >
                {allgoals.length > 0 ? (
                  allgoals.map((goal, index) => (
                    <MenuItem key={index} value={goal.shorttermgoal}>
                      <Box sx={{ display: "flex", alignItems: "center" }}>
                        <TaskIcon sx={{ mr: 1, color: colors.info }} />
                        {goal.shorttermgoal}
                      </Box>
                    </MenuItem>
                  ))
                ) : (
                  <MenuItem disabled>No goals available</MenuItem>
                )}
              </TextField>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                label="Domain"
                name="domain"
                value={selectedgoaldata.domain || ""}
                onChange={handleChange}
                fullWidth
                variant="outlined"
                InputProps={{
                  readOnly: true,
                  startAdornment: (
                    <SchoolIcon sx={{ mr: 1, color: colors.secondary }} />
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    backgroundColor: "#f8fafc",
                  },
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                label="Annual Goal"
                name="annualgoal"
                value={selectedgoaldata.annualgoal || ""}
                onChange={handleChange}
                fullWidth
                variant="outlined"
                InputProps={{
                  readOnly: true,
                  startAdornment: (
                    <TimelineIcon sx={{ mr: 1, color: colors.success }} />
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    backgroundColor: "#f8fafc",
                  },
                }}
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Expiry Warning */}
      {!candone && (
        <Alert
          severity="error"
          sx={{ mb: 3, borderRadius: 2 }}
          icon={<WarningIcon />}
        >
          <AlertTitle sx={{ fontWeight: "bold" }}>Session Expired</AlertTitle>
          The completion date has expired so no further sessions can be
          conducted.
          <br />
          <strong>Solution:</strong> Update the completion date in IEP Part-B to
          continue.
        </Alert>
      )}

      {/* Loading State */}
      {loading && (
        <Card sx={{ mb: 3, borderRadius: 3 }}>
          <CardContent sx={{ textAlign: "center", py: 6 }}>
            <CircularProgress size={60} sx={{ color: colors.primary, mb: 2 }} />
            <Typography variant="h6" color="text.secondary">
              Loading task analysis data...
            </Typography>
          </CardContent>
        </Card>
      )}

      {/* Sessions Table */}
      {!loading && selectedgoaldata.shorttermgoal && (
        <Card
          sx={{
            borderRadius: 3,
            background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
            boxShadow: "0 15px 35px rgba(0,0,0,0.1)",
            overflow: "hidden",
          }}
        >
          <CardContent sx={{ p: 0 }}>
            {/* Table Header */}
            <Box
              sx={{
                background: colors.gradient,
                p: 3,
                color: "white",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 2,
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <AssignmentIcon sx={{ mr: 2, fontSize: 28 }} />
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                      Task Analysis Sessions
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.9 }}>
                      {sessions.length > 0
                        ? `${sessions.length} previous session${sessions.length > 1 ? "s" : ""
                        } recorded`
                        : "No previous sessions recorded"}
                    </Typography>
                  </Box>
                </Box>
                <Chip
                  label={`${subtasks.length} Subtasks`}
                  sx={{
                    backgroundColor: "rgba(255,255,255,0.2)",
                    color: "white",
                    fontWeight: "bold",
                  }}
                />
              </Box>
            </Box>

            {/* Table */}
            <Box sx={{ overflowX: "auto" }}>
              <Table sx={{ minWidth: isMobile ? 800 : "auto" }}>
                <TableHead>
                  <TableRow sx={{ backgroundColor: "#f8fafc" }}>
                    <TableCell
                      sx={{
                        fontWeight: "bold",
                        color: colors.primary,
                        borderRight: "1px solid #e2e8f0",
                      }}
                    >
                      Sr.No
                    </TableCell>
                    <TableCell
                      sx={{
                        fontWeight: "bold",
                        color: colors.primary,
                        borderRight: "1px solid #e2e8f0",
                        minWidth: 250,
                      }}
                    >
                      Subtasks
                    </TableCell>
                    {sessions.map((session, idx) => (
                      <TableCell
                        key={idx}
                        align="center"
                        sx={{
                          fontWeight: "bold",
                          color: colors.secondary,
                          borderRight: "1px solid #e2e8f0",
                          minWidth: 120,
                        }}
                      >
                        <Box>
                          <Typography
                            variant="body2"
                            sx={{ fontWeight: "bold" }}
                          >
                            Session {idx + 1}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {new Date(session.sessionDate).toLocaleDateString()}
                          </Typography>
                        </Box>
                      </TableCell>
                    ))}
                    {candone && (
                      <TableCell
                        align="center"
                        sx={{
                          fontWeight: "bold",
                          color: colors.success,
                          minWidth: 150,
                          background:
                            "linear-gradient(135deg, #ecfdf5 0%, #f0fdf4 100%)",
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <CheckCircleIcon sx={{ mr: 1, fontSize: 20 }} />
                          Current Session
                        </Box>
                      </TableCell>
                    )}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {subtasks.length > 0 ? (
                    subtasks.map((subtask, index) => {
                      const subtaskId = getSubtaskId(subtask);
                      return (
                        <TableRow
                          key={index}
                          sx={{
                            "&:nth-of-type(odd)": {
                              backgroundColor: "rgba(102, 126, 234, 0.02)",
                            },
                            "&:hover": {
                              backgroundColor: "rgba(102, 126, 234, 0.05)",
                            },
                          }}
                        >
                          <TableCell
                            sx={{
                              fontWeight: "bold",
                              color: colors.primary,
                              borderRight: "1px solid #e2e8f0",
                            }}
                          >
                            {index + 1}
                          </TableCell>
                          <TableCell sx={{ borderRight: "1px solid #e2e8f0" }}>
                            <Typography
                              variant="body2"
                              sx={{ lineHeight: 1.4 }}
                            >
                              {getSubtaskText(subtask)}
                            </Typography>
                          </TableCell>

                          {/* Previous session responses */}
                          {sessions.map((session, sessionIdx) => {
                            const response = session.responses?.find(
                              (r) =>
                                r.subtaskId === subtaskId ||
                                r.subtaskText === getSubtaskText(subtask)
                            );
                            const responseValue = response
                              ? response.response
                              : "-";

                            return (
                              <TableCell
                                key={sessionIdx}
                                align="center"
                                sx={{ borderRight: "1px solid #e2e8f0" }}
                              >
                                {responseValue !== "-" ? (
                                  <Chip
                                    label={`${getResponseIcon(
                                      responseValue
                                    )} ${responseValue}`}
                                    size="small"
                                    sx={{
                                      backgroundColor:
                                        getResponseColor(responseValue),
                                      color: "white",
                                      fontWeight: "bold",
                                      minWidth: 60,
                                    }}
                                  />
                                ) : (
                                  <Typography color="text.secondary">
                                    -
                                  </Typography>
                                )}
                              </TableCell>
                            );
                          })}

                          {/* Current session input */}
                          {candone && (
                            <TableCell
                              align="center"
                              sx={{
                                background:
                                  "linear-gradient(135deg, #ecfdf5 0%, #f0fdf4 100%)",
                              }}
                            >
                              <TextField
                                select
                                value={currentResponses[subtaskId] || ""}
                                onChange={(e) =>
                                  handleResponseChange(
                                    subtaskId,
                                    e.target.value
                                  )
                                }
                                size="small"
                                sx={{
                                  minWidth: 120,
                                  "& .MuiOutlinedInput-root": {
                                    borderRadius: 2,
                                    "&:hover fieldset": {
                                      borderColor: colors.success,
                                    },
                                    "&.Mui-focused fieldset": {
                                      borderColor: colors.success,
                                    },
                                  },
                                }}
                              >
                                <MenuItem value="">
                                  <em>Select</em>
                                </MenuItem>
                                {responseOptions.map((option, idx) => (
                                  <MenuItem key={idx} value={option.value}>
                                    <Box
                                      sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 1,
                                      }}
                                    >
                                      <span>{option.icon}</span>
                                      <span>{option.value}</span>
                                    </Box>
                                  </MenuItem>
                                ))}
                              </TextField>
                            </TableCell>
                          )}
                        </TableRow>
                      );
                    })
                  ) : (
                    <TableRow>
                      <TableCell
                        colSpan={sessions.length + (candone ? 4 : 3)}
                        align="center"
                        sx={{ py: 6 }}
                      >
                        <InfoIcon
                          sx={{ fontSize: 48, color: "#94a3b8", mb: 2 }}
                        />
                        <Typography variant="h6" color="text.secondary">
                          No subtasks available
                        </Typography>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </Box>

            {/* Submit Button */}
            {candone && subtasks.length > 0 && (
              <Box
                sx={{ p: 3, textAlign: "right", backgroundColor: "#f8fafc" }}
              >
                <Button
                  variant="contained"
                  onClick={handleSubmitSession}
                  disabled={isSubmitting || subtasks.length === 0}
                  sx={{
                    background: colors.successGradient,
                    borderRadius: 3,
                    px: 4,
                    py: 1.5,
                    fontWeight: "bold",
                    fontSize: "1rem",
                    boxShadow: "0 8px 20px rgba(16, 185, 129, 0.3)",
                    "&:hover": {
                      background: colors.successGradient,
                      transform: "translateY(-2px)",
                      boxShadow: "0 12px 25px rgba(16, 185, 129, 0.4)",
                    },
                    "&:disabled": {
                      background: "#94a3b8",
                      boxShadow: "none",
                    },
                  }}
                  startIcon={
                    isSubmitting ? (
                      <CircularProgress size={20} color="inherit" />
                    ) : (
                      <CheckCircleIcon />
                    )
                  }
                >
                  {isSubmitting ? "Submitting..." : "Submit Session"}
                </Button>
              </Box>
            )}
          </CardContent>
        </Card>
      )}

      {/* Legend Card */}
      {selectedgoaldata.shorttermgoal && (
        <Card
          sx={{
            mt: 3,
            borderRadius: 3,
            background: "linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)",
            boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
              <InfoIcon sx={{ color: colors.info, mr: 2, fontSize: 24 }} />
              <Typography
                variant="h6"
                sx={{ fontWeight: "bold", color: colors.info }}
              >
                Response Legend
              </Typography>
            </Box>

            <Grid container spacing={2}>
              {responseOptions.map((option, index) => (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      p: 2,
                      borderRadius: 2,
                      backgroundColor: "rgba(255,255,255,0.7)",
                      border: `2px solid ${option.color}20`,
                      transition: "all 0.3s ease",
                      "&:hover": {
                        backgroundColor: `${option.color}10`,
                        transform: "translateY(-2px)",
                        boxShadow: `0 8px 20px ${option.color}20`,
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: "50%",
                        backgroundColor: option.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mr: 2,
                        fontSize: "1.2rem",
                      }}
                    >
                      {option.icon}
                    </Box>
                    <Box>
                      <Typography
                        variant="body1"
                        sx={{ fontWeight: "bold", color: option.color }}
                      >
                        {option.value}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {option.label}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </Card>
      )}
    </Container>
  );
}

export default TaskAnalysisRecord;
