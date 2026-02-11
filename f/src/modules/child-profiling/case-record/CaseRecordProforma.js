// src/CaseRecordProforma.jsx
import React, { useEffect, useState } from 'react';
import {
    Box,
    Stepper,
    Step,
    StepLabel,
    Button,
    Typography,
    Container,
    Paper,
    LinearProgress,
    CircularProgress,
    AppBar,
    Avatar,
    Card,
    alpha,
    Snackbar,
    Alert,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    IconButton,
    Chip,
    Stack,
    Tooltip,
    Grid,
    CardContent,
    Slide,
} from '@mui/material';
import {
    NavigateNext,
    NavigateBefore,
    Save,
    CheckCircle,
    Assessment as AssessmentIcon,
    Visibility,
    Download,
    Close,
    Edit,
    Person,
    History,
    Assessment,
    MedicalServices,
    Psychology,
    ManageAccounts,
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import { useMediaQuery, useTheme } from '@mui/material';
import { useUser } from '../../../contexts/UserContext';
import HistoryRoundedIcon from "@mui/icons-material/HistoryRounded";
import { useAuth } from '../../../contexts/AuthContext';

// Import Sections
import IdentificationSection from './sections/IdentificationSection';
import DemographicsSection from './sections/DemographicsSection';
import AssessmentSection from './sections/AssessmentSection';
// Import the three new history components
import CaseHistorySection from './sections/CaseHistorySection';
import MedicalDevelopmentalSection from './sections/MedicalDevelopmentalSection';
import SocialEnvironmentSection from './sections/SocialEnvironmentSection';

// Import Services & Validation
import {
    checkIfCaseRecordExists,
    fetchAllSections,
    submitAllSections,
    submitSingleSection, // Add this import
    submitFormData // Optional: if you want to use the simplified version
} from './services/caseRecordService';
import {
    validateSection,
    validateAllSections,
    getFormCompletionStatus,
    checkSectionCompletion
} from './validation/caseRecordValidation';
import axiosInstance from '../../../services/axiosInterceptor';
import generateCaseRecordPDF from './generateCaseRecordPDF';

// ==================== STYLED COMPONENTS ====================
const StyledAppBar = styled(AppBar)(({ theme }) => ({
    background: 'linear-gradient(135deg, #f37a3f, #c14f8a)',
    boxShadow: '0 8px 24px rgba(212, 100, 154, 0.25)',
    backdropFilter: 'blur(6px)',
    borderRadius: '0 0 20px 20px',
}));

const StyledCard = styled(Card)(({ theme }) => ({
    borderRadius: '16px',
    boxShadow: '0 4px 20px 0 rgba(0, 0, 0, 0.1)',
    border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
    transition: 'all 0.3s ease-in-out',
    '&:hover': {
        transform: 'translateY(-2px)',
        boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.15)',
    }
}));

const StyledPaper = styled(Paper)(({ theme }) => ({
    padding: theme.spacing(4),
    marginTop: theme.spacing(2),
    marginBottom: theme.spacing(2),
    borderRadius: 16,
    boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
    background: 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)',
}));

const GradientButton = styled(Button)({
    background: "linear-gradient(135deg, #f06d24, #d43a82)",
    color: "#fff",
    fontWeight: "bold",
    textTransform: "none",
    padding: "10px 20px",
    fontSize: "14px",
    borderRadius: 25,
    marginTop: "5px",
    "&:hover": {
        background: "linear-gradient(135deg, #e55b1d, #c13576)",
    },
    "&:disabled": {
        background: "#ccc",
        color: "#999",
    },
});

const GradientHoverButton = styled(Button)(({ theme }) => ({
    textTransform: "none",
    fontWeight: "bold",
    borderRadius: 25,
    padding: "8px 24px",
    fontSize: "14px",
    border: "2px solid",
    borderColor: "#e25553",
    color: "#e25553",
    backgroundColor: "#fff",
    boxShadow: "0px 3px 10px rgba(0, 0, 0, 0.05)",
    transition: "all 0.3s ease",
    position: "relative",
    overflow: "hidden",
    zIndex: 0,

    "&::before": {
        content: '""',
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "linear-gradient(135deg, #f06d24, #d43a82)",
        opacity: 0,
        transition: "opacity 0.3s ease",
        zIndex: -1,
    },

    "&:hover": {
        color: "#fff",
        borderColor: "transparent",
        "&::before": {
            opacity: 1,
        },
    },

    "&:disabled": {
        borderColor: "#ccc",
        color: "#999",
        backgroundColor: "#f5f5f5",
        boxShadow: "none",
    },
}));

const ModernStepper = styled(Stepper)(({ theme }) => ({
    marginBottom: theme.spacing(2),
    background: 'transparent',
    overflowX: 'auto',
    overflowY: 'hidden',

    display: 'flex',
    justifyContent: 'space-between',

    '& .MuiStep-root': {
        flex: 1,
    },

    '& .MuiStepLabel-root': {
        alignItems: 'center',
    },

    '& .MuiStepLabel-labelContainer': {
        width: '100%',
        textAlign: 'center',
    },

    '&::-webkit-scrollbar': {
        height: '6px',
    },
    '&::-webkit-scrollbar-track': {
        background: 'rgba(0, 0, 0, 0.05)',
        borderRadius: '10px',
    },
    '&::-webkit-scrollbar-thumb': {
        background: 'linear-gradient(135deg, #f37a3f, #c14f8a)',
        borderRadius: '10px',
        '&:hover': {
            background: 'linear-gradient(135deg, #e5692d, #b13d7a)',
        },
    },
    '& .MuiStepConnector-root': {
        top: '24px',
        left: 'calc(-50% + 26px)',
        right: 'calc(50% + 26px)',
        [theme.breakpoints.down('md')]: {
            top: '21px',
            left: 'calc(-50% + 24px)',
            right: 'calc(50% + 24px)',
        },
        [theme.breakpoints.down('sm')]: {
            top: '18px',
            left: 'calc(-50% + 21px)',
            right: 'calc(50% + 21px)',
        },
        '& .MuiStepConnector-line': {
            height: 3,
            border: 0,
            backgroundColor: alpha(theme.palette.primary.main, 0.2),
            borderRadius: 4,
        },
    },
    '& .MuiStepConnector-active .MuiStepConnector-line': {
        background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
    },
    '& .MuiStepConnector-completed .MuiStepConnector-line': {
        background: `linear-gradient(90deg, ${theme.palette.success.main}, ${theme.palette.primary.main})`,
    },
}));

// ==================== UPDATED STEPS CONFIGURATION ====================
const steps = [
    {
        label: 'Identification',
        description: 'Basic information about the case',
        icon: Person,
        gradient: 'linear-gradient(135deg, #FF6B9D 0%, #E74C3C 100%)',
        sectionName: 'identification'
    },
    {
        label: 'Demographics',
        description: 'Family and residential details',
        icon: Person,
        gradient: 'linear-gradient(135deg, #3498DB 0%, #2980B9 100%)',
        sectionName: 'demographics'
    },
    {
        label: 'Case History',
        description: 'Current visit and immediate concerns',
        icon: History,
        gradient: 'linear-gradient(135deg, #FDB99B 0%, #FFA07A 100%)',
        sectionName: 'caseHistory'
    },
    {
        label: 'Medical History',
        description: 'Complete medical and developmental timeline',
        icon: MedicalServices,
        gradient: 'linear-gradient(135deg, #42E695 0%, #3BB2B8 100%)',
        sectionName: 'medicalDevelopmental'
    },
    {
        label: 'Social History',
        description: 'Family background and social environment',
        icon: Person,
        gradient: 'linear-gradient(135deg, #6B73FF 0%, #9B59B6 100%)',
        sectionName: 'socialEnvironmental'
    },
    {
        label: 'Assessment',
        description: 'Evaluation of developmental domains',
        icon: Assessment,
        gradient: 'linear-gradient(135deg, #2ECC71 0%, #27AE60 100%)',
        sectionName: 'assessment'
    },
];

// ==================== MAIN COMPONENT ====================

const CaseRecordProforma = () => {

    // Add this state with your other states
    const [sectionLoading, setSectionLoading] = useState(false);

    const [existingRecordMetadata, setExistingRecordMetadata] = useState(null);
    const [submissionSuccess, setSubmissionSuccess] = useState(false);

    const [sectionSaving, setSectionSaving] = useState(false);

    const { user, profileData } = useAuth();
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const { selectedUser } = useUser();

    const selectedChildName = selectedUser?.fullname || "Unknown";
    const selectedChildRegistrationNumber = selectedUser?.registrationNo || "Unknown";
    const childId = selectedUser?.id;

    const [activeStep, setActiveStep] = useState(0);
    const [existingRecordId, setExistingRecordId] = useState(null);
    const [isUpdateMode, setIsUpdateMode] = useState(false);
    const [hasExistingRecord, setHasExistingRecord] = useState(false);
    const [openReportModal, setOpenReportModal] = useState(false);
    const [reportHTML, setReportHTML] = useState('');
    const [loading, setLoading] = useState(false);
    const [initialLoading, setInitialLoading] = useState(true);

    const [formCompletion, setFormCompletion] = useState({
        totalSections: 6,
        completedSections: 0,
        completionPercentage: 0,
        totalErrors: 0,
        isFullyComplete: false
    });

    const [notification, setNotification] = useState({
        open: false,
        message: '',
        severity: 'success'
    });

    // Updated form data structure with all 6 sections
    const [formData, setFormData] = useState({

        childId: childId || '',
        registrationNo: selectedChildRegistrationNumber || '',
        fullname: selectedChildName || '',

        // SECTION 1: Identification (1)
        identification: {
            assessmentdate: new Date().toISOString().slice(0, 10),
            informant: '',
            education: '',
            refBy: '',
            occupation: '',
            languagespoken: '',
            otherlanguagespoken: '',
        },

        // SECTION 2: Demographics (2)
        demographics: {
            fathername: '',
            mothername: '',
            localaddress: '',
            permannentaddress: '',
            fathereducation: '',
            mothereducation: '',
            fatheroccupation: '',
            motheroccupation: '',
            familyincome: '',
        },

        // SECTION 3: Case History (3)
        caseHistory: {
            purposeOfVisit: [],
            purposeOfVisitOther: '',
            previousConsultationsTaken: '',
            consultationNature: '',
            consultationName: '',
            consultationNameOther: '',
            treatmentUndergone: '',
            treatmentType: [],
            therapyType: [],
            therapyTypeOther: '',
            presentingComplaintsTable: [],
            historyOfPresentCondition: '',
        },

        // Section 4: Medical & Developmental History
        medicalDevelopmental: {

            // Pre-Conceptional
            chromosomalAberrations: '',
            chromosomalAberrationsDesc: '',
            geneticAberrations: '',
            geneticAberrationsDesc: '',
            consanguinity: '',
            consanguinityDesc: '',
            rhIncompatibility: '',
            rhIncompatibilityDesc: '',

            // Prenatal
            pregnancyType: '',
            pregnancyPlannedDetails: '',
            ageAtConception: '',
            attemptedAbortion: '',
            threatenedAbortion: '',
            antenatalCheckups: '',
            nutritionDuringPregnancy: '',
            hypertension: '',
            diabetes: '',
            psychologicalTrauma: '',
            prenatalJaundice: '',
            fetalMovements: '',
            fetalMovementsRemarks: '',
            prenatalAccidents: '',
            amnioticFluid: '',
            prenatalInfections: '',
            prenatalInfectionTypes: [],
            irradiationExposure: '',
            bleedingLatePregnancy: '',
            nicotineExposure: '',
            alcoholExposure: '',
            harmfulMedication: '',

            // Natal/Neonatal
            deliveryPlace: '',
            deliveryPlaceOthers: '',
            term: '',
            deliveryConductedBy: '',
            labourDuration: '',
            labourInduction: '',
            deliveryTypeDetailed: '',
            abnormalPresentation: '',
            prolapsedCord: '',
            cordAroundNeck: '',
            birthCry: '',
            birthWeightCategory: '',
            birthWeightSpecify: '',
            babyColor: '',
            babyColorSpecify: '',
            respiratoryDistress: '',
            multiplePregnancies: '',
            multiplePregnanciesSpecify: '',
            neonatalInfections: '',
            neonatalFeedingProblems: '',
            neonatalConvulsions: '',
            neonatalJaundice: '',
            neonatalSignificantInjury: '',
            breastFeeding: '',
            breastFeedingRemarks: '',
            separationFromMother: '',
            apgarScore: '',

            // Postnatal
            postnatalInfections: '',
            postnatalInfectionsRemarks: '',
            postnatalJaundice: '',
            postnatalJaundiceRemarks: '',
            thyroidDysfunction: '',
            thyroidDysfunctionRemarks: '',
            postnatalConvulsions: '',
            postnatalConvulsionsRemarks: '',
            significantHeadInjury: '',
            significantHeadInjuryRemarks: '',
            nutritionalDisorders: '',
            nutritionalDisordersRemarks: '',

            // Pedigree Chart
            pedigreeChart: '',
            pedigreeChartName: '',
            pedigreeChartType: '',
            pedigreeChartSize: 0,

            // Developmental History
            headControl: '',
            headControlRemarks: '',
            rolling: '',
            rollingRemarks: '',
            independentSitting: '',
            independentSittingRemarks: '',
            crawling: '',
            crawlingRemarks: '',
            walking: '',
            walkingRemarks: '',
            bilateralHoldingToys: '',
            bilateralHoldingToysRemarks: '',
            holdingSmallItems: '',
            holdingSmallItemsRemarks: '',
            scribblingCrayon: '',
            scribblingCrayonRemarks: '',
            stacks3to5Blocks: '',
            stacks3to5BlocksRemarks: '',
            stacks5to7Blocks: '',
            stacks5to7BlocksRemarks: '',
            hearingScreening: '',
            hearingScreeningRemarks: '',
            babbling: '',
            babblingRemarks: '',
            firstWords: '',
            firstWordsRemarks: '',
            twoWordPhrases: '',
            twoWordPhrasesRemarks: '',
            sentenceFormation: '',
            sentenceFormationRemarks: '',
            smilesAtOthers: '',
            smilesAtOthersRemarks: '',
            respondsToName: '',
            respondsToNameRemarks: '',
            feedsSelf: '',
            feedsSelfRemarks: '',
            dressesSelf: '',
            dressesSelfRemarks: '',
            toiletControl: '',
            toiletControlRemarks: '',

            // Regression
            cognitiveRegression: '',
            cognitiveRegressionRemarks: '',
            motorRegression: '',
            motorRegressionRemarks: '',
            speechLanguageRegression: '',
            speechLanguageRegressionRemarks: '',
            socialRegression: '',
            socialRegressionRemarks: '',
            regressionAge: '',
            regressionReasons: '',

            // Past Medical History
            significantMedicalIllness: '',
            significantMedicalIllnessRemarks: '',
            significantSurgicalIllness: '',
            significantSurgicalIllnessRemarks: '',
            significantPsychologicalIllness: '',
            significantPsychologicalIllnessRemarks: '',
            medicationAllergy: '',
            medicationAllergyRemarks: '',

            // Medical Health Issues
            physicaldeformity: '',
            physicaldeformityRemarks: '',
            sensoryimpairments: '',
            sensoryimpairmentsRemarks: '',
            fits: '',
            fitsRemarks: '',
        },

        // Section 5: Social & Environmental History
        socialEnvironmental: {
            // Family History
            typeOfFamily: '',
            typeOfFamilyOthers: '',
            familyHistoryDelayDisability: '',
            familyHistoryDelayDisabilityRemarks: '',
            familyAutism: '',
            familyAutismRemarks: '',
            familyHearingProblems: '',
            familyHearingProblemsRemarks: '',
            familyLearningDisabilities: '',
            familyLearningDisabilitiesRemarks: '',
            familyLocomotorProblems: '',
            familyLocomotorProblemsRemarks: '',
            familyIntellectualDisability: '',
            familyIntellectualDisabilityRemarks: '',
            familyMentalIllness: '',
            familyMentalIllnessRemarks: '',
            familySeizures: '',
            familySeizuresRemarks: '',
            familySpeechProblems: '',
            familySpeechProblemsRemarks: '',
            familyVisualProblems: '',
            familyVisualProblemsRemarks: '',
            genogram: '',
            genogramRemarks: '',
            familyConsanguinity: '',
            familyConsanguinityRemarks: '',

            // Home Environment
            familyInvolvementPersonalNeeds: '',
            familyInvolvementEducation: '',
            familyInvolvementPlayLeisure: '',
            neighborhoodVisitsToFamily: '',
            familyVisitsOutside: '',
            extendedFamilySupport: '',
            negativeNeighborhoodIssues: '',
            negativeNeighborhoodIssuesRemarks: '',
            positiveNeighborhoodIssues: '',
            positiveNeighborhoodIssuesRemarks: '',

            // School History
            educationalHistory: '',
            ageOfAdmission: '',
            typeOfSchooling: '',
            discontinuedSchooling: '',
            reasonDiscontinuing: '',
            teacherReport: '',
            overallAcademicPerformance: '',

            // Play History
            playBehaviour: '',
            observesOthersPlaying: '',
            involvementInPlay: '',

            // Menstrual History
            menstrualHistoryApplicable: '',
            attainedMenarche: '',
            ageOfMenarche: '',
            periodicity: '',
            menstrualSignificantDetails: '',

            // Vocational History
            occupationalHistoryClient: '',
            vocationalTraining: '',
            employmentStatus: '',
        },

        // Section 6: Assessment
        assessment: {

            // Motor Assessment
            grossMotor: '',
            grossMotorRemarks: '',
            fineMotor: '',
            fineMotorRemarks: '',

            // Self-Help Assessment
            overallSelfHelp: '',
            overallSelfHelpRemarks: '',
            drinking: '',
            drinkingRemarks: '',
            eating: '',
            eatingRemarks: '',
            toileting: '',
            toiletingRemarks: '',
            brushing: '',
            brushingRemarks: '',
            undressing: '',
            undressingRemarks: '',
            dressing: '',
            dressingRemarks: '',
            bathing: '',
            bathingRemarks: '',
            grooming: '',
            groomingRemarks: '',
            selfHelpOtherInfo: '',

            // Social Assessment
            receptiveLanguage: '',
            receptiveLanguageRemarks: '',
            expressiveLanguage: '',
            expressiveLanguageRemarks: '',
            socialBehaviour: '',
            socialBehaviourRemarks: '',
            neighbourhoodInteraction: '',
            neighbourhoodInteractionRemarks: '',
            socialOtherInfo: '',

            // Pre-Academics Assessment
            preAcademicsStatus: '',
            preAcademicsStatusRemarks: '',
            colour: '',
            colourRemarks: '',
            shape: '',
            shapeRemarks: '',
            size: '',
            sizeRemarks: '',
            gender: '',
            genderRemarks: '',
            bodyParts: '',
            bodyPartsRemarks: '',
            fruits: '',
            fruitsRemarks: '',
            vegetables: '',
            vegetablesRemarks: '',
            animals: '',
            animalsRemarks: '',
            vehicles: '',
            vehiclesRemarks: '',
            pictureReading: '',
            preAcademicsOtherInfo: '',

            // Reading Assessment
            overallReadingStatus: '',
            overallReadingStatusRemarks: '',
            alphabets: '',
            alphabetsRemarks: '',
            words: '',
            wordsRemarks: '',
            sentences: '',
            sentencesRemarks: '',
            paragraphs: '',
            paragraphsRemarks: '',
            comprehension: '',
            comprehensionRemarks: '',
            readingOtherInfo: '',

            // Writing Assessment
            overallWritingStatus: '',
            overallWritingStatusRemarks: '',
            writingAbility: '',
            writingAbilityRemarks: '',
            tracing: '',
            tracingRemarks: '',
            copying: '',
            copyingRemarks: '',
            wordWriting: '',
            wordWritingRemarks: '',
            sentenceWriting: '',
            sentenceWritingRemarks: '',
            paragraphWriting: '',
            paragraphWritingRemarks: '',
            writingOtherInfo: '',

            // Arithmetic Assessment
            overallArithmeticStatus: '',
            overallArithmeticStatusRemarks: '',
            meaningfulCounting: '',
            meaningfulCountingRemarks: '',
            addition: '',
            additionRemarks: '',
            subtraction: '',
            subtractionRemarks: '',
            multiplication: '',
            multiplicationRemarks: '',
            division: '',
            divisionRemarks: '',
            statementProblems: '',
            statementProblemsRemarks: '',
            time: '',
            timeRemarks: '',
            money: '',
            moneyRemarks: '',
            measurement: '',
            measurementRemarks: '',
            arithmeticOtherInfo: '',
        },

        // Other optional sections that can be added later
        // medicalExamData: {
        //     height: '',
        //     weight: '',
        //     healthstatus: '',
        // },
        // psychologicalData: {
        //     psycologicaltestused: [],
        //     resultda: '',
        //     resultsa: '',
        //     resultma: '',
        //     resultdq: '',
        //     resultsq: '',
        //     resultiq: '',
        // },
        // managementData: {
        //     provisionaldiagnosis: '',
        //     managementplan: '',
        //     teamrecommendedforplacement: [],
        // },
    });

    // ==================== UPDATED FORM COMPLETION TRACKING ====================
    useEffect(() => {
        // Update form completion status whenever formData changes
        const completionStatus = getFormCompletionStatus(formData);
        setFormCompletion(completionStatus);

        // Log progress for debugging
        console.log(`Form Progress: ${completionStatus.completionPercentage}% complete`);
        console.log(`Completed Sections: ${completionStatus.completedSections}/6`);
        console.log(`Total Errors: ${completionStatus.totalErrors}`);

        // Log incomplete sections if any
        if (completionStatus.nextIncompleteSection) {
            console.log(`Next incomplete section: ${completionStatus.nextIncompleteSection}`);
        }
    }, [formData]);

    // Check if record exists
    useEffect(() => {
        const checkExisting = async () => {
            if (!childId) {
                setInitialLoading(false);
                return;
            }

            try {
                setInitialLoading(true);
                const exists = await checkIfCaseRecordExists(childId, selectedChildRegistrationNumber);
                setHasExistingRecord(exists);

                if (exists) {
                    const allData = await fetchAllSections(childId, selectedChildRegistrationNumber);
                    setFormData(prev => ({
                        ...prev,
                        identification: { ...prev.identification, ...allData.identification },
                        demographics: { ...prev.demographics, ...allData.demographics },
                        caseHistory: { ...prev.caseHistory, ...allData.caseHistory },
                        medicalDevelopmental: { ...prev.medicalDevelopmental, ...allData.medicalDevelopmental },
                        socialEnvironmental: { ...prev.socialEnvironmental, ...allData.socialEnvironmental },
                        assessment: { ...prev.assessment, ...allData.assessment },
                    }));

                    // Store the metadata from the existing record
                    if (allData.metadata) {
                        setExistingRecordMetadata(allData.metadata);
                    }

                    setIsUpdateMode(false);
                }

            } catch (error) {
                console.log('No existing record found:', error);
                setHasExistingRecord(false);
            } finally {
                setInitialLoading(false);
            }
        };

        checkExisting();
    }, [childId, selectedChildRegistrationNumber]);

    // Helper function to check if existing record is completed
    // const isRecordCompleted = () => {
    //     if (!existingRecordMetadata) return false;

    //     // Check if metadata indicates completion
    //     const isCompletedByMetadata = existingRecordMetadata.status === 'completed';

    //     // Also check if all 6 sections are completed
    //     const hasAllSections = existingRecordMetadata.completedSections === 6;
    //     const is100Percent = existingRecordMetadata.completionPercentage === 100;

    //     return isCompletedByMetadata && hasAllSections && is100Percent;
    // };
    const isRecordCompleted = () => {
        // If we have metadata and it shows completed, use that
        if (existingRecordMetadata && existingRecordMetadata.status === 'completed') {
            return true;
        }

        // Otherwise, check if the current form is fully complete
        return formCompletion.isFullyComplete && formCompletion.completedSections === 6;
    };

    // ==================== UPDATED HANDLE SAVE AND PROCEED ====================
    const handleSaveAndProceed = async () => {
        const sectionNumber = activeStep + 1;
        const currentSectionName = steps[activeStep].sectionName;

        const sectionErrors = validateSection(sectionNumber, formData);
        if (sectionErrors.length > 0) {
            setNotification({
                open: true,
                message: `Please fix the following errors in ${steps[activeStep].label}:\n${sectionErrors.join('\n')}`,
                severity: 'error'
            });
            return;
        }

        try {
            setSectionSaving(true);
            await submitSingleSection(currentSectionName, formData);

            setNotification({
                open: true,
                message: `${steps[activeStep].label} saved successfully!`,
                severity: 'success'
            });

            if (activeStep < steps.length - 1) {
                setActiveStep(prev => prev + 1);
            } else {
                // If this is the last section, update states to show completed
                setHasExistingRecord(true);
                setIsUpdateMode(false);
                setExistingRecordMetadata({
                    status: 'completed',
                    completedSections: 6,
                    completionPercentage: 100,
                    lastUpdated: new Date().toISOString()
                });
            }

        } catch (error) {
            setNotification({
                open: true,
                message: error?.response?.data || error.message || 'Error saving section',
                severity: 'error'
            });
        } finally {
            setSectionSaving(false);
        }
    };

    const handleNext = () => {
        const sectionNumber = activeStep + 1;
        const sectionErrors = validateSection(sectionNumber, formData);

        if (sectionErrors.length > 0) {
            setNotification({
                open: true,
                message: `Please fix the following errors in ${steps[activeStep].label}:\n${sectionErrors.join('\n')}`,
                severity: 'error'
            });
            return;
        }

        if (activeStep < steps.length - 1) {
            setActiveStep((prevActiveStep) => prevActiveStep + 1);
        }
    };

    const handleBack = () => {
        if (activeStep > 0) {
            setActiveStep((prevActiveStep) => prevActiveStep - 1);
        }
    };

    // const handleStepClick = (step) => {
    //     if (sectionSaving) return;
    //     setActiveStep(step);
    // };
    const handleStepClick = (step) => {
        if (sectionSaving || step === activeStep) return;

        setSectionLoading(true);

        // Small delay for smooth transition
        setTimeout(() => {
            setActiveStep(step);
            setSectionLoading(false);
        }, 300);
    };

    const updateFormData = (section, data) => {
        setFormData(prev => ({
            ...prev,
            [section]: data
        }));
    };

    const prepareAPIData = () => {
        // Remove empty strings, null, undefined values
        const cleanObject = (obj) => {
            return Object.entries(obj).reduce((acc, [key, value]) => {
                if (value !== '' && value !== null && value !== undefined) {
                    if (Array.isArray(value)) {
                        if (value.length > 0) acc[key] = value;
                    } else if (typeof value === 'object') {
                        const cleaned = cleanObject(value);
                        if (Object.keys(cleaned).length > 0) acc[key] = cleaned;
                    } else {
                        acc[key] = value;
                    }
                }
                return acc;
            }, {});
        };

        return {
            childInfo: {
                childId: formData.childId,
                registrationNo: formData.registrationNo,
                fullname: formData.fullname,
            },
            section1_identification: cleanObject(formData.identification),
            section2_demographics: cleanObject(formData.demographics),
            section3_caseHistory: cleanObject(formData.caseHistory),
            section4_medicalDevelopmental: cleanObject(formData.medicalDevelopmental),
            section5_socialEnvironmental: cleanObject(formData.socialEnvironmental),
            section6_assessment: cleanObject(formData.assessment),
            timestamp: new Date().toISOString(),
            status: 'completed'
        };
    };

    // ==================== UPDATED HANDLE SUBMIT ====================
    const handleSubmit = async () => {
        setLoading(true);
        try {
            // Validate all sections before submission
            const allErrors = validateAllSections(formData);

            if (allErrors.length > 0) {
                setNotification({
                    open: true,
                    message: `Please complete all sections:\n\n${allErrors.join('\n\n')}`,
                    severity: 'error'
                });
                setLoading(false);
                return;
            }

            // Prepare complete data
            const completeData = {
                ...formData,
                submittedBy: user?.email || 'Unknown',
                user: user,
                completionStatus: formCompletion
            };

            // Submit using the new service
            const result = await submitAllSections(completeData);

            setNotification({
                open: true,
                message: isUpdateMode
                    ? 'Case record updated successfully!'
                    : 'Case record created successfully!',
                severity: 'success'
            });

            // CRITICAL: Update all states to show the completed report card
            setHasExistingRecord(true);
            setIsUpdateMode(false);

            // Update metadata to reflect completion
            setExistingRecordMetadata({
                status: 'completed',
                completedSections: 6,
                completionPercentage: 100,
                lastUpdated: new Date().toISOString()
            });

            // Log success
            console.log('=== SUBMISSION SUCCESS ===');
            console.log('Result:', result);

        } catch (error) {
            console.error('Error saving case record:', error);
            setNotification({
                open: true,
                message: error.message || 'Error saving case record. Please try again.',
                severity: 'error'
            });
        } finally {
            setLoading(false);
        }
    };

    // ... (keep your other existing functions like handleStartUpdate, handleViewReport, etc.) ...
    const handleStartUpdate = () => {
        setIsUpdateMode(true);
    };

    // const handleViewReport = async () => {

    //     console.log("PROFILE DATA LOG", profileData);

    //     try {
    //         setLoading(true);

    //         // Get logo data
    //         let schoolLogoDataUrl = null;
    //         let schoolLogoBase64 = null;
    //         let schoolLogoContentType = null;

    //         let logoSource = profileData?.schoolLogoBase64 || profileData?.adminProfilePicBase64;

    //         let contentTypeSource = profileData?.schoolLogoBase64
    //             ? profileData?.schoolLogoContentType
    //             : profileData?.adminProfilePicContentType;

    //         if (logoSource) {
    //             const logoStr = String(logoSource).trim();
    //             if (logoStr.startsWith('data:')) {
    //                 schoolLogoDataUrl = logoStr;
    //                 const match = logoStr.match(/data:(.+?);base64,(.+)/);
    //                 if (match) {
    //                     schoolLogoContentType = match[1];
    //                     schoolLogoBase64 = match[2];
    //                 }
    //             } else {
    //                 schoolLogoBase64 = logoStr.replace(/\s/g, '');
    //                 schoolLogoContentType = contentTypeSource || 'image/png';
    //                 schoolLogoDataUrl = `data:${schoolLogoContentType};base64,${schoolLogoBase64}`;
    //             }
    //         }

    //         const reportData = {
    //             ...formData,
    //             selectedUser: {
    //                 registrationNo: selectedUser?.registrationNo || 'N/A',
    //                 fullname: selectedUser?.fullname || 'N/A',
    //                 id: selectedUser?.id
    //             },
    //             schoolLogoDataUrl,
    //             schoolLogoBase64,
    //             schoolLogoContentType,
    //             schoolName: profileData?.schoolName || '',
    //             schoolRegNumber: profileData?.schoolRegNumber || '',
    //         };

    //         const htmlContent = generateCaseRecordPDF(reportData, true);
    //         setReportHTML(htmlContent);
    //         setOpenReportModal(true);
    //         setSubmissionSuccess(false); // Reset submission success flag
    //     } catch (error) {
    //         console.error('Error in handleViewReport:', error);
    //         setNotification({
    //             open: true,
    //             message: 'Error generating report. Please try again.',
    //             severity: 'error'
    //         });
    //     } finally {
    //         setLoading(false);
    //     }
    // };

    const handleViewReport = async () => {
        console.log("PROFILE DATA LOG", profileData);

        try {
            setLoading(true);

            // Fetch school data using schoolId from profileData
            let schoolData = null;
            let schoolLogoDataUrl = null;
            let schoolLogoBase64 = null;
            let schoolLogoContentType = null;

            if (profileData?.schoolId) {
                try {
                    const response = await axiosInstance.get(`/api/school-registration/${profileData.schoolId}`);
                    schoolData = response.data;
                    console.log("Fetched school data:", schoolData);

                    // Use school logo from fetched school data
                    if (schoolData?.schoolLogoBase64) {
                        const logoStr = String(schoolData.schoolLogoBase64).trim();
                        if (logoStr.startsWith('data:')) {
                            schoolLogoDataUrl = logoStr;
                            const match = logoStr.match(/data:(.+?);base64,(.+)/);
                            if (match) {
                                schoolLogoContentType = match[1];
                                schoolLogoBase64 = match[2];
                            }
                        } else {
                            schoolLogoBase64 = logoStr.replace(/\s/g, '');
                            schoolLogoContentType = schoolData.schoolLogoContentType || 'image/png';
                            schoolLogoDataUrl = `data:${schoolLogoContentType};base64,${schoolLogoBase64}`;
                        }
                    }
                } catch (error) {
                    console.error('Error fetching school data:', error);
                    // Fallback to profileData if school fetch fails
                    schoolLogoDataUrl = profileData?.schoolLogoDataUrl || null;
                }
            } else {
                // Fallback to profileData if no schoolId
                schoolLogoDataUrl = profileData?.schoolLogoDataUrl || null;
            }

            // Prepare report data
            const reportData = {
                ...formData,
                selectedUser: {
                    registrationNo: selectedUser?.registrationNo || 'N/A',
                    fullname: selectedUser?.fullname || 'N/A',
                    id: selectedUser?.id
                },
                // School information (prefer fetched schoolData, fallback to profileData)
                schoolLogoDataUrl,
                schoolLogoBase64,
                schoolLogoContentType,
                schoolName: schoolData?.schoolName || profileData?.schoolSelected || '',
                schoolRegNumber: schoolData?.schoolRegNumber || profileData?.schoolRegNumber || '',
                schoolType: schoolData?.schoolType || '',
                schoolLandline: schoolData?.schoolLandline || '',
                schoolContactNumber: schoolData?.schoolContactNumber || profileData?.contactNumber || '',
                schoolBuildingNumber: schoolData?.schoolBuildingNumber || profileData?.houseNumber || '',
                schoolStreet: schoolData?.schoolStreet || profileData?.street || '',
                schoolPincode: schoolData?.schoolPincode || '',
                schoolCountry: schoolData?.schoolCountry || profileData?.country || '',
                schoolState: schoolData?.schoolState || profileData?.state || '',
                schoolDistrict: schoolData?.schoolDistrict || profileData?.district || '',
                schoolCityOrMandal: schoolData?.schoolCityOrMandal || profileData?.cityOrMandal || '',
                // Special Educator information
                specialEducatorSignature: profileData?.signatureBase64 || null,
                specialEducatorName: profileData?.fullName || profileData?.displayName || 'Special Educator',
                specialEducatorContact: profileData?.contactNumber || '',
                specialEducatorEmail: profileData?.email || '',
            };

            const htmlContent = generateCaseRecordPDF(reportData, true);
            setReportHTML(htmlContent);
            setOpenReportModal(true);
            setSubmissionSuccess(false);
        } catch (error) {
            console.error('Error in handleViewReport:', error);
            setNotification({
                open: true,
                message: 'Error generating report. Please try again.',
                severity: 'error'
            });
        } finally {
            setLoading(false);
        }
    };

    const handleDownloadPDF = () => {
        const iframe = document.querySelector('iframe[title="Case Record Preview"]');
        if (!iframe || !iframe.contentWindow) {
            console.error('Iframe not found');
            return;
        }

        try {
            iframe.contentWindow.downloadPDF();
        } catch (error) {
            console.error('Error downloading PDF:', error);
        }
    };

    const handleCloseModal = () => {
        setOpenReportModal(false);
        setReportHTML('');
    };

    // Automatically open report after successful submission
    useEffect(() => {
        if (submissionSuccess && hasExistingRecord && isRecordCompleted()) {
            // Small delay to ensure all state updates are complete
            const timer = setTimeout(() => {
                handleViewReport();
                setSubmissionSuccess(false); // Reset for future submissions
            }, 500);

            return () => clearTimeout(timer);
        }
    }, [submissionSuccess, hasExistingRecord, isRecordCompleted()]);

    if (initialLoading) {
        return (
            <Container maxWidth={false} disableGutters sx={{ width: '100%', py: 4 }}>
                <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
                    <Box textAlign="center">
                        <CircularProgress size={60} />
                        <Typography variant="h6" sx={{ mt: 2 }}>
                            Loading case record data...
                        </Typography>
                    </Box>
                </Box>
            </Container>
        );
    }

    // ==================== SECTION COMPONENT SELECTOR ====================
    const getSectionComponent = () => {
        if (sectionLoading) {
            return <ModernSpinner />;
        }

        const currentSection = steps[activeStep];

        switch (currentSection.sectionName) {
            case 'identification':
                return <IdentificationSection
                    formData={formData.identification}
                    updateFormData={(data) => updateFormData('identification', data)}
                    sectionName={currentSection.label}
                />;

            case 'demographics':
                return <DemographicsSection
                    formData={formData.demographics}
                    updateFormData={(data) => updateFormData('demographics', data)}
                    sectionName={currentSection.label}
                />;

            case 'caseHistory':
                return <CaseHistorySection
                    formData={formData.caseHistory}
                    updateFormData={(data) => updateFormData('caseHistory', data)}
                    sectionName={currentSection.label}
                />;

            case 'medicalDevelopmental':
                return <MedicalDevelopmentalSection
                    formData={formData.medicalDevelopmental}
                    updateFormData={(data) => updateFormData('medicalDevelopmental', data)}
                    sectionName={currentSection.label}
                />;

            case 'socialEnvironmental':
                return <SocialEnvironmentSection
                    formData={formData.socialEnvironmental}
                    updateFormData={(data) => updateFormData('socialEnvironmental', data)}
                    sectionName={currentSection.label}
                />;

            case 'assessment':
                return <AssessmentSection
                    formData={formData.assessment}
                    updateFormData={(data) => updateFormData('assessment', data)}
                    sectionName={currentSection.label}
                />;

            default:
                return null;
        }
    };

    // Helper function to get section data by step
    const getSectionDataByStep = (step) => {
        switch (step) {
            case 0: return formData.identification;
            case 1: return formData.demographics;
            case 2: return formData.caseHistory;
            case 3: return formData.medicalDevelopmental;
            case 4: return formData.socialEnvironmental;
            case 5: return formData.assessment;
            default: return {};
        }
    };

    // Calculate progress based on form completion
    const progress = formCompletion.completionPercentage;
    const CurrentStepIcon = steps[activeStep].icon;

    const ModernSpinner = () => (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '300px',
                width: '100%',
                py: 6,
            }}
        >
            {/* Gradient Spinner */}
            <Box
                sx={{
                    position: 'relative',
                    mb: 3,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                <CircularProgress
                    size={66}
                    thickness={3.5}
                    sx={{
                        color: 'transparent',
                        '& .MuiCircularProgress-circle': {
                            stroke: 'url(#spinnerGradient)',
                        },
                        filter: 'drop-shadow(0 0 6px rgba(243, 122, 63, 0.35))',
                    }}
                />

                {/* SVG Gradient Definition */}
                <svg width="0" height="0">
                    <defs>
                        <linearGradient
                            id="spinnerGradient"
                            x1="1"
                            y1="0"
                            x2="0"
                            y2="1"
                        >
                            <stop offset="0%" stopColor="#f37a3f" />
                            <stop offset="100%" stopColor="#c14f8a" />
                        </linearGradient>
                    </defs>
                </svg>
            </Box>

            {/* Title */}
            <Typography
                variant="subtitle1"
                sx={{
                    fontWeight: 600,
                    color: 'text.primary',
                    mb: 0.5,
                    animation: 'fadeUp 0.6s ease-out',
                }}
            >
                {/* Loading {steps[activeStep]?.label || 'Section'}… */}
                Loading...
            </Typography>

            {/* Subtle helper text */}
            <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                    maxWidth: 280,
                    textAlign: 'center',
                    animation: 'fadeUp 0.8s ease-out',
                }}
            >
                Preparing the form, please wait
            </Typography>

            {/* Animations */}
            <style>
                {`
                @keyframes fadeUp {
                    from {
                        opacity: 0;
                        transform: translateY(6px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}
            </style>
        </Box>
    );

    const loadingStyles = {
        '@keyframes float': {
            '0%, 100%': { transform: 'translateY(0px)' },
            '50%': { transform: 'translateY(-20px)' },
        },
        '@keyframes shimmer': {
            '0%': { backgroundPosition: '-1000px 0' },
            '100%': { backgroundPosition: '1000px 0' },
        },
    };

    return (
        <Container maxWidth={false} disableGutters sx={{ width: '100%', py: 0 }}>

            {/* HEADER */}
            {(!hasExistingRecord || isUpdateMode || !isRecordCompleted()) && (
                <StyledAppBar position="static" elevation={0}>
                    <Box sx={{ p: 3 }}>
                        <Grid container spacing={2} alignItems="center">
                            <Grid size={{ xs: 12, md: 8 }}>
                                <Stack direction="row" spacing={2} alignItems="center">
                                    <Avatar
                                        sx={{
                                            background: 'linear-gradient(135deg, #f48c4e, #d2649a)',
                                            color: 'white',
                                            border: '2px solid white',
                                            boxShadow: '0 2px 4px rgba(0,0,0,0.15)'
                                        }}
                                    >
                                        <HistoryRoundedIcon />
                                    </Avatar>
                                    <Box>
                                        <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
                                            <Typography variant="h4" color="white" sx={{ fontWeight: 600 }}>
                                                Case Record Proforma
                                            </Typography>
                                            <Typography
                                                variant="subtitle2"
                                                color="white"
                                                sx={{
                                                    fontWeight: 400,
                                                    opacity: 0.85,
                                                    fontSize: '1.5rem',
                                                    fontFamily: `'Cedarville Cursive', cursive`,
                                                }}
                                            >
                                                (Case History)
                                            </Typography>
                                        </Box>
                                        <Typography
                                            variant="subtitle2"
                                            color="white"
                                            sx={{ opacity: 0.9, mt: 0.5 }}
                                        >
                                            {selectedChildName} • Reg No. : {selectedChildRegistrationNumber}
                                        </Typography>

                                    </Box>
                                </Stack>
                            </Grid>
                            <Grid size={{ xs: 12, md: 4 }}>
                                <Stack direction="row" spacing={2} justifyContent="flex-end">
                                    {/* Only show View Report button if record is completed */}
                                    {hasExistingRecord && isRecordCompleted() && (
                                        <Button
                                            variant="contained"
                                            startIcon={<Visibility />}
                                            onClick={handleViewReport}
                                            disabled={!formData || !selectedUser || loading}
                                            sx={{
                                                border: '2px solid white',
                                                backgroundColor: 'rgba(255, 255, 255, 0.15)',
                                                color: '#fff',
                                                textTransform: 'none',
                                                fontWeight: 500,
                                                borderRadius: '20px',
                                                padding: '6px 16px',
                                                boxShadow: '0 2px 6px rgba(0, 0, 0, 0.15)',
                                                backdropFilter: 'blur(6px)',
                                                '&:hover': {
                                                    backgroundColor: 'rgba(255, 255, 255, 0.25)',
                                                },
                                                '&:disabled': {
                                                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                                    color: 'rgba(255, 255, 255, 0.5)',
                                                    borderColor: 'rgba(255, 255, 255, 0.3)',
                                                }
                                            }}
                                        >
                                            {loading ? <CircularProgress size={20} color="inherit" /> : 'View Report'}
                                        </Button>
                                    )}
                                </Stack>
                            </Grid>
                        </Grid>
                    </Box>
                </StyledAppBar>
            )}

            {/* MAIN CONTENT */}
            <Container maxWidth={false} disableGutters sx={{ width: '100%', py: 0 }}>
                {hasExistingRecord && !isUpdateMode && isRecordCompleted() ? (
                    // Only show update report card if record exists AND is completed
                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            minHeight: '70vh',
                        }}
                    >
                        <Paper
                            elevation={0}
                            sx={{
                                p: { xs: 3, md: 5 },
                                maxWidth: '900px',
                                width: '100%',
                                textAlign: 'center',
                                background: 'linear-gradient(135deg, #f37a3f, #c14f8a)',
                                borderRadius: '24px',
                                position: 'relative',
                                overflow: 'hidden',
                                boxShadow: '0 20px 60px rgba(193, 79, 138, 0.25)',
                                animation: 'zoomIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
                                '@keyframes zoomIn': {
                                    '0%': { opacity: 0, transform: 'scale(0.8)' },
                                    '100%': { opacity: 1, transform: 'scale(1)' },
                                },
                                '&::before': {
                                    content: '""',
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    right: 0,
                                    bottom: 0,
                                    background: 'radial-gradient(circle at 20% 30%, rgba(255, 255, 255, 0.15) 0%, transparent 70%)',
                                    pointerEvents: 'none',
                                },
                            }}
                        >
                            <Box sx={{ position: 'relative', zIndex: 1 }}>
                                <Box
                                    sx={{
                                        width: 64,
                                        height: 64,
                                        mx: 'auto',
                                        mb: 3,
                                        borderRadius: '16px',
                                        background: 'rgba(255, 255, 255, 0.2)',
                                        backdropFilter: 'blur(20px)',
                                        border: '1px solid rgba(255, 255, 255, 0.3)',
                                        boxShadow: '0 8px 32px rgba(31, 38, 135, 0.15)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                    }}
                                >
                                    <AssessmentIcon sx={{ fontSize: 32, color: 'white' }} />
                                </Box>

                                <Typography
                                    variant="h3"
                                    color="white"
                                    sx={{
                                        fontWeight: 800,
                                        fontSize: { xs: '1.75rem', md: '2.25rem' },
                                        mb: 1.5,
                                        textShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
                                        letterSpacing: '-1px',
                                    }}
                                >
                                    Case Record
                                </Typography>

                                <Typography
                                    variant="h4"
                                    color="white"
                                    sx={{
                                        fontWeight: 600,
                                        fontSize: { xs: '1.1rem', md: '1.35rem' },
                                        mb: 2,
                                        opacity: 0.95,
                                        letterSpacing: '0.5px',
                                        textTransform: 'uppercase',
                                    }}
                                >
                                    Proforma Report
                                </Typography>

                                <Box
                                    sx={{
                                        display: 'inline-block',
                                        background: 'rgba(255, 255, 255, 0.15)',
                                        backdropFilter: 'blur(10px)',
                                        borderRadius: '12px',
                                        px: 3,
                                        py: 1.5,
                                        mb: 4,
                                        border: '1px solid rgba(255, 255, 255, 0.2)',
                                    }}
                                >
                                    <Typography variant="body1" color="white" sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' }, fontWeight: 500 }}>
                                        Record exists for{' '}
                                        <Box component="span" sx={{ fontWeight: 700 }}>
                                            {selectedChildName}
                                        </Box>
                                    </Typography>

                                    {/* Add completion status indicator */}
                                    <Typography variant="body2" color="white" sx={{ fontSize: '0.85rem', opacity: 0.9, mt: 0.5 }}>
                                        Status: <Box component="span" sx={{ fontWeight: 700 }}>Completed ✓</Box>
                                    </Typography>
                                </Box>

                                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
                                    <Button
                                        onClick={handleViewReport}
                                        disabled={loading}
                                        startIcon={loading ? null : <Visibility />}
                                        sx={{
                                            background: 'white',
                                            color: '#f37a3f',
                                            fontWeight: 600,
                                            px: 4,
                                            py: 1.75,
                                            borderRadius: '16px',
                                            textTransform: 'none',
                                            fontSize: '1rem',
                                            minWidth: '180px',
                                        }}
                                    >
                                        {loading ? <CircularProgress size={24} /> : 'View Report'}
                                    </Button>
                                    <Button
                                        onClick={handleStartUpdate}
                                        startIcon={<Edit />}
                                        sx={{
                                            background: 'rgba(255, 255, 255, 0.15)',
                                            backdropFilter: 'blur(10px)',
                                            border: '2px solid rgba(255, 255, 255, 0.4)',
                                            color: 'white',
                                            fontWeight: 600,
                                            px: 4,
                                            py: 1.75,
                                            borderRadius: '16px',
                                            textTransform: 'none',
                                            fontSize: '1rem',
                                            minWidth: '180px',
                                        }}
                                    >
                                        Update Record
                                    </Button>
                                </Stack>
                            </Box>
                        </Paper>
                    </Box>
                ) : (
                    <>
                        {/* ENHANCED PROGRESS SECTION */}
                        <StyledCard sx={{ mt: 2, mb: 0 }}>
                            <CardContent>
                                <Grid container spacing={3} alignItems="center">
                                    <Grid size={{ xs: 12, md: 12 }}>
                                        <Stack direction="row" spacing={2} alignItems="center">
                                            <Box
                                                sx={{
                                                    background: 'linear-gradient(135deg, #f06d24, #d43a82)',
                                                    borderRadius: '50%',
                                                    p: 0.5,
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    color: 'white',
                                                }}
                                            >
                                                <TrendingUpIcon sx={{ fontSize: 20 }} />
                                            </Box>

                                            <Box sx={{ flexGrow: 1 }}>

                                                <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                                                    <Typography variant="body2" color="text.secondary" fontWeight="medium">
                                                        {formCompletion.completedSections} of {formCompletion.totalSections} sections complete
                                                    </Typography>
                                                    <Typography
                                                        variant="body2"
                                                        fontWeight="bold"
                                                        sx={{
                                                            background: formCompletion.isFullyComplete
                                                                ? 'linear-gradient(135deg, #2ECC71, #27AE60)'
                                                                : 'linear-gradient(135deg, #f37a3f, #c14f8a)',
                                                            backgroundClip: 'text',
                                                            WebkitBackgroundClip: 'text',
                                                            WebkitTextFillColor: 'transparent',
                                                            color: 'transparent',
                                                        }}
                                                    >
                                                        {formCompletion.isFullyComplete ? '✓ Complete' : `${Math.round(progress)}% Complete`}
                                                    </Typography>
                                                </Box>

                                                <LinearProgress
                                                    variant="determinate"
                                                    value={progress}
                                                    sx={{
                                                        mt: 1,
                                                        height: 8,
                                                        borderRadius: 4,
                                                        backgroundColor: 'grey.200',
                                                        '& .MuiLinearProgress-bar': {
                                                            borderRadius: 4,
                                                            background: formCompletion.isFullyComplete
                                                                ? 'linear-gradient(135deg, #2ECC71, #27AE60)'
                                                                : 'linear-gradient(135deg, #f06d24, #d43a82)',
                                                        },
                                                    }}
                                                />

                                                {/* Detailed Progress Stats */}
                                                <Box sx={{ mt: 1, display: 'flex', gap: 2 }}>
                                                    {/* <Typography variant="caption" color="text.secondary">
                                                        Errors: {formCompletion.totalErrors}
                                                    </Typography> */}
                                                    <Typography variant="caption" color="text.secondary">
                                                        Current Section: {activeStep + 1} of {steps.length}
                                                    </Typography>
                                                    {formCompletion.nextIncompleteSection && (
                                                        <Typography variant="caption" color="error.main">
                                                            Next: Section {formCompletion.nextIncompleteSection}
                                                        </Typography>
                                                    )}
                                                </Box>
                                            </Box>
                                        </Stack>
                                    </Grid>
                                </Grid>
                            </CardContent>
                        </StyledCard>

                        <StyledPaper elevation={0}>
                            <Box sx={{ width: '100%', overflowX: 'auto', pb: 0 }}>
                                <ModernStepper
                                    activeStep={activeStep}
                                    alternativeLabel
                                    sx={{
                                        minWidth: { xs: 'max-content', md: '100%' },
                                        px: { xs: 1, sm: 2 },
                                        py: { xs: 1, sm: 2 },
                                    }}
                                >
                                    {steps.map((step, index) => {
                                        const StepIcon = step.icon;
                                        const isActive = index === activeStep;
                                        const isCompleted = index < activeStep;
                                        const sectionStatus = checkSectionCompletion(index + 1, formData);

                                        return (

                                            // <Step
                                            //     key={step.label}
                                            //     onClick={() => handleStepClick(index)}
                                            //     sx={{
                                            //         cursor: 'pointer',

                                            //         '& .MuiStepLabel-root': {
                                            //             flexDirection: 'column',
                                            //             alignItems: 'center',
                                            //         },

                                            //         '& .MuiStepLabel-iconContainer': {
                                            //             paddingRight: 0,
                                            //             display: 'flex',
                                            //             justifyContent: 'center',
                                            //         },

                                            //         '& .MuiStepLabel-label': {
                                            //             textAlign: 'center',
                                            //             width: '100%',
                                            //             display: 'flex',
                                            //             justifyContent: 'center',
                                            //         },
                                            //     }}
                                            // >

                                            <Step
                                                key={step.label}
                                                onClick={() => handleStepClick(index)}
                                                sx={{
                                                    cursor: 'pointer',

                                                    '& .MuiStepLabel-root': {
                                                        flexDirection: 'column',
                                                        alignItems: 'center',
                                                    },

                                                    '& .MuiStepLabel-iconContainer': {
                                                        paddingRight: 0,
                                                        display: 'flex',
                                                        justifyContent: 'center',
                                                        margin: 0,
                                                        padding: 0,
                                                        lineHeight: 1,
                                                    },

                                                    '& .MuiStepLabel-label': {
                                                        margin: 0,
                                                        padding: 0,
                                                        lineHeight: 1.1,
                                                        textAlign: 'center',
                                                        width: '100%',
                                                        display: 'flex',
                                                        justifyContent: 'center',
                                                    },
                                                }}
                                            >

                                                <StepLabel
                                                    StepIconComponent={() => (
                                                        <Tooltip
                                                            title={
                                                                <Box>
                                                                    <Typography variant="subtitle2">{step.label}</Typography>
                                                                    <Typography variant="caption">
                                                                        Status: {sectionStatus.isComplete ? 'Complete' : 'Incomplete'}
                                                                        {sectionStatus.errorCount > 0 && ` (${sectionStatus.errorCount} errors)`}
                                                                    </Typography>
                                                                </Box>
                                                            }
                                                            arrow
                                                            enterDelay={300}
                                                            leaveDelay={200}
                                                        >
                                                            <Box
                                                                sx={{
                                                                    width: {
                                                                        xs: 36,
                                                                        sm: 42,
                                                                        md: 48,
                                                                        lg: 52
                                                                    },
                                                                    height: {
                                                                        xs: 36,
                                                                        sm: 42,
                                                                        md: 48,
                                                                        lg: 52
                                                                    },
                                                                    borderRadius: '50%',
                                                                    display: 'flex',
                                                                    alignItems: 'center',
                                                                    justifyContent: 'center',
                                                                    cursor: 'pointer',
                                                                    position: 'relative',
                                                                    zIndex: 3,
                                                                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                                                                    background: sectionStatus.isComplete
                                                                        ? 'linear-gradient(135deg, #2ECC71, #27AE60)'
                                                                        : isActive
                                                                            ? step.gradient
                                                                            : isCompleted
                                                                                ? step.gradient
                                                                                : 'linear-gradient(135deg, #e2e8f0 0%, #cbd5e0 100%)',
                                                                    color: sectionStatus.isComplete || isActive || isCompleted ? 'white' : '#64748b',
                                                                    transform: isActive
                                                                        ? { xs: 'scale(1.1)', sm: 'scale(1.12)', md: 'scale(1.15)' }
                                                                        : 'scale(1)',
                                                                    boxShadow: sectionStatus.isComplete || isActive || isCompleted
                                                                        ? '0 6px 20px rgba(0, 0, 0, 0.15)'
                                                                        : '0 2px 8px rgba(0, 0, 0, 0.08)',
                                                                    border: '3px solid white',
                                                                    '&:hover': {
                                                                        transform: {
                                                                            xs: 'scale(1.12)',
                                                                            sm: 'scale(1.15)',
                                                                            md: 'scale(1.2)'
                                                                        },
                                                                        boxShadow: '0 8px 28px rgba(0, 0, 0, 0.2)',
                                                                    },
                                                                    '&:active': {
                                                                        transform: {
                                                                            xs: 'scale(1.08)',
                                                                            sm: 'scale(1.1)',
                                                                            md: 'scale(1.15)'
                                                                        },
                                                                    }
                                                                }}
                                                            >
                                                                {sectionStatus.isComplete ? (
                                                                    <CheckCircle sx={{
                                                                        fontSize: {
                                                                            xs: 18,
                                                                            sm: 22,
                                                                            md: 24,
                                                                            lg: 28
                                                                        }
                                                                    }} />
                                                                ) : (
                                                                    <StepIcon sx={{
                                                                        fontSize: {
                                                                            xs: 16,
                                                                            sm: 18,
                                                                            md: 20,
                                                                            lg: 24
                                                                        }
                                                                    }} />
                                                                )}
                                                            </Box>
                                                        </Tooltip>
                                                    )}
                                                >
                                                    <Typography
                                                        variant="caption"
                                                        display="block"
                                                        fontWeight={isActive ? 700 : 500}
                                                        sx={{
                                                            mt: { xs: 0.75, sm: 1, md: 1.25 },
                                                            fontSize: {
                                                                xs: '0.625rem',
                                                                sm: '0.7rem',
                                                                md: '0.75rem',
                                                                lg: '0.8rem'
                                                            },
                                                            color: sectionStatus.isComplete ? 'success.main' : isActive ? 'primary.main' : 'text.secondary',
                                                            ...(isActive && {
                                                                background: 'linear-gradient(135deg, #f37a3f, #c14f8a)',
                                                                backgroundClip: 'text',
                                                                WebkitBackgroundClip: 'text',
                                                                WebkitTextFillColor: 'transparent',
                                                            }),
                                                            transition: 'all 0.3s ease',
                                                            textAlign: 'center',
                                                            lineHeight: 1.3,
                                                            maxWidth: {
                                                                xs: '65px',
                                                                sm: '85px',
                                                                md: '95px',
                                                                lg: '110px'
                                                            },
                                                            wordBreak: 'break-word',
                                                            overflow: 'hidden',
                                                            textOverflow: 'ellipsis',
                                                            display: '-webkit-box',
                                                            WebkitLineClamp: 2,
                                                            WebkitBoxOrient: 'vertical',
                                                            [theme.breakpoints.down('sm')]: {
                                                                fontSize: '0.6rem',
                                                                maxWidth: '60px',
                                                            },
                                                            [theme.breakpoints.between('sm', 'md')]: {
                                                                fontSize: '0.68rem',
                                                            },
                                                        }}
                                                    >
                                                        <Box
                                                            sx={{
                                                                display: { xs: 'none', md: 'block' },
                                                            }}
                                                        >
                                                            {step.label}
                                                        </Box>
                                                        <Box
                                                            sx={{
                                                                display: { xs: 'block', md: 'none' },
                                                            }}
                                                        >
                                                            {step.label.length > 12
                                                                ? `${step.label.substring(0, 10)}...`
                                                                : step.label}
                                                        </Box>
                                                    </Typography>
                                                </StepLabel>
                                            </Step>
                                        );
                                    })}
                                </ModernStepper>
                            </Box>

                            {/* <Slide direction="left" in={true} mountOnEnter unmountOnExit key={activeStep}>
                                <Box>
                                    <Box
                                        display="flex"
                                        alignItems="center"
                                        gap={1.5}
                                        mb={2}
                                        sx={{
                                            background: 'linear-gradient(135deg, rgba(243, 122, 63, 0.08) 0%, rgba(193, 79, 138, 0.08) 100%)',
                                            borderRadius: '12px',
                                            padding: '12px 16px',
                                            border: '1px solid rgba(243, 122, 63, 0.1)',
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                background: steps[activeStep].gradient,
                                                borderRadius: '8px',
                                                p: 0.75,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: 'white',
                                                minWidth: 36,
                                                height: 36,
                                            }}
                                        >
                                            <CurrentStepIcon sx={{ fontSize: 20 }} />
                                        </Box>
                                        <Box>
                                            <Typography
                                                variant="h6"
                                                component="h2"
                                                fontWeight="600"
                                                sx={{
                                                    fontSize: '1.25rem',
                                                    background: 'linear-gradient(135deg, #f37a3f, #c14f8a)',
                                                    backgroundClip: 'text',
                                                    WebkitBackgroundClip: 'text',
                                                    WebkitTextFillColor: 'transparent',
                                                    color: 'primary.main',
                                                    lineHeight: 1.2,
                                                }}
                                            >
                                                {steps[activeStep].label}
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                sx={{
                                                    fontSize: '0.875rem',
                                                    color: 'text.secondary',
                                                    fontWeight: 400,
                                                    mt: 0.5,
                                                }}
                                            >
                                                ({steps[activeStep].description})
                                            </Typography>
                                        </Box>

                                        <Box sx={{ ml: 'auto' }}>
                                            <Chip
                                                label={checkSectionCompletion(activeStep + 1, formData).isComplete ? "Complete ✓" : "Needs Attention"}
                                                size="small"
                                                color={checkSectionCompletion(activeStep + 1, formData).isComplete ? "success" : "warning"}
                                                variant="outlined"
                                            />
                                        </Box>
                                    </Box>
                                    {getSectionComponent()}
                                </Box>
                            </Slide> */}

                            <Slide direction="left" in={true} mountOnEnter unmountOnExit key={activeStep}>
                                <Box>
                                    {!sectionLoading && (
                                        <Box
                                            display="flex"
                                            alignItems="center"
                                            gap={1.5}
                                            mb={2}
                                            sx={{
                                                background: 'linear-gradient(135deg, rgba(243, 122, 63, 0.08) 0%, rgba(193, 79, 138, 0.08) 100%)',
                                                borderRadius: '12px',
                                                padding: '12px 16px',
                                                border: '1px solid rgba(243, 122, 63, 0.1)',
                                            }}
                                        >
                                            <Box
                                                sx={{
                                                    background: steps[activeStep].gradient,
                                                    borderRadius: '8px',
                                                    p: 0.75,
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    color: 'white',
                                                    minWidth: 36,
                                                    height: 36,
                                                }}
                                            >
                                                <CurrentStepIcon sx={{ fontSize: 20 }} />
                                            </Box>
                                            <Box>
                                                <Typography
                                                    variant="h6"
                                                    component="h2"
                                                    fontWeight="600"
                                                    sx={{
                                                        fontSize: '1.25rem',
                                                        background: 'linear-gradient(135deg, #f37a3f, #c14f8a)',
                                                        backgroundClip: 'text',
                                                        WebkitBackgroundClip: 'text',
                                                        WebkitTextFillColor: 'transparent',
                                                        color: 'primary.main',
                                                        lineHeight: 1.2,
                                                    }}
                                                >
                                                    {steps[activeStep].label}
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    sx={{
                                                        fontSize: '0.875rem',
                                                        color: 'text.secondary',
                                                        fontWeight: 400,
                                                        mt: 0.5,
                                                    }}
                                                >
                                                    ({steps[activeStep].description})
                                                </Typography>
                                            </Box>

                                            <Box sx={{ ml: 'auto' }}>
                                                <Chip
                                                    label={checkSectionCompletion(activeStep + 1, formData).isComplete ? "Complete ✓" : "Needs Attention"}
                                                    size="small"
                                                    color={checkSectionCompletion(activeStep + 1, formData).isComplete ? "success" : "warning"}
                                                    variant="outlined"
                                                />
                                            </Box>
                                        </Box>
                                    )}
                                    {getSectionComponent()}
                                </Box>
                            </Slide>

                            {/* NAVIGATION BUTTONS */}
                            <Box mt={{ xs: 3, md: 4 }} px={{ xs: 2, sm: 0 }}>
                                <Grid container spacing={{ xs: 2, sm: 3 }}>
                                    <Grid size={{ xs: 6 }}>
                                        <GradientHoverButton
                                            onClick={handleBack}
                                            disabled={activeStep === 0}
                                            startIcon={<NavigateBefore />}
                                            fullWidth
                                            sx={{
                                                padding: { xs: '6px 16px', md: '8px 24px' },
                                                fontSize: { xs: '0.875rem', md: '1rem' },
                                                height: { xs: 36, md: 42 },
                                                justifyContent: 'center',
                                            }}
                                        >
                                            Back
                                        </GradientHoverButton>
                                    </Grid>

                                    {activeStep === steps.length - 1 ? (
                                        <Grid size={{ xs: 6 }}>
                                            <GradientButton
                                                onClick={handleSubmit}
                                                disabled={loading}
                                                startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <Save />}
                                                fullWidth
                                                sx={{
                                                    padding: { xs: '6px 16px', md: '10px 20px' },
                                                    fontSize: { xs: '0.875rem', md: '1rem' },
                                                    height: { xs: 36, md: 42 },
                                                    marginTop: 0,
                                                }}
                                            >
                                                {loading
                                                    ? (isUpdateMode ? 'Updating...' : 'Saving...')
                                                    : (isUpdateMode ? 'Update Record' : 'Complete & Save Record')
                                                }
                                            </GradientButton>
                                        </Grid>
                                    ) : (
                                        <Grid size={{ xs: 6 }}>
                                            {/* <GradientButton
                                                onClick={handleSaveAndProceed}
                                                endIcon={<NavigateNext />}
                                                fullWidth
                                                sx={{
                                                    padding: { xs: '6px 16px', md: '10px 20px' },
                                                    fontSize: { xs: '0.875rem', md: '1rem' },
                                                    height: { xs: 36, md: 42 },
                                                    marginTop: 0,
                                                }}
                                            >
                                                Save & Proceed
                                            </GradientButton> */}
                                            <GradientButton
                                                onClick={handleSaveAndProceed}
                                                disabled={sectionSaving}
                                                fullWidth
                                                endIcon={
                                                    sectionSaving ? null : <NavigateNext />
                                                }
                                                sx={{
                                                    padding: { xs: '6px 16px', md: '10px 20px' },
                                                    fontSize: { xs: '0.875rem', md: '1rem' },
                                                    height: { xs: 36, md: 42 },
                                                    marginTop: 0,
                                                }}
                                            >
                                                {sectionSaving ? (
                                                    <>
                                                        <CircularProgress
                                                            size={20}
                                                            sx={{
                                                                color: 'white',
                                                                mr: 1
                                                            }}
                                                        />
                                                        Saving...
                                                    </>
                                                ) : (
                                                    'Save & Proceed'
                                                )}
                                            </GradientButton>
                                        </Grid>
                                    )}
                                </Grid>
                            </Box>

                        </StyledPaper>
                    </>
                )}
            </Container>

            {/* REPORT MODAL */}
            <Dialog
                open={openReportModal}
                onClose={handleCloseModal}
                maxWidth="lg"
                fullWidth
                PaperProps={{ sx: { height: '90vh', borderRadius: '16px' } }}
            >
                <DialogTitle sx={{
                    background: 'linear-gradient(135deg, #f37a3f, #c14f8a)',
                    color: 'white',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Visibility />
                        <Typography variant="h6">Case Record Preview</Typography>
                    </Box>
                    <IconButton onClick={handleCloseModal} sx={{ color: 'white' }}>
                        <Close />
                    </IconButton>
                </DialogTitle>
                <DialogContent sx={{ p: 0, overflow: 'hidden', backgroundColor: '#f5f5f5' }}>
                    <iframe
                        srcDoc={reportHTML}
                        style={{ width: '100%', height: '100%', border: 'none' }}
                        title="Case Record Preview"
                    />
                </DialogContent>
                <DialogActions sx={{ p: 2, gap: 2, backgroundColor: '#f5f5f5' }}>
                    {/* <GradientButton onClick={handleDownloadPDF} startIcon={<Download />}>
                        Download PDF
                    </GradientButton> */}
                    <GradientHoverButton onClick={handleCloseModal}>
                        Close
                    </GradientHoverButton>
                </DialogActions>
            </Dialog>

            {/* SNACKBAR */}
            <Snackbar
                open={notification.open}
                autoHideDuration={6000}
                onClose={() => setNotification({ ...notification, open: false })}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            >
                <Alert
                    onClose={() => setNotification({ ...notification, open: false })}
                    severity={notification.severity}
                    variant="filled"
                    sx={{ width: '100%', whiteSpace: 'pre-line' }}
                >
                    {notification.message}
                </Alert>
            </Snackbar>
        </Container>
    );
};

export default CaseRecordProforma;