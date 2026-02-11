import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
} from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Card,
  CardContent,
  CardHeader,
  LinearProgress,
  Container,
  Stack,
  Chip,
  alpha,
  Stepper,
  Step,
  StepLabel,
  StepConnector,
  useTheme,
  useMediaQuery,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  ThemeProvider,
  createTheme,
  CssBaseline,
  Modal,
} from "@mui/material";
import {
  Save as SaveIcon,
  Assignment as AssignmentIcon,
  Person as PersonIcon,
  Notes as NotesIcon,
  CheckCircle as CheckCircleIcon,
  RadioButtonUnchecked as RadioButtonUncheckedIcon,
  ExpandMore as ExpandMoreIcon,
  Download as DownloadIcon,
} from "@mui/icons-material";

import axios from "axios";
import qs from "qs";
import { API_URL } from "../../../config";
import { useUser } from "../../../contexts/UserContext";
import { toast } from "react-toastify";
import generatePDF from "./genrateAarambhPDF";
import AddIcon from "@mui/icons-material/Add";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import { pink } from "@mui/material/colors";
import { brown } from "@mui/material/colors";
import axiosInstance from "../../../services/axiosInterceptor";
// ============== THEME CONFIGURATION ==============
const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#6366f1", // Indigo
      // main: '#f16363ff', // Indigo
      light: "#8b5cf6", // Purple
      dark: "#4338ca",
    },
    secondary: {
      main: "#8b5cf6", // Purple
      light: "#a855f7",
      dark: "#7c3aed",
    },
    success: {
      main: "#10b981", // Emerald
      light: "#34d399",
      dark: "#059669",
    },
    warning: {
      main: "#f59e0b", // Amber
      light: "#fbbf24",
      dark: "#d97706",
    },
    info: {
      main: "#3b82f6", // Blue
      light: "#60a5fa",
      dark: "#2563eb",
    },
    error: {
      main: "#ec4899", // Pink
      light: "#f472b6",
      dark: "#db2777",
    },
    background: {
      default: "#f8fafc", // Slate
      paper: "#ffffff",
    },
    text: {
      primary: "#1f2937",
      secondary: "#6b7280",
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 600,
    },
    subtitle1: {
      fontWeight: 500,
    },
    subtitle2: {
      fontWeight: 600,
    },
    body1: {
      lineHeight: 1.6,
    },
    body2: {
      lineHeight: 1.5,
    },
  },
  shape: {
    borderRadius: 12,
  },
  spacing: 8,
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 12,
          fontWeight: 600,
          padding: "10px 24px",
        },
        contained: {
          boxShadow: "0 4px 12px rgba(99, 102, 241, 0.3)",
          "&:hover": {
            boxShadow: "0 6px 20px rgba(99, 102, 241, 0.4)",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 16,
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 12,
          },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
  },
});

// ============== DATA CONFIGURATION ==============

// Month options
const monthOptions = [
  "1st Term",
  "2nd Term",
  "3rd Term",
  "4th Term",
  "5th Term",
  "6th Term",
  "7th Term",
  "8th Term",
];

// Select options with scoring
const selectOptions = [
  {
    value: "Please Select...",
    color: "#6b7280",
    disabled: true,
    score: null,
  },
  {
    value: "NE - No Exposure",
    color: "#6b7280",
    disabled: false,
    score: 0,
  },
  { value: "0 - Refuses", color: "#ec4899", disabled: false, score: 0 },
  {
    value: "1 - Attention can be aroused after 2 or 3 attempts",
    color: "#f59e0b",
    disabled: false,
    score: 1,
  },
  {
    value: "2 - Responds but needs help",
    color: "#3b82f6",
    disabled: false,
    score: 2,
  },
  {
    value: "3 - Independent",
    color: "#10b981",
    disabled: false,
    score: 3,
  },
];

// Assessment steps
const assessmentSteps = [
  { label: "Baseline", completed: true },
  { label: "First Assessment", completed: false },
  { label: "Second Assessment", completed: false },
  { label: "Third Assessment", completed: false },
];

// Base assessment sections (common for all months)
// const baseSections = [
//   {
//     id: "home",
//     title: "HOME",
//      questions: [
//        "Who are the members in the home",
//        "Locality",
//        "How do you come from home",
//        "City names",
//     ]
//     // questions: [
//     //   { ques: "Who are the members in the home", domain: "C-1" },
//     //   { ques: "Locality", domain: "C-2" },
//     //   { ques: "How do you come from home", domain: "C-3" },
//     //   { ques: "City names", domain: "C-4" },
//     // ],
//   },
//   // {
//   //   id: "plantsAndTrees",
//   //   title: "PLANTS AND TREES",
//   //   questions: [
//   //     { ques: "Leaves which we eat", domain: "P-1" },
//   //     { ques: "Parts of the plants", domain: "P-2" },
//   //     { ques: "Grass", domain: "P-3" },
//   //     { ques: "Medicinal plants", domain: "P-4" },
//   //     { ques: "Dirt between plants and trees", domain: "P-5" },
//   //     { ques: "Big trees", domain: "P-6" },
//   //     { ques: "Fruit trees", domain: "P-7" },
//   //     { ques: "Bushes", domain: "P-8" },
//   //     { ques: "Caring fruits", domain: "P-9" },
//   //   ],
//   // },
//   // {
//   //   id: "domesticAnimals",
//   //   title: "DOMESTIC ANIMALS",
//   //   questions: [
//   //     { ques: "Where did these animals live" },
//   //     { ques: "Baby animals Parents animals", domain: "A-2" },
//   //     { ques: "Common pets", domain: "A-3" },
//   //     { ques: "Sounds of animals", domain: "A-4" },
//   //     { ques: "Names of animals and of pet animals", domain: "A-5" },
//   //   ],
//   // },
// ];

// Qualitative report fields
const qualitativeReportFields = [
  { key: "conversation", label: "Conversation" },
  { key: "games", label: "Games" },
  { key: "songRhyme", label: "Song/Rhyme" },
  { key: "story", label: "Story" },
  { key: "creativeActivities", label: "Creative Activities" },
];

const activityTypes = [
  { domain: "C", value: "Conversation" },
  { domain: "G", value: "Games" },
  { domain: "S/R", value: "Song/Rhyme" },
  { domain: "St", value: "Story" },
  { domain: "Cr", value: "Creative Activities" },
];

// Initial assessment data structure
const initialAssessmentStep = {
  startDate: "",
  updateDate: "",
  endDate: "",
  assessmentSections: {},
  qualitativeReport: {
    conversation: "",
    opinion: "",
    songRhyme: "",
    story: "",
    creativeActivities: "",
  },
};

// ============== MAIN COMPONENT ==============

const AarambhAssessment = () => {
  const muiTheme = useTheme();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down("md"));
  const isTablet = useMediaQuery(muiTheme.breakpoints.down("lg"));
  const { selectedUser, clearSelectedUser } = useUser();
  const [openModal, setOpenModal] = useState(false);
  const [newQuestion, setNewQuestion] = useState("");
  const [selectedSection, setSelectedSection] = useState("");
  const [totalQuestions, setTotalQuestions] = useState(-1);
  const [completed, setCompleted] = useState(false);
  // const [selectedDomain, setSelectedDomain] = useState('');

  // Dynamic assessment sections based on selected month
  // const getAssessmentSections = (month) => {
  //   return [...baseSections];
  // };

  // State management
  const [assessmentData, setAssessmentData] = useState({
    childId: selectedUser?.id,
    assessmentMonth: "",
    assessmentSteps: {
      0: { ...initialAssessmentStep }, // Baseline
      1: { ...initialAssessmentStep }, // First Assessment
      2: { ...initialAssessmentStep }, // Second Assessment
      3: { ...initialAssessmentStep }, // Third Assessment
    },
  });

  const [currentSection, setCurrentSection] = useState(0);
  const [currentAssessmentStep, setCurrentAssessmentStep] = useState(0);
  const [assessmentSections, setAssessmentSections] = useState([]);
  const [saveButton, setSaveButton] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [toggle, setToggle] = useState(false);
  const accordionRefs = useRef({});

  const [baseSections, setBaseSections] = useState([]);

  useEffect(() => {
    console.log(assessmentSections, "checking ");
  }, [assessmentSections]);

  const deleteQuestionToSection = (data) => {
    let config = {
      method: 'post',
      url: '/aarambh/delete-child-questions', // Remove APIURL prefix
      data: data,
      // No need for headers - axiosInstance handles it
      // No need for maxBodyLength
    };

    axiosInstance.request(config)
      .then((response) => {
        // setToggle(!toggle);
        // // console.log(response.data.data);




        const index = assessmentSections.indexOf(
          assessmentSections.find((el) => el.domain == data.domain)
        );



        // console.log((assessmentSections[index]?.questions).filter(el=> el == data.question) ,"lll");

        assessmentSections[index]?.questions.pop((el) => el == data.question);

        setAssessmentSections([...assessmentSections]);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const addQuestionToSection = () => {

    let data = {
      question: newQuestion.question,
      domain: newQuestion.domain,
      month: newQuestion.month,
      childId: selectedUser?.id,
    };

    let config = {
      method: 'post',
      url: '/aarambh/add-child-questions',
      data: data,
    };

    axiosInstance.request(config)
      .then((response) => {
        const index = assessmentSections.indexOf(
          assessmentSections.find((el) => el.id == selectedSection.id)
        );

        assessmentSections[index]?.questions.push(newQuestion.question);

        if (assessmentSections[index]["buttons"] == undefined) {
          assessmentSections[index]["buttons"] = [];

          console.log("adding button");
        }

        const btnIndex = assessmentSections[index]?.questions.length - 1;

        console.log(btnIndex);

        assessmentSections[index]["buttons"].push(btnIndex);

        setAssessmentSections([...assessmentSections]);
        setNewQuestion("");
        setOpenModal(false);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const fetchChildAssessmentData = (month) => {
    let data = qs.stringify({
      month: month,
      childId: selectedUser?.id,
    });

    let config = {
      method: 'post',
      url: '/aarambh/fetch-child-assessment-data',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, // Keep this for form-urlencoded
      data: data,
    };

    axiosInstance.request(config)
      .then((response) => {
        if (response.data.data == null) {
          setAssessmentData({
            childId: selectedUser?.id,
            assessmentMonth: month,
            assessmentSteps: {
              0: { ...initialAssessmentStep }, // Baseline
              1: { ...initialAssessmentStep }, // First Assessment
              2: { ...initialAssessmentStep }, // Second Assessment
              3: { ...initialAssessmentStep }, // Third Assessment
            },
          });
          setCurrentAssessmentStep(0);
          setSaveButton(0);
        } else {
          setAssessmentData(response.data.data);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const fetchAarambhQuestions = () => {
    let data = qs.stringify({
      month: assessmentData.assessmentMonth,
      childId: selectedUser?.id,
    });

    let config = {
      method: 'post',
      url: '/aarambh/questions',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      data: data,
    };

    if (assessmentData.assessmentMonth) {
      axiosInstance.request(config)
        .then((response) => {
          setAssessmentSections(response.data.data.ls);
          setCompleted(response.data.data.status)
          setTotalQuestions(
            response.data.data.ls
              .map((elem) => elem.questions.length)
              .reduce((sum, num) => sum + num, 0)
          );

          // setTotalQuestions()

          // fetchChildAssessmentData(assessmentData.assessmentMonth)
          // setBaseSections(response.data.data);
        })
        .catch((error) => {
          console.log(error);
        });
    }
  };

  useEffect(() => {
    // console.log("Assessment Data: ", selectedUser);
  }, [assessmentData]);

  useEffect(() => {
    fetchAarambhQuestions();

    // console.log(
    //   Object.values(assessmentData.assessmentSteps["0"]["assessmentSections"])
    //     .map((elem) => Object.keys(elem).length)
    //     .reduce((a, b) => a + b, 0),
    //   "dekh"
    // );

    if (
      Object.values(assessmentData.assessmentSteps["0"]["assessmentSections"])
        .map((elem) => Object.keys(elem).length)
        .reduce((a, b) => a + b, 0) == totalQuestions
    ) {
      setCurrentAssessmentStep(1);
      setSaveButton(1);
    }
    if (
      Object.values(assessmentData.assessmentSteps["1"]["assessmentSections"])
        .map((elem) => Object.keys(elem).length)
        .reduce((a, b) => a + b, 0) == totalQuestions
    ) {
      setCurrentAssessmentStep(2);
      setSaveButton(2);
    }
    if (
      Object.values(assessmentData.assessmentSteps["2"]["assessmentSections"])
        .map((elem) => Object.keys(elem).length)
        .reduce((a, b) => a + b, 0) == totalQuestions
    ) {
      setCurrentAssessmentStep(3);
      setSaveButton(3);
    }
    if (
      Object.values(assessmentData.assessmentSteps["3"]["assessmentSections"])
        .map((elem) => Object.keys(elem).length)
        .reduce((a, b) => a + b, 0) == totalQuestions
    ) {
      console.log(
        "kuuu",
        totalQuestions,
        Object.values(assessmentData.assessmentSteps["3"]["assessmentSections"])
          .map((elem) => Object.keys(elem).length)
          .reduce((a, b) => a + b, 0)
      );

      setSaveButton(4);
    }
  }, [toggle, assessmentData.assessmentMonth, totalQuestions]);

  useEffect(() => {
    if (assessmentData.assessmentMonth) {
      // const newSections = baseSections;
      // setAssessmentSections(newSections);
      setCurrentSection(0);
    }
  }, [assessmentData.assessmentMonth]);

  // Helper functions with optimization to prevent ResizeObserver loops
  const updateAssessmentSection = useCallback(
    (sectionId, question, value, questionIndex, domain) => {
      setAssessmentData((prev) => ({
        ...prev,
        assessmentSteps: {
          ...prev.assessmentSteps,
          [currentAssessmentStep]: {
            ...prev.assessmentSteps[currentAssessmentStep],
            assessmentSections: {
              ...prev.assessmentSteps[currentAssessmentStep]
                ?.assessmentSections,
              [`${sectionId} ${domain}`]: {
                ...prev.assessmentSteps[currentAssessmentStep]
                  ?.assessmentSections?.[`${sectionId} ${domain}`],
                [questionIndex]: value,
              },
            },
          },
        },
      }));
    },
    [currentAssessmentStep]
  );

  const updateQualitativeReport = useCallback(
    (field, value) => {
      setAssessmentData((prev) => ({
        ...prev,
        assessmentSteps: {
          ...prev.assessmentSteps,
          [currentAssessmentStep]: {
            ...prev.assessmentSteps[currentAssessmentStep],
            qualitativeReport: {
              ...prev.assessmentSteps[currentAssessmentStep]?.qualitativeReport,
              [field]: value,
            },
          },
        },
      }));
    },
    [currentAssessmentStep]
  );

  // Check if a specific assessment step is completed
  const isStepCompleted = (stepIndex) => {
    if (!assessmentSections.length) return false;

    const stepData = assessmentData.assessmentSteps[stepIndex];
    if (!stepData) return false;

    // Check if all sections in this step are completed
    for (const section of assessmentSections) {
      const sectionData =
        stepData.assessmentSections[`${section.id} ${section.domain}`] || {};
      const completedQuestions = section.questions.filter(
        (q, index) =>
          sectionData[index] && sectionData[index] !== "Please Select..."
      ).length;

      if (completedQuestions < section.questions.length) {
        return false; // Section not completed
      }
    }
    return true;
  };

  // Check if a specific assessment step is accessible (sequential progression)
  const isStepAccessible = (stepIndex) => {
    if (stepIndex === 0) return true; // Baseline is always accessible

    // For other steps, all previous steps must be completed
    for (let i = 0; i < stepIndex; i++) {
      if (!isStepCompleted(i)) {
        return false;
      }
    }
    return true;
  };

  // Get the name of the step that needs to be completed next
  const getNextRequiredStep = (stepIndex) => {
    if (stepIndex === 0) return null;

    const stepNames = [
      "Baseline",
      "First Assessment",
      "Second Assessment",
      "Third Assessment",
    ];
    for (let i = 0; i < stepIndex; i++) {
      if (!isStepCompleted(i)) {
        return stepNames[i];
      }
    }
    return null;
  };

  // Get completion status for a step
  const getStepCompletionStatus = (stepIndex) => {
    if (!assessmentSections.length)
      return {
        completed: 0,
        total: 0,
        percentage: 0,
        score: 0,
        maxScore: 0,
        scorePercentage: 0,
      };

    const stepData = assessmentData.assessmentSteps[stepIndex];
    if (!stepData)
      return {
        completed: 0,
        total: 0,
        percentage: 0,
        score: 0,
        maxScore: 0,
        scorePercentage: 0,
      };

    let totalQuestions = 0;
    let completedQuestions = 0;
    let totalScore = 0;
    let maxPossibleScore = 0;

    assessmentSections.forEach((section) => {
      totalQuestions += section.questions.length;
      maxPossibleScore += section.questions.length * 3; // Max score is 3 per question

      const sectionData =
        stepData.assessmentSections[`${section.id} ${section.domain}`] || {};
      section.questions.forEach((question, index) => {
        const answer = sectionData[index];
        if (answer && answer !== "Please Select...") {
          completedQuestions++;
          const option = selectOptions.find((opt) => opt.value === answer);
          if (option && option.score !== null) {
            totalScore += option.score;
          }
        }
      });
    });

    return {
      completed: completedQuestions,
      total: totalQuestions,
      percentage:
        totalQuestions > 0
          ? Math.round((completedQuestions / totalQuestions) * 100)
          : 0,
      score: totalScore,
      maxScore: maxPossibleScore,
      scorePercentage:
        maxPossibleScore > 0
          ? Math.round((totalScore / maxPossibleScore) * 100)
          : 0,
    };
  };

  // Get overall aggregate score across all completed steps
  const getAggregateScore = () => {
    let totalScore = 0;
    let maxScore = 0;
    let completedSteps = 0;

    for (let i = 0; i < assessmentSteps.length; i++) {
      const stepStatus = getStepCompletionStatus(i);
      if (stepStatus.percentage === 100) {
        totalScore += stepStatus.score;
        maxScore += stepStatus.maxScore;
        completedSteps++;
      }
    }

    return {
      score: totalScore,
      maxScore: maxScore,
      percentage: maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0,
      completedSteps: completedSteps,
    };
  };

  // Memoize expensive calculations to prevent unnecessary re-renders and ResizeObserver loops
  const currentStepProgress = useMemo(() => {
    return getStepCompletionStatus(currentAssessmentStep).percentage;
  }, [currentAssessmentStep, assessmentData, assessmentSections]);

  const aggregateScore = useMemo(() => {
    return getAggregateScore();
  }, [assessmentData, assessmentSections]);

  const calculateProgress = useCallback(() => {
    return currentStepProgress;
  }, [currentStepProgress]);

  const handleSaveAssessment = () => {
    // Check if current step is completed (at minimum)

    const aggregateScore = getAggregateScore();
    const currentStepStatus = getStepCompletionStatus(currentAssessmentStep);

    if (currentStepStatus?.completed == 0) {
      alert("Cant Submit Empty Forms");
      return;
    }

    console.log("Assessment saved:", assessmentData);
    console.log("Current Step Score:", currentStepStatus);
    console.log("Aggregate Score:", aggregateScore);

    // console.log(currentAssessmentStep,"o");
    // console.log(currentSection,"i");
    // console.log(selectedSection,"j");

    if (assessmentData["assessmentSteps"][currentSection]["startDate"] == "") {
      assessmentData["assessmentSteps"][currentSection]["startDate"] =
        new Date();
    }
    assessmentData["assessmentSteps"][currentSection]["updateDate"] =
      new Date();
    if (
      assessmentData["assessmentSteps"][currentSection]["endDate"] == "" &&
      currentStepStatus.completed == currentStepStatus.total
    ) {
      assessmentData["assessmentSteps"][currentSection]["endDate"] = new Date();
    }

    let data = assessmentData;

    let config = {
      method: 'post',
      url: '/aarambh/assessement-data',
      data: data,
    };

    axiosInstance.request(config)
      .then((response) => {
        toast.success(response.data.message, {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
        });
        if (
          currentAssessmentStep < 3 &&
          currentStepStatus.completed == currentStepStatus.total
        ) {
          setCurrentAssessmentStep(currentAssessmentStep + 1);
          setSaveButton(currentAssessmentStep + 1);
        }
      })
      .catch((error) => {
        toast.error("Error! " + error?.data, {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
        });
      });

    // alert(
    //   `Assessment saved successfully!\n\nCurrent Step: ${currentStepStatus.score}/${currentStepStatus.maxScore} (${currentStepStatus.scorePercentage}%)\nAggregate Score: ${aggregateScore.score}/${aggregateScore.maxScore} (${aggregateScore.percentage}%)\n\n${aggregateScore.percentage >= 80 ? "✅ Child will be promoted to next month!" : "Child needs improvement before promotion."}`,
    // );
  };

  // const handleMonthChange = useCallback((event) => {
  //   setBaseSections([]);
  //   setAssessmentSections([]);
  //   const newMonth = event.target.value;
  //   fetchAarambhQuestions()
  //     fetchChildAssessmentData(newMonth);

  //   // setAssessmentData((prev) => ({
  //   //   ...prev,
  //   //   assessmentMonth: newMonth,
  //   //   assessmentSteps: {
  //   //     0: { ...initialAssessmentStep }, // Baseline
  //   //     1: { ...initialAssessmentStep }, // First Assessment
  //   //     2: { ...initialAssessmentStep }, // Second Assessment
  //   //     3: { ...initialAssessmentStep }, // Third Assessment
  //   //   },
  //   // }));
  //   // setCurrentAssessmentStep(0); // Reset to baseline
  // }, []);

  const handleMonthChange = useCallback((event) => {
    setBaseSections([]);
    setAssessmentSections([]);
    const newMonth = event.target.value;
    setToggle(!toggle);

    console.log("haaa bhai ");

    fetchChildAssessmentData(newMonth);

    // setAssessmentData((prev) => ({
    //   ...prev,
    //   assessmentMonth: newMonth,
    //   assessmentSteps: {
    //     0: { ...initialAssessmentStep }, // Baseline
    //     1: { ...initialAssessmentStep }, // First Assessment
    //     2: { ...initialAssessmentStep }, // Second Assessment
    //     3: { ...initialAssessmentStep }, // Third Assessment
    //   },
    // }));
    // setCurrentAssessmentStep(0); // Reset to baseline
  }, []);

  const getQuestionValue = (sectionId, question, domain, questionIndex) => {
    // console.log
    //   ("getQuestionValue called with sectionId: " + assessmentData.assessmentSteps[currentAssessmentStep]?.assessmentSections[
    //     sectionId
    //   ]?.[question]);

    return (
      assessmentData.assessmentSteps[currentAssessmentStep]?.assessmentSections[
      `${sectionId} ${domain}`
      ]?.[questionIndex] || "Please Select..."
    );
  };

  const getSelectedOptionColor = (value) => {
    const option = selectOptions.find((opt) => opt.value === value);
    return option?.color || "#6b7280";
  };

  const handleAccordionChange = (id) => (_, isExpanded) => {
    setExpanded((prev) => (prev == id ? null : id));
    // setExpanded(isExpanded ? id : null);
    // if (isExpanded && accordionRefs.current[id]) {
    //   setTimeout(() => {
    //     accordionRefs.current[id].scrollIntoView({
    //       behavior: "smooth",
    //       block: "start",
    //     });
    //   }, 100); // delay to allow animation/render
    // }
  };

  const downloadReport = () => {
    let reportMarks = [
      { domain: "C", value: "Conversation", maxMarks: 0, securedMarks: 0 },
      { domain: "G", value: "Games", maxMarks: 0, securedMarks: 0 },
      { domain: "S/R", value: "Song/Rhyme", maxMarks: 0, securedMarks: 0 },
      { domain: "St", value: "Story", maxMarks: 0, securedMarks: 0 },
      {
        domain: "Cr",
        value: "Creative Activities",
        maxMarks: 0,
        securedMarks: 0,
      },
    ];

    // calsulating total marks

    assessmentSections.forEach((section) => {
      const domain = section.domain.split("-")[0];
      const questionsCount = section.questions.length;
      const maxScore = 3;

      const mark = reportMarks.find((mark) => mark.domain === domain);
      if (mark) {
        mark.maxMarks += questionsCount * maxScore;
      } else {
        console.warn(`Domain '${domain}' not found in reportMarks`);
      }
    });

    const calculateSecuredMarks = (assessData, assessmentStep) => {
      for (const [sectionKey, sectionValues] of Object.entries(assessData)) {
        let section = sectionKey.split(" ");
        console.log("Section: ", section);

        const domain = section[section.length - 1].split("-")[0];
        console.log("Domain: ", domain);
        for (const [key, value] of Object.entries(sectionValues)) {
          let secureMark = assessmentStep.find(
            (mark) => mark.domain === domain
          );
          if (secureMark) {
            secureMark = secureMark.securedMarks +=
              selectOptions.find((opt) => opt.value === value)?.score || 0;
          } else {
            console.warn(`Domain '${domain}' not found in reportMarks`);
          }
        }
      }
    };

    //BaseLine

    let baseline = reportMarks.map((mark) => ({ ...mark }));

    let baseLineData = assessmentData.assessmentSteps[0].assessmentSections;
    calculateSecuredMarks(baseLineData, baseline);

    let baselineReportData = {
      data: baseline,
      qualitativeReport: assessmentData.assessmentSteps[0].qualitativeReport,
    };

    // First Assessment
    let firstAssessment = reportMarks.map((mark) => ({ ...mark }));
    let firstAssessmentData =
      assessmentData.assessmentSteps[1].assessmentSections;
    let firstAssessmentReportData = null;

    if (
      Object.keys(assessmentData.assessmentSteps[1].assessmentSections).length >
      0
    ) {
      calculateSecuredMarks(firstAssessmentData, firstAssessment);
      firstAssessmentReportData = {
        data: firstAssessment,
        qualitativeReport: assessmentData.assessmentSteps[1].qualitativeReport,
      };
    }

    // Second Assessment
    let secondAssessment = reportMarks.map((mark) => ({ ...mark }));
    let secondAssessmentData =
      assessmentData.assessmentSteps[2].assessmentSections;
    let secondAssessmentReportData = null;

    if (
      Object.keys(assessmentData.assessmentSteps[2].assessmentSections).length >
      0
    ) {
      calculateSecuredMarks(secondAssessmentData, secondAssessment);
      secondAssessmentReportData = {
        data: secondAssessment,
        qualitativeReport: assessmentData.assessmentSteps[2].qualitativeReport,
      };
    }
    // Third Assessment
    let thirdAssessment = reportMarks.map((mark) => ({ ...mark }));
    let thirdAssessmentData =
      assessmentData.assessmentSteps[3].assessmentSections;

    let thirdAssessmentReportData = null;

    if (
      Object.keys(assessmentData.assessmentSteps[2].assessmentSections).length >
      0
    ) {
      calculateSecuredMarks(thirdAssessmentData, thirdAssessment);
      thirdAssessmentReportData = {
        data: thirdAssessment,
        qualitativeReport: assessmentData.assessmentSteps[3].qualitativeReport,
      };
    }

    const childInfo = {
      name: selectedUser?.fullname,
      dateOfBirth: selectedUser?.dateOfBirth,
      month: assessmentData.assessmentMonth,
    };

    generatePDF({
      childInfo,
      baseline: baselineReportData,
      firstAssessment: firstAssessmentReportData,
      secondAssessment: secondAssessmentReportData,
      thirdAssessment: thirdAssessmentReportData,
    });
  };

  return (
    <Box
    // sx={{
    //   minHeight: "100vh",
    //   bgcolor: muiTheme.palette.background.default,
    //   py: { xs: 2, sm: 3 },
    // }}
    >
      {/* <Container maxWidth="xl" sx={{ px: { xs: 1, sm: 2, md: 3 } }}> */}
      <Container
        maxWidth={false}
        sx={{ width: "100%", px: { xs: 0, sm: 0, md: 0 } }}
      >
        {/* Header */}
        <Paper
          elevation={0}
          sx={{
            mb: 3,
            p: { xs: 2, sm: 3 },
            background: "linear-gradient(135deg, #f06b24cc, #d43a82)",
            color: "white",
            borderRadius: 3,
          }}
        >
          <Stack direction="row" alignItems="center" spacing={2} mb={2}>
            <AssignmentIcon sx={{ fontSize: { xs: 28, sm: 32 } }} />
            <Box>
              <Typography variant={isMobile ? "h5" : "h4"} fontWeight="600">
                Aarambh
              </Typography>
              <Typography
                variant={isMobile ? "body2" : "subtitle1"}
                sx={{ opacity: 0.9 }}
              >
                Child Development Evaluation Form
              </Typography>
            </Box>
          </Stack>

          {/* Progress Bar */}
          <Box>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              mb={1}
            >
              <Typography variant="body2">Assessment Progress</Typography>
              <Typography variant="body2" fontWeight="500">
                {calculateProgress()}% Complete
              </Typography>
            </Stack>
            <LinearProgress
              variant="determinate"
              value={calculateProgress()}
              sx={{
                height: 8,
                borderRadius: 4,
                bgcolor: "rgba(255,255,255,0.2)",
                "& .MuiLinearProgress-bar": {
                  bgcolor: muiTheme.palette.success.main,
                  borderRadius: 4,
                },
              }}
            />
          </Box>
        </Paper>

        {/* Main Content */}
        <Box sx={{ width: "100%" }}>
          <Stack spacing={3}>
            {/* Current Assessment Section */}
            <Card
              sx={{
                borderRadius: 3,
                border: `1px solid ${alpha(
                  muiTheme.palette.primary.main,
                  0.1
                )}`,
                boxShadow: `0 8px 32px ${alpha(
                  muiTheme.palette.primary.main,
                  0.12
                )}`,
              }}
            >
              <CardHeader
                avatar={
                  <Box
                    sx={{
                      bgcolor: alpha(muiTheme.palette.primary.main, 0.1),
                      borderRadius: 2,
                      p: 1,
                    }}
                  >
                    <AssignmentIcon
                      sx={{ color: muiTheme.palette.primary.main }}
                    />
                  </Box>
                }
                title="Assessment Evaluation"
                subheader="Complete all sections below"
                titleTypographyProps={{
                  variant: "h6",
                  fontWeight: 600,
                  color: muiTheme.palette.primary.main,
                }}
              />
              <CardContent>
                {/* Assessment Month Selection */}
                <Box sx={{ mb: 4 }}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 3,
                      bgcolor: alpha(muiTheme.palette.secondary.main, 0.03),
                      border: `1px solid ${alpha(
                        muiTheme.palette.secondary.main,
                        0.15
                      )}`,
                      borderRadius: 3,
                    }}
                  >
                    <Stack spacing={2}>
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 2 }}
                      >
                        <Box
                          sx={{
                            bgcolor: alpha(
                              muiTheme.palette.secondary.main,
                              0.1
                            ),
                            borderRadius: 2,
                            p: 1,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <AssignmentIcon
                            sx={{
                              color: muiTheme.palette.secondary.main,
                              fontSize: 20,
                            }}
                          />
                        </Box>
                        <Box>
                          <Typography
                            variant="subtitle1"
                            fontWeight="600"
                            sx={{ color: muiTheme.palette.secondary.main }}
                          >
                            Select Assessment Term
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{ color: muiTheme.palette.text.secondary }}
                          >
                            Choose the month for which you want to conduct the
                            assessment
                          </Typography>
                        </Box>
                      </Box>

                      <FormControl fullWidth>
                        <InputLabel
                          sx={{
                            color: muiTheme.palette.secondary.main,
                            "&.Mui-focused": {
                              color: muiTheme.palette.secondary.main,
                            },
                          }}
                        >
                          Assessment Term
                        </InputLabel>
                        <Select
                          value={assessmentData.assessmentMonth}
                          label="Assessment Month"
                          onChange={handleMonthChange}
                          sx={{
                            "& .MuiOutlinedInput-notchedOutline": {
                              borderColor: alpha(
                                muiTheme.palette.secondary.main,
                                0.3
                              ),
                            },
                            "&:hover .MuiOutlinedInput-notchedOutline": {
                              borderColor: alpha(
                                muiTheme.palette.secondary.main,
                                0.5
                              ),
                            },
                            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                              borderColor: muiTheme.palette.secondary.main,
                            },
                          }}
                        >
                          {monthOptions.map((month) => (
                            <MenuItem
                              key={month}
                              value={month.replace("Term", "Month")}
                            >
                              <Box
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 2,
                                }}
                              >
                                <Box
                                  sx={{
                                    width: 8,
                                    height: 8,
                                    borderRadius: "50%",
                                    bgcolor: muiTheme.palette.secondary.main,
                                  }}
                                />
                                <Typography variant="body1">{month}</Typography>
                              </Box>
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>

                      {/* {assessmentData.assessmentMonth && (
                        <Box
                          sx={{
                            mt: 2,
                            p: 2,
                            bgcolor: alpha(muiTheme.palette.success.main, 0.05),
                            border: `1px solid ${alpha(muiTheme.palette.success.main, 0.2)}`,
                            borderRadius: 2,
                          }}
                        >
                          <Typography
                            variant="body2"
                            sx={{
                              color: muiTheme.palette.success.main,
                              fontWeight: 500,
                              display: "flex",
                              alignItems: "center",
                              gap: 1,
                            }}
                          >
                            <CheckCircleIcon sx={{ fontSize: 16 }} />
                            Assessment month selected: {assessmentData.assessmentMonth}
                          </Typography>
                        </Box>
                      )} */}
                    </Stack>
                  </Paper>
                </Box>

                {/* Assessment Progress Section */}
                {assessmentData.assessmentMonth && (
                  <Box sx={{ mb: 4 }}>
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                      sx={{ mb: 3 }}
                    >
                      <Typography
                        variant="h6"
                        fontWeight="600"
                        sx={{ color: muiTheme.palette.primary.main }}
                      >
                        Assessment Progress
                      </Typography>

                      {/* Download Report Icon */}
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<DownloadIcon />}
                        disabled={aggregateScore.completedSteps === 0}
                        onClick={() => {
                          downloadReport();
                          // const reportData = {
                          //   childName: assessmentData.childName,
                          //   assessmentMonth: assessmentData.assessmentMonth,
                          //   aggregateScore: aggregateScore,
                          //   assessmentSteps: assessmentData.assessmentSteps,
                          //   completedSteps: aggregateScore.completedSteps,
                          //   totalScore: `${aggregateScore.score}/${aggregateScore.maxScore} (${aggregateScore.percentage}%)`,
                          //   promotionStatus: aggregateScore.percentage >= 80 ? "Promoted" : "Needs Improvement"
                          // };

                          // Create and download JSON report
                          // const dataStr = JSON.stringify(reportData, null, 2);
                          // const dataBlob = new Blob([dataStr], { type: 'application/json' });
                          // const url = URL.createObjectURL(dataBlob);
                          // const link = document.createElement('a');
                          // link.href = url;
                          // link.download = `assessment-report-${assessmentData.childName || 'child'}-${assessmentData.assessmentMonth || 'report'}.json`;
                          // link.click();
                          // URL.revokeObjectURL(url);
                        }}
                        sx={{
                          borderColor: alpha(
                            muiTheme.palette.primary.main,
                            0.5
                          ),
                          color: muiTheme.palette.primary.main,
                          "&:hover": {
                            borderColor: muiTheme.palette.primary.main,
                            bgcolor: alpha(muiTheme.palette.primary.main, 0.05),
                          },
                          "&.Mui-disabled": {
                            borderColor: alpha(
                              muiTheme.palette.text.secondary,
                              0.3
                            ),
                            color: alpha(muiTheme.palette.text.secondary, 0.5),
                          },
                        }}
                      >
                        Download Report
                      </Button>
                    </Stack>

                    {/* Assessment Stepper */}
                    <Stepper
                      activeStep={currentAssessmentStep}
                      alternativeLabel={!isMobile}
                      orientation={isMobile ? "vertical" : "horizontal"}
                      sx={{
                        "& .MuiStepLabel-root .Mui-completed": {
                          color: muiTheme.palette.success.main,
                        },
                        "& .MuiStepLabel-root .Mui-active": {
                          color: muiTheme.palette.primary.main,
                        },
                        mb: 4,
                      }}
                    >
                      {assessmentSteps.map((step, index) => {
                        const stepStatus = getStepCompletionStatus(index);
                        const isAccessible = isStepAccessible(index);
                        const isCompleted = stepStatus.percentage === 100;
                        const nextRequiredStep = getNextRequiredStep(index);

                        return (
                          <Step
                            key={step.label}
                            completed={isCompleted}
                            disabled={!isAccessible}
                          >
                            <StepLabel
                              onClick={() => {
                                if (isAccessible) {
                                  setCurrentAssessmentStep(index);
                                }
                              }}
                              sx={{
                                cursor: isAccessible
                                  ? "pointer"
                                  : "not-allowed",
                                opacity: isAccessible ? 1 : 0.5,
                              }}
                            >
                              <Box textAlign={isMobile ? "left" : "center"}>
                                <Typography
                                  variant="subtitle2"
                                  fontWeight="600"
                                >
                                  {step.label}
                                </Typography>
                                <Typography
                                  variant="caption"
                                  color={
                                    isCompleted
                                      ? muiTheme.palette.success.main
                                      : muiTheme.palette.text.secondary
                                  }
                                >
                                  {getStepCompletionStatus(index).score}/
                                  {getStepCompletionStatus(index).maxScore} (
                                  {
                                    getStepCompletionStatus(index)
                                      .scorePercentage
                                  }
                                  %)
                                </Typography>
                                {index > 0 &&
                                  !isAccessible &&
                                  nextRequiredStep && (
                                    <Typography
                                      variant="caption"
                                      color="error"
                                      display="block"
                                    >
                                      Complete {nextRequiredStep} First
                                    </Typography>
                                  )}
                              </Box>
                            </StepLabel>
                          </Step>
                        );
                      })}
                    </Stepper>

                    {/* Assessment Sections */}
                    <Box sx={{ mb: 3 }}>
                      <Stack spacing={2}>
                        {assessmentSections.map((section, index) => {
                          const currentStepData =
                            assessmentData.assessmentSteps[
                            currentAssessmentStep
                            ];
                          const sectionData =
                            currentStepData?.assessmentSections[
                            `${section.id} ${section.domain}`
                            ] || {};
                          const completedQuestions = section.questions.filter(
                            (q, index) =>
                              sectionData[index] &&
                              sectionData[index] !== "Please Select..."
                          ).length;

                          const isCompleted =
                            completedQuestions === section.questions.length;

                          return (
                            <Accordion
                              // expanded={expanded === section.id}
                              onChange={handleAccordionChange(section.id)}
                              // ref={(el) => (accordionRefs.current[section.id] = el)}
                              key={section.id}
                              sx={{
                                borderRadius: 2,
                                border: `1px solid ${alpha(
                                  muiTheme.palette.primary.main,
                                  0.2
                                )}`,
                                "&:before": { display: "none" },
                                bgcolor: isCompleted
                                  ? // alpha(muiTheme.palette.success.main, 0.05)
                                  //  alpha(muiTheme.palette.warning.main, 0.20)

                                  () => {
                                    if (section.domain.includes("C-")) {
                                      return alpha(
                                        muiTheme.palette.success.main,
                                        0.05
                                      );
                                    }
                                    if (section.domain.includes("Cr")) {
                                      return alpha(
                                        muiTheme.palette.warning.main,
                                        0.05
                                      );
                                    }
                                    if (section.domain.includes("S/R")) {
                                      return alpha(pink[500], 0.05);
                                    }
                                    if (section.domain.includes("G")) {
                                      return alpha(brown[500], 0.09);
                                    }
                                    if (section.domain.includes("St")) {
                                      return alpha(
                                        muiTheme.palette.primary.main,
                                        0.05
                                      );
                                    }
                                  }
                                  : alpha(muiTheme.palette.primary.main, 0.02),
                              }}
                            >
                              <AccordionSummary
                                expandIcon={
                                  <Box
                                    sx={{
                                      display: "flex",
                                      alignItems: "center",
                                    }}
                                  >
                                    <ExpandMoreIcon />
                                    {expanded === section.id &&
                                      // Object.keys(
                                      //   assessmentData?.assessmentSteps["0"]?.[
                                      //     "assessmentSections"
                                      //   ]
                                      // ).length == 0
                                      !completed && (
                                        <IconButton
                                          aria-label="add"
                                          sx={{ mr: 1 }} // Add margin to separate from expand icon
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setOpenModal(true);
                                            setSelectedSection(section);

                                            // Prevent accordion toggle
                                            // Add your click handler here
                                          }}
                                        >
                                          <AddIcon
                                            sx={{
                                              color:
                                                muiTheme.palette.primary.main,
                                            }}
                                          />
                                        </IconButton>
                                      )}
                                  </Box>
                                }
                                sx={{
                                  bgcolor: isCompleted
                                    ? // alpha(muiTheme.palette.success.main, 0.1)
                                    () => {
                                      if (section.domain.includes("C-")) {
                                        return alpha(
                                          muiTheme.palette.success.main,
                                          0.05
                                        );
                                      }
                                      if (section.domain.includes("Cr")) {
                                        return alpha(
                                          muiTheme.palette.warning.main,
                                          0.05
                                        );
                                      }
                                      if (section.domain.includes("S/R")) {
                                        return alpha(pink[500], 0.05);
                                      }
                                      if (section.domain.includes("G")) {
                                        return alpha(brown[500], 0.05);
                                      }
                                      if (section.domain.includes("St")) {
                                        return alpha(
                                          muiTheme.palette.primary.main,
                                          0.05
                                        );
                                      }
                                    }
                                    : alpha(
                                      muiTheme.palette.primary.main,
                                      0.05
                                    ),
                                  borderRadius: 2,
                                  "& .MuiAccordionSummary-content": {
                                    alignItems: "center",
                                  },
                                }}
                              >
                                <Stack
                                  direction="row"
                                  alignItems="center"
                                  spacing={2}
                                  width="100%"
                                >
                                  {isCompleted ? (
                                    <CheckCircleIcon
                                      sx={{
                                        color: muiTheme.palette.success.main,
                                      }}
                                    />
                                  ) : (
                                    <AssignmentIcon
                                      sx={{
                                        color: muiTheme.palette.primary.main,
                                      }}
                                    />
                                  )}
                                  <Box sx={{ flex: 1 }}>
                                    <Typography
                                      variant="subtitle1"
                                      fontWeight="600"
                                      color={muiTheme.palette.primary.main}
                                    >
                                      {section.title != "NO SECTION DEFINED"
                                        ? section.title
                                        : activityTypes.find(
                                          (elem) =>
                                            elem.domain == section.domain
                                        )?.value}
                                      <Chip
                                        onClick={() => { }}
                                        label={section.domain}
                                        size="small"
                                        sx={{
                                          ml: 1,
                                          bgcolor: alpha(
                                            muiTheme.palette.secondary.main,
                                            0.1
                                          ),
                                          color:
                                            muiTheme.palette.secondary.main,
                                          fontWeight: 600,
                                          fontSize: "0.7rem",
                                          height: 20,
                                        }}
                                      />
                                    </Typography>

                                    <Typography
                                      variant="caption"
                                      color={
                                        isCompleted
                                          ? muiTheme.palette.success.main
                                          : muiTheme.palette.text.secondary
                                      }
                                    >
                                      {completedQuestions}/
                                      {section.questions.length} completed
                                    </Typography>
                                  </Box>
                                </Stack>
                              </AccordionSummary>
                              <AccordionDetails>
                                <Box
                                  sx={{
                                    display: "grid",
                                    gridTemplateColumns: {
                                      xs: "1fr",
                                      sm: "repeat(1, 1fr)",
                                      lg: "repeat(1, 1fr)",
                                    },
                                    gap: 2,
                                    p: 1,
                                    overflowY: "auto",
                                  }}
                                >
                                  {section.questions.map(
                                    (question, questionIndex) => {
                                      const currentValue = getQuestionValue(
                                        section.id,
                                        question,
                                        section.domain,
                                        questionIndex
                                      );
                                      const isAnswered =
                                        currentValue !== "Please Select...";

                                      return (
                                        <Box
                                          key={questionIndex}
                                          sx={{
                                            p: 2,
                                            borderRadius: 2,
                                            bgcolor: alpha(
                                              muiTheme.palette.primary.main,
                                              0.02
                                            ),
                                            border: `1px solid ${isAnswered
                                              ? alpha(
                                                getSelectedOptionColor(
                                                  currentValue
                                                ),
                                                0.3
                                              )
                                              : alpha(
                                                muiTheme.palette.text
                                                  .secondary,
                                                0.2
                                              )
                                              }`,
                                            transition: "all 0.3s ease",
                                            // minHeight: { xs: 200, sm: 180 },
                                            display: "flex",
                                            flexDirection: "column",
                                            "&:hover": {
                                              bgcolor: alpha(
                                                muiTheme.palette.primary.main,
                                                0.05
                                              ),
                                              borderColor: alpha(
                                                muiTheme.palette.primary.main,
                                                0.3
                                              ),
                                              transform: "translateY(-2px)",
                                              boxShadow: `0 6px 20px ${alpha(
                                                muiTheme.palette.primary.main,
                                                0.15
                                              )}`,
                                            },
                                          }}
                                        >
                                          <Stack
                                            direction="row"
                                            spacing={1.5}
                                            alignItems="flex-start"
                                            mb={2}
                                          >
                                            {isAnswered ? (
                                              <CheckCircleIcon
                                                sx={{
                                                  color:
                                                    getSelectedOptionColor(
                                                      currentValue
                                                    ),
                                                  fontSize: 18,
                                                  mt: 0.5,
                                                  flexShrink: 0,
                                                }}
                                              />
                                            ) : (
                                              <RadioButtonUncheckedIcon
                                                sx={{
                                                  color:
                                                    muiTheme.palette.text
                                                      .secondary,
                                                  fontSize: 18,
                                                  mt: 0.5,
                                                  flexShrink: 0,
                                                }}
                                              />
                                            )}
                                            <Box
                                              sx={{
                                                flex: 1,
                                                display: "flex",
                                                justifyContent: "space-between",
                                              }}
                                            >
                                              <Typography
                                                variant="body2"
                                                fontWeight="500"
                                                sx={{
                                                  color:
                                                    muiTheme.palette.primary
                                                      .main,
                                                  lineHeight: 1.3,
                                                  fontSize: "0.90rem",
                                                  mb: 0.5,
                                                }}
                                              >
                                                {question}
                                              </Typography>
                                              {/* <Chip
                                            label={question.domain}
                                            size="small"
                                            sx={{
                                              bgcolor: alpha(muiTheme.palette.secondary.main, 0.1),
                                              color: muiTheme.palette.secondary.main,
                                              fontWeight: 600,
                                              fontSize: "0.7rem",
                                              height: 20,
                                            }}
                                          /> */}

                                              {assessmentSections[
                                                index
                                              ]?.buttons?.find(
                                                (el) => el == `${questionIndex}`
                                              ) !== undefined && (
                                                  <IconButton
                                                    sx={{
                                                      // position: "absolute",
                                                      display: "flex",
                                                      justifyContent: "center",
                                                      alignItems: "flex-start",
                                                      color:
                                                        muiTheme.palette.error
                                                          .main,
                                                      // "&:hover": {
                                                      //   bgcolor: alpha(
                                                      //     muiTheme.palette.error.main,
                                                      //     0.1
                                                      //   ),
                                                      // },
                                                    }}
                                                    onClick={(e) => {
                                                      e.stopPropagation();
                                                      deleteQuestionToSection({
                                                        question: question,
                                                        domain: section.domain,
                                                        month:
                                                          assessmentData.assessmentMonth,
                                                        childId: selectedUser?.id,
                                                      });

                                                      // Add your delete handler here
                                                    }}
                                                  >
                                                    <DeleteIcon fontSize="small" />
                                                  </IconButton>
                                                )}
                                            </Box>
                                          </Stack>

                                          {/* {isAnswered && (
                                        <Box mb={2} sx={{ minHeight: 32 }}>
                                          <Chip
                                            label={currentValue}
                                            size="small"
                                            sx={{
                                              bgcolor: alpha(getSelectedOptionColor(currentValue), 0.1),
                                              color: getSelectedOptionColor(currentValue),
                                              fontWeight: 500,
                                              fontSize: "0.75rem",
                                            }}
                                          />
                                        </Box>
                                      )} */}

                                          <FormControl
                                            fullWidth
                                            size="small"
                                            sx={{ mt: 2 }}
                                          >
                                            <Select
                                              value={currentValue}
                                              onChange={(e) =>
                                                updateAssessmentSection(
                                                  section.id,
                                                  question,
                                                  e.target.value,
                                                  questionIndex,
                                                  section.domain
                                                )
                                              }
                                              displayEmpty
                                              sx={{
                                                borderRadius: 2,
                                                bgcolor:
                                                  muiTheme.palette.background
                                                    .paper,
                                                "& .MuiSelect-select": {
                                                  py: 1.2,
                                                  fontSize: "0.875rem",
                                                },
                                              }}
                                            >
                                              {selectOptions.map(
                                                (option, optionIndex) => (
                                                  <MenuItem
                                                    key={optionIndex}
                                                    value={option.value}
                                                    disabled={option.disabled}
                                                    sx={{
                                                      borderRadius: 1,
                                                      mx: 1,
                                                      my: 0.5,
                                                      "&:hover": {
                                                        bgcolor: alpha(
                                                          option.color,
                                                          0.1
                                                        ),
                                                      },
                                                      "&.Mui-selected": {
                                                        bgcolor: alpha(
                                                          option.color,
                                                          0.15
                                                        ),
                                                        "&:hover": {
                                                          bgcolor: alpha(
                                                            option.color,
                                                            0.2
                                                          ),
                                                        },
                                                      },
                                                    }}
                                                  >
                                                    <Stack
                                                      direction="row"
                                                      alignItems="center"
                                                      spacing={1}
                                                    >
                                                      <Box
                                                        sx={{
                                                          width: 10,
                                                          height: 10,
                                                          borderRadius: "50%",
                                                          bgcolor: option.color,
                                                        }}
                                                      />
                                                      <Typography
                                                        variant="body2"
                                                        sx={{
                                                          color: option.color,
                                                          fontWeight: 500,
                                                          fontSize: "0.875rem",
                                                        }}
                                                      >
                                                        {option.value}
                                                      </Typography>
                                                    </Stack>
                                                  </MenuItem>
                                                )
                                              )}
                                            </Select>
                                          </FormControl>
                                        </Box>
                                      );
                                    }
                                  )}
                                </Box>
                              </AccordionDetails>
                            </Accordion>
                          );
                        })}
                      </Stack>
                    </Box>

                    {/* Navigation Buttons */}
                    <Stack spacing={2}>
                      {/* Assessment Step Controls */}
                      <Stack
                        direction={isMobile ? "column" : "row"}
                        justifyContent="center"
                        spacing={2}
                        sx={{ pt: 1 }}
                      >
                        <Button
                          variant="outlined"
                          size="small"
                          onClick={() =>
                            setCurrentAssessmentStep(
                              Math.max(0, currentAssessmentStep - 1)
                            )
                          }
                          disabled={currentAssessmentStep === 0}
                          fullWidth={isMobile}
                        >
                          Previous Assessment
                        </Button>
                        <Button
                          variant="outlined"
                          size="small"
                          onClick={() => {
                            const nextStep = currentAssessmentStep + 1;
                            if (
                              nextStep < assessmentSteps.length &&
                              isStepAccessible(nextStep)
                            ) {
                              setCurrentAssessmentStep(nextStep);
                            }
                          }}
                          disabled={
                            currentAssessmentStep ===
                            assessmentSteps.length - 1 ||
                            !isStepAccessible(currentAssessmentStep + 1)
                          }
                          fullWidth={isMobile}
                        >
                          {!isStepAccessible(currentAssessmentStep + 1) &&
                            currentAssessmentStep + 1 < assessmentSteps.length
                            ? `Complete ${getNextRequiredStep(
                              currentAssessmentStep + 1
                            )} First`
                            : "Next Assessment"}
                        </Button>
                      </Stack>
                    </Stack>
                  </Box>
                )}
              </CardContent>
            </Card>

            {/* Qualitative Report */}
            {assessmentData.assessmentMonth && (
              <Card
                sx={{
                  borderRadius: 3,
                  border: `1px solid ${alpha(
                    muiTheme.palette.error.main,
                    0.1
                  )}`,
                  boxShadow: `0 4px 20px ${alpha(
                    muiTheme.palette.error.main,
                    0.1
                  )}`,
                }}
              >
                <CardHeader
                  avatar={
                    <Box
                      sx={{
                        bgcolor: alpha(muiTheme.palette.error.main, 0.1),
                        borderRadius: 2,
                        p: 1,
                      }}
                    >
                      <NotesIcon sx={{ color: muiTheme.palette.error.main }} />
                    </Box>
                  }
                  title="Qualitative Report"
                  subheader="Detailed observations (Common for all months)"
                  titleTypographyProps={{
                    variant: "h6",
                    fontWeight: 600,
                    color: muiTheme.palette.error.main,
                  }}
                />
                <CardContent>
                  {/* Informative Note */}
                  <Paper
                    sx={{
                      p: 2,
                      mb: 3,
                      bgcolor: alpha(muiTheme.palette.info.main, 0.1),
                      border: `1px solid ${alpha(
                        muiTheme.palette.info.main,
                        0.3
                      )}`,
                      borderRadius: 2,
                    }}
                  >
                    <Typography
                      variant="subtitle2"
                      fontWeight="600"
                      sx={{ color: muiTheme.palette.info.main, mb: 1 }}
                    >
                      Field Abbreviations:
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: muiTheme.palette.text.secondary }}
                    >
                      <strong>C</strong> - Conversation
                      &nbsp;&nbsp;|&nbsp;&nbsp;
                      <strong>G</strong> - Games &nbsp;&nbsp;|&nbsp;&nbsp;
                      <strong>S/R</strong> - Song/Rhyme
                      &nbsp;&nbsp;|&nbsp;&nbsp;
                      <strong>S</strong> - Story &nbsp;&nbsp;|&nbsp;&nbsp;
                      <strong>Cr</strong> - Creative Activities
                    </Typography>
                  </Paper>

                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
                      gap: 2,
                    }}
                  >
                    {qualitativeReportFields.map((field) => (
                      <TextField
                        key={field.key}
                        fullWidth
                        multiline
                        rows={3}
                        label={field.label}
                        placeholder={`Describe the child's ${field.label.toLowerCase()}...`}
                        value={
                          assessmentData.assessmentSteps[currentAssessmentStep]
                            ?.qualitativeReport[field.key] || ""
                        }
                        onChange={(e) =>
                          updateQualitativeReport(field.key, e.target.value)
                        }
                        variant="outlined"
                      />
                    ))}
                  </Box>
                </CardContent>
              </Card>
            )}

            {/* Assessment Summary */}
            {assessmentData.assessmentMonth && (
              <Card
                sx={{
                  borderRadius: 3,
                  border: `1px solid ${alpha(
                    muiTheme.palette.warning.main,
                    0.3
                  )}`,
                  bgcolor: alpha(muiTheme.palette.warning.main, 0.05),
                }}
              >
                <CardContent>
                  {/* <Typography
                  variant="h6"
                  fontWeight="600"
                  sx={{ color: muiTheme.palette.warning.main, mb: 2 }}
                >
                  Assessment Summary
                </Typography> */}
                  {/* Current Step Status */}
                  {/* <Box sx={{ mb: 2 }}>
                  <Typography variant="body1" sx={{ mb: 1 }}>
                    <strong>
                      Current Step (
                      {assessmentSteps[currentAssessmentStep]?.label}):
                    </strong>{" "}
                    {getStepCompletionStatus(currentAssessmentStep).score}
                    /
                    {
                      getStepCompletionStatus(currentAssessmentStep)
                        .maxScore
                    }{" "}
                    (
                    {
                      getStepCompletionStatus(currentAssessmentStep)
                        .scorePercentage
                    }
                    %)
                  </Typography>
                  <LinearProgress
                    variant="determinate"
                    value={
                      getStepCompletionStatus(currentAssessmentStep)
                        .percentage
                    }
                    sx={{
                      height: 6,
                      borderRadius: 3,
                      bgcolor: alpha(muiTheme.palette.text.secondary, 0.2),
                      mb: 2,
                      "& .MuiLinearProgress-bar": {
                        bgcolor:
                          getStepCompletionStatus(currentAssessmentStep)
                            .percentage === 100
                            ? muiTheme.palette.success.main
                            : muiTheme.palette.info.main,
                        borderRadius: 3,
                      },
                    }}
                  />
                </Box> */}

                  {/* Aggregate Score */}
                  {/* {aggregateScore.completedSteps > 0 && (
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body1" sx={{ mb: 1 }}>
                      <strong>
                        Aggregate Score (
                        {aggregateScore.completedSteps} steps
                        completed):
                      </strong>{" "}
                      {aggregateScore.score}/
                      {aggregateScore.maxScore} (
                      {aggregateScore.percentage}%)
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={aggregateScore.percentage}
                      sx={{
                        height: 8,
                        borderRadius: 4,
                        bgcolor: alpha(muiTheme.palette.text.secondary, 0.2),
                        "& .MuiLinearProgress-bar": {
                          bgcolor:
                            aggregateScore.percentage >= 80
                              ? muiTheme.palette.success.main
                              : muiTheme.palette.warning.main,
                          borderRadius: 4,
                        },
                      }}
                    />
                  </Box>
                )} */}

                  {/* Promotion Note */}
                  <Paper
                    sx={{
                      p: 2,
                      bgcolor:
                        aggregateScore.percentage >= 80
                          ? alpha(muiTheme.palette.success.main, 0.1)
                          : alpha(muiTheme.palette.warning.main, 0.1),
                      border: `1px solid ${aggregateScore.percentage >= 80
                        ? alpha(muiTheme.palette.success.main, 0.3)
                        : alpha(muiTheme.palette.warning.main, 0.3)
                        }`,
                      borderRadius: 2,
                    }}
                  >
                    <Typography
                      variant="body2"
                      fontWeight="500"
                      sx={{
                        color:
                          aggregateScore.percentage >= 80
                            ? muiTheme.palette.success.main
                            : muiTheme.palette.warning.main,
                      }}
                    >
                      <strong>NOTE:</strong> If the aggregate score is more than
                      80% then the child will be promoted to next month.
                    </Typography>
                    {aggregateScore.completedSteps > 0 && (
                      <Typography
                        variant="body2"
                        sx={{
                          color:
                            aggregateScore.percentage >= 80
                              ? muiTheme.palette.success.main
                              : muiTheme.palette.warning.main,
                          mt: 1,
                          fontWeight: 600,
                        }}
                      >
                        {aggregateScore.percentage >= 80
                          ? "✅ Child meets promotion criteria!"
                          : "⚠️ Child needs improvement for promotion."}
                      </Typography>
                    )}
                  </Paper>
                </CardContent>
              </Card>
            )}

            {/* Save Button */}
            {assessmentData.assessmentMonth &&
              saveButton == currentAssessmentStep && (
                <Box display="flex" justifyContent="center" pt={2}>
                  <Button
                    variant="contained"
                    size="large"
                    startIcon={<SaveIcon />}
                    onClick={handleSaveAssessment}
                    // disabled={!isStepCompleted(currentAssessmentStep)}
                    // disabled={!isStepCompleted(currentAssessmentStep) || false}
                    fullWidth={isMobile}
                  // sx={{
                  //   px: 4,
                  //   py: 1.5,
                  //   fontSize: "1.1rem",
                  //   fontWeight: 600,
                  //   background: isStepCompleted(currentAssessmentStep)
                  //     ? `linear-gradient(135deg, ${muiTheme.palette.success.main} 0%, ${muiTheme.palette.info.main} 100%)`
                  //     : alpha(muiTheme.palette.text.secondary, 0.3),
                  //   "&:hover": {
                  //     background: isStepCompleted(currentAssessmentStep)
                  //       ? `linear-gradient(135deg, ${muiTheme.palette.success.main} 20%, ${muiTheme.palette.info.main} 80%)`
                  //       : alpha(muiTheme.palette.text.secondary, 0.3),
                  //   },
                  //   "&.Mui-disabled": {
                  //     color: alpha(muiTheme.palette.text.secondary, 0.7),
                  //   },
                  //   borderRadius: 3,
                  //   boxShadow: isStepCompleted(currentAssessmentStep)
                  //     ? `0 4px 20px ${alpha(
                  //         muiTheme.palette.success.main,
                  //         0.3
                  //       )}`
                  //     : "none",
                  // }}
                  >
                    {
                      isStepCompleted(currentAssessmentStep)
                        ? "Save Assessment"
                        : "Save As Draft"
                      // "Complete Current Step to Save"
                    }
                  </Button>
                </Box>
              )}
          </Stack>
        </Box>
      </Container>

      <Modal
        open={openModal}
        onClose={() => setOpenModal(false)}
        aria-labelledby="add-question-modal"
        aria-describedby="modal-to-add-new-question"
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: { xs: "90%", sm: 500 },
            bgcolor: "background.paper",
            borderRadius: 2,
            boxShadow: 24,
            p: 4,
          }}
        >
          <Typography
            variant="h6"
            component="h2"
            sx={{ mb: 2, color: muiTheme.palette.primary.main }}
          >
            Add New Question
          </Typography>

          <TextField
            fullWidth
            multiline
            rows={3}
            label="Question"
            value={newQuestion.question}
            onChange={(e) =>
              setNewQuestion({
                question: e.target.value,
                domain: selectedSection.domain,
                month: assessmentData.assessmentMonth,
              })
            }
            sx={{ mb: 2 }}
          />

          {/* <FormControl fullWidth sx={{ mb: 3 }}>
      <InputLabel>Domain</InputLabel>
      <Select
        value={selectedDomain}
        label="Domain"
        onChange={(e) => setSelectedDomain(e.target.value)}
      >
        {activityTypes.map((type) => (
          <MenuItem key={type.domain} value={type.domain}>
            {type.value} ({type.domain})
          </MenuItem>
        ))}
      </Select>
    </FormControl> */}

          <Stack direction="row" spacing={2} justifyContent="flex-end">
            <Button
              variant="outlined"
              onClick={() => {
                setNewQuestion("");
                setOpenModal(false);
              }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={() => {
                //  selectedSection
                addQuestionToSection();
              }}
              disabled={!newQuestion}
              sx={{
                background: `linear-gradient(135deg, ${muiTheme.palette.primary.main}, ${muiTheme.palette.secondary.main})`,
                "&:hover": {
                  background: `linear-gradient(135deg, ${muiTheme.palette.primary.dark}, ${muiTheme.palette.secondary.dark})`,
                },
              }}
            >
              Save Question
            </Button>
          </Stack>
        </Box>
      </Modal>
    </Box>
  );
};

// ============== MAIN APP WRAPPER ==============

const Aarambh = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AarambhAssessment />
    </ThemeProvider>
  );
};

export default Aarambh;
