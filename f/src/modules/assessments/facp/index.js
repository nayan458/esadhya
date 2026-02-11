import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  CircularProgress,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Paper,
  TextField,
  Dialog,
  DialogContent,
  Card,
  CardContent,
  Chip,
  Container,
  Grid,
  Divider,
  DialogTitle,
  DialogActions,
} from "@mui/material";
import { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from "../../../config";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import DoneIcon from "@mui/icons-material/Done";
import AddIcon from "@mui/icons-material/Add";
import CancelIcon from "@mui/icons-material/Cancel";
import AssessmentIcon from "@mui/icons-material/Assessment";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import { useUser } from "../../../contexts/UserContext";
import axiosInstance from "../../../services/axiosInterceptor";

function FACP() {
  const { selectedUser, clearSelectedUser } = useUser();
  const [groups, setGroups] = useState([]);
  const [years, setYears] = useState([]);
  const [terms, setTerms] = useState([]);
  const [academicYears, setAcademicYears] = useState([]);
  const [sectionNames, setSectionNames] = useState([]);
  const [currentSection, setCurrentSection] = useState({});
  const [responses, setResponses] = useState({});
  const [loading, setLoading] = useState(false);
  const [diablequestion, setDisableQuestion] = useState(false);
  const [tableData, setTableData] = useState({});
  const [showPdfDialog, setShowPdfDialog] = useState(false);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [newQuestions, setNewQuestions] = useState([]);
  const [newQuestionText, setNewQuestionText] = useState("");
  const [showNewQuestionInput, setShowNewQuestionInput] = useState(false);

  const [entryLevelResponses, setEntryLevelResponses] = useState([]);
  const [firstTermResponses, setFirstTermResponses] = useState([]);
  const [secondTermResponses, setSecondTermResponses] = useState([]);
  const [currentSectionId, setCurrentSectionId] = useState(null);

  const [formdata, setFormData] = useState({
    childId: "",
    groupId: "",
    year: "",
    termName: "",
    academicYears: "",
    recommendations: "",
  });

  const responseOptions = [
    "+=Yes",
    "C=Occasional clues",
    "NA=Not Applicable",
    "NE=No Exposure",
    "PP=Physical Prompting",
    "VP=Verbal Prompting",
    "GP=Gestural Prompting",
    "M=Modelling",
    "-(minus)=No",
  ];

  const recreationOptions = [
    "A=Takes initiative and participates effectively",
    "B=Participates effectively when initiated",
    " C=Involves self but not aware of the rules/does not cooperate",
    "D=Observes with interest",
    "E=Not interested(indifferent)",
    "NE=Not exposed",
  ];

  const [expanded, setExpanded] = useState(false);

  // useEffect(() => {
  //   console.log("child", selectedUser);

  //   setFormData({
  //     ...formdata,
  //     childId: selectedUser.registrationNo,
  //   });
  //   fetchgroups();
  //   fetchyears();
  //   fetchterms();
  //   setAcademicYears(getAcademicYears());
  //   fetchTable();
  // }, []);
  useEffect(() => {
    console.log("child", selectedUser);

    // ✅ Use MongoDB _id
    const childMongoId = selectedUser?.id || selectedUser?._id;

    if (!childMongoId) {
      console.error("❌ Child MongoDB ID not found");
      return;
    }

    console.log("✅ Using Child MongoDB ID:", childMongoId);
    console.log("📝 Registration No:", selectedUser?.registrationNo);

    setFormData({
      ...formdata,
      childId: childMongoId, // ✅ Use MongoDB _id
    });
    fetchgroups();
    fetchyears();
    fetchterms();
    setAcademicYears(getAcademicYears());
    fetchTable();
  }, [selectedUser]); // ✅ Add dependency

  const handleResponseChange = (subsecId, value) => {
    setResponses((prev) => ({
      ...prev,
      [subsecId]: value,
    }));
  };

  const fetchsectionid = async (groupid, section) => {
    try {
      const response = await axiosInstance.get(
        `/api/facp/getsectionId/${groupid}/${section}`
      );
      return response.data;
    } catch (error) {
      console.error("Error fetching section ID:", error);
      return null;
    }
  };

  const fetchEntryLevel = (sectionid, section) => {
    let data = {
      childId: formdata.childId,
      groupId: formdata.groupId,
      year: formdata.year,
      termName: "Entry Level",
      sectionId: sectionid,
      sectionName: section,
      academicYears: formdata.academicYears,
    };
    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: `/api/facp/getquestionorresponses`,
      headers: {
        "Content-Type": "application/json",
      },
      data: data,
    };

    axiosInstance.request(config).then((response) => {
      setEntryLevelResponses(response.data.response.responses);
    });
  };

  const fetchFirstTerm = (sectionid, section) => {
    let data = {
      childId: formdata.childId,
      groupId: formdata.groupId,
      year: formdata.year,
      termName: "First",
      sectionId: sectionid,
      sectionName: section,
      academicYears: formdata.academicYears,
    };

    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: `/api/facp/getquestionorresponses`,
      headers: {
        "Content-Type": "application/json",
      },
      data: data,
    };

    axiosInstance.request(config).then((response) => {
      setFirstTermResponses(response.data.response.responses);
    });
  };

  const fetchSecondTerm = (sectionid, section) => {
    let data = {
      childId: formdata.childId,
      groupId: formdata.groupId,
      year: formdata.year,
      termName: "Second",
      sectionId: sectionid,
      sectionName: section,
      academicYears: formdata.academicYears,
    };

    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: `/api/facp/getquestionorresponses`,
      headers: {
        "Content-Type": "application/json",
      },
      data: data,
    };

    axiosInstance.request(config).then((response) => {
      setSecondTermResponses(response.data.response.responses);
    });
  };

  const handleAccordionClick = async (panelId, section) => {
    setCurrentSectionId(null); // Reset current section ID on accordion click
    setLoading(true);
    setExpanded(expanded === panelId ? false : panelId);

    const sectionid = await fetchsectionid(formdata.groupId, section);

    if (formdata.termName === "First") {
      fetchEntryLevel(sectionid, section);
    }
    if (formdata.termName === "Second") {
      fetchEntryLevel(sectionid, section);
      fetchFirstTerm(sectionid, section);
    }
    if (formdata.termName === "Third") {
      fetchEntryLevel(sectionid, section);
      fetchFirstTerm(sectionid, section);
      fetchSecondTerm(sectionid, section);
    }

    let data = {
      childId: formdata.childId,
      groupId: formdata.groupId,
      year: formdata.year,
      termName: formdata.termName,
      sectionId: sectionid,
      sectionName: section,
      academicYears: formdata.academicYears,
    };

    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: `/api/facp/getquestionorresponses`,
      headers: {
        "Content-Type": "application/json",
      },
      data: data,
    };

    axiosInstance
      .request(config)
      .then((response) => {
        if (response.data.message === "questions") {
          setCurrentSection(response.data.response);
          setResponses({});
          setDisableQuestion(false);
          setLoading(false);
          setNewQuestionText("");
          setNewQuestions([]);
          setFormData({ ...formdata, recommendations: "" });
        } else if (response.data.message === "responses") {
          setCurrentSection(response.data.questions);
          const rawResponses = response.data.response.responses;
          const formattedResponses = rawResponses.reduce((acc, curr) => {
            acc[curr.subsecid] = curr.option;
            return acc;
          }, {});

         
          
setCurrentSectionId(response.data?.response?.id); // Set current section ID
          

          setResponses(formattedResponses);
          setDisableQuestion(true);
          setNewQuestionText("");
          setNewQuestions([]);
          setFormData({
            ...formdata,
            recommendations:
              response.data.response.recommendations ||
              "No recommendations were provided.",
          });
        }
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  };

  const fetchgroups = () => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: `/api/facp/getallgroups`,
      headers: {},
    };

    axiosInstance
      .request(config)
      .then((response) => {
        setGroups(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const fetchyears = () => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: `/api/facp/getallyears`,
      headers: {},
    };

    axiosInstance
      .request(config)
      .then((response) => {
        setYears(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const fetchterms = () => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: `/api/facp/getalltermnames`,
      headers: {},
    };

    axiosInstance
      .request(config)
      .then((response) => {
        setTerms(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const getAcademicYears = (year) => {
    if (year) {
      const childYearData = year;
      const currentYear = new Date().getFullYear();
      const startYear = childYearData - 0;

      const years = [];
      for (let i = startYear; i <= currentYear; i++) {
        years.push(`${i}-${i + 1}`);
      }
      return years;
    }

    const currentYear = new Date().getFullYear();
    const startYear = currentYear - 10;
    const years = [];
    for (let i = startYear; i <= currentYear; i++) {
      years.push(`${i}-${i + 1}`);
    }
    return years;
  };

  const handlesubmitQuery = () => {
    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: `/api/facp/getquestions`,
      headers: { "Content-Type": "application/json" },
      data: formdata,
    };

    axiosInstance
      .request(config)
      .then((response) => {
        setSectionNames(response.data);
      })
      .catch((error) => {
        alert(error.response.data);
      });
  };

  // const fetchTable = () => {
  //   let config = {
  //     method: "get",
  //     maxBodyLength: Infinity,
  //     url: `/api/facp/gettabledata/${selectedUser.registrationNo}`,
  //     headers: {},
  //   };

  //   axiosInstance
  //     .request(config)
  //     .then((response) => {
  //       setTableData(response.data);
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //     });
  // };
  const fetchTable = () => {
    // ✅ Use MongoDB _id
    const childMongoId = selectedUser?.id || selectedUser?._id;

    if (!childMongoId) {
      console.error("❌ Child MongoDB ID not found");
      return;
    }

    console.log("📊 Fetching table data for MongoDB ID:", childMongoId);

    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: `/api/facp/gettabledata/${childMongoId}`, // ✅ Use MongoDB _id
      headers: {},
    };

    axiosInstance
      .request(config)
      .then((response) => {
        console.log("✅ Table data fetched successfully");

        setAcademicYears(
          getAcademicYears(
            response.data?.Preprimary[0]?.academicYear.split("-")[0]
          )
        );

        setTableData(response.data);
      })
      .catch((error) => {
        console.error("❌ Error fetching table data:", error);
      });
  };

  const handlesubmitsection = () => {

    console.log("Submitting section:", currentSection);
    

    const data = {
     
      childId: formdata.childId,
      groupId: formdata.groupId,
      year: formdata.year,
      termName: formdata.termName,
      academicYears: formdata.academicYears,
      sectionId: currentSection.sectionid,
      recommendations: formdata.recommendations,
      responses: null,
      noofactivity:
        currentSection.subsection_details.length + newQuestions.length,
      score: null,
    };

    if (currentSectionId) {
      data.id = currentSectionId; 
    }

    const filteredResponses = currentSection.subsection_details
      .filter((question) => responses[question.subsecid])
      .map((question) => ({
        subsecid: question.subsecid,
        option: responses[question.subsecid],
      }));

    const newQuestionResponses = newQuestions
      .filter((question) => responses[question.subsecid])
      .map((question) => ({
        subsecid: question.subsecid,
        option: responses[question.subsecid],
      }));

    const combinedResponses = [...filteredResponses, ...newQuestionResponses];
    data.score = combinedResponses.filter(
      (response) => response.option === "+=yes"
    ).length;

    if (
      combinedResponses.length !==
      currentSection.subsection_details.length + newQuestions.length
    ) {
      alert("Please answer all questions before submitting the form.");
      return;
    }

    data.responses = combinedResponses;

    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: `/api/facp/submitassessmentofsection`,
      headers: {
        "Content-Type": "application/json",
      },
      data: data,
    };

    axiosInstance
      .request(config)
      .then((response) => {
        setExpanded(false);
        setResponses({});
        setCurrentSection({});
        handlesubmitQuery();
        setDisableQuestion(true);
        fetchTable();
        setNewQuestionText("");
        setNewQuestions([]);
        setShowNewQuestionInput(false);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  // const handleviewReport = (groupName, academicYear) => () => {
  //   let config = {
  //     method: "get",
  //     maxBodyLength: Infinity,
  //     url: `/api/facp/getyearwisereport/${formdata.childId}/${groupName}/${academicYear}`,
  //     responseType: "blob",
  //     headers: {},
  //   };

  //   axiosInstance
  //     .request(config)
  //     .then((response) => {
  //       const blob = new Blob([response.data], { type: "application/pdf" });
  //       const url = URL.createObjectURL(blob);
  //       setPdfUrl(url);
  //       setShowPdfDialog(true);
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //     });
  // };
  const handleviewReport = (groupName, academicYear) => () => {
    // ✅ formdata.childId already contains MongoDB _id (set in useEffect)
    const childMongoId = formdata.childId;

    if (!childMongoId) {
      console.error("❌ Child MongoDB ID not found");
      alert("Unable to generate report. Please try again.");
      return;
    }

    console.log("📄 Generating FACP report for:", childMongoId);

    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: `/api/facp/getyearwisereport/${childMongoId}/${groupName}/${academicYear}`,
      responseType: "blob",
      headers: {},
    };

    axiosInstance
      .request(config)
      .then((response) => {
        console.log("✅ Report generated successfully");
        const blob = new Blob([response.data], { type: "application/pdf" });
        const url = URL.createObjectURL(blob);
        setPdfUrl(url);
        setShowPdfDialog(true);
      })
      .catch((error) => {
        console.error("❌ Error generating report:", error);
        alert("Failed to generate report. Please try again.");
      });
  };

  const [submitTrigger, setSubmitTrigger] = useState(false);

  useEffect(() => {
    if (submitTrigger) {
      handlesubmitQuery();
      setSubmitTrigger(false); // reset trigger
    }
  }, [submitTrigger]);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        // background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        p: { xs: 2, md: 4 },
      }}
    >
      <Container maxWidth="xl">
        {/* Header */}
        <Card
          elevation={8}
          sx={{
            mb: 4,
            background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
            borderRadius: 3,
          }}
        >
          <CardContent sx={{ textAlign: "center", py: 4 }}>
            <AssessmentIcon sx={{ fontSize: 48, color: "#667eea", mb: 2 }} />
            <Typography
              variant="h3"
              component="h1"
              sx={{
                fontWeight: 700,
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                mb: 1,
                fontSize: { xs: "1.8rem", md: "3rem" },
              }}
            >
              Functional Assessment Checklist For Programming
            </Typography>
            <Typography variant="h6" sx={{ color: "#64748b", fontWeight: 400 }}>
              FACP
            </Typography>
          </CardContent>
        </Card>

        {!sectionNames.length > 0 ? (
          <>
            {/* Form Section */}
            <Card
              elevation={6}
              sx={{
                mb: 4,
                borderRadius: 3,
                background: "rgba(255, 255, 255, 0.95)",
                backdropFilter: "blur(10px)",
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Typography
                  variant="h5"
                  sx={{
                    mb: 3,
                    fontWeight: 600,
                    color: "#334155",
                  }}
                >
                  Assessment Configuration
                </Typography>
                <Grid container spacing={3} alignItems="flex-end">
                  <Grid size={{ xs: 12, sm: 6, md: 2.5 }}>
                    <FormControl fullWidth variant="outlined">
                      <InputLabel>Group</InputLabel>
                      <Select
                        value={formdata.groupId}
                        onChange={(e) =>
                          setFormData({ ...formdata, groupId: e.target.value })
                        }
                        label="Group"
                      >
                        <MenuItem value="">
                          <em>Select Group</em>
                        </MenuItem>
                        {groups.map((group) => (
                          <MenuItem key={group.id} value={group.groupName}>
                            {group.groupName}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid size={{ xs: 12, sm: 6, md: 2.5 }}>
                    <FormControl fullWidth variant="outlined">
                      <InputLabel>Year</InputLabel>
                      <Select
                        value={formdata.year}
                        onChange={(e) =>
                          setFormData({ ...formdata, year: e.target.value })
                        }
                        label="Year"
                      >
                        <MenuItem value="">
                          <em>Select Year</em>
                        </MenuItem>
                        {years.map((year, index) => (
                          <MenuItem key={index} value={year}>
                            {year}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid size={{ xs: 12, sm: 6, md: 2.5 }}>
                    <FormControl fullWidth variant="outlined">
                      <InputLabel>Term</InputLabel>
                      <Select
                        value={formdata.termName}
                        onChange={(e) =>
                          setFormData({ ...formdata, termName: e.target.value })
                        }
                        label="Term"
                      >
                        <MenuItem value="">
                          <em>Select Term</em>
                        </MenuItem>
                        {terms.map((term, index) => (
                          <MenuItem key={index} value={term}>
                            {term}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid size={{ xs: 12, sm: 6, md: 2.5 }}>
                    <FormControl fullWidth variant="outlined">
                      <InputLabel>Academic Year</InputLabel>
                      <Select
                        value={formdata.academicYears}
                        onChange={(e) =>
                          setFormData({
                            ...formdata,
                            academicYears: e.target.value,
                          })
                        }
                        label="Academic Year"
                      >
                        <MenuItem value="">
                          <em>Select Academic Year</em>
                        </MenuItem>
                        {academicYears.map((year, index) => (
                          <MenuItem key={index} value={year}>
                            {year}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid size={{ xs: 12, sm: 6, md: 1.5 }}>
                    <Button
                      onClick={handlesubmitQuery}
                      variant="contained"
                      fullWidth
                      disabled={
                        !formdata.groupId ||
                        !formdata.year ||
                        !formdata.termName ||
                        !formdata.academicYears
                      }
                      sx={{
                        height: 56,
                        background:
                          "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                        borderRadius: 2,
                        boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
                        "&:hover": {
                          transform: "translateY(-2px)",
                          boxShadow: "0 6px 20px rgba(102, 126, 234, 0.6)",
                        },
                        transition: "all 0.3s ease",
                      }}
                      startIcon={<SendRoundedIcon />}
                    >
                      Start
                    </Button>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>

            {/* Assessment Details Table */}
            <Card
              elevation={6}
              sx={{
                borderRadius: 3,
                background: "rgba(255, 255, 255, 0.95)",
                backdropFilter: "blur(10px)",
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Typography
                  variant="h5"
                  sx={{
                    mb: 3,
                    fontWeight: 600,
                    color: "#334155",
                  }}
                >
                  Assessment Details
                </Typography>

                {Object.entries(tableData).map(
                  ([groupName, yearRecords], index) => (
                    <Accordion
                      key={index}
                      sx={{
                        mb: 2,
                        borderRadius: 2,
                        "&:before": { display: "none" },
                        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                      }}
                    >
                      <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        sx={{
                          background:
                            "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
                          borderRadius: "8px 8px 0 0",
                          "&.Mui-expanded": {
                            borderRadius: "8px 8px 0 0",
                          },
                        }}
                      >
                        <Typography
                          sx={{
                            fontWeight: 600,
                            color: "#475569",
                            fontSize: "1.1rem",
                          }}
                        >
                          {groupName}
                        </Typography>
                      </AccordionSummary>
                      <AccordionDetails sx={{ p: 0 }}>
                        <Box sx={{ overflowX: "auto" }}>
                          <Table>
                            <TableHead>
                              <TableRow
                                sx={{
                                  "& th": {
                                    fontWeight: 600,
                                    backgroundColor: "#f1f5f9",
                                    color: "#475569",
                                  },
                                }}
                              >
                                <TableCell>Year</TableCell>
                                <TableCell>Academic Year</TableCell>
                                <TableCell>Entry Level</TableCell>
                                <TableCell>First Term</TableCell>
                                <TableCell>Second Term</TableCell>
                                <TableCell>Third Term</TableCell>
                                <TableCell align="center">Report</TableCell>
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {yearRecords.map((record, i) => (
                                <TableRow
                                  key={i}
                                  sx={{
                                    "&:hover": {
                                      backgroundColor: "#f8fafc",
                                    },
                                  }}
                                >
                                  <TableCell>{record.year}</TableCell>
                                  <TableCell>
                                    {record.academicYear || "-"}
                                  </TableCell>
                                  <TableCell>
                                    <Chip
                                      label={record.entryLevel || "Not Started"}
                                      color={
                                        record.entryLevel === "Completed"
                                          ? "success"
                                          : record.entryLevel === "Pending"
                                          ? "warning"
                                          : "default"
                                      }
                                      size="small"
                                      onClick={() => {
                                        setFormData({
                                          ...formdata,
                                          groupId: groupName,
                                          academicYears: record.academicYear,
                                          year:
                                            record.year
                                              .charAt(0)
                                              .toUpperCase() +
                                            record.year.slice(1),
                                          termName: "Entry Level",
                                        });
                                        setSubmitTrigger(true); // will fire useEffect after formdata is set
                                      }}
                                    />
                                  </TableCell>
                                  <TableCell>
                                    <Chip
                                      label={record.firstTerm || "Not Started"}
                                      color={
                                        record.firstTerm === "Completed"
                                          ? "success"
                                          : record.firstTerm === "Pending"
                                          ? "warning"
                                          : "default"
                                      }
                                      size="small"
                                      onClick={() => {
                                        setFormData({
                                          ...formdata,
                                          groupId: groupName,
                                          academicYears: record.academicYear,
                                          year:
                                            record.year
                                              .charAt(0)
                                              .toUpperCase() +
                                            record.year.slice(1),
                                          termName: "First",
                                        });
                                        setSubmitTrigger(true); // will fire useEffect after formdata is set
                                      }}
                                    />
                                  </TableCell>
                                  <TableCell>
                                    <Chip
                                      label={record.secondTerm || "Not Started"}
                                      color={
                                        record.secondTerm === "Completed"
                                          ? "success"
                                          : record.secondTerm === "Pending"
                                          ? "warning"
                                          : "default"
                                      }
                                      size="small"
                                      onClick={() => {
                                        setFormData({
                                          ...formdata,
                                          groupId: groupName,
                                          academicYears: record.academicYear,
                                          year:
                                            record.year
                                              .charAt(0)
                                              .toUpperCase() +
                                            record.year.slice(1),
                                          termName: "Second",
                                        });
                                        setSubmitTrigger(true); // will fire useEffect after formdata is set
                                      }}
                                    />
                                  </TableCell>
                                  <TableCell>
                                    <Chip
                                      label={record.thirdTerm || "Not Started"}
                                      color={
                                        record.thirdTerm === "Completed"
                                          ? "success"
                                          : record.thirdTerm === "Pending"
                                          ? "warning"
                                          : "default"
                                      }
                                      size="small"
                                      onClick={() => {
                                        setFormData({
                                          ...formdata,
                                          groupId: groupName,
                                          academicYears: record.academicYear,
                                          year:
                                            record.year
                                              .charAt(0)
                                              .toUpperCase() +
                                            record.year.slice(1),
                                          termName: "Third",
                                        });
                                        setSubmitTrigger(true); // will fire useEffect after formdata is set
                                      }}
                                    />
                                  </TableCell>
                                  <TableCell align="center">
                                    <Button
                                      variant="outlined"
                                      size="small"
                                      startIcon={<PictureAsPdfIcon />}
                                      onClick={handleviewReport(
                                        groupName,
                                        record.academicYear
                                      )}
                                      sx={{
                                        borderColor: "#667eea",
                                        color: "#667eea",
                                        "&:hover": {
                                          backgroundColor: "#667eea",
                                          color: "white",
                                        },
                                      }}
                                    >
                                      View
                                    </Button>
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </Box>
                      </AccordionDetails>
                    </Accordion>
                  )
                )}

                {Object.keys(tableData).length === 0 && (
                  <Box
                    sx={{
                      textAlign: "center",
                      py: 8,
                      color: "#64748b",
                    }}
                  >
                    <AssessmentIcon
                      sx={{ fontSize: 64, mb: 2, opacity: 0.3 }}
                    />
                    <Typography variant="h6">
                      Please start assessment to view details
                    </Typography>
                  </Box>
                )}
              </CardContent>
            </Card>
          </>
        ) : (
          /* Assessment Sections */
          <Card
            elevation={6}
            sx={{
              borderRadius: 3,
              background: "rgba(255, 255, 255, 0.95)",
              backdropFilter: "blur(10px)",
            }}
          >
            <CardContent sx={{ p: 4 }}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  mb: 1,
                  gap: 0,
                  flexWrap: "wrap",
                  position: "relative",
                  width: "100%",
                }}
              >
                <IconButton
                  onClick={() => {
                    setSectionNames([]);
                    setExpanded(false);
                  }}
                  sx={{
                    color: "#667eea",
                    "&:hover": {
                      backgroundColor: "rgba(102, 126, 234, 0.1)",
                    },
                  }}
                >
                  <KeyboardBackspaceIcon />
                </IconButton>

                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 600,
                    color: "#334155",
                    ml: { xs: 0, sm: 2 }, // add left margin on larger screens
                    mt: { xs: 6, sm: 0 }, // top margin for small screens if needed
                  }}
                >
                  Assessment Sections
                </Typography>
              </Box>

              {sectionNames.map((section, index) => (
                <Card
                  key={index}
                  elevation={2}
                  sx={{
                    mb: 3,
                    borderRadius: 2,
                    overflow: "hidden",
                    border: "1px solid #e2e8f0",
                  }}
                >
                  <Box
                    onClick={() =>
                      handleAccordionClick(`panel${index}`, section.sectionName)
                    }
                    sx={{
                      p: 3,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      background:
                        expanded === `panel${index}`
                          ? "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
                          : "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
                      color: expanded === `panel${index}` ? "white" : "#475569",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-1px)",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                      },
                    }}
                  >
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 600,
                        flex: 1,
                      }}
                    >
                      {section.sectionName}
                    </Typography>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                      {section.sectionStatus && (
                        <Chip
                          icon={<DoneIcon />}
                          label="Completed"
                          color="success"
                          size="small"
                          sx={{
                            fontWeight: 600,
                          }}
                        />
                      )}
                      <ExpandMoreIcon
                        sx={{
                          transform:
                            expanded === `panel${index}`
                              ? "rotate(180deg)"
                              : "rotate(0deg)",
                          transition: "transform 0.3s ease",
                        }}
                      />
                    </Box>
                  </Box>

                  {expanded === `panel${index}` && (
                    <Box sx={{ p: 4, backgroundColor: "#fafbfc" }}>
                      {loading ? (
                        <Box
                          display="flex"
                          justifyContent="center"
                          alignItems="center"
                          py={4}
                        >
                          <CircularProgress size={40} />
                        </Box>
                      ) : (
                        <>
                          {/* Questions */}
                          {[
                            ...(currentSection.subsection_details || []),
                            ...newQuestions,
                          ].map((question, qIndex) => (
                            <Card
                              key={question.subsecid}
                              elevation={1}
                              sx={{
                                mb: 3,
                                borderRadius: 2,
                                border: "1px solid #e2e8f0",
                              }}
                            >
                              <CardContent sx={{ p: 3 }}>
                                <Typography
                                  variant="body1"
                                  sx={{
                                    mb: 2,
                                    fontWeight: 500,
                                    color: "#334155",
                                  }}
                                >
                                  {qIndex + 1}. {question.subsecname}
                                </Typography>

                                {(formdata.termName == "First" ||
                                  formdata.termName == "Second" ||
                                  formdata.termName == "Third") && (
                                  <Chip
                                    sx={{ mb: 3 }}
                                    label={`Entry Level =  ${
                                      entryLevelResponses[qIndex]?.option.split(
                                        "="
                                      )[0]
                                    }`}
                                    // color="success"
                                    size="medium"
                                    onClick={() => {}}
                                  />
                                )}

                                {(formdata.termName == "Second" ||
                                  formdata.termName == "Third") && (
                                  <Chip
                                    sx={{ mb: 3, mx: 2 }}
                                    label={`First =  ${
                                      firstTermResponses[qIndex]?.option.split(
                                        "="
                                      )[0]
                                    }`}
                                    // color="success"
                                    size="medium"
                                    onClick={() => {}}
                                  />
                                )}

                                {formdata.termName == "Third" && (
                                  <Chip
                                    sx={{ mb: 3 }}
                                    label={`Second =  ${
                                      secondTermResponses[qIndex]?.option.split(
                                        "="
                                      )[0]
                                    }`}
                                    // color="success"
                                    size="medium"
                                    onClick={() => {}}
                                  />
                                )}

                                <FormControl fullWidth>
                                  <InputLabel>Select Response</InputLabel>
                                  <Select
                                    value={responses[question.subsecid] || ""}
                                    onChange={(e) =>
                                      handleResponseChange(
                                        question.subsecid,
                                        e.target.value
                                      )
                                    }
                                    label="Select Response"
                                    // disabled={diablequestion}
                                    sx={{
                                      "& .MuiOutlinedInput-root": {
                                        borderRadius: 2,
                                      },
                                    }}
                                  >
                                    <MenuItem value="">
                                      Choose an option
                                    </MenuItem>
                                    {(section.sectionName.includes("Recreation")
                                      ? recreationOptions
                                      : responseOptions
                                    ).map((option) => (
                                      <MenuItem
                                        key={option}
                                        value={option.toLowerCase()}
                                      >
                                        {option}
                                      </MenuItem>
                                    ))}
                                  </Select>
                                </FormControl>
                              </CardContent>
                            </Card>
                          ))}

                          {/* Add New Question */}
                          {showNewQuestionInput && (
                            <Card
                              elevation={2}
                              sx={{
                                mb: 3,
                                borderRadius: 2,
                                border: "2px dashed #667eea",
                              }}
                            >
                              <CardContent sx={{ p: 3 }}>
                                <TextField
                                  fullWidth
                                  label="Enter your question"
                                  value={newQuestionText}
                                  onChange={(e) =>
                                    setNewQuestionText(e.target.value)
                                  }
                                  sx={{
                                    mb: 2,
                                    "& .MuiOutlinedInput-root": {
                                      borderRadius: 2,
                                    },
                                  }}
                                />
                                <Box sx={{ display: "flex", gap: 2 }}>
                                  <Button
                                    variant="outlined"
                                    startIcon={<CancelIcon />}
                                    onClick={() => {
                                      setShowNewQuestionInput(false);
                                      setNewQuestionText("");
                                      setNewQuestions([]);
                                      setDisableQuestion(false);
                                    }}
                                  >
                                    Cancel
                                  </Button>
                                  <Button
                                    variant="contained"
                                    startIcon={<AddIcon />}
                                    onClick={() => {
                                      const trimmedText =
                                        newQuestionText.trim();
                                      if (trimmedText) {
                                        const newId = `new_${trimmedText}`;
                                        setNewQuestions((prev) => [
                                          ...prev,
                                          {
                                            subsecid: newId,
                                            subsecname: trimmedText,
                                          },
                                        ]);
                                        setNewQuestionText("");
                                        setShowNewQuestionInput(false);
                                      }
                                    }}
                                    sx={{
                                      background:
                                        "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                    }}
                                  >
                                    Add Question
                                  </Button>
                                </Box>
                              </CardContent>
                            </Card>
                          )}
                          {!diablequestion && (
                            <Button
                              variant="outlined"
                              startIcon={<AddIcon />}
                              onClick={() => setShowNewQuestionInput(true)}
                              sx={{
                                mb: 3,
                                borderColor: "#667eea",
                                color: "#667eea",
                                "&:hover": {
                                  backgroundColor: "#667eea",
                                  color: "white",
                                },
                              }}
                            >
                              Add New Question
                            </Button>
                          )}

                          {/* Recommendations */}
                          <TextField
                            fullWidth
                            label="Narrate briefly the student's current level of functioning in each area highlighting the emerging skills."
                            multiline
                            name="recommendations"
                            // disabled={diablequestion}
                            rows={4}
                            value={formdata.recommendations || ""}
                            onChange={(e) =>
                              setFormData({
                                ...formdata,
                                recommendations: e.target.value,
                              })
                            }
                            sx={{
                              mb: 3,
                              "& .MuiOutlinedInput-root": {
                                borderRadius: 2,
                              },
                            }}
                          />
                          {
                            // !diablequestion &&

                            <Box
                              display="flex"
                              justifyContent="flex-end"
                              gap={2}
                            >
                              <Button
                                variant="outlined"
                                onClick={() => {
                                  setExpanded(false);
                                  setResponses({});
                                  setCurrentSection({});
                                  setDisableQuestion(true);
                                  setNewQuestionText("");
                                  setNewQuestions([]);
                                  setShowNewQuestionInput(false);
                                }}
                                sx={{
                                  borderColor: "#e2e8f0",
                                  color: "#475569",
                                }}
                              >
                                Cancel
                              </Button>
                              <Button
                                variant="contained"
                                onClick={handlesubmitsection}
                                sx={{
                                  background:
                                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                  color: "white",
                                  "&:hover": {
                                    background:
                                      "linear-gradient(135deg, #5b6bd9 0%, #6b4a8f 100%)",
                                  },
                                }}
                              >
                                {!diablequestion
                                  ? " Submit Section "
                                  : " Update Section "}
                              </Button>
                            </Box>
                          }
                        </>
                      )}
                    </Box>
                  )}
                </Card>
              ))}
              {sectionNames.length === 0 && (
                <Box
                  sx={{
                    textAlign: "center",
                    py: 8,
                    color: "#64748b",
                  }}
                >
                  <AssessmentIcon sx={{ fontSize: 64, mb: 2, opacity: 0.3 }} />
                  <Typography variant="h6">
                    No sections available for assessment
                  </Typography>
                </Box>
              )}
            </CardContent>
          </Card>
        )}
        {/* PDF Dialog */}
        <Dialog
          open={showPdfDialog}
          onClose={() => setShowPdfDialog(false)}
          maxWidth="md"
          fullWidth
          PaperProps={{
            sx: {
              backgroundColor: "#f8fafc",
              borderRadius: 2,
              boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
            },
          }}
        >
          <DialogTitle
            sx={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              textAlign: "center",
              fontWeight: 600,
            }}
          >
            Assessment Report
          </DialogTitle>
          <DialogContent>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "60vh",
              }}
            >
              {pdfUrl ? (
                <iframe
                  src={pdfUrl}
                  width="100%"
                  height="100%"
                  style={{ border: "none" }}
                  title="Assessment Report"
                />
              ) : (
                <Typography variant="body1" color="textSecondary">
                  No report available
                </Typography>
              )}
            </Box>
          </DialogContent>
          <DialogActions>
            <Button
              onClick={() => setShowPdfDialog(false)}
              sx={{
                color: "#667eea",
                "&:hover": {
                  backgroundColor: "#e2e8f0",
                },
              }}
            >
              Close
            </Button>
            <Button
              variant="contained"
              onClick={() => {
                if (pdfUrl) {
                  window.open(pdfUrl, "_blank");
                }
              }}
              sx={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                color: "white",
                "&:hover": {
                  background:
                    "linear-gradient(135deg, #5b6bd9 0%, #6b4a8f 100%)",
                },
              }}
            >
              Download PDF
            </Button>
          </DialogActions>
        </Dialog>
      </Container>{" "}
    </Box>
  );
}

export default FACP;
