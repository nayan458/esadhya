import React, { useEffect, useState } from "react";
import {
  MenuItem,
  Paper,
  TextField,
  Typography,
  Button,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Box,
  Container,
  Card,
  CardContent,
  Chip,
  Fade,
  Grow,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import FlagIcon from "@mui/icons-material/Flag";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { API_URL } from "../../../config";
import axios from "axios";
import { useUser } from "../../../contexts/UserContext";
import axiosInstance from "../../../services/axiosInterceptor";

const SubtaskManager = () => {

  // const { selectedUser, clearSelectedUser } = useUser();
  // const theme = useTheme();
  // const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  // const isTablet = useMediaQuery(theme.breakpoints.between("md", "lg"));

  // const registrationNo = selectedUser.registrationNo;

  const { selectedUser, clearSelectedUser } = useUser();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const isTablet = useMediaQuery(theme.breakpoints.between("md", "lg"));

  const childId = selectedUser?.id;  // ✅ Use MongoDB ID
  const registrationNo = selectedUser?.registrationNo;  // Keep for display if needed


  const [formdata, setFormData] = useState({});
  const [allgoals, setAllGoals] = useState([]);
  const [selectedgoaldata, setSelectedGoalData] = useState({
    domain: "",
    annualgoal: "",
    shorttermgoal: "",
  });
  const [flag, setFlag] = useState(false);
  const [subtasks, setSubtasks] = useState([]);
  const [newSubtask, setNewSubtask] = useState("");

  useEffect(() => {
    // if (!registrationNo) return;
    if (!childId) return;  // ✅ Changed

    // let config = {
    //   method: "get",
    //   maxBodyLength: Infinity,
    //   url: `/api/getieppartb/shorttermgoals/${registrationNo}`,
    //   headers: {},
    // };

    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: `/api/getieppartb/shorttermgoals/${childId}`,  // ✅ Use childId
      headers: {},
    };

    axiosInstance
      .request(config)
      .then((response) => {
        console.log("API Response:", response.data);
        setAllGoals(response.data);
      })
      .catch((error) => {
        console.error("API Error:", error);
      });
  }, [childId]);

  const setselectedgoals = (e) => {
    const { name, value } = e.target;

    if (name === "shorttermgoal") {
      const selecteddata = allgoals.find(
        (goal) => goal.shorttermgoal === value
      );

      setSelectedGoalData(
        selecteddata || { domain: "", annualgoal: "", shorttermgoal: "" }
      );

      setFormData((prev) => ({ ...prev, shorttermgoal: value }));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddSubtask = () => {
    if (newSubtask.trim() !== "") {
      setSubtasks((prev) => [...prev, newSubtask]);
      setNewSubtask("");
    }
  };

  const handleDeleteSubtask = (index) => {
    setSubtasks((prev) => prev.filter((_, i) => i !== index));
  };

  const handlesubmit = () => {
    if (subtasks.length < 1) {
      alert("Enter subtasks");
      return;
    }
    if (selectedgoaldata.shorttermgoal === "") {
      alert("select a ShortTerm goal");
      return;
    }
    let data = JSON.stringify({
      childId: childId,  // ✅ Use childId instead of registrationNo
      domain: selectedgoaldata.domain,
      annualgoal: selectedgoaldata.annualgoal,
      shorttermgoal: selectedgoaldata.shorttermgoal,
      subtasks: subtasks,
    });
    console.log("✅ Data to submit:", data);
    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: `/api/iepsubtasks/save`,
      headers: {
        "Content-Type": "application/json",
      },
      data: data,
    };

    axiosInstance
      .request(config)
      .then((response) => {
        console.log(JSON.stringify(response.data));
        alert("Subtasks added successfully");
        setSubtasks([]);
        setNewSubtask("");
        setSelectedGoalData({ domain: "", annualgoal: "", shorttermgoal: "" });
      })
      .catch((error) => {
        console.log(error);
      });
  };

  if (allgoals.length < 1) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Card
          sx={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            color: "white",
            textAlign: "center",
            py: 6,
          }}
        >
          <CardContent>
            <TaskAltIcon sx={{ fontSize: 64, mb: 2, opacity: 0.8 }} />
            <Typography variant="h5" gutterBottom>
              No Short Term Goals Available
            </Typography>
            <Typography variant="body1" sx={{ opacity: 0.9 }}>
              Please add some short-term goals before creating subtasks.
            </Typography>
          </CardContent>
        </Card>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ mb: 4, textAlign: "center" }}>
        <Typography
          variant={isMobile ? "h4" : "h3"}
          gutterBottom
          sx={{
            background: "linear-gradient(45deg, #FF6B6B, #4ECDC4)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontWeight: "bold",
            mb: 1,
          }}
        >
          Subtask Manager
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Create and organize subtasks for your short-term goals
        </Typography>
      </Box>

      <Paper
        elevation={8}
        sx={{
          background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
          borderRadius: 4,
          overflow: "hidden",
          boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
        }}
      >
        {/* Header Section */}
        <Box
          sx={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            color: "white",
            p: 3,
            textAlign: "center",
          }}
        >
          <FlagIcon sx={{ fontSize: 40, mb: 1 }} />
          <Typography variant="h5" fontWeight="bold">
            Goal Configuration
          </Typography>
        </Box>

        <Box sx={{ p: { xs: 2, md: 4 } }}>
          {/* Goal Selection Section */}
          <Card sx={{ mb: 3, borderRadius: 3, overflow: "hidden" }}>
            <Box
              sx={{
                background: "linear-gradient(135deg, #74b9ff 0%, #0984e3 100%)",
                color: "white",
                p: 2,
                textAlign: "center",
              }}
            >
              <Typography variant="h6" fontWeight="bold">
                Select Your Goal
              </Typography>
            </Box>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                <TextField
                  label="Short Term Goal"
                  name="shorttermgoal"
                  select
                  value={selectedgoaldata.shorttermgoal || ""}
                  onChange={setselectedgoals}
                  fullWidth
                  variant="outlined"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                      "&:hover fieldset": {
                        borderColor: "#667eea",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#667eea",
                      },
                    },
                    "& .MuiInputLabel-root.Mui-focused": {
                      color: "#667eea",
                    },
                  }}
                >
                  {allgoals.length > 0 ? (
                    allgoals.map((goal, index) => (
                      <MenuItem key={index} value={goal.shorttermgoal}>
                        {goal.shorttermgoal}
                      </MenuItem>
                    ))
                  ) : (
                    <MenuItem disabled>No goals available</MenuItem>
                  )}
                </TextField>

                <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "column", md: "row" },
                    gap: 2,
                  }}
                >
                  <TextField
                    label="Domain"
                    name="domain"
                    value={selectedgoaldata.domain || ""}
                    onChange={handleChange}
                    fullWidth
                    variant="outlined"
                    InputProps={{
                      readOnly: true,
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                        backgroundColor: "#f8f9fa",
                      },
                    }}
                  />

                  <TextField
                    label="Annual Goal"
                    name="annualgoal"
                    value={selectedgoaldata.annualgoal || ""}
                    onChange={handleChange}
                    fullWidth
                    variant="outlined"
                    InputProps={{
                      readOnly: true,
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                        backgroundColor: "#f8f9fa",
                      },
                    }}
                  />
                </Box>
              </Box>
            </CardContent>
          </Card>

          {/* Subtask Section */}
          <Card sx={{ mb: 3, borderRadius: 3, overflow: "hidden" }}>
            <Box
              sx={{
                background: "linear-gradient(135deg, #fd79a8 0%, #e84393 100%)",
                color: "white",
                p: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Typography variant="h6" fontWeight="bold">
                Subtask Management
              </Typography>
              <Chip
                label={`${subtasks.length} subtasks`}
                sx={{
                  backgroundColor: "rgba(255,255,255,0.2)",
                  color: "white",
                  fontWeight: "bold",
                }}
              />
            </Box>
            <CardContent sx={{ p: 3 }}>
              <Button
                onClick={() => setFlag(!flag)}
                variant="contained"
                startIcon={flag ? <CheckCircleIcon /> : <AddIcon />}
                sx={{
                  background: flag
                    ? "linear-gradient(135deg, #00b894 0%, #00cec9 100%)"
                    : "linear-gradient(135deg, #6c5ce7 0%, #a29bfe 100%)",
                  borderRadius: 3,
                  px: 3,
                  py: 1.5,
                  mb: 2,
                  fontSize: "1rem",
                  fontWeight: "bold",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
                  "&:hover": {
                    transform: "translateY(-2px)",
                    boxShadow: "0 12px 25px rgba(0,0,0,0.3)",
                  },
                  transition: "all 0.3s ease",
                }}
                fullWidth={isMobile}
              >
                {flag ? "Hide Subtask Field" : "Add New Subtask"}
              </Button>

              <Fade in={flag}>
                <Box sx={{ display: flag ? "block" : "none" }}>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: { xs: "column", sm: "row" },
                      gap: 2,
                      mb: 2,
                    }}
                  >
                    <TextField
                      label="Enter Subtask"
                      name="subtasks"
                      value={newSubtask}
                      onChange={(e) => setNewSubtask(e.target.value)}
                      fullWidth
                      variant="outlined"
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 2,
                          "&:hover fieldset": {
                            borderColor: "#fd79a8",
                          },
                          "&.Mui-focused fieldset": {
                            borderColor: "#fd79a8",
                          },
                        },
                        "& .MuiInputLabel-root.Mui-focused": {
                          color: "#fd79a8",
                        },
                      }}
                    />
                    <Button
                      onClick={handleAddSubtask}
                      variant="contained"
                      startIcon={<AddIcon />}
                      sx={{
                        background:
                          "linear-gradient(135deg, #00b894 0%, #00cec9 100%)",
                        borderRadius: 2,
                        px: 3,
                        minWidth: "120px",
                        fontWeight: "bold",
                        "&:hover": {
                          background:
                            "linear-gradient(135deg, #00a085 0%, #00b7b7 100%)",
                        },
                      }}
                    >
                      Add
                    </Button>
                  </Box>
                </Box>
              </Fade>
            </CardContent>
          </Card>

          {/* Subtasks List */}
          {subtasks.length > 0 && (
            <Grow in={subtasks.length > 0}>
              <Card sx={{ mb: 3, borderRadius: 3, overflow: "hidden" }}>
                <Box
                  sx={{
                    background:
                      "linear-gradient(135deg, #00cec9 0%, #55a3ff 100%)",
                    color: "white",
                    p: 2,
                    textAlign: "center",
                  }}
                >
                  <Typography variant="h6" fontWeight="bold">
                    Your Subtasks ({subtasks.length})
                  </Typography>
                </Box>
                <List sx={{ p: 0 }}>
                  {subtasks.map((task, index) => (
                    <Fade in={true} key={index} timeout={300}>
                      <ListItem
                        divider
                        sx={{
                          backgroundColor:
                            index % 2 === 0 ? "#f8f9fa" : "white",
                          "&:hover": {
                            backgroundColor: "#e3f2fd",
                            transform: "translateX(5px)",
                          },
                          transition: "all 0.3s ease",
                          px: 3,
                          py: 2,
                        }}
                      >
                        <Box
                          sx={{ display: "flex", alignItems: "center", mr: 2 }}
                        >
                          <Chip
                            label={index + 1}
                            size="small"
                            sx={{
                              background:
                                "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                              color: "white",
                              fontWeight: "bold",
                              minWidth: "30px",
                            }}
                          />
                        </Box>
                        <ListItemText
                          primary={task}
                          sx={{
                            "& .MuiListItemText-primary": {
                              fontSize: "1rem",
                              fontWeight: "500",
                              color: "#2d3436",
                            },
                          }}
                        />
                        <IconButton
                          onClick={() => handleDeleteSubtask(index)}
                          sx={{
                            color: "#e17055",
                            "&:hover": {
                              backgroundColor: "#ffeaa7",
                              transform: "scale(1.1)",
                            },
                            transition: "all 0.3s ease",
                          }}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </ListItem>
                    </Fade>
                  ))}
                </List>
              </Card>
            </Grow>
          )}

          {/* Submit Button */}
          <Box sx={{ textAlign: "center", mt: 4 }}>
            <Button
              onClick={handlesubmit}
              variant="contained"
              size="large"
              startIcon={<CheckCircleIcon />}
              sx={{
                background: "linear-gradient(135deg, #fd79a8 0%, #fdcb6e 100%)",
                borderRadius: 3,
                px: 6,
                py: 2,
                fontSize: "1.2rem",
                fontWeight: "bold",
                boxShadow: "0 12px 30px rgba(253, 121, 168, 0.4)",
                "&:hover": {
                  background:
                    "linear-gradient(135deg, #e84393 0%, #f39c12 100%)",
                  transform: "translateY(-3px)",
                  boxShadow: "0 15px 35px rgba(253, 121, 168, 0.6)",
                },
                transition: "all 0.3s ease",
                minWidth: { xs: "100%", sm: "200px" },
              }}
            >
              SUBMIT SUBTASKS
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default SubtaskManager;
