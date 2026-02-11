import React, { useRef, useEffect, useState } from 'react';
import { Card, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TablePagination, Button, Box, Typography, Divider, OutlinedInput, InputAdornment, Paper, Modal, Backdrop, Fade, Container, Checkbox, Dialog, DialogTitle, DialogContent, DialogActions, IconButton, Zoom, Popover, Tooltip, SpeedDial, SpeedDialIcon, SpeedDialAction, List, ListItem, ListItemText, ListItemIcon } from '@mui/material';
import { Stack, styled } from '@mui/system';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import SearchIcon from '@mui/icons-material/Search';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';
import axios from 'axios';
import gladMock from '../data/gladmock.json';
import DateRangeRoundedIcon from '@mui/icons-material/DateRangeRounded';
import VisibilityIcon from '@mui/icons-material/Visibility';
import PersonSearchRoundedIcon from '@mui/icons-material/PersonSearchRounded';
import { API_URL } from '../../../../config';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import CircularProgress from '@mui/material/CircularProgress';
import he from 'he';
import RecommendRoundedIcon from '@mui/icons-material/RecommendRounded';
import ToastNotification from "../utils/ToastNotification";
import EditIcon from "@mui/icons-material/Edit";
import AutoStoriesRoundedIcon from '@mui/icons-material/AutoStoriesRounded';
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import PrintRoundedIcon from '@mui/icons-material/PrintRounded';
import { useReactToPrint } from "react-to-print";
import DownloadIcon from '@mui/icons-material/Download'
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import FileDownloadRoundedIcon from "@mui/icons-material/FileDownloadRounded";
import MoreVertRoundedIcon from "@mui/icons-material/MoreVertRounded";

const theme = createTheme({
  palette: {
    primary: {
      main: '#AC8968',
    },
  },
});

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3.5),
  borderRadius: "12px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
  textAlign: "center",
}));

const InnerPaper = styled(Paper)(({ theme }) => ({
  maxHeight: "800px",
  overflowY: "auto",
  borderRadius: "10px",
  padding: theme.spacing(2),
  boxShadow: "0px 5px 15px 5px rgba(0, 0, 0, 0.4)",
  '&::-webkit-scrollbar': {
    width: '5px',
  },
  '&::-webkit-scrollbar-track': {
    background: '#f1f1f1',
  },
  '&::-webkit-scrollbar-thumb': {
    background: '#A8A8A8',
    borderRadius: '10px',
    '&:hover': {
      background: '#A8A8A8',
    },
  },
}));

const StyledCard = styled(Card)(({ theme }) => ({
  borderRadius: '16px',
  boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.3)',
  padding: theme.spacing(3),
  minWidth: '80%',
  backgroundColor: "transparent",
  backdropFilter: "blur(20px)",
}));

const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  marginTop: '1rem',
  borderRadius: '12px',
  overflow: 'hidden',
  border: '1px solid #E0E0E0',
  backgroundColor: '#FFFFFF',
  maxHeight: 500,
  overflowY: 'auto',
  '&::-webkit-scrollbar': {
    width: '5px',
  },
  '&::-webkit-scrollbar-track': {
    background: '#f1f1f1',
  },
  '&::-webkit-scrollbar-thumb': {
    background: '#A8A8A8',
    borderRadius: '10px',
    '&:hover': {
      background: '#A8A8A8',
    },
  },
}));

const TabContent = ({ field1Label, field2Label, values, handleChange, disabled = false }) => {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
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
                  overflowWrap: "break-word" // Ensures long words wrap properly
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

        <Grid item xs={12} md={6}>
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
//============================================================== WorksheetModalContent ====================================================================
// ***********************************************************************************************************************************************************
const WorksheetModalContent = ({ childId, row, handleCloseModal, onClose, setRefreshTrigger, setAssessmentStatus, isEditMode, selectedSubject, selectedClass, dataLength }) => {

  const [isUpdateMode, setIsUpdateMode] = useState(false);

  // const childId = "6065d0b26ebcef4d978b58a7";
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

  const handleTabChange = (field, value) => {
    setValues((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleResetAllValues = () => {
    setValues(initialValues);
  };

  const handleSubmit = async () => {
    const answeredCount = row.items.filter((item) => itemValues[item.itemId] === "yes").length;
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
      items: row.items.map((item) => ({
        itemId: item.itemId,
        itemName: item.itemName,
        whetherAnswered: itemValues[item.itemId] || "no",
      })),
    };

    try {
      const method = isUpdateMode ? "PUT" : "POST";
      const endpoint = isUpdateMode
        ? `${API_URL}/api/assessments`
        : `${API_URL}/api/assessments`;

      const response = await fetch(endpoint, {
        method: method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      const data = await response.json();

      if (response.ok) {
        ToastNotification.success(isUpdateMode
          ? "Assessment updated successfully!"
          : "Assessment saved successfully!");

        setAssessmentStatus({})
        setRefreshTrigger(prev => !prev);
        handleCloseModal();
      } else {
        ToastNotification.error(isUpdateMode
          ? "Failed to update Assessment"
          : "Failed to save Assessment");
        console.log(`Error: ${data.message}`);
      }
    } catch (error) {
      console.error("Error submitting assessment:", error);
      ToastNotification.error(isUpdateMode
        ? "Failed to update Assessment"
        : "Failed to save Assessment");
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

  const [value, setValue] = React.useState('1');

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const [selected, setSelected] = useState({});

  useEffect(() => {
    const fetchExistingAssessment = async () => {
      if (row && row.worksheetId) {
        try {
          const response = await fetch(`${API_URL}/api/assessments/status`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              childId: childId,
              worksheetId: row.worksheetId
            }),
          });

          const result = await response.json();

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
            result.data.items.forEach(item => {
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
      // Display only the selected value in non-edit mode
      return (
        <Typography
          sx={{
            fontSize: "1rem",
            fontWeight: "bold",
            color: itemValues[item.itemId] === "yes" ? "#388e3c" : "#d32f2f",
            textTransform: "capitalize",
          }}
        >
          {itemValues[item.itemId] ? itemValues[item.itemId] : "N/A"}
        </Typography>
      );
    }

    return (
      <Box sx={{ display: "flex", gap: 1 }}>
        <Button
          size="small"
          variant={itemValues[item.itemId] === "yes" ? "contained" : "outlined"}
          startIcon={<CheckCircleOutlineIcon fontSize="small" />}
          onClick={() => handleButtonClick(item.itemId, "yes")}
          disabled={!isEditMode}
          sx={{
            minWidth: "70px",
            color: itemValues[item.itemId] === "yes" ? "white" : "gray",
            borderColor: itemValues[item.itemId] === "yes" ? "green" : "gray",
            background:
              itemValues[item.itemId] === "yes"
                ? "linear-gradient(45deg, #388e3c, #66bb6a)"
                : "transparent",
            borderRadius: "20px",
            opacity: !isEditMode ? 0.7 : 1,
            "&:hover": {
              background:
                itemValues[item.itemId] === "yes"
                  ? "linear-gradient(45deg, #66bb6a, #388e3c)"
                  : "rgba(128, 128, 128, 0.1)",
            },
          }}
        >
          Yes
        </Button>

        <Button
          size="small"
          variant={itemValues[item.itemId] === "no" ? "contained" : "outlined"}
          startIcon={<CancelOutlinedIcon fontSize="small" />}
          onClick={() => handleButtonClick(item.itemId, "no")}
          disabled={!isEditMode}
          sx={{
            minWidth: "70px",
            color: itemValues[item.itemId] === "no" ? "white" : "gray",
            borderColor: itemValues[item.itemId] === "no" ? "red" : "gray",
            background:
              itemValues[item.itemId] === "no"
                ? "linear-gradient(45deg, #d32f2f, #e57373)"
                : "transparent",
            borderRadius: "20px",
            opacity: !isEditMode ? 0.7 : 1,
            "&:hover": {
              background:
                itemValues[item.itemId] === "no"
                  ? "linear-gradient(45deg, #e57373, #d32f2f)"
                  : "rgba(128, 128, 128, 0.1)",
            },
          }}
        >
          No
        </Button>
      </Box>
    );
  };


  return (
    <StyledPaper>
      <InnerPaper elevation={10}>
        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
          <Divider
            sx={{
              flexGrow: 1,
              mt: 0,
              ml: 1,
              bgcolor: 'transparent',
              border: 'none',
              height: '1px',
              background: 'linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.2) 25%, rgba(128,128,128,0.7) 50%)',
            }}
          />
          <Box sx={{ display: 'flex', alignItems: 'center', mx: 2 }}>
            <Typography
              variant="h4"
              sx={{ color: 'primary.main', whiteSpace: 'nowrap' }}
            >
              <span
                style={{
                  letterSpacing: '0.1rem',
                  fontSize: '1.8rem',
                  fontWeight: 'bold',
                }}
              >
                {`Worksheet - ${row.worksheetNo}`}
              </span>
            </Typography>
          </Box>

          <Divider
            sx={{
              flexGrow: 1,
              mt: 0,
              mr: 1,
              bgcolor: 'transparent',
              border: 'none',
              height: '1px',
              background: 'linear-gradient(to left, rgba(0,0,0,0) 0%, rgba(0,0,0,0.2) 25%, rgba(128,128,128,0.7) 50%)',
            }}
          />
        </Box>

        <Grid container spacing={0} alignItems={'center'} justifyContent={'center'} >

          <Grid item md={9}>
            <Box>
              <img
                src={row.worksheetFileURL}
                alt="Worksheet Page"
                style={{ width: "50%", height: "auto" }}
              />
            </Box>
          </Grid>

          <Grid item md={2}>
            <Box>
              <Grid container spacing={1} sx={{ maxWidth: 500, mx: "auto", mt: 2 }}>
                {row.items.map((item, index) => (
                  <Grid item xs={12} key={index}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        borderBottom: "1px solid #ddd",
                        pb: 1,
                        pt: 1,
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: "1rem",
                          fontWeight: "bold",
                          color: "#505050",
                          minWidth: "100px",
                        }}
                      >
                        {he.decode(item.itemName)}
                      </Typography>

                      <Divider
                        orientation="vertical"
                        flexItem
                        sx={{ height: 30, mx: 1, bgcolor: "#bbb" }}
                      />
                      {renderItemButtons(item)}
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Box>
            <Box textAlign="center" mt={4}>
              <Button
                variant="contained"
                startIcon={<RefreshRoundedIcon />}
                onClick={handleReset}
                sx={{
                  background: "linear-gradient(45deg, #bdbdbd, #e0e0e0)",
                  color: "#424242",
                  textTransform: "none",
                  fontWeight: "bold",
                  padding: "8px 16px",
                  borderRadius: "30px",
                  boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.2)",
                  "&:hover": {
                    background: "linear-gradient(45deg, #9e9e9e, #bdbdbd)",
                    boxShadow: "0px 6px 12px rgba(0, 0, 0, 0.3)",
                  },
                  "&:active": {
                    transform: "scale(0.95)",
                  },
                }}
              >
                Reset
              </Button>
            </Box>
          </Grid>

        </Grid>

        <Divider sx={{ my: 2, backgroundColor: "#bdbdbd" }} />

        <Box sx={{ width: '100%', typography: 'body1' }}>
          <TabContext value={value}>
            <Box
              sx={{
                borderBottom: 1,
                borderColor: 'divider',
                bgcolor: '#F2E7DF',
                borderRadius: 1,
                px: { xs: 1, sm: 2, md: 4 },
              }}
            >
              <TabList
                onChange={handleChange}
                aria-label="lab API tabs example"
                variant="scrollable"
                scrollButtons="auto"
                allowScrollButtonsMobile
                sx={{
                  '& .MuiTabs-flexContainer': {
                    justifyContent: { xs: 'flex-start', sm: 'center' },
                  },
                  '& .MuiTab-root': {
                    mx: 2,
                    typography: {
                      xs: 'body2',
                      sm: 'subtitle1',
                    },
                  },
                }}
              >
                <Tab
                  label="Reading"
                  value="1"
                  sx={{
                    typography: { xs: 'body2', sm: 'subtitle1' },
                    fontStyle: 'italic',
                    fontWeight: 'bold !important',
                    letterSpacing: 1,
                    color: 'primary.main',
                    '&.Mui-selected': { color: 'primary.main' },
                  }}
                />
                <Tab
                  label="Writing"
                  value="2"
                  sx={{
                    typography: { xs: 'body2', sm: 'subtitle1' },
                    fontStyle: 'italic',
                    fontWeight: 'bold !important',
                    letterSpacing: 1,
                    color: 'primary.main',
                    '&.Mui-selected': { color: 'primary.main' },
                  }}
                />
                <Tab
                  label="Comprehension"
                  value="3"
                  sx={{
                    typography: { xs: 'body2', sm: 'subtitle1' },
                    fontStyle: 'italic',
                    fontWeight: 'bold !important',
                    letterSpacing: 1,
                    color: 'primary.main',
                    '&.Mui-selected': { color: 'primary.main' },
                  }}
                />
              </TabList>
            </Box>
            <TabPanel value="1">
              <TabContent
                field1Label="Reading Strengths"
                field2Label="Reading Problem Areas"
                values={{
                  field1: values.readingStrengths,
                  field2: values.readingProblemAreas,
                }}
                handleChange={(field, value) => {
                  const key =
                    field === "field1" ? "readingStrengths" : "readingProblemAreas";
                  handleTabChange(key, value);
                }}
                disabled={!isEditMode}
              />
            </TabPanel>
            <TabPanel value="2">
              <TabContent
                field1Label="Writing Strengths"
                field2Label="Writing Problem Areas"
                values={{
                  field1: values.writingStrengths,
                  field2: values.writingProblemAreas,
                }}
                handleChange={(field, value) => {
                  const key =
                    field === "field1" ? "writingStrengths" : "writingProblemAreas";
                  handleTabChange(key, value);
                }}
                disabled={!isEditMode}
              />
            </TabPanel>
            <TabPanel value="3">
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
        {isEditMode && (
          <Grid container spacing={2} justifyContent={'center'}>
            <Grid item xs={12} md={2} sx={{ mt: 2 }}>
              <Button onClick={handleResetAllValues} variant="outlined" fullWidth sx={{ letterSpacing: '0.25rem', fontSize: '1.1rem', fontWeight: 'bold' }}>
                Reset
              </Button>
            </Grid>
            <Grid item xs={12} md={2} sx={{ mt: 2 }}>
              <Button onClick={handleCloseModal} variant="outlined" fullWidth sx={{ letterSpacing: '0.25rem', fontSize: '1.1rem', fontWeight: 'bold' }}>
                Close
              </Button>
            </Grid>
            <Grid item xs={12} md={2} sx={{ mt: 2 }}>
              <Button
                onClick={handleSubmit}
                variant="contained"
                fullWidth
                sx={{ letterSpacing: '0.25rem', fontSize: '1.1rem', fontWeight: 'bold' }}
              >
                {isUpdateMode ? "Update" : "Submit"}
              </Button>
            </Grid>
          </Grid>
        )}
        {!isEditMode && (
          <Grid container spacing={2} justifyContent={'center'}>
            <Grid item xs={12} md={2} sx={{ mt: 2 }}>
              <Button onClick={handleCloseModal} variant="outlined" fullWidth sx={{ letterSpacing: '0.25rem', fontSize: '1.1rem', fontWeight: 'bold' }}>
                Close
              </Button>
            </Grid>
          </Grid>
        )}
      </InnerPaper>
    </StyledPaper>
  );
};

// ***********************************************************************************************************************************************************
//============================================================== Recommendations ==========================================================================
// ***********************************************************************************************************************************************************
const Recommendations = ({ childId, handleCloseModalRec }) => {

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
        const response = await axios.get(
          `${API_URL}/api/gladRecommendations/getByChildId/${childId}`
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
      const response = await axios.post(
        `${API_URL}/api/gladRecommendations/save`,
        payload
      );
      ToastNotification.success("Recommendation saved successfully!");
      handleReset();
      handleCloseModalRec();
    } catch (error) {
      console.error("Error saving recommendation:", error.response || error);
      ToastNotification.error("Failed to save recommendation. Please try again.");
    }
  };

  const handleUpdate = async () => {
    const payload = {
      childId,
      instructorId,
      ...formData,
    };
    try {
      const response = await axios.put(
        `${API_URL}/api/gladRecommendations/update/${childId}/${instructorId}`,
        payload
      );
      ToastNotification.success("Recommendation updated successfully!");
      console.log("Response:", response.data);
      handleReset();
      handleCloseModalRec();
    } catch (error) {
      console.error("Error updating recommendation:", error.response || error);
      ToastNotification.error("Failed to update recommendation. Please try again.");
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

// ***********************************************************************************************************************************************************
//============================================================== Observation ==========================================================================
// ***********************************************************************************************************************************************************
const SubjectObservation = ({ childId, observationData, selectedSubject, selectedClass, handleCloseModalObs }) => {

  const [fieldsEnabled, setFieldsEnabled] = useState({});
  const [comments, setComments] = useState({});
  const [isUpdate, setIsUpdate] = useState(false);
  const [existingDataId, setExistingDataId] = useState(null);

  // const childId = "6065d0b26ebcef4d978b58a7";
  const instructorId = "6065d0b26ebcef4d978b89a6";

  useEffect(() => {
    if (selectedSubject) {
      const fetchData = async () => {
        try {
          const response = await axios.post(
            `${API_URL}/api/gladobservation/findByChildIdAndSubjectId`,
            {
              childId,
              subjectId: selectedSubject.id,
            },
            { headers: { "Content-Type": "application/json" } }
          );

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
          console.error("Error fetching observation data:", error);
        }
      };

      fetchData();
    }
  }, [selectedSubject]);

  const handleCheckboxChange = (subsecid) => (event) => {
    setFieldsEnabled({
      ...fieldsEnabled,
      [subsecid]: event.target.checked,
    });

    if (!event.target.checked) {
      setComments({ ...comments, [subsecid]: "" });
    }
  };

  const handleCommentChange = (subsecid) => (event) => {
    setComments({
      ...comments,
      [subsecid]: event.target.value,
    });
  };

  const handleSubmit = async () => {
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

    try {
      const response = await axios({
        method: isUpdate ? "put" : "post",
        url: isUpdate
          ? `${API_URL}/api/gladobservation/update`
          : `${API_URL}/api/gladobservation/save`,
        data: requestData,
        headers: { "Content-Type": "application/json" },
      });
      if (response.data.status === "OK") {
        console.log(`${isUpdate ? "Updated" : "Submitted"} data:`, response.data);
        handleCloseModalObs();
        if (isUpdate) {
          ToastNotification.success("Observations updated successfully!");
        } else {
          ToastNotification.success("Observations saved successfully!");
        }
      } else {
        console.error("Error in response:", response.data.message);
        if (isUpdate) {
          ToastNotification.error("Failed to update Observations");
        } else {
          ToastNotification.error("Failed to save Observations");
        }
      }
    } catch (error) {
      console.error(`Error ${isUpdate ? "updating" : "submitting"} observation:`, error);
      if (isUpdate) {
        ToastNotification.error("Failed to update Observations");
      } else {
        ToastNotification.error("Failed to save Observations");
      }
    }
  };

  const handleReset = () => {
    setFieldsEnabled({});
    setComments({});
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
            src={`${process.env.PUBLIC_URL}/images/glad/Observation.png`}
            alt="Icon"
            style={{ width: "40px", height: "auto", marginRight: "8px" }}
          />
          <Typography variant="h4" sx={{ color: "primary.main", whiteSpace: "nowrap" }}>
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
          <Grid container spacing={1} justifyContent="center">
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
                        fontWeight="normal"
                        sx={{ whiteSpace: "nowrap", marginRight: 1 }}
                      >
                        {section.sectionname}
                      </Typography>
                      <Divider sx={{ mt: 0, flexGrow: 1, bgcolor: "#AC8968" }} />
                    </Box>
                  </Grid>
                  {section.subsection_details.map((subsection, subsectionIndex) => (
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
                        <Typography sx={{ fontWeight: "medium", color: "#4A4A4A" }}>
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
                  ))}
                </React.Fragment>
              ))}

            <Grid container spacing={2} mt={3} justifyContent="center">
              <Grid item xs={4}>
                <Button
                  variant="outlined"
                  fullWidth
                  onClick={handleReset}
                  sx={{ letterSpacing: "0.25rem", fontSize: "1.1rem", fontWeight: "bold" }}
                >
                  Reset
                </Button>
              </Grid>
              <Grid item xs={4}>
                <Button
                  variant="outlined"
                  fullWidth
                  onClick={handleCloseModalObs}
                  sx={{ letterSpacing: "0.25rem", fontSize: "1.1rem", fontWeight: "bold" }}
                >
                  Close
                </Button>
              </Grid>
              <Grid item xs={4}>
                <Button
                  variant="contained"
                  fullWidth
                  onClick={handleSubmit}
                  sx={{ letterSpacing: "0.25rem", fontSize: "1.1rem", fontWeight: "bold" }}
                >
                  {isUpdate ? "Update" : "Submit"}
                </Button>
              </Grid>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </InnerPaper>
  );
};

// ***********************************************************************************************************************************************************
//============================================================== Report ===============================================================================
// ***********************************************************************************************************************************************************
const Report = ({ reportError, childId, selectedSubject, reportData, openModalRep, handleCloseModalRep }) => {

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
        backgroundColor: '#ffffff'
      };
      const canvas = await html2canvas(scoringSheetRef.current, options);
      const imgData = canvas.toDataURL('image/png');
      const imgWidth = 210;
      const pageHeight = 297;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      const pdf = new jsPDF('p', 'mm', 'a4');
      let heightLeft = imgHeight;
      let position = 0;
      let pageNumber = 1;
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
      while (heightLeft > 0) {
        position = -pageHeight * pageNumber;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
        pageNumber++;
      }
      const fileName = `${reportData.name}_${reportData.subjectName}_Report.pdf`;
      pdf.save(fileName);
    } catch (error) {
      console.error('Error generating PDF:', error);
    } finally {
    }
  };

  return (
    <div>
      {
        reportData ? (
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
                  <Typography variant="h4" sx={{ color: "primary.main", whiteSpace: "nowrap" }}>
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

                    <Typography fontStyle={''} letterSpacing={0} fontWeight={'normal'} fontSize={17} variant="h4" sx={{ color: "GrayText", whiteSpace: "nowrap" }}>
                      Name : <span style={{ fontWeight: "bold", letterSpacing: "0.5px" }} >{reportData.name}</span>
                    </Typography>
                    <Typography fontStyle={''} letterSpacing={0} fontWeight={'normal'} fontSize={17} variant="h4" sx={{ color: "GrayText", whiteSpace: "nowrap" }}>
                      Age : <span style={{ fontWeight: "bold", letterSpacing: "0.5px" }} >{reportData.age}</span>
                    </Typography>
                    <Typography fontStyle={''} letterSpacing={0} fontWeight={'normal'} fontSize={17} variant="h4" sx={{ color: "GrayText", whiteSpace: "nowrap" }}>
                      Gender : <span style={{ fontWeight: "bold", letterSpacing: "0.5px" }}>
                        {reportData.gender.charAt(0).toUpperCase() + reportData.gender.slice(1).toLowerCase()}
                      </span>
                    </Typography>
                    <Typography fontStyle={''} letterSpacing={0} fontWeight={'normal'} fontSize={17} variant="h4" sx={{ color: "GrayText", whiteSpace: "nowrap" }}>
                    </Typography>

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

                    <Typography fontStyle={''} letterSpacing={0} fontWeight={'normal'} fontSize={17} variant="h4" sx={{ color: "GrayText", whiteSpace: "nowrap" }}>
                      Registration Number : <span style={{ fontWeight: "bold", letterSpacing: "0.5px" }} >{reportData.registrationNo}</span>
                    </Typography>
                    <Typography fontStyle={''} letterSpacing={0} fontWeight={'normal'} fontSize={17} variant="h4" sx={{ color: "GrayText", whiteSpace: "nowrap" }}>
                      Class : <span style={{ fontWeight: "bold", letterSpacing: "0.5px" }} >{reportData.className}</span>
                    </Typography>

                    <Box mt={1} mb={1} sx={{ display: "flex", alignItems: "center" }}>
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

                    <Typography fontStyle={''} letterSpacing={0} fontWeight={'normal'} fontSize={17} variant="h4" sx={{ color: "GrayText", whiteSpace: "nowrap" }}>
                      Date & Time : <span style={{ fontWeight: "bold", letterSpacing: "0.5px" }}>
                        {formatToIST(reportData.dateOfReportGeneration)}
                      </span>
                    </Typography>

                  </Container>

                  <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center', mt: 5, mb: 1 }}>
                    <Typography
                      fontSize={22}
                      color="primary"
                      sx={{
                        position: 'absolute',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        bgcolor: 'background.paper',
                        px: 1,
                        fontWeight: "normal"
                      }}
                    >
                      Worksheet Details
                    </Typography>
                  </Box>


                  {Object.keys(reportData?.worksheetData || {}).map((subject) => (
                    <Box mt={2} key={subject} sx={{ marginBottom: 4 }}>

                      <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center', mt: 0, mb: 1 }}>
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

                      <TableContainer elevation={10} sx={{ borderRadius: 3, overflowX: "auto" }}>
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
                              <TableCell colSpan={3}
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
                                  <TableCell sx={{ flex: 1, textAlign: "center", fontWeight: "bold", borderBottom: "none" }}>
                                    Reading
                                  </TableCell>
                                  <TableCell sx={{ flex: 1, textAlign: "center", fontWeight: "bold", borderBottom: "none" }}>
                                    Writing
                                  </TableCell>
                                  <TableCell sx={{ flex: 1, textAlign: "center", fontWeight: "bold", borderBottom: "none", borderRight: "1px solid #E0E0E0" }}>
                                    Comprehension
                                  </TableCell>
                                </Box>
                              </TableCell>

                              <TableCell colSpan={3}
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
                                  <TableCell sx={{ flex: 1, textAlign: "center", fontWeight: "bold", borderBottom: "none" }}>
                                    Reading
                                  </TableCell>
                                  <TableCell sx={{ flex: 1, textAlign: "center", fontWeight: "bold", borderBottom: "none" }}>
                                    Writing
                                  </TableCell>
                                  <TableCell sx={{ flex: 1, textAlign: "center", fontWeight: "bold", borderBottom: "none" }}>
                                    Comprehension
                                  </TableCell>
                                </Box>
                              </TableCell>
                            </TableRow>
                          </TableHead>

                          <TableBody>
                            {reportData?.worksheetData?.[subject]?.map((worksheet, index) => (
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
                                  {worksheet.marksObtained} / {worksheet.totalMarks}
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
                            ))}
                          </TableBody>
                        </Table>
                      </TableContainer>
                    </Box>
                  ))}

                  <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center', mt: 10, mb: 1 }}>
                    <Typography
                      fontSize={22}
                      color="primary"
                      sx={{
                        position: 'absolute',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        bgcolor: 'background.paper',
                        px: 1,
                        fontWeight: "normal"
                      }}
                    >
                      Observations
                    </Typography>
                  </Box>

                  {Object.entries(reportData?.observations || {}).map(([subject, sections]) => (
                    <Box key={subject} mt={1}>

                      <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center', mt: 2, mb: 1 }}>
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

                      <TableContainer elevation={10} sx={{ borderRadius: 3, overflowX: "auto" }}>
                        <Table>
                          <TableHead sx={{ backgroundColor: "#F2E7DF", position: "sticky", top: 0, zIndex: 1 }}>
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
                  ))}

                  <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center', mt: 10, mb: 2 }}>
                    <Typography
                      fontSize={22}
                      color="primary"
                      sx={{
                        position: 'absolute',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        bgcolor: 'background.paper',
                        px: 1,
                        fontWeight: "normal"
                      }}
                    >
                      Recommendations
                    </Typography>
                  </Box>

                  <TableContainer elevation={10} sx={{ borderRadius: 3, overflowX: "auto", mt: 1 }}>
                    <Table>
                      <TableHead sx={{ backgroundColor: "#F2E7DF", position: "sticky", top: 0, zIndex: 1 }}>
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
                        {Object.entries(reportData?.recommendations || {}).map(([subject, comments]) => (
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
                        ))}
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
              '& .MuiPaper-root': {
                borderRadius: 4,
                padding: 1,
              },
            }}
          >
            <DialogTitle
              sx={{
                textAlign: 'center',
                fontWeight: 'bold',
                fontSize: '1.5rem',
                color: 'text.primary',
              }}
            >
              Assesment Incomplete
            </DialogTitle>
            <DialogContent
              sx={{
                textAlign: 'center',
                color: 'text.secondary',
              }}
            >
              <Typography variant="body1" sx={{ mb: 3 }}>
                {reportError}
              </Typography>
            </DialogContent>
            <DialogActions
              sx={{
                justifyContent: 'center',
                gap: 2,
              }}
            >
              <Button
                onClick={handleCloseModalRep}
                variant="outlined"
                color="primary"
                sx={{
                  textTransform: 'none',
                  fontWeight: 'bold',
                  borderRadius: 3,
                  width: '150px',
                }}
              >
                Cancel
              </Button>
            </DialogActions>
          </Dialog>
        )
      }
    </div>
  )
}

// ***********************************************************************************************************************************************************
//============================================================== ScoringSheet ===============================================================================
// ***********************************************************************************************************************************************************
const ScoringSheet = ({ childId, selectedSubject, scoringSheetData, openModalSco, handleCloseModalSco }) => {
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
        backgroundColor: '#ffffff'
      };

      const canvas = await html2canvas(scoringSheetRef.current, options);
      const imgData = canvas.toDataURL('image/png');

      // Calculate PDF dimensions based on content aspect ratio
      const imgWidth = 210; // A4 width in mm (210mm)
      const pageHeight = 297; // A4 height in mm (297mm)
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      const pdf = new jsPDF('p', 'mm', 'a4');

      // Split into pages if content is longer than A4
      let heightLeft = imgHeight;
      let position = 0;
      let pageNumber = 1;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      // Add more pages if content exceeds one page
      while (heightLeft > 0) {
        position = -pageHeight * pageNumber;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
        pageNumber++;
      }

      // Generate filename with student name and subject
      const fileName = `${scoringSheetData.name}_${scoringSheetData.subjectName}_ScoringSheet.pdf`;
      pdf.save(fileName);

    } catch (error) {
      console.error('Error generating PDF:', error);
      // Handle error state
    } finally {
      // Hide loading state if needed
      // setIsLoading(false);
    }
  };

  return (
    <div>
      {
        scoringSheetData ? (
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
                  <Typography variant="h4" sx={{ color: "primary.main", whiteSpace: "nowrap" }}>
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

                    <Typography fontStyle={''} letterSpacing={0} fontWeight={'normal'} fontSize={17} variant="h4" sx={{ color: "GrayText", whiteSpace: "nowrap" }}>
                      Name : <span style={{ fontWeight: "bold", letterSpacing: "0.5px" }} >{scoringSheetData.name}</span>
                    </Typography>
                    <Typography fontStyle={''} letterSpacing={0} fontWeight={'normal'} fontSize={17} variant="h4" sx={{ color: "GrayText", whiteSpace: "nowrap" }}>
                      Age : <span style={{ fontWeight: "bold", letterSpacing: "0.5px" }} >{scoringSheetData.age}</span>
                    </Typography>
                    <Typography fontStyle={''} letterSpacing={0} fontWeight={'normal'} fontSize={17} variant="h4" sx={{ color: "GrayText", whiteSpace: "nowrap" }}>
                      Class : <span style={{ fontWeight: "bold", letterSpacing: "0.5px" }} >{scoringSheetData.className}</span>
                    </Typography>
                    <Typography fontStyle={''} letterSpacing={0} fontWeight={'normal'} fontSize={17} variant="h4" sx={{ color: "GrayText", whiteSpace: "nowrap" }}>
                      Subject : <span style={{ fontWeight: "bold", letterSpacing: "0.5px" }} >{scoringSheetData.subjectName}</span>
                    </Typography>
                    <Typography fontStyle={''} letterSpacing={0} fontWeight={'normal'} fontSize={17} variant="h4" sx={{ color: "GrayText", whiteSpace: "nowrap" }}>
                    </Typography>

                    <Box mb={1} mt={2} sx={{ display: "flex", alignItems: "center" }}>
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
                    <Typography fontStyle={''} letterSpacing={0} fontWeight={'normal'} fontSize={17} variant="h4" sx={{ color: "GrayText", whiteSpace: "nowrap" }}>
                      Start Date & Time : <span style={{ fontWeight: "bold", letterSpacing: "0.5px" }}>
                        {formatToIST(scoringSheetData.startDateTime)}
                      </span>
                    </Typography>

                    <Typography fontStyle={''} letterSpacing={0} fontWeight={'normal'} fontSize={17} variant="h4" sx={{ color: "GrayText", whiteSpace: "nowrap" }}>
                      Finish Date & Time : <span style={{ fontWeight: "bold", letterSpacing: "0.5px" }}>
                        {formatToIST(scoringSheetData.endDateTime)}
                      </span>
                    </Typography>

                    <Box mb={1} mt={2} sx={{ display: "flex", alignItems: "center" }}>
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
                    <Typography fontStyle={''} letterSpacing={0} fontWeight={'normal'} fontSize={17} variant="h4" sx={{ color: "GrayText", whiteSpace: "nowrap" }}>
                      Marks Obtained : <span style={{ fontWeight: "bold", letterSpacing: "0.5px" }} >{scoringSheetData.marksObtained}</span>
                    </Typography>
                    <Typography fontStyle={''} letterSpacing={0} fontWeight={'normal'} fontSize={17} variant="h4" sx={{ color: "GrayText", whiteSpace: "nowrap" }}>
                      Total Marks : <span style={{ fontWeight: "bold", letterSpacing: "0.5px" }} >{scoringSheetData.totalMarks}</span>
                    </Typography>
                    <Typography fontStyle={''} letterSpacing={0} fontWeight={'normal'} fontSize={17} variant="h4" sx={{ color: "GrayText", whiteSpace: "nowrap" }}>
                      Percentage : <span style={{ fontWeight: "bold", letterSpacing: "0.5px" }}>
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

                  <TableContainer elevation={10} sx={{ borderRadius: 3, overflowX: "auto" }}>
                    <Table>
                      <TableHead sx={{ backgroundColor: "#F2E7DF", position: "sticky", top: 0, zIndex: 1 }}>
                        <TableRow>
                          <TableCell sx={{ fontWeight: "bold", color: "#4A4A4A", textAlign: "center", borderRight: "1px solid #E0E0E0" }}>
                            Worksheet Number
                          </TableCell>
                          <TableCell sx={{ fontWeight: "bold", color: "#4A4A4A", textAlign: "center", borderRight: "1px solid #E0E0E0" }}>
                            Marks Obtained
                          </TableCell>
                          <TableCell sx={{ fontWeight: "bold", color: "#4A4A4A", textAlign: "center", borderRight: "1px solid #E0E0E0" }}>
                            Total Marks
                          </TableCell>
                          <TableCell sx={{ fontWeight: "bold", color: "#4A4A4A", textAlign: "center" }}>Items</TableCell>
                        </TableRow>
                      </TableHead>

                      <TableBody>
                        {scoringSheetData?.worksheetDetails?.map((worksheet, index) => (
                          <TableRow key={index}>
                            <TableCell sx={{ fontWeight: "bold", color: "#4A4A4A", textAlign: "center", borderRight: "1px solid #E0E0E0" }}>
                              {worksheet.worksheetNumber}
                            </TableCell>
                            <TableCell sx={{ fontWeight: "bold", color: "#4A4A4A", textAlign: "center", borderRight: "1px solid #E0E0E0" }}>
                              {worksheet.marksObtainedInWrksheet}
                            </TableCell>
                            <TableCell sx={{ fontWeight: "bold", color: "#4A4A4A", textAlign: "center", borderRight: "1px solid #E0E0E0" }}>
                              {worksheet.totalMarksInWrksheet}
                            </TableCell>
                            <TableCell sx={{ textAlign: "center", padding: "4px" }}>
                              <Table size="small" sx={{ border: "1px solid #E0E0E0", width: "100%" }}>
                                <TableHead>
                                  <TableRow sx={{ backgroundColor: "#F8F8F8" }}>
                                    <TableCell sx={{ fontWeight: "bold", padding: "4px", textAlign: "center", fontSize: "12px", borderRight: "1px solid #E0E0E0" }}>Item</TableCell>
                                    <TableCell sx={{ fontWeight: "bold", padding: "4px", textAlign: "center", fontSize: "12px", borderRight: "1px solid #E0E0E0" }}>Answered</TableCell>
                                  </TableRow>
                                </TableHead>
                                <TableBody>
                                  {worksheet.items.map((item, itemIndex) => (
                                    <TableRow key={itemIndex}>
                                      <TableCell sx={{ padding: "4px", textAlign: "center", fontSize: "12px", borderRight: "1px solid #E0E0E0" }}>{item.itemName}</TableCell>
                                      <TableCell sx={{ padding: "4px", textAlign: "center", fontSize: "12px", borderRight: "1px solid #E0E0E0" }}>{item.whetherAnswered}</TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            </TableCell>
                          </TableRow>
                        ))}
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
              startIcon={<DownloadIcon />}>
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
              '& .MuiPaper-root': {
                borderRadius: 4,
                padding: 1,
              },
            }}
          >
            <DialogTitle
              sx={{
                textAlign: 'center',
                fontWeight: 'bold',
                fontSize: '1.5rem',
                color: 'text.primary',
              }}
            >
              Assesment Incomplete
            </DialogTitle>
            <DialogContent
              sx={{
                textAlign: 'center',
                color: 'text.secondary',
              }}
            >
              <Typography variant="body1" sx={{ mb: 3 }}>
                {`Please complete all the worksheet assesment of ${selectedSubject.label} subject.`}
              </Typography>
            </DialogContent>
            <DialogActions
              sx={{
                justifyContent: 'center',
                gap: 2,
              }}
            >
              <Button
                onClick={handleCloseModalSco}
                variant="outlined"
                color="primary"
                sx={{
                  textTransform: 'none',
                  fontWeight: 'bold',
                  borderRadius: 3,
                  width: '150px',
                }}
              >
                Cancel
              </Button>
            </DialogActions>
          </Dialog>
        )
      }
    </div>
  )
}


// ***********************************************************************************************************************************************************
//============================================================== Main ===============================================================================
// ***********************************************************************************************************************************************************
export const WorksheetAssesment = ({ childId, subjects, selectedSubject, selectedClass, classOptions, handleSubjectChange, handleClassChange, observationData }) => {

  // const childId = "6065d0b26ebcef4d978b58a7";
  const [loading, setLoading] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [data, setData] = useState([]);
  const [headers, setHeaders] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [openModal, setOpenModal] = useState(false);
  const [openModalObs, setOpenModalObs] = useState(false);
  const [openModalSco, setOpenModalSco] = useState(false);
  const [openModalRep, setOpenModalRep] = useState(false);
  const [openModalRec, setOpenModalRec] = useState(false);
  const [row, SetRow] = useState()
  const [assessmentStatus, setAssessmentStatus] = useState({});
  const [isEditMode, setIsEditMode] = useState(false);
  const [reportError, setReportError] = useState('')

  const handleOpenModal = (row, isEdit) => {
    SetRow(row);
    setIsEditMode(isEdit);
    setOpenModal(true);
  }

  const handleCloseModal = () => setOpenModal(false);

  const handleOpenModalObs = () => {
    if (selectedSubject) {
      setOpenModalObs(true);
    } else {
      setOpenDialog(true)
    }
  }

  const handleCloseDialog = () => setOpenDialog(false);

  const handleOpenModalRec = () => setOpenModalRec(true);

  const handleCloseModalObs = () => setOpenModalObs(false);

  const handleCloseModalSco = () => setOpenModalSco(false);

  const handleCloseModalRep = () => setOpenModalRep(false);

  const handleCloseModalRec = () => setOpenModalRec(false);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setHeaders(gladMock.headers);
    if (selectedSubject && selectedClass) {
      fetch(`${API_URL}/api/worksheets/fetch`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subid: selectedSubject.id, classNo: selectedClass }),
      })
        .then((response) => response.json())
        .then((result) => {
          if (result.status === "OK") {
            console.log(result.data.length, 'ayush');
            setData(result.data);
          }
        })
        .catch((error) => console.error("Error fetching worksheets:", error));
    } else {
      setData([]);
    }
  }, [selectedClass, selectedSubject]);

  const [refreshTrigger, setRefreshTrigger] = useState(false);

  useEffect(() => {
    const fetchAssessmentStatuses = async () => {
      console.log(data);
      console.log(assessmentStatus);

      const statusMap = { ...assessmentStatus };
      const promises = [];

      for (const row of data) {
        if (!statusMap[row.worksheetId]) {
          const fetchPromise = fetch(`${API_URL}/api/assessments/status`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ childId: childId, worksheetId: row.worksheetId }),
          })
            .then((response) => response.json())
            .then((result) => {
              if (result.status === "OK") {
                statusMap[row.worksheetId] = {
                  completed: "Completed",
                  score: `${result.data.marksObtainedInWrksheet} / ${result.data.totalMarksInWrksheet}`,
                };
              } else {
                statusMap[row.worksheetId] = {
                  completed: "Pending",
                  score: `_ / ${row.totalScore}`,
                };
              }
            })
            .catch(() => {
              statusMap[row.worksheetId] = {
                completed: "Pending",
                score: `_ / ${row.totalScore}`,
              };
            });

          promises.push(fetchPromise);
        }
      }
      await Promise.all(promises);
      setAssessmentStatus(statusMap);
    };

    if (data.length > 0) {
      console.log("hello");
      fetchAssessmentStatuses();
    }
  }, [data, refreshTrigger]);

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value.toLowerCase());
  };

  const filteredData = data.filter((row) => {
    return Object.entries(row).some(([key, value]) => {
      if (Array.isArray(value)) {
        if (key === "items") {
          return value.some((item) => item.itemName.toLowerCase().includes(searchQuery));
        }
        return false;
      }
      return String(value).toLowerCase().includes(searchQuery);
    });
  });

  const [value, setValue] = useState(null);

  const handleChange = (newValue) => {
    setValue(newValue);
  };

  const [isDisabled, setIsDisabled] = useState(false);

  const [scoringSheetData, setScoringSheetData] = useState(null)
  const [reportData, setReportData] = useState(null)

  const handleButtonClick = async () => {
    if (selectedSubject) {
      setOpenModalSco(true);
      // setIsDisabled(false);
      const requestBody = {
        childId: childId,
        className: selectedClass,
        subjectName: selectedSubject.label,
        dataLength: data.length,
      };

      try {
        const response = await axios.post(
          `${API_URL}/api/scoresheet/generate`,
          requestBody
        );

        if (response.data.status === "OK") {
          setScoringSheetData(response.data.data);
          console.log(response.data.data);
        } else {
          setScoringSheetData(null);
        }
      } catch (err) {
        setScoringSheetData(null);
      }
    } else {
      setOpenDialog(true)
    }
  };

  const handleButtonClickReport = async ({ handleClose, action }) => {
    if (selectedSubject) {
      setOpenModalRep(true);
      const requestBody = {
        childId: childId,
        className: selectedClass
      };

      const apiUrl =
        action === "generate"
          ? `${API_URL}/api/scoresheet/report/generate`
          : `${API_URL}/api/scoresheet/report/view`;

      try {
        const response = await axios.post(apiUrl, requestBody);
        if (response.data.status === "OK") {
          setReportData(response.data.data);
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
    } else {
      setOpenDialog(true);
    }
    handleClose();
  };

  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  const options = [
    { label: "Generate Report", icon: <FileDownloadRoundedIcon />, action: "generate" },
    { label: "View Report", icon: <VisibilityRoundedIcon />, action: "view" },
  ];

  const containerStyles = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
  };

  if (loading) {
    return (
      <Box sx={containerStyles}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <div>
      <Box mt={3.5} sx={{ p: 3, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <StyledCard>
          <Box paddingLeft={1} >

            <Grid container spacing={1} alignItems="center">

              <Grid item md={0.5}>
                <img
                  src={`${process.env.PUBLIC_URL}/images/glad/worksheet.png`}
                  alt="Icon"
                  style={{ width: '45px', height: 'auto' }}
                />
              </Grid>

              <Grid item md={6} >
                <Box sx={{
                  display: 'flex',
                  justifyContent: 'start',
                }}>
                  <OutlinedInput
                    sx={{
                      borderRadius: '50px',
                      width: '100%',
                      maxWidth: '800px',
                      borderRadius: '50px',
                    }}
                    size='small'
                    placeholder="S.No / Worksheet No / Question / Item"
                    value={searchQuery}
                    onChange={handleSearchChange}
                    endAdornment={
                      <InputAdornment position='end'>
                        <Box display="flex" alignItems="center">
                          <Box mx={0.5}>
                            <Divider orientation="vertical" flexItem />
                          </Box>
                          <SearchIcon />
                        </Box>
                      </InputAdornment>
                    }
                  />
                </Box>
              </Grid>

              <Grid item md={2.5}>
                <Autocomplete
                  size="small"
                  disablePortal
                  value={selectedClass}
                  options={classOptions}
                  sx={{ width: '100%', '& .MuiOutlinedInput-root': { borderRadius: '50px' } }}
                  onChange={handleClassChange}
                  renderInput={(params) => <TextField {...params} label="Class" />}
                />
              </Grid>

              <Grid item md={2.5}>
                <Autocomplete
                  size='small'
                  disablePortal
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
                  sx={{ width: '100%', '& .MuiOutlinedInput-root': { borderRadius: '50px' } }}
                />
              </Grid>

              <Grid item md={0.5} sx={{ display: "flex", justifyContent: "flex-end", alignItems: "center", maxWidth: "60px" }}>
                <Zoom in={true}>
                  <Tooltip
                    title={<span style={{ fontSize: '0.8rem' }}>Report Actions</span>}
                    placement="top"
                    arrow
                    sx={{ fontSize: '0.1rem', padding: '0.1rem 0.1rem' }}
                  >
                    <IconButton onClick={handleOpen} color="primary">
                      <img
                        src={`${process.env.PUBLIC_URL}/images/glad/report_f.png`}
                        alt="Report"
                        style={{ width: '38px', height: 'auto' }}
                      />
                    </IconButton>
                  </Tooltip>
                </Zoom>

                <Popover
                  id={id}
                  open={open}
                  anchorEl={anchorEl}
                  onClose={handleClose}
                  anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                  transformOrigin={{ vertical: "top", horizontal: "right" }}
                  TransitionComponent={Zoom}
                  transitionDuration={{ enter: 300, exit: 300 }}
                  PaperProps={{
                    style: {
                      borderRadius: 20,
                      boxShadow: "0px 1px 25px 2px rgba(0, 0, 0, 0.3)",
                    },
                  }}
                >
                  <List>
                    {options.map((option, index) => (
                      <ListItem
                        button
                        key={index}
                        onClick={() =>
                          handleButtonClickReport({ handleClose, action: option.action })
                        }
                        style={{ cursor: 'pointer' }}
                      >
                        <ListItemIcon>
                          {React.cloneElement(option.icon, { color: 'primary' })}
                        </ListItemIcon>
                        <ListItemText primary={option.label} />
                      </ListItem>
                    ))}
                  </List>
                </Popover>
              </Grid>
            </Grid>
          </Box>

          <Box mt={2} sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
            <Divider
              sx={{
                flexGrow: 1,
                mt: 0,
                ml: 1,
                bgcolor: 'transparent',
                border: 'none',
                height: '1px',
                background: 'linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.2) 25%, rgba(128,128,128,0.7) 50%)',
              }}
            />
            <Typography
              sx={{
                fontStyle: 'oblique',
                color: '#505050',
                fontSize: '1.5rem',
                fontWeight: 'medium',
                letterSpacing: 1,
                mx: 2,
                mt: 0,
              }}
            >
              {`${selectedSubject.label} Worksheet`}
            </Typography>
            <Divider
              sx={{
                flexGrow: 1,
                mt: 0,
                mr: 1,
                bgcolor: 'transparent',
                border: 'none',
                height: '1px',
                background: 'linear-gradient(to left, rgba(0,0,0,0) 0%, rgba(0,0,0,0.2) 25%, rgba(128,128,128,0.7) 50%)',
              }}
            />
          </Box>

          <StyledTableContainer>
            <Table>
              <TableHead sx={{ backgroundColor: '#F2E7DF', position: 'sticky', top: 0, zIndex: 1 }}>
                <TableRow>
                  {headers.map((header, index) => (
                    <TableCell
                      key={index}
                      sx={{
                        textAlign: header.align,
                        borderRight: index < headers.length - 1 ? '2px solid #E0E0E0' : 'none',
                        position: 'sticky',
                        top: 0,
                        backgroundColor: '#F2E7DF',
                      }}
                    >
                      <Typography sx={{ color: "#4A4A4A" }} letterSpacing={0.5} variant="subtitle1"><b>{header.title}</b></Typography>
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>

              <TableBody>
                {filteredData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => (
                  <TableRow key={row.id}>
                    <TableCell sx={{ fontWeight: "bold", color: "#4A4A4A", textAlign: "center", borderRight: "1px solid #E0E0E0" }}>
                      {row.srlno}
                    </TableCell>
                    <TableCell sx={{ fontWeight: "bold", color: "#4A4A4A", textAlign: "center", borderRight: "1px solid #E0E0E0" }}>
                      {row.worksheetNo}
                    </TableCell>
                    <TableCell sx={{ fontWeight: "bold", color: "#4A4A4A", borderRight: "1px solid #E0E0E0" }}>
                      {he.decode(row.questionDesc)}
                    </TableCell>
                    <TableCell sx={{ fontWeight: "bold", color: "#4A4A4A", borderRight: "1px solid #E0E0E0" }}>
                      {he.decode(row.items.map(item => item.itemName).join(", "))}
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "center",
                        borderRight: "1px solid #E0E0E0",
                        color: assessmentStatus[row.worksheetId]?.completed === "Completed" ? "green" : "red",
                        fontWeight: "bold",
                      }}
                    >
                      {assessmentStatus[row.worksheetId]?.completed || "Pending"}
                    </TableCell>

                    <TableCell sx={{ textAlign: "center", fontWeight: "bold", color: "#4A4A4A", borderRight: "1px solid #E0E0E0" }}>
                      {assessmentStatus[row.worksheetId]?.score || `0 / ${row.totalScore}`}
                    </TableCell>
                    <TableCell sx={{ textAlign: "center" }}>
                      <Stack spacing={1} direction="row" justifyContent="center" alignItems="center">
                        {assessmentStatus[row.worksheetId]?.completed === "Pending" ? (
                          <Button
                            size="small"
                            variant="contained"
                            onClick={() => handleOpenModal(row, true)}
                            sx={{
                              background: "linear-gradient(45deg, #AC8968, #D7B8A7)",
                              color: "white",
                              textTransform: "none",
                              fontWeight: "medium",
                              padding: "3.5px 12px",
                              fontSize: "1rem",
                              borderRadius: "50px",
                              boxShadow: "0px 4px 12px rgba(172, 137, 104, 0.4)",
                              display: "flex",
                              alignItems: "center",
                              gap: "8px",
                              "&:hover": {
                                background: "linear-gradient(45deg, #D7B8A7, #AC8968)",
                                boxShadow: "0px 6px 16px rgba(172, 137, 104, 0.5)",
                              },
                              "&:active": {
                                transform: "scale(0.97)",
                                boxShadow: "0px 3px 10px rgba(172, 137, 104, 0.3)",
                              },
                            }}
                          >
                            <AutoStoriesRoundedIcon sx={{ fontSize: "1.2rem" }} /> Open
                          </Button>
                        ) : (
                          <>
                            <Button
                              size="small"
                              variant="contained"
                              onClick={() => handleOpenModal(row, false)}
                              sx={{
                                background: "linear-gradient(45deg, #AC8968, #D7B8A7)",
                                color: "white",
                                textTransform: "none",
                                fontWeight: "medium",
                                padding: "3px 12px",
                                fontSize: "1rem",
                                borderRadius: "50px",
                                boxShadow: "0px 4px 12px rgba(172, 137, 104, 0.4)",
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                                "&:hover": {
                                  background: "linear-gradient(45deg, #D7B8A7, #AC8968)",
                                  boxShadow: "0px 6px 16px rgba(172, 137, 104, 0.5)",
                                },
                                "&:active": {
                                  transform: "scale(0.97)",
                                  boxShadow: "0px 3px 10px rgba(172, 137, 104, 0.3)",
                                },
                              }}
                            >
                              <VisibilityIcon sx={{ fontSize: "1.2rem" }} /> View
                            </Button>
                            <Button
                              size="small"
                              variant="outlined"
                              onClick={() => handleOpenModal(row, true)}
                              sx={{
                                color: "#AC8968",
                                borderColor: "#AC8968",
                                textTransform: "none",
                                fontWeight: "medium",
                                padding: "3px 12px",
                                fontSize: "1rem",
                                borderRadius: "50px",
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                                "&:hover": {
                                  borderColor: "#8A6D53",
                                  backgroundColor: "rgba(172, 137, 104, 0.05)",
                                },
                                "&:active": {
                                  transform: "scale(0.97)",
                                },
                              }}
                            >
                              <EditIcon sx={{ fontSize: "1.2rem" }} /> Edit
                            </Button>
                          </>
                        )}
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
                {filteredData.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} sx={{ textAlign: "center", color: "gray" }}>
                      No results found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </StyledTableContainer>

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginTop: '20px',
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                gap: "16px",
                mt: 0,
              }}
            >
              {[
                { label: "Scoresheet", icon: <VisibilityIcon />, onClick: handleButtonClick },
                { label: "Observations", icon: <PersonSearchRoundedIcon />, onClick: handleOpenModalObs },
                { label: "Recommendations", icon: <RecommendRoundedIcon />, onClick: handleOpenModalRec },
              ].map((button, index) => (
                <Button
                  key={index}
                  variant="contained"
                  startIcon={button.icon}
                  disabled={isDisabled}
                  sx={{
                    background: "linear-gradient(45deg, #AC8968, #D7B8A7)",
                    color: "white",
                    textTransform: "none",
                    fontWeight: "medium",
                    padding: "5px 12px",
                    fontSize: "1rem",
                    borderRadius: "50px",
                    minWidth: "180px",
                    boxShadow: "0px 4px 12px rgba(172, 137, 104, 0.4)",
                    "&:hover": {
                      background: "linear-gradient(45deg, #D7B8A7, #AC8968)",
                      boxShadow: "0px 6px 16px rgba(172, 137, 104, 0.5)",
                    },
                    "&:active": {
                      transform: "scale(0.97)",
                      boxShadow: "0px 3px 10px rgba(172, 137, 104, 0.3)",
                    },
                    "&.Mui-disabled": {
                      background: "linear-gradient(45deg, #BDBDBD, #E0E0E0)",
                      color: "#9E9E9E",
                      boxShadow: "none",
                    },
                  }}
                  onClick={button.onClick}
                >
                  {button.label}
                </Button>
              ))}
            </Box>

            <Box>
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
              />
            </Box>
          </Box>
        </StyledCard>

        <Modal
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
        </Modal>

        <Modal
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
        </Modal>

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
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '100%',
                maxWidth: '80%',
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
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '100%',
                maxWidth: '80%',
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

        <Modal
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
        </Modal>

        <Dialog
          open={openDialog}
          onClose={handleCloseDialog}
          maxWidth="xs"
          fullWidth
          sx={{
            '& .MuiPaper-root': {
              borderRadius: 4,
              padding: 1,
            },
          }}
        >
          <DialogTitle
            color='primary'
            mb={-1}
            sx={{
              textAlign: 'center',
              fontWeight: 'bold',
              fontSize: '1.5rem',
            }}
          >
            Select Subject
          </DialogTitle>

          <DialogContent
            sx={{
              textAlign: 'center',
              color: 'text.secondary',
            }}
          >
            <Typography variant="body1" sx={{ mb: 1 }}>
              Please select the subject before proceed.
            </Typography>
          </DialogContent>
          <DialogActions
            sx={{
              justifyContent: 'center',
            }}
          >
            <Button
              onClick={handleCloseDialog}
              variant="contained"
              color="primary"
              sx={{
                textTransform: 'none',
                fontWeight: 'bold',
                borderRadius: 3,
                width: '150px',
              }}
            >
              OK
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </div>
  );
};
