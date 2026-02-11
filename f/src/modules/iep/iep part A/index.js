import React, { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Avatar,
  Fade,
  Grow,
  IconButton,
  LinearProgress,
  Alert,
  Divider,
} from "@mui/material";
import {
  PersonOutline,
  CalendarToday,
  Language,
  Info,
  LocalHospital,
  GroupWork,
  Add,
  Edit,
  Delete,
  Save,
  Cancel,
  School,
  Psychology,
  SportsEsports,
  DirectionsRun,
  Groups,
  Work,
  Accessibility,
  Visibility,
  EmojiObjects,
} from "@mui/icons-material";
import axios from "axios";
import { API_URL } from "../../../config"; // Adjust the import path as necessary
import { useEffect } from "react";
import { useUser } from "../../../contexts/UserContext"; // Adjust the import path as necessary
import axiosInstance from "../../../services/axiosInterceptor";

const domainIcons = {
  Motor: <DirectionsRun />,
  Cognitive: <Psychology />,
  "Personal/SelfHelp": <PersonOutline />,
  "Social/Communication": <Groups />,
  Academic: <School />,
  Occupational: <Work />,
  Recreational: <SportsEsports />,
  "Functional Behaviour": <EmojiObjects />,
  Sensory: <Visibility />,
};

const domainColors = {
  Motor: "#ff6b6b",
  Cognitive: "#4ecdc4",
  "Personal/SelfHelp": "#45b7d1",
  "Social/Communication": "#96ceb4",
  Academic: "#feca57",
  Occupational: "#ff9ff3",
  Recreational: "#54a0ff",
  "Functional Behaviour": "#5f27cd",
  Sensory: "#00d2d3",
};

function IepPartA() {

  const { selectedUser, clearSelectedUser } = useUser();
  const childId = selectedUser?.id;  // Use MongoDB ID instead
  const registrationNo = selectedUser?.registrationNo;  // Keep for display purposes

  // Initial form state
  const initialFormState = {
    dateofitp: "",
    mothertounge: "",
    significantinformation: "",
    associatedcondition: "",
    referraltoservices: "",
  };

  // State management
  const [formdata, setFormdata] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [viewForm, setViewForm] = useState(false);
  const [annualGoals, setAnnualGoals] = useState([]);
  const [domain, setDomain] = useState("");
  const [annualgoal, setAnnualGoal] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [isUpdate, setIsUpdate] = useState(false);
  const [formId, setFormId] = useState("");
  const [subGoals, setSubGoals] = useState({});
  const [currentGoalIndex, setCurrentGoalIndex] = useState(null);
  const [subGoalInput, setSubGoalInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [receivedShortTermGoals, setReceivedShortTermGoals] = useState({});

  // Fetch existing data on component mount
  useEffect(() => {

    // if (!registrationNo) {
    //   setLoading(false);
    //   return;
    // }

    // setLoading(true);
    // let config = {
    //   method: "get",
    //   maxBodyLength: Infinity,
    //   url: `/api/getiepparta/${registrationNo}`,
    //   headers: {},
    // };

    if (!childId) {
      setLoading(false);
      return;
    }

    setLoading(true);
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: `/api/getiepparta/${childId}`,  // ✅ Use childId (MongoDB ID)
      headers: {},
    };

    axiosInstance
      .request(config)
      .then((response) => {
        if (response.data && Object.keys(response.data).length > 0) {
          const data = response.data;
          console.log("Fetched data:", data);

          // Update form data
          setFormdata({
            dateofitp: data.dateofitp ? data.dateofitp.split("T")[0] : "",
            mothertounge: data.mothertounge || "",
            significantinformation: data.significantinformation || "",
            associatedcondition: data.associatedcondition || "",
            referraltoservices: data.refferaltoservices || "",
          });

          // Update annual goals
          if (data.annualGoals && data.annualGoals.length > 0) {
            setAnnualGoals(
              data.annualGoals.map((goal) => ({
                domain: goal.domain,
                annualgoal: goal.annualGoal,
              }))
            );

            // Update subgoals
            const subGoalsObj = {};
            data.annualGoals.forEach((goal, index) => {
              if (
                goal.shorttermgoal &&
                Object.keys(goal.shorttermgoal).length > 0
              ) {
                subGoalsObj[index] = Object.keys(goal.shorttermgoal);
                Object.entries(goal.shorttermgoal).forEach(([key, value]) => {
                  setReceivedShortTermGoals((prv) => ({
                    ...prv,
                    [key]: value,
                  }));
                });
              }
            });

            setSubGoals(subGoalsObj);
          }

          // Set update flag and form ID
          setIsUpdate(true);
          setFormId(data.id || "");
        }
        setLoading(false);
      })
      .catch((error) => {
        console.log("Error fetching data:", error);
        setLoading(false);
      });
  }, [childId]);

  // Field validation
  const validateField = (name, value) => {
    let error = "";
    switch (name) {
      case "mothertounge":
        error = value.length < 1 ? "Mother Tongue required" : "";
        break;
      case "significantinformation":
        error = value.length < 1 ? "Significant information required" : "";
        break;
      case "associatedcondition":
        error = value.length < 1 ? "Associated condition required" : "";
        break;
      case "referraltoservices":
        error = value.length < 1 ? "Referral to services required" : "";
        break;
      default:
        break;
    }
    return error;
  };

  // Handle form field changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormdata((prev) => ({
      ...prev,
      [name]: value,
    }));

    const error = validateField(name, value);
    if (error.length > 0) {
      setErrors((prevError) => ({ ...prevError, [name]: error }));
    } else {
      setErrors((prevErrors) => {
        const newErrors = { ...prevErrors };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  // Handle adding/updating annual goals
  const handleAddGoal = () => {
    if (domain !== "" && annualgoal !== "") {
      if (editIndex !== null) {
        // Update existing goal
        const updatedGoals = [...annualGoals];
        updatedGoals[editIndex] = { domain, annualgoal };
        setAnnualGoals(updatedGoals);
        setEditIndex(null);
      } else {
        // Add new goal
        setAnnualGoals((prev) => [...prev, { domain, annualgoal }]);
      }
      setDomain("");
      setAnnualGoal("");
      setViewForm(false);
    } else {
      alert("Please enter value into domain and Annual goal");
    }
  };

  // Handle editing annual goals
  const handleEditGoal = (index) => {
    setDomain(annualGoals[index].domain);
    setAnnualGoal(annualGoals[index].annualgoal);
    setEditIndex(index);
    setViewForm(true);
  };

  // Handle deleting annual goals
  const handleDeleteGoal = (index) => {
    const updatedGoals = annualGoals.filter((_, i) => i !== index);
    setAnnualGoals(updatedGoals);

    // Also update subgoals
    const updatedSubGoals = { ...subGoals };
    delete updatedSubGoals[index];

    // Reindex subgoals
    const newSubGoals = {};
    Object.keys(updatedSubGoals).forEach((key) => {
      const numKey = parseInt(key);
      if (numKey > index) {
        newSubGoals[numKey - 1] = updatedSubGoals[numKey];
      } else {
        newSubGoals[numKey] = updatedSubGoals[numKey];
      }
    });

    setSubGoals(newSubGoals);
  };

  // Handle adding subgoals
  const handleAddSubGoal = (index) => {
    if (subGoalInput === "") {
      alert("Please enter a subgoal");
      return;
    }

    const updatedSubGoals = { ...subGoals };
    if (!updatedSubGoals[index]) updatedSubGoals[index] = [];
    updatedSubGoals[index].push(subGoalInput);
    setSubGoals(updatedSubGoals);
    setSubGoalInput("");
    setCurrentGoalIndex(null);
  };

  // Handle deleting subgoals
  const handleDeleteSubGoal = (index, subIndex) => {
    const updatedSubGoals = { ...subGoals };
    updatedSubGoals[index].splice(subIndex, 1);
    setSubGoals(updatedSubGoals);
  };

  // Handle form submission
  const handleSubmit = () => {

    if (!formdata.dateofitp) {
      alert("Date of ITP is required");
      return;
    }

    if (annualGoals.length < 1) {
      alert("Add Annual Goal");
      return;
    }

    const formattedGoals = annualGoals.map((goal, index) => {
      let subgoalPost = {};

      if (subGoals[index]) {
        subGoals[index].forEach((elem) => {
          subgoalPost[elem] = receivedShortTermGoals?.[elem] ?? false;
        });
      }

      return {
        domain: goal.domain,
        annualGoal: goal.annualgoal,
        shorttermgoal: subgoalPost,
      };
    });

    // const data = {
    //   registrationNo: registrationNo,
    //   dateofitp: formdata.dateofitp,
    //   mothertounge: formdata.mothertounge,
    //   significantinformation: formdata.significantinformation,
    //   associatedcondition: formdata.associatedcondition,
    //   refferaltoservices: formdata.referraltoservices,
    //   annualGoals: formattedGoals,
    // };

    const data = {
      childId: childId,  // ✅ Send MongoDB ID
      dateofitp: formdata.dateofitp,
      mothertounge: formdata.mothertounge,
      significantinformation: formdata.significantinformation,
      associatedcondition: formdata.associatedcondition,
      refferaltoservices: formdata.referraltoservices,
      annualGoals: formattedGoals,
    };

    // If it's an update, include the ID
    if (isUpdate && formId) {
      data.id = formId;
    }

    console.log("✅ Data to be sent:", data);

    let config = {
      method: "post",
      url: `/api/iepparta/save`,
      headers: { "Content-Type": "application/json" },
      data: JSON.stringify(data),
    };

    axiosInstance
      .request(config)
      .then((response) => {
        console.log(response.data);
        alert(
          isUpdate
            ? "Form updated successfully!"
            : "Form submitted successfully!"
        );
      })
      .catch((error) => {
        console.log(error);
        alert("Error submitting form. Please try again.");
      });
  };

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Card sx={{ p: 4, borderRadius: 3 }}>
          <Typography variant="h6" mb={2}>
            Loading...
          </Typography>
          <LinearProgress />
        </Card>
      </Box>
    );
  }

  return (
    <Box
    // sx={{
    //   minHeight: "100vh",
    //   background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    //   py: 4,
    // }}
    >
      <Container maxWidth="xl">
        <Fade in timeout={800}>
          <Card
            sx={{
              borderRadius: 4,
              overflow: "hidden",
              boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
              background: "rgba(255,255,255,0.95)",
              backdropFilter: "blur(20px)",
            }}
          >
            {/* Header Section */}
            <Box
              sx={{
                background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
                p: 4,
                textAlign: "center",
                color: "white",
              }}
            >
              <Avatar
                sx={{
                  bgcolor: "rgba(255,255,255,0.2)",
                  width: 80,
                  height: 80,
                  mx: "auto",
                  mb: 2,
                }}
              >
                <School sx={{ fontSize: 40 }} />
              </Avatar>
              <Typography variant="h3" fontWeight="bold" mb={1}>
                {isUpdate ? "Update IEP Part A" : "Create IEP Part A"}
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.9 }}>
                Individual Education Program - Assessment & Goals
              </Typography>
            </Box>

            <CardContent sx={{ p: 4 }}>
              {/* Basic Information Section */}
              <Box mb={4}>
                <Typography
                  variant="h5"
                  fontWeight="600"
                  color="primary.main"
                  mb={3}
                  sx={{ display: "flex", alignItems: "center", gap: 2 }}
                >
                  <Info color="primary" />
                  Basic Information
                </Typography>

                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      label="Date of Filling ITP"
                      name="dateofitp"
                      value={formdata.dateofitp}
                      onChange={handleChange}
                      type="date"
                      InputLabelProps={{ shrink: true }}
                      InputProps={{
                        startAdornment: (
                          <CalendarToday
                            sx={{ mr: 1, color: "text.secondary" }}
                          />
                        ),
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 2,
                          "&:hover fieldset": { borderColor: "#4facfe" },
                          "&.Mui-focused fieldset": { borderColor: "#4facfe" },
                        },
                      }}
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      label="Mother Tongue/Language(s) Spoken"
                      name="mothertounge"
                      value={formdata.mothertounge}
                      onChange={handleChange}
                      error={!!errors.mothertounge}
                      helperText={errors.mothertounge}
                      InputProps={{
                        startAdornment: (
                          <Language sx={{ mr: 1, color: "text.secondary" }} />
                        ),
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 2,
                          "&:hover fieldset": { borderColor: "#4facfe" },
                          "&.Mui-focused fieldset": { borderColor: "#4facfe" },
                        },
                      }}
                    />
                  </Grid>

                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      multiline
                      rows={3}
                      label="Significant Information about the Person"
                      name="significantinformation"
                      value={formdata.significantinformation}
                      onChange={handleChange}
                      error={!!errors.significantinformation}
                      helperText={errors.significantinformation}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 2,
                          "&:hover fieldset": { borderColor: "#4facfe" },
                          "&.Mui-focused fieldset": { borderColor: "#4facfe" },
                        },
                      }}
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      label="Associated Condition if any"
                      name="associatedcondition"
                      value={formdata.associatedcondition}
                      onChange={handleChange}
                      error={!!errors.associatedcondition}
                      helperText={errors.associatedcondition}
                      InputProps={{
                        startAdornment: (
                          <LocalHospital
                            sx={{ mr: 1, color: "text.secondary" }}
                          />
                        ),
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 2,
                          "&:hover fieldset": { borderColor: "#4facfe" },
                          "&.Mui-focused fieldset": { borderColor: "#4facfe" },
                        },
                      }}
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      label="Referral to Other Services"
                      name="referraltoservices"
                      value={formdata.referraltoservices}
                      onChange={handleChange}
                      error={!!errors.referraltoservices}
                      helperText={errors.referraltoservices}
                      InputProps={{
                        startAdornment: (
                          <GroupWork sx={{ mr: 1, color: "text.secondary" }} />
                        ),
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 2,
                          "&:hover fieldset": { borderColor: "#4facfe" },
                          "&.Mui-focused fieldset": { borderColor: "#4facfe" },
                        },
                      }}
                    />
                  </Grid>
                </Grid>
              </Box>

              <Divider sx={{ my: 4 }} />

              {/* Annual Goals Section */}
              <Box mb={4}>
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  mb={3}
                >
                  <Typography
                    variant="h5"
                    fontWeight="600"
                    color="primary.main"
                    sx={{ display: "flex", alignItems: "center", gap: 2 }}
                  >
                    <EmojiObjects color="primary" />
                    Annual Goals
                  </Typography>
                  <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={() => {
                      setViewForm(true);
                      setEditIndex(null);
                      setDomain("");
                      setAnnualGoal("");
                    }}
                    sx={{
                      background:
                        "linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)",
                      borderRadius: 3,
                      px: 3,
                      py: 1.5,
                      boxShadow: "0 3px 5px 2px rgba(255, 105, 135, .3)",
                      "&:hover": {
                        background:
                          "linear-gradient(45deg, #FE6B8B 60%, #FF8E53 100%)",
                        transform: "translateY(-2px)",
                        boxShadow: "0 6px 10px 4px rgba(255, 105, 135, .3)",
                      },
                    }}
                  >
                    Add Goal
                  </Button>
                </Box>

                {/* Add/Edit Goal Form */}
                {viewForm && (
                  <Grow in={viewForm}>
                    <Card
                      sx={{
                        mb: 3,
                        background:
                          "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                        color: "white",
                        borderRadius: 3,
                      }}
                    >
                      <CardContent sx={{ p: 3 }}>
                        <Typography variant="h6" mb={2} fontWeight="600">
                          {editIndex !== null
                            ? "Edit Annual Goal"
                            : "Add New Annual Goal"}
                        </Typography>
                        <Grid container spacing={3}>
                          <Grid size={{ xs: 12, md: 6 }}>
                            <FormControl fullWidth>
                              <InputLabel sx={{ color: "white" }}>
                                Select Domain
                              </InputLabel>
                              <Select
                                value={domain}
                                label="Select Domain"
                                onChange={(e) => setDomain(e.target.value)}
                                sx={{
                                  backgroundColor: "rgba(255,255,255,0.1)",
                                  color: "white",
                                  borderRadius: 2,
                                  "& .MuiOutlinedInput-notchedOutline": {
                                    borderColor: "rgba(255,255,255,0.3)",
                                  },
                                  "&:hover .MuiOutlinedInput-notchedOutline": {
                                    borderColor: "rgba(255,255,255,0.5)",
                                  },
                                }}
                              >
                                {Object.keys(domainIcons).map((domainName) => (
                                  <MenuItem key={domainName} value={domainName}>
                                    <Box
                                      display="flex"
                                      alignItems="center"
                                      gap={1}
                                    >
                                      {domainIcons[domainName]}
                                      {domainName}
                                    </Box>
                                  </MenuItem>
                                ))}
                              </Select>
                            </FormControl>
                          </Grid>
                          <Grid size={{ xs: 12, md: 6 }}>
                            <TextField
                              fullWidth
                              label="Annual Goal"
                              value={annualgoal}
                              onChange={(e) => setAnnualGoal(e.target.value)}
                              sx={{
                                "& .MuiInputLabel-root": { color: "white" },
                                "& .MuiOutlinedInput-root": {
                                  backgroundColor: "rgba(255,255,255,0.1)",
                                  color: "white",
                                  borderRadius: 2,
                                  "& fieldset": {
                                    borderColor: "rgba(255,255,255,0.3)",
                                  },
                                  "&:hover fieldset": {
                                    borderColor: "rgba(255,255,255,0.5)",
                                  },
                                },
                              }}
                            />
                          </Grid>
                        </Grid>
                        <Box
                          display="flex"
                          justifyContent="flex-end"
                          gap={2}
                          mt={3}
                        >
                          <Button
                            variant="outlined"
                            startIcon={<Cancel />}
                            onClick={() => {
                              setViewForm(false);
                              setEditIndex(null);
                              setDomain("");
                              setAnnualGoal("");
                            }}
                            sx={{
                              color: "white",
                              borderColor: "white",
                              "&:hover": {
                                borderColor: "white",
                                backgroundColor: "rgba(255,255,255,0.1)",
                              },
                            }}
                          >
                            Cancel
                          </Button>
                          <Button
                            variant="contained"
                            startIcon={<Save />}
                            onClick={handleAddGoal}
                            sx={{
                              backgroundColor: "white",
                              color: "primary.main",
                              "&:hover": { backgroundColor: "grey.100" },
                            }}
                          >
                            {editIndex !== null ? "Update" : "Add"} Goal
                          </Button>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grow>
                )}

                {/* Goals Table */}
                {annualGoals.length > 0 && (
                  <TableContainer
                    component={Paper}
                    sx={{ borderRadius: 3, overflow: "hidden" }}
                  >
                    <Table>
                      <TableHead
                        sx={{
                          background:
                            "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
                        }}
                      >
                        <TableRow>
                          <TableCell
                            sx={{ color: "white", fontWeight: "bold" }}
                          >
                            Domain
                          </TableCell>
                          <TableCell
                            sx={{ color: "white", fontWeight: "bold" }}
                          >
                            Annual Goal
                          </TableCell>
                          <TableCell
                            sx={{ color: "white", fontWeight: "bold" }}
                          >
                            Actions
                          </TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {annualGoals.map((item, index) => (
                          <TableRow
                            key={index}
                            sx={{ "&:hover": { backgroundColor: "grey.50" } }}
                          >
                            <TableCell>
                              <Chip
                                icon={domainIcons[item.domain]}
                                label={item.domain}
                                sx={{
                                  backgroundColor: domainColors[item.domain],
                                  color: "white",
                                  fontWeight: "bold",
                                }}
                              />
                            </TableCell>
                            <TableCell sx={{ maxWidth: 300 }}>
                              {item.annualgoal}
                            </TableCell>
                            <TableCell>
                              <Box display="flex" gap={1}>
                                <IconButton
                                  size="small"
                                  onClick={() => handleEditGoal(index)}
                                  sx={{
                                    color: "primary.main",
                                    "&:hover": {
                                      backgroundColor: "primary.light",
                                      color: "white",
                                    },
                                  }}
                                >
                                  <Edit />
                                </IconButton>
                                <IconButton
                                  size="small"
                                  onClick={() => handleDeleteGoal(index)}
                                  sx={{
                                    color: "error.main",
                                    "&:hover": {
                                      backgroundColor: "error.light",
                                      color: "white",
                                    },
                                  }}
                                >
                                  <Delete />
                                </IconButton>
                              </Box>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                )}
              </Box>

              <Divider sx={{ my: 4 }} />

              {/* Short Term Goals Section */}
              <Box mb={4}>
                <Typography
                  variant="h5"
                  fontWeight="600"
                  color="primary.main"
                  mb={3}
                  sx={{ display: "flex", alignItems: "center", gap: 2 }}
                >
                  <Accessibility color="primary" />
                  Short Term Goals
                </Typography>

                {annualGoals.map((item, index) => (
                  <Card
                    key={index}
                    sx={{ mb: 3, borderRadius: 3, overflow: "hidden" }}
                  >
                    <Box
                      sx={{
                        background: `linear-gradient(135deg, ${domainColors[item.domain]
                          }40, ${domainColors[item.domain]}20)`,
                        p: 2,
                        borderBottom: `3px solid ${domainColors[item.domain]}`,
                      }}
                    >
                      <Box
                        display="flex"
                        justifyContent="space-between"
                        alignItems="center"
                      >
                        <Box display="flex" alignItems="center" gap={2}>
                          <Avatar
                            sx={{ backgroundColor: domainColors[item.domain] }}
                          >
                            {domainIcons[item.domain]}
                          </Avatar>
                          <Box>
                            <Typography variant="h6" fontWeight="600">
                              {item.domain}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {item.annualgoal}
                            </Typography>
                          </Box>
                        </Box>
                        <Button
                          variant="contained"
                          size="small"
                          startIcon={<Add />}
                          onClick={() => {
                            setCurrentGoalIndex(
                              currentGoalIndex === index ? null : index
                            );
                            setSubGoalInput("");
                          }}
                          sx={{
                            backgroundColor: domainColors[item.domain],
                            "&:hover": {
                              backgroundColor: domainColors[item.domain] + "DD",
                            },
                          }}
                        >
                          {currentGoalIndex === index
                            ? "Cancel"
                            : "Add Subgoal"}
                        </Button>
                      </Box>
                    </Box>

                    <CardContent>
                      {subGoals[index]?.length > 0 && (
                        <Box mb={2}>
                          <Typography
                            variant="subtitle1"
                            fontWeight="600"
                            mb={2}
                          >
                            Subgoals:
                          </Typography>
                          <Grid container spacing={2}>
                            {subGoals[index].map((sub, subIndex) => (
                              <Grid size={{ xs: 12, md: 6 }} key={subIndex}>
                                <Card
                                  sx={{
                                    p: 2,
                                    backgroundColor: "grey.50",
                                    border: `1px solid ${domainColors[item.domain]
                                      }30`,
                                    borderRadius: 2,
                                  }}
                                >
                                  <Box
                                    display="flex"
                                    justifyContent="space-between"
                                    alignItems="center"
                                  >
                                    <Typography variant="body2">
                                      {sub}
                                    </Typography>
                                    <IconButton
                                      size="small"
                                      onClick={() =>
                                        handleDeleteSubGoal(index, subIndex)
                                      }
                                      sx={{
                                        color: "error.main",
                                        "&:hover": {
                                          backgroundColor: "error.light",
                                          color: "white",
                                        },
                                      }}
                                    >
                                      <Delete />
                                    </IconButton>
                                  </Box>
                                </Card>
                              </Grid>
                            ))}
                          </Grid>
                        </Box>
                      )}
                      {currentGoalIndex === index && (
                        <Box display="flex" alignItems="center" gap={2}>
                          <TextField
                            fullWidth
                            label="Add Subgoal"
                            value={subGoalInput}
                            onChange={(e) => setSubGoalInput(e.target.value)}
                            sx={{
                              "& .MuiOutlinedInput-root": {
                                borderRadius: 2,
                                "&:hover fieldset": {
                                  borderColor: domainColors[item.domain],
                                },
                                "&.Mui-focused fieldset": {
                                  borderColor: domainColors[item.domain],
                                },
                              },
                            }}
                          />
                          <Button
                            variant="contained"
                            startIcon={<Add />}
                            onClick={() => handleAddSubGoal(index)}
                            sx={{
                              backgroundColor: domainColors[item.domain],
                              "&:hover": {
                                backgroundColor:
                                  domainColors[item.domain] + "DD",
                              },
                            }}
                          >
                            Add
                          </Button>
                        </Box>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </Box>
              <Box display="flex" justifyContent="flex-end" gap={2} mt={4}>
                <Button
                  variant="contained"
                  startIcon={<Cancel />}
                  onClick={() => {
                    setFormdata({
                      dateofitp: "",
                      mothertounge: "",
                      significantinformation: "",
                      associatedcondition: "",
                      referraltoservices: "",
                    });
                    setAnnualGoals([]);
                    setSubGoals({});
                    setViewForm(false);
                    setEditIndex(null);
                  }}
                  sx={{
                    background:
                      "linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)",
                    borderRadius: 3,
                    px: 6,
                    py: 2,
                    fontSize: "1.1rem",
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
                  size="large"
                  startIcon={<Save />}
                  onClick={handleSubmit}
                  sx={{
                    background:
                      "linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)",
                    borderRadius: 3,
                    px: 6,
                    py: 2,
                    fontSize: "1.1rem",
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
                  {isUpdate ? "Update Form" : "Submit Form"}
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Fade>
      </Container>
    </Box>
  );
}
export default IepPartA;
