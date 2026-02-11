import React, { useEffect, useState } from "react";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import {
  Autocomplete,
  Box,
  Button,
  Checkbox,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  IconButton,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { API_URL } from "../../../../config";
import axios from "axios";
import CircularProgress from "@mui/material/CircularProgress";
import CssBaseline from "@mui/material/CssBaseline";
import he from "he";
import DownloadIcon from "@mui/icons-material/Download";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import CloseIcon from "@mui/icons-material/Close";

const theme = createTheme({
  palette: {
    primary: {
      main: "#AC8968",
    },
  },
});

// const SubjectObservation = ({ observationData, selectedSubject }) => {
//     const initialFieldsEnabled = {};
//     const initialComments = {};

//     observationData.forEach((section) => {
//         section.subsection_details.forEach((subsection) => {
//             initialFieldsEnabled[subsection.subsecid] = false;
//             initialComments[subsection.subsecid] = '';
//         });
//     });

//     const [fieldsEnabled, setFieldsEnabled] = useState(initialFieldsEnabled);
//     const [comments, setComments] = useState(initialComments);

//     const handleCheckboxChange = (subsecid) => (event) => {
//         setFieldsEnabled({
//             ...fieldsEnabled,
//             [subsecid]: event.target.checked,
//         });

//         if (!event.target.checked) {
//             setComments({
//                 ...comments,
//                 [subsecid]: '',
//             });
//         }
//     };

//     const handleCommentChange = (subsecid) => (event) => {
//         setComments({
//             ...comments,
//             [subsecid]: event.target.value,
//         });
//     };

//     const handleReset = () => {
//         setFieldsEnabled(initialFieldsEnabled);
//         setComments(initialComments);
//     };

//     const handleSubmit = () => {
//         const selectedData = Object.keys(fieldsEnabled)
//             .filter((key) => fieldsEnabled[key])
//             .map((subsecid) => ({
//                 subsecid,
//                 comment: comments[subsecid],
//             }));

//         console.log('Selected Data:', selectedData);
//     };

//     return (
//         <div>
//             <Grid container alignItems="center" justifyContent="center" spacing={2} mt={0}>
//                 <Grid item>
//                     <img
//                         src={`${process.env.PUBLIC_URL}/images/glad/Observation.png`}
//                         alt="Icon"
//                         style={{ width: '40px', height: 'auto' }}
//                     />
//                 </Grid>
//                 <Grid item>
//                     <Typography variant="h4" align="center" sx={{ color: 'primary.main' }}>
//                         <span style={{ letterSpacing: '0.1rem', fontSize: '1.7rem', fontWeight: 'bold' }}>Observation</span>
//                         <span style={{ fontStyle: 'oblique', fontSize: '1.7rem', fontWeight: 'normal' }}>({selectedSubject})</span>
//                     </Typography>
//                 </Grid>
//             </Grid>

//             <Paper
//                 elevation={10}
//                 sx={{
//                     padding: 3,
//                     borderRadius: 3,
//                     maxWidth: "60%",
//                     margin: 'auto',
//                     mt: 0.5,
//                 }}
//             >
//                 <Grid container spacing={1} justifyContent={'center'}>
//                     <Grid item xs={5} md={5}>
//                         <Box sx={{ display: "flex", justifyContent: "center" }}>
//                             <Typography
//                                 fontSize={20}
//                                 variant="inherit"
//                                 color="primary"
//                                 fontWeight={'bold'}
//                                 sx={{ whiteSpace: "nowrap", marginRight: 1 }}
//                             >
//                                 Questions
//                             </Typography>
//                         </Box>
//                     </Grid>
//                     <Grid item xs={1} md={1}></Grid>
//                     <Grid item xs={6} md={6}>
//                         <Box sx={{ display: "flex", justifyContent: "center" }}>
//                             <Typography
//                                 fontSize={20}
//                                 variant="inherit"
//                                 color="primary"
//                                 fontWeight={'bold'}
//                                 sx={{ whiteSpace: "nowrap", marginRight: 1 }}
//                             >
//                                 Comments <span style={{ fontWeight: "lighter", fontStyle: "oblique" }}>(Optional)</span>
//                             </Typography>
//                         </Box>
//                     </Grid>

//                     {observationData && observationData.map((section, sectionIndex) => (
//                         <React.Fragment key={sectionIndex}>
//                             <Grid mt={1} item xs={12}>
//                                 <Box sx={{ display: "flex", alignItems: "center" }}>
//                                     <Typography
//                                         fontSize={18}
//                                         variant="inherit"
//                                         color="textSecondary"
//                                         fontStyle="oblique"
//                                         fontWeight={"bold"}
//                                         sx={{ whiteSpace: "nowrap", marginRight: 1 }}
//                                     >
//                                         {section.sectionname}
//                                     </Typography>
//                                     <Divider sx={{ mt: 1, flexGrow: 1, bgcolor: "grey.400" }} />
//                                 </Box>
//                             </Grid>

//                             {section.subsection_details.map((subsection, subsectionIndex) => (
//                                 <Grid container item xs={12} spacing={2} key={subsectionIndex} alignItems="center">
//                                     <Grid item xs={1}>
//                                         <Checkbox
//                                             checked={fieldsEnabled[subsection.subsecid] || false}
//                                             onChange={handleCheckboxChange(subsection.subsecid)}
//                                         />
//                                     </Grid>
//                                     <Grid item xs={5} sx={{ textAlign: 'left' }}>
//                                         <Typography sx={{ fontWeight: 'medium', color: "#4A4A4A" }}>
//                                             {he.decode(subsection.subsecname)}
//                                         </Typography>
//                                     </Grid>
//                                     <Grid item xs={6} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
//                                         <TextField
//                                             size="small"
//                                             fullWidth
//                                             disabled={!fieldsEnabled[subsection.subsecid]}
//                                             label="Enter your comments if any"
//                                             placeholder={`Enter your comments for ${subsection.subsecname}`}
//                                             variant="outlined"
//                                             value={comments[subsection.subsecid]}
//                                             onChange={handleCommentChange(subsection.subsecid)}
//                                         />
//                                     </Grid>
//                                 </Grid>
//                             ))}
//                         </React.Fragment>
//                     ))}

//                     <Grid container spacing={2} mt={3} justifyContent={'center'}>
//                         <Grid item xs={6}>
//                             <Button
//                                 variant="outlined"
//                                 fullWidth
//                                 onClick={handleReset}
//                                 sx={{ letterSpacing: '0.25rem', fontSize: '1.1rem', fontWeight: 'bold' }}
//                             >
//                                 Reset
//                             </Button>
//                         </Grid>
//                         <Grid item xs={6}>
//                             <Button
//                                 variant="contained"
//                                 fullWidth
//                                 onClick={handleSubmit}
//                                 sx={{ letterSpacing: '0.25rem', fontSize: '1.1rem', fontWeight: 'bold' }}
//                             >
//                                 Submit
//                             </Button>
//                         </Grid>
//                     </Grid>
//                 </Grid>
//             </Paper>
//         </div>
//     );
// };

const SubjectObservation = ({
  observationData,
  selectedSubject,
  onSubmit,
  handleSubjectChange,
  subjects,
}) => {
  const initialFieldsEnabled = {};
  const initialComments = {};

  observationData.forEach((section) => {
    section.subsection_details.forEach((subsection) => {
      initialFieldsEnabled[subsection.subsecid] = false;
      initialComments[subsection.subsecid] = "";
    });
  });

  const [fieldsEnabled, setFieldsEnabled] = useState(initialFieldsEnabled);
  const [comments, setComments] = useState(initialComments);

  const handleCheckboxChange = (subsecid) => (event) => {
    setFieldsEnabled({
      ...fieldsEnabled,
      [subsecid]: event.target.checked,
    });

    if (!event.target.checked) {
      setComments({
        ...comments,
        [subsecid]: "",
      });
    }
  };

  const handleCommentChange = (subsecid) => (event) => {
    setComments({
      ...comments,
      [subsecid]: event.target.value,
    });
  };

  const handleReset = () => {
    setFieldsEnabled(initialFieldsEnabled);
    setComments(initialComments);
  };

  const handleSubmit = async () => {
    const responses = observationData.map((section) => {
      const responseData = section.subsection_details
        .filter((subsection) => fieldsEnabled[subsection.subsecid])
        .map((subsection) => ({
          subsecid: subsection.subsecid,
          subsecname: subsection.subsecname,
          response: comments[subsection.subsecid] || "yes",
        }));

      return {
        sectionid: section.sectionid,
        sectionname: section.sectionname,
        responseData: responseData,
      };
    });

    const requestData = {
      childId: "6065d0b26ebcef4d978b58a7",
      instructorId: "6065d0b26ebcef4d978b89a6",
      responses: responses,
    };

    try {
      const response = await axios.post(
        `${API_URL}/api/gladobservation/save`,
        requestData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      console.log("Response:", response.data);
      if (onSubmit) onSubmit(response.data);
    } catch (error) {
      console.error("Error submitting observation:", error);
    }
  };

  return (
    <Container maxWidth="lg">
      <Grid
        container
        alignItems="center"
        spacing={1}
        mt={0}
        sx={{ flexWrap: "nowrap" }}
      >
        <Grid item xs="auto" sx={{ flexShrink: 0 }}>
          <img
            src={`${process.env.PUBLIC_URL}/images/glad/Observation.png`}
            alt="Icon"
            style={{ width: "40px", height: "auto" }}
          />
        </Grid>

        <Grid
          item
          xs
          sx={{
            textAlign: { xs: "center", md: "left" },
            pl: 1,
          }}
        >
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
              Observation
            </span>
            <span
              style={{
                fontStyle: "oblique",
                fontSize: "1.8rem",
                fontWeight: "normal",
              }}
            >
              {/* ({selectedSubject}) */}(
              {selectedSubject ? selectedSubject.label : ""})
            </span>
          </Typography>
        </Grid>

        <Grid
          item
          xs="auto"
          sx={{
            minWidth: "400px",
            maxWidth: "300px",
            pl: 2,
          }}
        >
          <Autocomplete
            size="small"
            fullWidth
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
              mt: { xs: 1, md: 0 },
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

      <Paper
        elevation={10}
        sx={{
          padding: 3,
          borderRadius: 3,
          // maxWidth: '60%',
          margin: "auto",
          mt: 0.5,
        }}
      >
        <Grid container spacing={1} justifyContent={"center"}>
          <Grid item xs={5} md={5}>
            <Box sx={{ display: "flex", justifyContent: "center" }}>
              <Typography
                fontSize={20}
                variant="inherit"
                color="primary"
                fontWeight={"bold"}
                sx={{ whiteSpace: "nowrap", marginRight: 1 }}
              >
                Questions
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={1} md={1}></Grid>
          <Grid item xs={6} md={6}>
            <Box sx={{ display: "flex", justifyContent: "center" }}>
              <Typography
                fontSize={20}
                variant="inherit"
                color="primary"
                fontWeight={"bold"}
                sx={{ whiteSpace: "nowrap", marginRight: 1 }}
              >
                Comments{" "}
                <span style={{ fontWeight: "lighter", fontStyle: "oblique" }}>
                  (Optional)
                </span>
              </Typography>
            </Box>
          </Grid>

          {observationData &&
            observationData.map((section, sectionIndex) => (
              <React.Fragment key={sectionIndex}>
                <Grid mt={1} item xs={12}>
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Typography
                      fontSize={19}
                      variant="inherit"
                      color="primary"
                      letterSpacing={1}
                      fontStyle="oblique"
                      fontWeight={"normal"}
                      sx={{ whiteSpace: "nowrap", marginRight: 1 }}
                    >
                      {section.sectionname}
                    </Typography>
                    <Divider sx={{ mt: 0, flexGrow: 1, bgcolor: "#AC8968" }} />
                  </Box>
                </Grid>

                {section.subsection_details.map(
                  (subsection, subsectionIndex) => (
                    <Grid
                      container
                      item
                      xs={12}
                      spacing={2}
                      key={subsectionIndex}
                      alignItems="center"
                    >
                      <Grid item xs={1}>
                        <Checkbox
                          checked={fieldsEnabled[subsection.subsecid] || false}
                          onChange={handleCheckboxChange(subsection.subsecid)}
                        />
                      </Grid>
                      <Grid item xs={5} sx={{ textAlign: "left" }}>
                        <Typography
                          sx={{ fontWeight: "medium", color: "#4A4A4A" }}
                        >
                          {he.decode(subsection.subsecname)}
                        </Typography>
                      </Grid>
                      <Grid
                        item
                        xs={6}
                        sx={{ display: "flex", justifyContent: "flex-end" }}
                      >
                        <TextField
                          size="small"
                          fullWidth
                          disabled={!fieldsEnabled[subsection.subsecid]}
                          label="Enter your comments if any"
                          placeholder={`Enter your comments for ${subsection.subsecname}`}
                          variant="standard"
                          value={comments[subsection.subsecid]}
                          onChange={handleCommentChange(subsection.subsecid)}
                        />
                      </Grid>
                    </Grid>
                  )
                )}
              </React.Fragment>
            ))}

          <Grid container spacing={2} mt={3} justifyContent={"center"}>
            <Grid item xs={6}>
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
            <Grid item xs={6}>
              <Button
                variant="contained"
                fullWidth
                onClick={handleSubmit}
                sx={{
                  letterSpacing: "0.25rem",
                  fontSize: "1.1rem",
                  fontWeight: "bold",
                }}
              >
                Submit
              </Button>
            </Grid>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

const Observation = () => {
  const [subjects, setSubjects] = useState([]);
  const classOptions = ["I", "II", "III", "IV"];
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [observationData, setObservationData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const fetchSubjects = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/subjects/all`);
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

  useEffect(() => {
    fetchSubjects();
  }, []);

  const handleSubjectChange = async (event, newValue) => {
    setSelectedSubject(newValue);
    if (newValue) {
      setLoading(true);
      try {
        const data = JSON.stringify({ language: newValue.label });
        const response = await axios.post(
          `${API_URL}/api/assessdetails/subsections`,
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
      } finally {
        setLoading(false);
      }
    }
  };

  const handleDeleteClick = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const handleConfirmDelete = () => {
    console.log("Observation deleted");
    setOpen(false);
  };

  const handleClassChange = (event, newValue) => {
    setSelectedClass(newValue);
  };

  const containerStyles = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
  };

  if (loading) {
    return (
      <Box sx={containerStyles}>
        <CircularProgress />
      </Box>
    );
  }

  if (selectedSubject && observationData) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <SubjectObservation
          observationData={observationData}
          selectedSubject={selectedSubject}
          handleSubjectChange={handleSubjectChange}
          subjects={subjects}
        />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="lg">
        <Box
          mt={15}
          sx={{
            display: "flex",
            justifyContent: "center",
            flexDirection: "column",
            textAlign: "center",
          }}
        >
          {/* <Grid container justifyContent="center" spacing={2}>
                        <Grid item xs={12}>
                            <Typography
                                variant="h4"
                                sx={{
                                    fontWeight: 'bold',
                                    color: theme.palette.primary.main,
                                }}
                            >
                                Select Subject
                            </Typography>
                            <Typography
                                variant="subtitle1"
                                sx={{
                                    color: 'text.secondary',
                                    mt: 1,
                                }}
                            >
                                Choose from the available options below
                            </Typography>
                        </Grid>

                        <Grid item xs={12} md={6} lg={4}>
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
                                    '& .MuiOutlinedInput-root': {
                                        borderRadius: '12px',
                                    },
                                    '& .MuiInputLabel-root': {
                                        fontWeight: '500',
                                    },
                                }}
                            />
                        </Grid>
                    </Grid> */}

          <Grid container justifyContent="center" spacing={2}>
            <Grid item xs={12}>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: "bold",
                  color: theme.palette.primary.main,
                }}
              >
                Select Subject and Class
              </Typography>
              <Typography
                variant="subtitle1"
                sx={{
                  color: "text.secondary",
                  mt: 1,
                }}
              >
                Choose a subject and class from the available options below
              </Typography>
            </Grid>

            <Grid item xs={10} sm={8} md={4} lg={4}>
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

            <Grid item xs={10} sm={8} md={4} lg={4}>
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
          </Grid>

          <Grid container justifyContent="center" spacing={3} mt={3}>
            <Grid item xs={12}>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: "bold",
                  color: "primary.main",
                  textAlign: "center",
                }}
              >
                Update Observation Details
              </Typography>
              <Typography
                variant="subtitle1"
                sx={{
                  color: "text.secondary",
                  mt: 1,
                  textAlign: "center",
                }}
              >
                Manage your observation by choosing an option below
              </Typography>
            </Grid>

            <Grid item xs={12} md={6} lg={4}>
              <Stack
                spacing={3}
                sx={{
                  mt: 2,
                  alignItems: "center",
                  textAlign: "center",
                }}
              >
                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  startIcon={<DownloadIcon />}
                  sx={{
                    width: "100%",
                    borderRadius: 3,
                    textTransform: "none",
                    fontWeight: "bold",
                  }}
                >
                  Download Observation Result
                </Button>

                <Button
                  variant="outlined"
                  color="primary"
                  size="large"
                  startIcon={<EditIcon />}
                  sx={{
                    width: "100%",
                    borderRadius: 3,
                    textTransform: "none",
                    fontWeight: "bold",
                  }}
                >
                  Update Observation
                </Button>

                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<DeleteIcon />}
                  sx={{
                    width: "100%",
                    borderRadius: 3,
                    textTransform: "none",
                    fontWeight: "bold",
                    color: "error.main",
                    borderColor: "error.main",
                    "&:hover": {
                      backgroundColor: "error.light",
                      borderColor: "error.light",
                      color: "white",
                      "& .MuiButton-startIcon": {
                        color: "white",
                      },
                    },
                    "& .MuiButton-startIcon": {
                      color: "error.main",
                    },
                  }}
                  onClick={handleDeleteClick}
                >
                  Delete Observation
                </Button>
              </Stack>
            </Grid>

            <Dialog
              open={open}
              onClose={handleClose}
              maxWidth="sm"
              fullWidth
              sx={{
                "& .MuiPaper-root": {
                  borderRadius: 4,
                  padding: 2,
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
                Confirm Deletion
              </DialogTitle>
              <DialogContent
                sx={{
                  textAlign: "center",
                  color: "text.secondary",
                }}
              >
                <Typography variant="body1" sx={{ mb: 3 }}>
                  Are you sure you want to delete this observation? This action
                  cannot be undone.
                </Typography>
              </DialogContent>
              <DialogActions
                sx={{
                  justifyContent: "center",
                  gap: 2,
                }}
              >
                <Button
                  onClick={handleClose}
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
                <Button
                  onClick={handleConfirmDelete}
                  variant="contained"
                  color="error"
                  sx={{
                    textTransform: "none",
                    fontWeight: "bold",
                    borderRadius: 3,
                    width: "150px",
                    backgroundColor: "error.light",
                    "&:hover": {
                      backgroundColor: "error.main",
                    },
                  }}
                >
                  Confirm Delete
                </Button>
              </DialogActions>
            </Dialog>
          </Grid>
        </Box>
      </Container>
    </ThemeProvider>
  );
};

export default Observation;
