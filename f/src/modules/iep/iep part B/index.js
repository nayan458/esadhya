import React, { useEffect, useState } from "react";
import {
  Grid,
  TextField,
  MenuItem,
  Button,
  InputLabel,
  Select,
  FormControl,
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  Avatar,
  Fade,
  Slide,
  Paper,
  Divider,
} from "@mui/material";
import {
  CalendarToday,
  Person,
  Assignment,
  School,
  Upload,
  Save,
  Cancel,
  Create,
  Edit,
  CheckCircle,
  Timeline,
  Description,
  Psychology,
  Build,
  Star,
  Assessment,
  AddCircleOutline,
} from "@mui/icons-material";
import { API_URL } from "../../../config";
import axios from "axios";
import { useUser } from "../../../contexts/UserContext";
import { ArrowBack, Refresh } from "@mui/icons-material";
import axiosInstance from "../../../services/axiosInterceptor";

const IepPartB = () => {

  const { selectedUser, clearSelectedUser } = useUser();
  const childId = selectedUser?.id;  // ✅ Use MongoDB ID
  const registrationNo = selectedUser?.registrationNo;  // Keep for display if needed

  // Initial state for the form data
  const initialState = {
    itpno: "",
    dateofprogramming: "",
    dateofevaluation: "",
    dateofcompletion: "",
    personresponsible: "",
    domain: "",
    shorttermgoal: "",
    annualgoal: "",
    presentfunctioninglevel: "",
    specificobjectives: "",
    materialneeded: "",
    procedure: "",
    reinforcement: "",
    evaluation: "",
  };

  const [formdata, setFormdata] = useState(initialState);
  const [formerror, setFormerror] = useState({});
  const [availableShortTermGoals, setAvailableShortTermGoals] = useState([]);
  const [completedShortTermGoals, setCompletedShortTermGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [completed, setCompleted] = useState(false);
  const [mode, setMode] = useState(null); // null, 'create', or 'update'

  // Fetch available short-term goals and completed short-term goals
  const fetchShortTermGoals = () => {
    // setLoading(true);

    // let config = {
    //   method: "get",
    //   maxBodyLength: Infinity,
    //   url: `/api/getiepparta/${registrationNo}`,
    //   headers: {},
    // };

    setLoading(true);

    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: `/api/getiepparta/${childId}`,  // ✅ Use childId
      headers: {},
    };

    axiosInstance
      .request(config)
      .then((response) => {
        // Fetch available (incomplete) short-term goals
        const availableGoals = [];
        const completedGoals = [];

        response.data.annualGoals.forEach((goal) => {
          Object.entries(goal.shorttermgoal).forEach(([key, value]) => {
            const goalObject = {
              shortGoal: key,
              domain: goal.domain,
              annualGoal: goal.annualGoal,
            };

            if (value === false) {
              availableGoals.push(goalObject);
            } else {
              completedGoals.push(goalObject);
            }
          });
        });

        if (availableGoals.length < 1) setCompleted(true);

        setAvailableShortTermGoals(availableGoals);
        setCompletedShortTermGoals(completedGoals);

        setFormdata((prevdata) => ({
          ...prevdata,
          ["dateoffilingitp"]: response.data.dateofitp,
        }));

        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  };

  // Fetch existing IEP Part B for update
  const fetchExistingIepPartB = (shortTermGoal) => {
    // let config = {
    //   method: "get",
    //   maxBodyLength: Infinity,
    //   url: `/api/getieppartb/completed/${registrationNo}/${shortTermGoal}`,
    //   headers: {},
    // };

    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: `/api/getieppartb/completed/${childId}/${shortTermGoal}`,  // ✅ Use childId
      headers: {},
    };

    axiosInstance
      .request(config)
      .then((response) => {
        setFormdata(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  };

  // useEffect(() => {
  //   fetchShortTermGoals();
  // }, [registrationNo]);

  useEffect(() => {
    if (!childId) return;
    fetchShortTermGoals();
  }, [childId]);  // ✅ Changed dependency

  const validateField = (name, value) => {
    let error = "";
    switch (name) {
      case "itpno":
        error = value.length < 1 ? "Itp No required" : "";
        break;
      case "dateofprogramming":
      case "dateofevaluation":
      case "dateofcompletion":
        error = !value ? "Date is required" : "";
        break;
      case "domain":
        error = value.length < 1 ? "Domain is required" : "";
        break;
      case "shorttermgoal":
        error = value.length < 1 ? "Short term Goal is required" : "";
        break;
      case "annualgoal":
        error = value.length < 1 ? "Annual Goal is required" : "";
        break;
      case "presentfunctioninglevel":
        error = value.length < 1 ? "Functioning level is required" : "";
        break;
      case "specificobjectives":
        error = value.length < 1 ? "Specific Objective is required" : "";
        break;
      case "materialneeded":
        error = value.length < 1 ? "Material needed is required" : "";
        break;
      case "procedure":
        error = value.length < 1 ? "Procedure is required" : "";
        break;
      case "reinforcement":
        error = value.length < 1 ? "Reinforcement is required" : "";
        break;
      case "evaluation":
        error = value.length < 1 ? "Evaluation is required" : "";
        break;
      default:
        break;
    }
    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "shorttermgoal") {
      // If in update mode, fetch the existing IEP Part B for this short-term goal
      if (mode === "update") {
        fetchExistingIepPartB(value);
      }

      // Find the matching short term goal from our available goals
      const selectedGoalData = (
        mode === "create" ? availableShortTermGoals : completedShortTermGoals
      ).find((goal) => goal.shortGoal === value);

      if (selectedGoalData) {
        // Auto-fill domain and annual goal based on the selected short term goal
        setFormdata((prev) => ({
          ...prev,
          shorttermgoal: value,
          domain: selectedGoalData.domain,
          annualgoal: selectedGoalData.annualGoal,
        }));

        // Clear errors for these fields since they're now filled
        setFormerror((prev) => {
          const newErrors = { ...prev };
          delete newErrors.shorttermgoal;
          delete newErrors.domain;
          delete newErrors.annualgoal;
          return newErrors;
        });
      } else {
        setFormdata((prev) => ({ ...prev, [name]: value }));
      }
    } else {
      // Regular field handling
      setFormdata((prev) => ({ ...prev, [name]: value }));
    }

    // Validate the field
    const error = validateField(name, value);

    if (error) {
      setFormerror((prev) => ({ ...prev, [name]: error }));
    } else {
      setFormerror((prev) => {
        const newerrors = { ...prev };
        delete newerrors[name];
        return newerrors;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate all fields before submission
    let newErrors = {};
    Object.keys(formdata).forEach((field) => {
      const error = validateField(field, formdata[field]);
      if (error) {
        newErrors[field] = error;
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setFormerror(newErrors);
      return;
    }

    // Prepare data for submission
    // const submissionData = {
    //   ...formdata,
    //   registrationNo: registrationNo,
    // };
    const submissionData = {
      ...formdata,
      childId: childId,  // ✅ Use childId instead of registrationNo
    };

    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: `/api/ieppartb/save`,
      headers: {
        "Content-Type": "application/json",
      },
      data: JSON.stringify(submissionData),
    };
    console.log("data submit", submissionData);

    axiosInstance
      .request(config)
      .then((response) => {
        alert(
          mode === "update"
            ? "Form updated successfully!"
            : "Form submitted successfully!"
        );
        // Reset form and refetch goals
        setFormdata(initialState);
        fetchShortTermGoals();
        setMode(null);
      })
      .catch((error) => {
        console.log(error);
        alert("Error submitting form");
      });
  };

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "60vh",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          borderRadius: 4,
          p: 4,
          m: 2,
        }}
      >
        <Typography
          variant="h5"
          sx={{ color: "white", mb: 3, fontWeight: 600 }}
        >
          Loading Your IEP Dashboard...
        </Typography>
        <LinearProgress
          sx={{
            width: "300px",
            height: 8,
            borderRadius: 4,
            backgroundColor: "rgba(255,255,255,0.3)",
            "& .MuiLinearProgress-bar": {
              backgroundColor: "#4caf50",
            },
          }}
        />
      </Box>
    );
  }

  if (completed) {
    return (
      <Card
        sx={{
          maxWidth: 600,
          mx: "auto",
          mt: 4,
          background: "linear-gradient(135deg, #4caf50 0%, #8bc34a 100%)",
          borderRadius: 4,
          boxShadow: "0 20px 40px rgba(76, 175, 80, 0.3)",
        }}
      >
        <CardContent sx={{ textAlign: "center", p: 4 }}>
          <CheckCircle sx={{ fontSize: 80, color: "white", mb: 2 }} />
          <Typography
            variant="h4"
            sx={{ color: "white", fontWeight: 700, mb: 2 }}
          >
            Congratulations! 🎉
          </Typography>
          <Typography variant="h6" sx={{ color: "rgba(255,255,255,0.9)" }}>
            All Short Term Goals are Completed
          </Typography>
        </CardContent>
      </Card>
    );
  }

  // Mode Selection Buttons
  if (!mode) {
    return (
      <Box
        sx={{
          minHeight: "70vh",
          // background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: 2,
        }}
      >
        <Card
          sx={{
            maxWidth: "xl",
            width: "100%",
            borderRadius: 4,
            boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
            background: "rgba(255, 255, 255, 0.95)",
            backdropFilter: "blur(20px)",
          }}
        >
          <CardContent sx={{ p: { xs: 3, md: 5 } }}>
            <Box sx={{ textAlign: "center", mb: 4 }}>
              <Avatar
                sx={{
                  width: 80,
                  height: 80,
                  mx: "auto",
                  mb: 2,
                  background:
                    "linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)",
                }}
              >
                <School sx={{ fontSize: 40 }} />
              </Avatar>
              <Typography
                variant="h3"
                sx={{ fontWeight: 800, color: "#2c3e50", mb: 1 }}
              >
                IEP Part B
              </Typography>
              <Typography
                variant="h6"
                sx={{ color: "#7f8c8d", fontWeight: 400 }}
              >
                Individual Education Program Management
              </Typography>
              {availableShortTermGoals.length < 1 && (
                <Typography
                  variant="h6"
                  sx={{ color: "#7f8c8d", fontWeight: 400 }}
                >
                  Please Complete IEP Part-A before proceeding
                </Typography>
              )}
            </Box>

            <Grid container spacing={3}>
              {availableShortTermGoals.length > 0 && (
                <Grid size={{ xs: 12, md: 6 }}>
                  <Fade in timeout={800}>
                    <Card
                      sx={{
                        height: "100%",
                        background:
                          "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
                        borderRadius: 3,
                        cursor: "pointer",
                        transition: "all 0.3s ease",
                        "&:hover": {
                          transform: "translateY(-8px)",
                          boxShadow: "0 20px 40px rgba(79, 172, 254, 0.3)",
                        },
                      }}
                      onClick={() => setMode("create")}
                    >
                      <CardContent
                        sx={{ p: 4, textAlign: "center", color: "white" }}
                      >
                        <Create sx={{ fontSize: 60, mb: 2 }} />
                        <Typography
                          variant="h5"
                          sx={{ fontWeight: 700, mb: 2 }}
                        >
                          Create New IEP
                        </Typography>
                        <Typography
                          variant="body1"
                          sx={{ opacity: 0.9, mb: 3 }}
                        >
                          Start a new Individual Education Program for available
                          goals
                        </Typography>
                        <Chip
                          label={`${availableShortTermGoals.length} Goals Available`}
                          sx={{
                            backgroundColor: "rgba(255, 255, 255, 0.2)",
                            color: "white",
                            fontWeight: 600,
                          }}
                        />
                      </CardContent>
                    </Card>
                  </Fade>
                </Grid>
              )}

              {completedShortTermGoals.length > 0 && (
                <Grid size={{ xs: 12, md: 6 }}>
                  <Fade in timeout={1000}>
                    <Card
                      sx={{
                        height: "100%",
                        background:
                          "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
                        borderRadius: 3,
                        cursor: "pointer",
                        transition: "all 0.3s ease",
                        "&:hover": {
                          transform: "translateY(-8px)",
                          boxShadow: "0 20px 40px rgba(250, 112, 154, 0.3)",
                        },
                      }}
                      onClick={() => setMode("update")}
                    >
                      <CardContent
                        sx={{ p: 4, textAlign: "center", color: "white" }}
                      >
                        <Edit sx={{ fontSize: 60, mb: 2 }} />
                        <Typography
                          variant="h5"
                          sx={{ fontWeight: 700, mb: 2 }}
                        >
                          Update Existing IEP
                        </Typography>
                        <Typography
                          variant="body1"
                          sx={{ opacity: 0.9, mb: 3 }}
                        >
                          Modify and update completed IEP programs
                        </Typography>
                        <Chip
                          label={`${completedShortTermGoals.length} Completed Goals`}
                          sx={{
                            backgroundColor: "rgba(255, 255, 255, 0.2)",
                            color: "white",
                            fontWeight: 600,
                          }}
                        />
                      </CardContent>
                    </Card>
                  </Fade>
                </Grid>
              )}
            </Grid>
          </CardContent>
        </Card>
      </Box>
    );
  }

  // Form Rendering
  return (
    <Box
      sx={{
        minHeight: "100vh",
        // background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        py: 4,
        px: 2,
      }}
    >
      <Paper
        component="form"
        onSubmit={handleSubmit}
        sx={{
          maxWidth: "xl",
          mx: "auto",
          borderRadius: 4,
          boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
          background: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(20px)",
          overflow: "hidden",
        }}
      >
        {/* Header Section */}
        <Box
          sx={{
            background:
              mode === "update"
                ? "linear-gradient(135deg, #fa709a 0%, #fee140 100%)"
                : "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
            p: 4,
            color: "white",
            textAlign: "center",
          }}
        >
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
            {mode === "update" ? "Update IEP Part B" : "Create IEP Part B"}
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.9 }}>
            Individual Education Program Management System
          </Typography>
        </Box>

        <Box sx={{ p: { xs: 3, md: 4 } }}>
          <Grid container spacing={3}>
            {/* Basic Information Section */}
            <Grid size={{ xs: 12 }}>
              <Card
                sx={{
                  borderRadius: 3,
                  background:
                    "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)",
                  mb: 3,
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                    <Assignment sx={{ mr: 2, color: "white", fontSize: 30 }} />
                    <Typography
                      variant="h5"
                      sx={{ fontWeight: 700, color: "white" }}
                    >
                      Basic Information
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="ITP NO."
                name="itpno"
                value={formdata.itpno}
                error={!!formerror.itpno}
                helperText={formerror.itpno}
                onChange={handleChange}
                InputProps={{
                  startAdornment: (
                    <Description sx={{ mr: 1, color: "#667eea" }} />
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    "&:hover fieldset": { borderColor: "#667eea" },
                    "&.Mui-focused fieldset": { borderColor: "#667eea" },
                  },
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Persons Responsible"
                name="personresponsible"
                value={formdata.personresponsible}
                error={!!formerror.personresponsible}
                helperText={formerror.personresponsible}
                onChange={handleChange}
                InputProps={{
                  startAdornment: <Person sx={{ mr: 1, color: "#667eea" }} />,
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    "&:hover fieldset": { borderColor: "#667eea" },
                    "&.Mui-focused fieldset": { borderColor: "#667eea" },
                  },
                }}
              />
            </Grid>

            {/* Date Section */}
            <Grid size={{ xs: 12 }}>
              <Card
                sx={{
                  borderRadius: 3,
                  background:
                    "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
                  mb: 3,
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                    <CalendarToday
                      sx={{ mr: 2, color: "white", fontSize: 30 }}
                    />
                    <Typography
                      variant="h5"
                      sx={{ fontWeight: 700, color: "white" }}
                    >
                      Important Dates
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField
                fullWidth
                label="Date of Programming"
                type="date"
                name="dateofprogramming"
                value={formdata.dateofprogramming}
                InputLabelProps={{ shrink: true }}
                error={!!formerror.dateofprogramming}
                helperText={formerror.dateofprogramming}
                onChange={handleChange}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    "&:hover fieldset": { borderColor: "#4caf50" },
                    "&.Mui-focused fieldset": { borderColor: "#4caf50" },
                  },
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField
                fullWidth
                label="Date of Evaluation"
                type="date"
                name="dateofevaluation"
                value={formdata.dateofevaluation}
                InputLabelProps={{ shrink: true }}
                error={!!formerror.dateofevaluation}
                helperText={formerror.dateofevaluation}
                onChange={handleChange}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    "&:hover fieldset": { borderColor: "#ff9800" },
                    "&.Mui-focused fieldset": { borderColor: "#ff9800" },
                  },
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField
                fullWidth
                label="Date of Completion"
                type="date"
                name="dateofcompletion"
                value={formdata.dateofcompletion}
                InputLabelProps={{ shrink: true }}
                error={!!formerror.dateofcompletion}
                helperText={formerror.dateofcompletion}
                onChange={handleChange}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    "&:hover fieldset": { borderColor: "#e91e63" },
                    "&.Mui-focused fieldset": { borderColor: "#e91e63" },
                  },
                }}
              />
            </Grid>

            {/* Goals Section */}
            <Grid size={{ xs: 12 }}>
              <Card
                sx={{
                  borderRadius: 3,
                  background:
                    "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
                  mb: 3,
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                    <Star sx={{ mr: 2, color: "white", fontSize: 30 }} />
                    <Typography
                      variant="h5"
                      sx={{ fontWeight: 700, color: "white" }}
                    >
                      Goals & Objectives
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <FormControl fullWidth>
                <InputLabel sx={{ color: "#667eea" }}>
                  {mode === "create"
                    ? "Select Task / Skill / Activity to Create"
                    : "Select Task / Skill / Activity to Update"}
                </InputLabel>
                <Select
                  label="Select Task / Skill / Activity to Create"
                  name="shorttermgoal"
                  value={formdata.shorttermgoal}
                  error={!!formerror.shorttermgoal}
                  onChange={handleChange}
                  sx={{
                    borderRadius: 2,
                    "&:hover .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#667eea",
                    },
                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#667eea",
                    },
                  }}
                >
                  {(mode === "create"
                    ? availableShortTermGoals
                    : completedShortTermGoals
                  ).map((goal, index) => (
                    <MenuItem key={index} value={goal.shortGoal}>
                      {goal.shortGoal}
                    </MenuItem>
                  ))}
                </Select>
                {formerror.shorttermgoal && (
                  <Typography
                    variant="caption"
                    sx={{ color: "error.main", mt: 1, ml: 2 }}
                  >
                    {formerror.shorttermgoal}
                  </Typography>
                )}
              </FormControl>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                label="Area / Domain"
                name="domain"
                value={formdata.domain}
                error={!!formerror.domain}
                helperText={formerror.domain}
                onChange={handleChange}
                InputProps={{
                  readOnly: !!formdata.shorttermgoal,
                  startAdornment: <School sx={{ mr: 1, color: "#667eea" }} />,
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    "&:hover fieldset": { borderColor: "#667eea" },
                    "&.Mui-focused fieldset": { borderColor: "#667eea" },
                  },
                }}
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                label="Annual Goal"
                name="annualgoal"
                value={formdata.annualgoal}
                error={!!formerror.annualgoal}
                helperText={formerror.annualgoal}
                onChange={handleChange}
                InputProps={{
                  readOnly: !!formdata.shorttermgoal,
                  startAdornment: <Timeline sx={{ mr: 1, color: "#667eea" }} />,
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    "&:hover fieldset": { borderColor: "#667eea" },
                    "&.Mui-focused fieldset": { borderColor: "#667eea" },
                  },
                }}
              />
            </Grid>

            {/* Detailed Information Section */}
            <Grid size={{ xs: 12 }}>
              <Card
                sx={{
                  borderRadius: 3,
                  background:
                    "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)",
                  mb: 3,
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                    <Psychology sx={{ mr: 2, color: "white", fontSize: 30 }} />
                    <Typography
                      variant="h5"
                      sx={{ fontWeight: 700, color: "white" }}
                    >
                      Detailed Assessment
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                label="Present Functioning Level"
                name="presentfunctioninglevel"
                value={formdata.presentfunctioninglevel}
                error={!!formerror.presentfunctioninglevel}
                helperText={formerror.presentfunctioninglevel}
                onChange={handleChange}
                multiline
                rows={3}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    "&:hover fieldset": { borderColor: "#9c27b0" },
                    "&.Mui-focused fieldset": { borderColor: "#9c27b0" },
                  },
                }}
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                label="Specific Objectives"
                name="specificobjectives"
                value={formdata.specificobjectives}
                error={!!formerror.specificobjectives}
                helperText={formerror.specificobjectives}
                onChange={handleChange}
                multiline
                rows={3}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    "&:hover fieldset": { borderColor: "#2196f3" },
                    "&.Mui-focused fieldset": { borderColor: "#2196f3" },
                  },
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                label="Materials Needed"
                name="materialneeded"
                value={formdata.materialneeded}
                error={!!formerror.materialneeded}
                helperText={formerror.materialneeded}
                onChange={handleChange}
                multiline
                rows={3}
                InputProps={{
                  startAdornment: (
                    <Build
                      sx={{
                        mr: 1,
                        color: "#ff9800",
                        alignSelf: "flex-start",
                        mt: 1,
                      }}
                    />
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    "&:hover fieldset": { borderColor: "#ff9800" },
                    "&.Mui-focused fieldset": { borderColor: "#ff9800" },
                  },
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                label="Procedure"
                name="procedure"
                value={formdata.procedure}
                error={!!formerror.procedure}
                helperText={formerror.procedure}
                onChange={handleChange}
                multiline
                rows={3}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    "&:hover fieldset": { borderColor: "#4caf50" },
                    "&.Mui-focused fieldset": { borderColor: "#4caf50" },
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <Assessment
                      sx={{
                        mr: 1,
                        color: "#4caf50",
                        alignSelf: "flex-start",
                        mt: 1,
                      }}
                    />
                  ),
                }}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                label="Reinforcement"
                name="reinforcement"
                value={formdata.reinforcement}
                error={!!formerror.reinforcement}
                helperText={formerror.reinforcement}
                onChange={handleChange}
                multiline
                rows={3}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    "&:hover fieldset": { borderColor: "#f44336" },
                    "&.Mui-focused fieldset": { borderColor: "#f44336" },
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <Star
                      sx={{
                        mr: 1,
                        color: "#f44336",
                        alignSelf: "flex-start",
                        mt: 1,
                      }}
                    />
                  ),
                }}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                label="Evaluation"
                name="evaluation"
                value={formdata.evaluation}
                error={!!formerror.evaluation}
                helperText={formerror.evaluation}
                onChange={handleChange}
                multiline
                rows={3}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    "&:hover fieldset": { borderColor: "#9c27b0" },
                    "&.Mui-focused fieldset": { borderColor: "#9c27b0" },
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <Assessment
                      sx={{
                        mr: 1,
                        color: "#9c27b0",
                        alignSelf: "flex-start",
                        mt: 1,
                      }}
                    />
                  ),
                }}
              />
            </Grid>
          </Grid>
          {/* Submit Button Section */}

          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              mt: 4,
              gap: 2,
              flexWrap: "wrap",
              "& > *": { flex: "1 1 auto", minWidth: "200px" },
            }}
          >
            <Button
              variant="outlined"
              color="primary"
              startIcon={<ArrowBack />}
              onClick={() => {
                setMode(null);
                setFormdata(initialState);
                setFormerror({});
              }}
              sx={{
                background: "linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)",
                borderRadius: 3,
                px: 6,
                py: 2,
                fontSize: "1rem",
                fontWeight: "bold",
                boxShadow: "0 3px 5px 2px rgba(33, 203, 243, .3)",
                "&:hover": {
                  background:
                    "linear-gradient(45deg, #2196F3 60%, #21CBF3 100%)",
                  transform: "translateY(-2px)",
                  boxShadow: "0 6px 10px 4px rgba(33, 203, 243, .3)",
                },
              }}
            >
              Back to Mode Selection
            </Button>
            <Button
              variant="outlined"
              color="secondary"
              startIcon={<Refresh />}
              onClick={() => {
                setFormdata(initialState);
                setFormerror({});
              }}
              sx={{
                background: "linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)",
                borderRadius: 3,
                px: 6,
                py: 2,
                fontSize: "1rem",
                fontWeight: "bold",
                boxShadow: "0 3px 5px 2px rgba(33, 203, 243, .3)",
                "&:hover": {
                  background:
                    "linear-gradient(45deg, #2196F3 60%, #21CBF3 100%)",
                  transform: "translateY(-2px)",
                  boxShadow: "0 6px 10px 4px rgba(33, 203, 243, .3)",
                },
              }}
            >
              Reset Form
            </Button>
            <Button
              variant="contained"
              startIcon={mode === "update" ? <Edit /> : <AddCircleOutline />}
              color="primary"
              type="submit"
              sx={{
                background: "linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)",
                borderRadius: 3,
                px: 6,
                py: 2,
                fontSize: "1rem",
                fontWeight: "bold",
                boxShadow: "0 3px 5px 2px rgba(33, 203, 243, .3)",
                "&:hover": {
                  background:
                    "linear-gradient(45deg, #2196F3 60%, #21CBF3 100%)",
                  transform: "translateY(-2px)",
                  boxShadow: "0 6px 10px 4px rgba(33, 203, 243, .3)",
                },
              }}
            >
              {mode === "update" ? "Update IEP Part B" : "Submit IEP Part B"}
            </Button>
            {/* //include a back button to return to the mode selection */}
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};
export default IepPartB;
