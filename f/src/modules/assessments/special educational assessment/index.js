import React, { useEffect, useState } from "react";
import {
  Box,
  Container,
  Paper,
  Tabs,
  Tab,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Typography,
  Grid,
  Alert,
  FormHelperText,
  Card,
  CardContent,
  Stepper,
  Step,
  StepLabel,
  useTheme,
  useMediaQuery,
  Chip,
  Divider,
  Dialog,
  DialogContent,
} from "@mui/material";
import {
  Person,
  School,
  Psychology,
  DirectionsRun,
  Visibility,
  People,
  Restaurant,
  CheckCircle,
  BabyChangingStation,
} from "@mui/icons-material";
import axios from "axios";
import { useUser } from "../../../contexts/UserContext";
import { API_URL } from "../../../config";
import axiosInstance from "../../../services/axiosInterceptor";

const SpecialEducationForm = () => {

  const { selectedUser, clearSelectedUser } = useUser();

  const getChildMongoId = () => selectedUser?.id || selectedUser?._id;

  const fetchifexisting = () => {
    const childMongoId = selectedUser?.id || selectedUser?._id;

    if (!childMongoId) {
      console.error('Child MongoDB ID not found');
      return;
    }

    console.log('Fetching existing assessment for MongoDB ID:', childMongoId);

    let config = {
      method: 'get',
      maxBodyLength: Infinity,
      url: `/api/special-educational-assessment/${childMongoId}`,
      headers: { 'Content-Type': 'application/json' },
    };

    axiosInstance
      .request(config)
      .then((response) => {
        console.log(JSON.stringify(response.data));
        setFormData(response.data);
        setHasExistingAssessment(true);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    // Check for MongoDB ID
    const childMongoId = selectedUser?.id || selectedUser?._id;
    if (selectedUser && childMongoId) {
      console.log('Selected user with MongoDB ID:', childMongoId);
      fetchifexisting();
    }
  }, [selectedUser]);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [activeTab, setActiveTab] = useState(0);
  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState(null);

  const [hasExistingAssessment, setHasExistingAssessment] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [showPdfDialog, setShowPdfDialog] = useState(false);
  const [pdfUrl, setPdfUrl] = useState(null);

  const [formData, setFormData] = useState({
    id: "",
    // childId: selectedUser.registrationNo || "",
    childId: selectedUser?.id || selectedUser?._id || '',
    // Food Habits
    eating: "",
    drinking: "",
    toiletHabits: "",
    brushing: "",
    bathing: "",
    removingClothes: "",
    unbuttoningButtoning: "",
    wearingShoes: "",
    grooming: "",

    // Motor Skills
    grossMotor: "",
    fineMotor: "",

    // Sensory
    sensory: "",

    // Socialization
    languageCommunication: "",
    socialBehavior: "",
    mobilityNeighborhood: "",

    // Cognitive
    attention: "",
    identificationFamiliar: "",
    useFamiliarObjects: "",
    followingInstructions: "",
    awarenessHazards: "",
    conceptColor: "",
    conceptSize: "",
    conceptSex: "",
    conceptShape: "",
    conceptNumber: "",
    conceptTime: "",
    conceptMoney: "",

    // Academic
    reading: "",
    writing: "",
    arithmetic: "",

    // Prevocational
    prevocationalAbility: "",
    itemInterest: "",
    itemDislike: "",

    // Behavior
    behaviorProblems: "",

    // Other
    other: "",

    // Recommendations
    recommendations: "",

    // Signature
    signatureSE: "",
  });

  const intialState = {
    id: "",
    // childId: selectedUser.registrationNo || "",
    childId: selectedUser?.id || selectedUser?._id || '',
    // Food Habits
    eating: "",
    drinking: "",
    toiletHabits: "",
    brushing: "",
    bathing: "",
    removingClothes: "",
    unbuttoningButtoning: "",
    wearingShoes: "",
    grooming: "",

    // Motor Skills
    grossMotor: "",
    fineMotor: "",

    // Sensory
    sensory: "",

    // Socialization
    languageCommunication: "",
    socialBehavior: "",
    mobilityNeighborhood: "",

    // Cognitive
    attention: "",
    identificationFamiliar: "",
    useFamiliarObjects: "",
    followingInstructions: "",
    awarenessHazards: "",
    conceptColor: "",
    conceptSize: "",
    conceptSex: "",
    conceptShape: "",
    conceptNumber: "",
    conceptTime: "",
    conceptMoney: "",

    // Academic
    reading: "",
    writing: "",
    arithmetic: "",

    // Prevocational
    prevocationalAbility: "",
    itemInterest: "",
    itemDislike: "",

    // Behavior
    behaviorProblems: "",

    // Other
    other: "",

    // Recommendations
    recommendations: "",

    // Signature
    signatureSE: "",
  };

  const tabsConfig = [
    // { label: "Basic Info", icon: <Person />, color: "#FF6B6B" },
    { label: "Daily Living", icon: <Restaurant />, color: "#4ECDC4" },
    { label: "Motor & Sensory", icon: <DirectionsRun />, color: "#45B7D1" },
    { label: "Social & Cognitive", icon: <Psychology />, color: "#96CEB4" },
    { label: "Academic & Skills", icon: <School />, color: "#FECA57" },
    { label: "Final Assessment", icon: <CheckCircle />, color: "#FF9FF3" },
  ];

  const validateField = (name, value) => {
    if (!value || value.trim() === "") {
      return `${name} is required`;
    }
    return "";
  };

  const validateCurrentTab = () => {
    const newErrors = {};
    let fieldsToValidate = [];

    switch (activeTab) {
      //   case 0:
      //     fieldsToValidate = [
      //       { key: "studentId", label: "Student ID" },
      //       { key: "date", label: "Date" },
      //       { key: "age", label: "Age" },
      //       { key: "name", label: "Name" },
      //     ];
      //     break;
      case 0:
        fieldsToValidate = [
          { key: "eating", label: "Eating" },
          { key: "drinking", label: "Drinking" },
          { key: "toiletHabits", label: "Toilet Habits" },
          { key: "brushing", label: "Brushing" },
          { key: "bathing", label: "Bathing" },
          { key: "removingClothes", label: "Removing Clothes" },
          { key: "unbuttoningButtoning", label: "Unbuttoning/Buttoning" },
          { key: "wearingShoes", label: "Wearing Shoes" },
          { key: "grooming", label: "Grooming" },
        ];
        break;
      case 1:
        fieldsToValidate = [
          { key: "grossMotor", label: "Gross Motor" },
          { key: "fineMotor", label: "Fine Motor" },
          { key: "sensory", label: "Sensory" },
        ];
        break;
      case 2:
        fieldsToValidate = [
          { key: "languageCommunication", label: "Language/Communication" },
          { key: "socialBehavior", label: "Social Behavior" },
          { key: "mobilityNeighborhood", label: "Mobility in Neighborhood" },
          { key: "attention", label: "Attention" },
          {
            key: "identificationFamiliar",
            label: "Identification of Familiar Objects",
          },
          { key: "useFamiliarObjects", label: "Use of Familiar Objects" },
          { key: "followingInstructions", label: "Following Instructions" },
          { key: "awarenessHazards", label: "Awareness of Hazards" },
          { key: "conceptColor", label: "Color Concept" },
          { key: "conceptSize", label: "Size Concept" },
          { key: "conceptSex", label: "Sex Concept" },
          { key: "conceptShape", label: "Shape Concept" },
          { key: "conceptNumber", label: "Number Concept" },
          { key: "conceptTime", label: "Time Concept" },
          { key: "conceptMoney", label: "Money Concept" },
        ];
        break;
      case 3:
        fieldsToValidate = [
          { key: "reading", label: "Reading" },
          { key: "writing", label: "Writing" },
          { key: "arithmetic", label: "Arithmetic" },
          { key: "prevocationalAbility", label: "Prevocational Ability" },
          { key: "itemInterest", label: "Item of Interest" },
          { key: "itemDislike", label: "Item of Dislike" },
          { key: "behaviorProblems", label: "Behavior Problems" },
        ];
        break;
      case 4:
        fieldsToValidate = [
          { key: "other", label: "Other" },
          { key: "recommendations", label: "Recommendations" },
          { key: "signatureSE", label: "Signature" },
        ];
        break;
    }

    fieldsToValidate.forEach(({ key, label }) => {
      const error = validateField(label, formData[key]);
      if (error) {
        newErrors[key] = error;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleNext = () => {
    if (validateCurrentTab()) {
      if (activeTab < tabsConfig.length - 1) {
        setActiveTab(activeTab + 1);
      }
    }
  };

  const handleBack = () => {
    if (activeTab > 0) {
      setActiveTab(activeTab - 1);
    }
  };

  // Add this new function to validate all tabs
  const validateAllTabs = () => {
    const allErrors = {};

    // Define all fields by tab
    const tabFields = [
      // Tab 0 - Daily Living
      [
        { key: "eating", label: "Eating" },
        { key: "drinking", label: "Drinking" },
        { key: "toiletHabits", label: "Toilet Habits" },
        { key: "brushing", label: "Brushing" },
        { key: "bathing", label: "Bathing" },
        { key: "removingClothes", label: "Removing Clothes" },
        { key: "unbuttoningButtoning", label: "Unbuttoning/Buttoning" },
        { key: "wearingShoes", label: "Wearing Shoes" },
        { key: "grooming", label: "Grooming" },
      ],
      // Tab 1 - Motor & Sensory
      [
        { key: "grossMotor", label: "Gross Motor" },
        { key: "fineMotor", label: "Fine Motor" },
        { key: "sensory", label: "Sensory" },
      ],
      // Tab 2 - Social & Cognitive
      [
        { key: "languageCommunication", label: "Language/Communication" },
        { key: "socialBehavior", label: "Social Behavior" },
        { key: "mobilityNeighborhood", label: "Mobility in Neighborhood" },
        { key: "attention", label: "Attention" },
        { key: "identificationFamiliar", label: "Identification of Familiar Objects" },
        { key: "useFamiliarObjects", label: "Use of Familiar Objects" },
        { key: "followingInstructions", label: "Following Instructions" },
        { key: "awarenessHazards", label: "Awareness of Hazards" },
        { key: "conceptColor", label: "Color Concept" },
        { key: "conceptSize", label: "Size Concept" },
        { key: "conceptSex", label: "Sex Concept" },
        { key: "conceptShape", label: "Shape Concept" },
        { key: "conceptNumber", label: "Number Concept" },
        { key: "conceptTime", label: "Time Concept" },
        { key: "conceptMoney", label: "Money Concept" },
      ],
      // Tab 3 - Academic & Skills
      [
        { key: "reading", label: "Reading" },
        { key: "writing", label: "Writing" },
        { key: "arithmetic", label: "Arithmetic" },
        { key: "prevocationalAbility", label: "Prevocational Ability" },
        { key: "itemInterest", label: "Item of Interest" },
        { key: "itemDislike", label: "Item of Dislike" },
        { key: "behaviorProblems", label: "Behavior Problems" },
      ],
      // Tab 4 - Final Assessment
      [
        { key: "other", label: "Other" },
        { key: "recommendations", label: "Recommendations" },
        { key: "signatureSE", label: "Signature" },
      ],
    ];

    // Validate all fields across all tabs
    tabFields.forEach((tabFieldsList, tabIndex) => {
      tabFieldsList.forEach(({ key, label }) => {
        const error = validateField(label, formData[key]);
        if (error) {
          allErrors[key] = error;
        }
      });
    });

    return allErrors;
  };

  // Modified handleSubmit function
  const handleSubmit = () => {
    // Validate ALL tabs, not just current one
    const allErrors = validateAllTabs();

    if (Object.keys(allErrors).length === 0) {
      // All validation passed
      const { id, ...dataToSubmit } = formData;

      let config = {
        method: "post",
        maxBodyLength: Infinity,
        url: `/api/special-educational-assessment/submit`,
        headers: {
          "Content-Type": "application/json",
        },
        data: JSON.stringify(dataToSubmit),
      };

      axiosInstance
        .request(config)
        .then((response) => {
          console.log(JSON.stringify(response.data));
          setSubmitStatus("success");
          setTimeout(() => {
            setSubmitStatus(null);
          }, 3000);
          setIsUpdating(false);
          setHasExistingAssessment(true);
          setFormData(intialState);
          setActiveTab(0);
        })
        .catch((error) => {
          console.log(error);
          setSubmitStatus("error");
        });
    } else {
      // Validation failed
      setErrors(allErrors);
      setSubmitStatus("error");

      // Find the first tab with errors and navigate to it
      const tabFields = [
        ["eating", "drinking", "toiletHabits", "brushing", "bathing", "removingClothes", "unbuttoningButtoning", "wearingShoes", "grooming"],
        ["grossMotor", "fineMotor", "sensory"],
        ["languageCommunication", "socialBehavior", "mobilityNeighborhood", "attention", "identificationFamiliar", "useFamiliarObjects", "followingInstructions", "awarenessHazards", "conceptColor", "conceptSize", "conceptSex", "conceptShape", "conceptNumber", "conceptTime", "conceptMoney"],
        ["reading", "writing", "arithmetic", "prevocationalAbility", "itemInterest", "itemDislike", "behaviorProblems"],
        ["other", "recommendations", "signatureSE"],
      ];

      // Find first tab with errors
      for (let i = 0; i < tabFields.length; i++) {
        const hasError = tabFields[i].some(field => allErrors[field]);
        if (hasError) {
          setActiveTab(i);
          break;
        }
      }

      setTimeout(() => setSubmitStatus(null), 3000);
    }
  };

  // const handleSubmit = () => {
  //   if (validateCurrentTab()) {
  //     //remove id  field before submitting
  //     const { id, ...dataToSubmit } = formData;

  //     let config = {
  //       method: "post",
  //       maxBodyLength: Infinity,
  //       url: `/api/special-educational-assessment/submit`,
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       data: JSON.stringify(dataToSubmit),
  //     };

  //     axiosInstance
  //       .request(config)
  //       .then((response) => {
  //         console.log(JSON.stringify(response.data));
  //         setSubmitStatus("success");
  //         setTimeout(() => {
  //           setSubmitStatus(null);
  //         }, 3000);
  //         setIsUpdating(false);
  //         setHasExistingAssessment(true);
  //         setFormData(intialState);
  //         setActiveTab(0);
  //       })
  //       .catch((error) => {
  //         console.log(error);
  //       });

  //     // console.log("Form Data:", JSON.stringify(formData, null, 2));
  //   } else {
  //     setSubmitStatus("error");
  //     setTimeout(() => setSubmitStatus(null), 3000);
  //   }
  // };

  const renderBasicInfo = () => (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12, md: 6 }}>
        <TextField
          fullWidth
          label="Student ID"
          value={formData.studentId}
          onChange={(e) => handleInputChange("studentId", e.target.value)}
          error={!!errors.studentId}
          helperText={errors.studentId}
          variant="outlined"
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <TextField
          fullWidth
          label="Date"
          type="date"
          value={formData.date}
          onChange={(e) => handleInputChange("date", e.target.value)}
          error={!!errors.date}
          helperText={errors.date}
          variant="outlined"
          InputLabelProps={{ shrink: true }}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <TextField
          fullWidth
          label="Age"
          type="number"
          value={formData.age}
          onChange={(e) => handleInputChange("age", e.target.value)}
          error={!!errors.age}
          helperText={errors.age}
          variant="outlined"
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <TextField
          fullWidth
          label="Name"
          value={formData.name}
          onChange={(e) => handleInputChange("name", e.target.value)}
          error={!!errors.name}
          helperText={errors.name}
          variant="outlined"
        />
      </Grid>
    </Grid>
  );

  const renderDailyLiving = () => (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12 }}>
        <Typography variant="h6" sx={{ color: "#4ECDC4", mb: 2 }}>
          <Restaurant sx={{ mr: 1, verticalAlign: "middle" }} />
          Food Habbits
        </Typography>
      </Grid>
      {[
        { key: "eating", label: "Eating" },
        { key: "drinking", label: "Drinking" },
        {
          key: "toiletHabits",
          label: "Toilet Habits (Include menstrual hygiene where applicable)",
        },
        { key: "brushing", label: "Brushing" },
        { key: "bathing", label: "Bathing" },
        { key: "removingClothes", label: "Removing and Wearing Clothes" },
        { key: "unbuttoningButtoning", label: "Unbuttoning and Buttoning" },
        { key: "wearingShoes", label: "Wearing Shoes/Slippers" },
        {
          key: "grooming",
          label: "Grooming (Include shaving skills where applicable)",
        },
      ].map(({ key, label }) => (
        <>
          {key == "removingClothes" && (
            <Grid size={{ xs: 12 }}>
              <Typography variant="h6" sx={{ color: "#4ECDC4", mb: 2 }}>
                <BabyChangingStation sx={{ mr: 1, verticalAlign: "middle" }} />
                Dressing
              </Typography>
            </Grid>
          )}
          <Grid size={{ xs: 12 }} key={key}>
            <TextField
              fullWidth
              label={label}
              multiline
              rows={2}
              value={formData[key]}
              onChange={(e) => handleInputChange(key, e.target.value)}
              error={!!errors[key]}
              helperText={errors[key]}
              variant="outlined"
            />
          </Grid>
        </>
      ))}
    </Grid>
  );

  const renderMotorSensory = () => (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12 }}>
        <Typography variant="h6" sx={{ color: "#45B7D1", mb: 2 }}>
          <DirectionsRun sx={{ mr: 1, verticalAlign: "middle" }} />
          Motor Skills
        </Typography>
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <TextField
          fullWidth
          label="Gross Motor"
          multiline
          rows={3}
          value={formData.grossMotor}
          onChange={(e) => handleInputChange("grossMotor", e.target.value)}
          error={!!errors.grossMotor}
          helperText={errors.grossMotor}
          variant="outlined"
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <TextField
          fullWidth
          label="Fine Motor"
          multiline
          rows={3}
          value={formData.fineMotor}
          onChange={(e) => handleInputChange("fineMotor", e.target.value)}
          error={!!errors.fineMotor}
          helperText={errors.fineMotor}
          variant="outlined"
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <Divider sx={{ my: 2 }} />
        <Typography variant="h6" sx={{ color: "#45B7D1", mb: 2 }}>
          <Visibility sx={{ mr: 1, verticalAlign: "middle" }} />
          Sensory
        </Typography>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          fullWidth
          label="Sensory Abilities"
          multiline
          rows={3}
          value={formData.sensory}
          onChange={(e) => handleInputChange("sensory", e.target.value)}
          error={!!errors.sensory}
          helperText={errors.sensory}
          variant="outlined"
        />
      </Grid>
    </Grid>
  );

  const renderSocialCognitive = () => (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12 }}>
        <Typography variant="h6" sx={{ color: "#96CEB4", mb: 2 }}>
          <People sx={{ mr: 1, verticalAlign: "middle" }} />
          Socialization
        </Typography>
      </Grid>
      {[
        { key: "languageCommunication", label: "Language/Communication" },
        { key: "socialBehavior", label: "Social Behavior" },
        { key: "mobilityNeighborhood", label: "Mobility in the Neighborhood" },
      ].map(({ key, label }) => (
        <Grid size={{ xs: 12 }} key={key}>
          <TextField
            fullWidth
            label={label}
            multiline
            rows={2}
            value={formData[key]}
            onChange={(e) => handleInputChange(key, e.target.value)}
            error={!!errors[key]}
            helperText={errors[key]}
            variant="outlined"
          />
        </Grid>
      ))}

      <Grid size={{ xs: 12 }}>
        <Divider sx={{ my: 2 }} />
        <Typography variant="h6" sx={{ color: "#96CEB4", mb: 2 }}>
          <Psychology sx={{ mr: 1, verticalAlign: "middle" }} />
          Cognitive
        </Typography>
      </Grid>

      {[
        { key: "attention", label: "Attention" },
        {
          key: "identificationFamiliar",
          label: "Identification of Familiar Objects",
        },
        { key: "useFamiliarObjects", label: "Use of Familiar Objects" },
        {
          key: "followingInstructions",
          label: "Following Simple Instructions",
        },
        { key: "awarenessHazards", label: "Awareness of Danger and Hazards" },
      ].map(({ key, label }) => (
        <Grid size={{ xs: 12, md: 6 }} key={key}>
          <TextField
            fullWidth
            label={label}
            multiline
            rows={2}
            value={formData[key]}
            onChange={(e) => handleInputChange(key, e.target.value)}
            error={!!errors[key]}
            helperText={errors[key]}
            variant="outlined"
          />
        </Grid>
      ))}

      <Grid size={{ xs: 12 }}>
        <Typography variant="subtitle1" sx={{ color: "#666", mb: 2 }}>
          Concept Formation (Indicate ability to match, identify, name whenever
          applicable):
        </Typography>
      </Grid>

      {[
        { key: "conceptColor", label: "Color" },
        { key: "conceptSize", label: "Size" },
        { key: "conceptSex", label: "Sex" },
        { key: "conceptShape", label: "Shape" },
        { key: "conceptNumber", label: "Number" },
        { key: "conceptTime", label: "Time" },
        { key: "conceptMoney", label: "Money" },
      ].map(({ key, label }) => (
        <Grid size={{ xs: 12, md: 6 }} lg={4} key={key}>
          <TextField
            fullWidth
            label={label}
            value={formData[key]}
            onChange={(e) => handleInputChange(key, e.target.value)}
            error={!!errors[key]}
            helperText={errors[key]}
            variant="outlined"
          />
        </Grid>
      ))}
    </Grid>
  );

  const renderAcademicSkills = () => (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12 }}>
        <Typography variant="h6" sx={{ color: "#FECA57", mb: 2 }}>
          <School sx={{ mr: 1, verticalAlign: "middle" }} />
          Academic
        </Typography>
      </Grid>

      {[
        { key: "reading", label: "Reading" },
        { key: "writing", label: "Writing" },
        { key: "arithmetic", label: "Arithmetic" },
      ].map(({ key, label }) => (
        <Grid size={{ xs: 12, md: 4 }} key={key}>
          <TextField
            fullWidth
            label={label}
            multiline
            rows={3}
            value={formData[key]}
            onChange={(e) => handleInputChange(key, e.target.value)}
            error={!!errors[key]}
            helperText={errors[key]}
            variant="outlined"
          />
        </Grid>
      ))}

      <Grid size={{ xs: 12 }}>
        <Divider sx={{ my: 2 }} />
        <Typography variant="h6" sx={{ color: "#FECA57", mb: 2 }}>
          Prevocational/Domestic
        </Typography>
      </Grid>

      <Grid size={{ xs: 12 }}>
        <TextField
          fullWidth
          label="Prevocational Ability and Interest (Specify ability and interest)"
          multiline
          rows={3}
          value={formData.prevocationalAbility}
          onChange={(e) =>
            handleInputChange("prevocationalAbility", e.target.value)
          }
          error={!!errors.prevocationalAbility}
          helperText={errors.prevocationalAbility}
          variant="outlined"
        />
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        <TextField
          fullWidth
          label="Item of Interest"
          multiline
          rows={2}
          value={formData.itemInterest}
          onChange={(e) => handleInputChange("itemInterest", e.target.value)}
          error={!!errors.itemInterest}
          helperText={errors.itemInterest}
          variant="outlined"
        />
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        <TextField
          fullWidth
          label="Item of Dislike"
          multiline
          rows={2}
          value={formData.itemDislike}
          onChange={(e) => handleInputChange("itemDislike", e.target.value)}
          error={!!errors.itemDislike}
          helperText={errors.itemDislike}
          variant="outlined"
        />
      </Grid>

      <Grid size={{ xs: 12 }}>
        <Divider sx={{ my: 2 }} />
        <Typography variant="h6" sx={{ color: "#FECA57", mb: 2 }}>
          Behavior Assessment
        </Typography>
      </Grid>

      <Grid size={{ xs: 12 }}>
        <TextField
          fullWidth
          label="Any Peculiar Behavior/Behavior Problems Observed"
          multiline
          rows={3}
          value={formData.behaviorProblems}
          onChange={(e) =>
            handleInputChange("behaviorProblems", e.target.value)
          }
          error={!!errors.behaviorProblems}
          helperText={errors.behaviorProblems}
          variant="outlined"
        />
      </Grid>
    </Grid>
  );

  const renderFinalAssessment = () => (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12 }}>
        <TextField
          fullWidth
          label="Any Other"
          multiline
          rows={4}
          value={formData.other}
          onChange={(e) => handleInputChange("other", e.target.value)}
          error={!!errors.other}
          helperText={errors.other}
          variant="outlined"
        />
      </Grid>

      <Grid size={{ xs: 12 }}>
        <TextField
          fullWidth
          label="Recommendations"
          multiline
          rows={4}
          value={formData.recommendations}
          onChange={(e) => handleInputChange("recommendations", e.target.value)}
          error={!!errors.recommendations}
          helperText={errors.recommendations}
          variant="outlined"
        />
      </Grid>

      <Grid size={{ xs: 12 }}>
        <TextField
          fullWidth
          label="Signature of the Special Educationist"
          value={formData.signatureSE}
          onChange={(e) => handleInputChange("signatureSE", e.target.value)}
          error={!!errors.signatureSE}
          helperText={errors.signatureSE}
          variant="outlined"
        />
      </Grid>
    </Grid>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      //   case 0:
      //     return renderBasicInfo();
      case 0:
        return renderDailyLiving();
      case 1:
        return renderMotorSensory();
      case 2:
        return renderSocialCognitive();
      case 3:
        return renderAcademicSkills();
      case 4:
        return renderFinalAssessment();
      default:
        return null;
    }
  };

  const handleUpdate = () => {
    fetchifexisting();
    setActiveTab(0);
    setSubmitStatus(null);
    setIsUpdating(true);
  };

  // const handleViewReport = () => {
  //   let config = {
  //     method: "get",
  //     maxBodyLength: Infinity,
  //     responseType: "blob",
  //     url: `/api/special-educational-assessment/report/${selectedUser.registrationNo}`,
  //     headers: {
  //       "Content-Type": "application/json",
  //     },
  //   };

  //   axiosInstance
  //     .request(config)
  //     .then((response) => {
  //       console.log(JSON.stringify(response.data));
  //       const pdfBlob = new Blob([response.data], { type: "application/pdf" });
  //       const pdfUrl = URL.createObjectURL(pdfBlob);
  //       setPdfUrl(pdfUrl);
  //       setShowPdfDialog(true);
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //     });
  // };
  const handleViewReport = () => {

    const childMongoId = selectedUser?.id || selectedUser?._id;

    if (!childMongoId) {
      console.error('Child MongoDB ID not found');
      alert('Unable to generate report. Child ID not found.');
      return;
    }

    console.log('Generating report for MongoDB ID:', childMongoId);

    let config = {
      method: 'get',
      maxBodyLength: Infinity,
      responseType: 'blob',
      url: `/api/special-educational-assessment/report/${childMongoId}`,
      headers: { 'Content-Type': 'application/json' },
    };

    axiosInstance
      .request(config)
      .then((response) => {
        console.log(JSON.stringify(response.data));
        const pdfBlob = new Blob([response.data], { type: "application/pdf" });
        const pdfUrl = URL.createObjectURL(pdfBlob);
        setPdfUrl(pdfUrl);
        setShowPdfDialog(true);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <Box
      sx={{
        minHeight: "80vh",
        borderRadius: "10px",
      }}
    >
      {submitStatus && (
        <Alert
          severity={submitStatus}
          sx={{ mb: 3 }}
          onClose={() => setSubmitStatus(null)}
        >
          {submitStatus === "success"
            ? "Form submitted successfully! Check console for JSON data."
            : "Please fill in all required fields before submitting."}
        </Alert>
      )}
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
              Special Educational Assessment
            </Typography>
            <Typography
              variant="h6"
              sx={{
                opacity: 0.9,
                position: "relative",
                zIndex: 1,
              }}
            >
              Comprehensive assessment for special educational needs
            </Typography>
          </Box>

          {/* Buttons container */}
          <Box sx={{ p: 4 }}>
            {selectedUser && (
              <>
                {hasExistingAssessment && !isUpdating && (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      gap: 2,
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
                )}
                {(isUpdating || !hasExistingAssessment) && (
                  <Card sx={{ borderRadius: 3, overflow: "hidden" }}>
                    <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                      <Tabs
                        value={activeTab}
                        onChange={(e, newValue) => setActiveTab(newValue)}
                        variant={isMobile ? "scrollable" : "fullWidth"}
                        scrollButtons="auto"
                        sx={{
                          "& .MuiTab-root": {
                            minHeight: 72,
                            fontSize: isMobile ? "0.75rem" : "0.875rem",
                          },
                        }}
                      >
                        {tabsConfig.map((tab, index) => (
                          <Tab
                            key={index}
                            icon={tab.icon}
                            label={tab.label}
                            sx={{
                              color: tab.color,
                              "&.Mui-selected": {
                                color: tab.color,
                                fontWeight: "bold",
                              },
                            }}
                          />
                        ))}
                      </Tabs>
                    </Box>

                    <CardContent sx={{ p: 4 }}>
                      <Box sx={{ mb: 3 }}>
                        <Stepper
                          activeStep={activeTab}
                          alternativeLabel={!isMobile}
                        >
                          {tabsConfig.map((tab, index) => (
                            <Step key={index}>
                              {/* <StepLabel>{!isMobile && tab.label}</StepLabel> */}
                              <StepLabel>{!isMobile}</StepLabel>
                            </Step>
                          ))}
                        </Stepper>
                      </Box>

                      <Box sx={{ minHeight: "400px", mb: 4 }}>
                        {renderTabContent()}
                      </Box>

                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          pt: 2,
                        }}
                      >
                        {!(activeTab === 0) && (
                          <Button
                            variant="outlined"
                            onClick={handleBack}
                            disabled={activeTab === 0}
                            sx={{ minWidth: 100 }}
                          >
                            Back
                          </Button>
                        )}

                        <Box sx={{ display: "flex", gap: 2 }}>
                          {activeTab === tabsConfig.length - 1 ? (
                            <>
                              {isUpdating && (
                                <Button
                                  variant="contained"
                                  onClick={() => setIsUpdating(false)}
                                  sx={{
                                    background:
                                      "linear-gradient(45deg,rgb(238, 157, 175) 30%,rgb(243, 168, 128) 90%)",
                                    minWidth: 120,
                                  }}
                                >
                                  Cancel
                                </Button>
                              )}
                              <Button
                                variant="contained"
                                onClick={handleSubmit}
                                sx={{
                                  background:
                                    "linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)",
                                  minWidth: 120,
                                }}
                              >
                                {isUpdating ? "Update" : "Submit"}
                              </Button>
                            </>
                          ) : (
                            <Button
                              variant="contained"
                              onClick={handleNext}
                              sx={{
                                background: tabsConfig[activeTab].color,
                                color: "white",
                                minWidth: 100,
                                "&:hover": {
                                  background: tabsConfig[activeTab].color,
                                  opacity: 0.8,
                                },
                              }}
                            >
                              Next
                            </Button>
                          )}
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                )}
              </>
            )}
          </Box>
        </Box>
      </Box>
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

export default SpecialEducationForm;
