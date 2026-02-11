package com.cdac.esaadhya.ChildCaseRecord.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "t_child_case_records")
public class ChildCaseRecord {
    
    @Id
    private String id;
    
    // Basic Child Information
    private String childId;
    private String registrationNo;
    private String fullname;
    
    // Section 1: Identification
    private IdentificationSection identification;
    
    // Section 2: Demographics
    private DemographicsSection demographics;
    
    // Section 3: Case History
    private CaseHistorySection caseHistory;
    
    // Section 4: Medical & Developmental History
    private MedicalDevelopmentalSection medicalDevelopmental;
    
    // Section 5: Social & Environmental History
    private SocialEnvironmentalSection socialEnvironmental;
    
    // Section 6: Assessment
    private AssessmentSection assessment;
    
    // Metadata
    private Metadata metadata;
    
    // ==================== INNER CLASSES ====================
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class IdentificationSection {
        private String assessmentdate;
        private String informant;
        private String education;
        private String refBy;
        private String occupation;
        private String languagespoken;
        private String otherlanguagespoken;
    }
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class DemographicsSection {
        private String fathername;
        private String mothername;
        private String localaddress;
        private String permannentaddress;
        private String fathereducation;
        private String mothereducation;
        private String fatheroccupation;
        private String motheroccupation;
        private String familyincome;
    }
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class CaseHistorySection {
        private List<String> purposeOfVisit;
        private String purposeOfVisitOther;
        private String previousConsultationsTaken;
        private String consultationNature;
        private String consultationName;
        private String consultationNameOther;
        private String treatmentUndergone;
        private List<String> treatmentType;
        private List<String> therapyType;
        private String therapyTypeOther;
        private List<PresentingComplaint> presentingComplaintsTable;
        private String historyOfPresentCondition;
        
        @Data
        @NoArgsConstructor
        @AllArgsConstructor
        public static class PresentingComplaint {
            private String verbatim;
            private String onset;
            private String duration;
        }
    }
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class MedicalDevelopmentalSection {
        // Pre-Conceptional
        private String chromosomalAberrations;
        private String chromosomalAberrationsDesc;
        private String geneticAberrations;
        private String geneticAberrationsDesc;
        private String consanguinity;
        private String consanguinityDesc;
        private String rhIncompatibility;
        private String rhIncompatibilityDesc;
        
        // Prenatal
        private String pregnancyType;
        private String pregnancyPlannedDetails;
        private String ageAtConception;
        private String attemptedAbortion;
        private String threatenedAbortion;
        private String antenatalCheckups;
        private String nutritionDuringPregnancy;
        private String hypertension;
        private String diabetes;
        private String psychologicalTrauma;
        private String prenatalJaundice;
        private String fetalMovements;
        private String fetalMovementsRemarks;
        private String prenatalAccidents;
        private String amnioticFluid;
        private String prenatalInfections;
        private List<String> prenatalInfectionTypes;
        private String irradiationExposure;
        private String bleedingLatePregnancy;
        private String nicotineExposure;
        private String alcoholExposure;
        private String harmfulMedication;
        
        // Natal/Neonatal
        private String deliveryPlace;
        private String deliveryPlaceOthers;
        private String term;
        private String deliveryConductedBy;
        private String labourDuration;
        private String labourInduction;
        private String deliveryTypeDetailed;
        private String abnormalPresentation;
        private String prolapsedCord;
        private String cordAroundNeck;
        private String birthCry;
        private String birthWeightCategory;
        private String birthWeightSpecify;
        private String babyColor;
        private String babyColorSpecify;
        private String respiratoryDistress;
        private String multiplePregnancies;
        private String multiplePregnanciesSpecify;
        private String neonatalInfections;
        private String neonatalFeedingProblems;
        private String neonatalConvulsions;
        private String neonatalJaundice;
        private String neonatalSignificantInjury;
        private String breastFeeding;
        private String breastFeedingRemarks;
        private String separationFromMother;
        private String apgarScore;
        
        // Postnatal
        private String postnatalInfections;
        private String postnatalInfectionsRemarks;
        private String postnatalJaundice;
        private String postnatalJaundiceRemarks;
        private String thyroidDysfunction;
        private String thyroidDysfunctionRemarks;
        private String postnatalConvulsions;
        private String postnatalConvulsionsRemarks;
        private String significantHeadInjury;
        private String significantHeadInjuryRemarks;
        private String nutritionalDisorders;
        private String nutritionalDisordersRemarks;
        
        // Pedigree Chart
        private String pedigreeChart; // Base64 string
        private String pedigreeChartName;
        private String pedigreeChartType;
        private Long pedigreeChartSize;
        
        // Developmental History
        private String headControl;
        private String headControlRemarks;
        private String rolling;
        private String rollingRemarks;
        private String independentSitting;
        private String independentSittingRemarks;
        private String crawling;
        private String crawlingRemarks;
        private String walking;
        private String walkingRemarks;
        private String bilateralHoldingToys;
        private String bilateralHoldingToysRemarks;
        private String holdingSmallItems;
        private String holdingSmallItemsRemarks;
        private String scribblingCrayon;
        private String scribblingCrayonRemarks;
        private String stacks3to5Blocks;
        private String stacks3to5BlocksRemarks;
        private String stacks5to7Blocks;
        private String stacks5to7BlocksRemarks;
        private String hearingScreening;
        private String hearingScreeningRemarks;
        private String babbling;
        private String babblingRemarks;
        private String firstWords;
        private String firstWordsRemarks;
        private String twoWordPhrases;
        private String twoWordPhrasesRemarks;
        private String sentenceFormation;
        private String sentenceFormationRemarks;
        private String smilesAtOthers;
        private String smilesAtOthersRemarks;
        private String respondsToName;
        private String respondsToNameRemarks;
        private String feedsSelf;
        private String feedsSelfRemarks;
        private String dressesSelf;
        private String dressesSelfRemarks;
        private String toiletControl;
        private String toiletControlRemarks;
        
        // Regression
        private String cognitiveRegression;
        private String cognitiveRegressionRemarks;
        private String motorRegression;
        private String motorRegressionRemarks;
        private String speechLanguageRegression;
        private String speechLanguageRegressionRemarks;
        private String socialRegression;
        private String socialRegressionRemarks;
        private String regressionAge;
        private String regressionReasons;
        
        // Past Medical History
        private String significantMedicalIllness;
        private String significantMedicalIllnessRemarks;
        private String significantSurgicalIllness;
        private String significantSurgicalIllnessRemarks;
        private String significantPsychologicalIllness;
        private String significantPsychologicalIllnessRemarks;
        private String medicationAllergy;
        private String medicationAllergyRemarks;
        
        // Medical Health Issues
        private String physicaldeformity;
        private String physicaldeformityRemarks;
        private String sensoryimpairments;
        private String sensoryimpairmentsRemarks;
        private String fits;
        private String fitsRemarks;
    }
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class SocialEnvironmentalSection {
        // Family History
        private String typeOfFamily;
        private String typeOfFamilyOthers;
        private String familyHistoryDelayDisability;
        private String familyHistoryDelayDisabilityRemarks;
        private String familyAutism;
        private String familyAutismRemarks;
        private String familyHearingProblems;
        private String familyHearingProblemsRemarks;
        private String familyLearningDisabilities;
        private String familyLearningDisabilitiesRemarks;
        private String familyLocomotorProblems;
        private String familyLocomotorProblemsRemarks;
        private String familyIntellectualDisability;
        private String familyIntellectualDisabilityRemarks;
        private String familyMentalIllness;
        private String familyMentalIllnessRemarks;
        private String familySeizures;
        private String familySeizuresRemarks;
        private String familySpeechProblems;
        private String familySpeechProblemsRemarks;
        private String familyVisualProblems;
        private String familyVisualProblemsRemarks;
        private String genogram;
        private String genogramRemarks;
        private String familyConsanguinity;
        private String familyConsanguinityRemarks;
        
        // Home Environment
        private String familyInvolvementPersonalNeeds;
        private String familyInvolvementEducation;
        private String familyInvolvementPlayLeisure;
        private String neighborhoodVisitsToFamily;
        private String familyVisitsOutside;
        private String extendedFamilySupport;
        private String negativeNeighborhoodIssues;
        private String negativeNeighborhoodIssuesRemarks;
        private String positiveNeighborhoodIssues;
        private String positiveNeighborhoodIssuesRemarks;
        
        // School History
        private String educationalHistory;
        private String ageOfAdmission;
        private String typeOfSchooling;
        private String discontinuedSchooling;
        private String reasonDiscontinuing;
        private String teacherReport;
        private String overallAcademicPerformance;
        
        // Play History
        private String playBehaviour;
        private String observesOthersPlaying;
        private String involvementInPlay;
        
        // Menstrual History
        private String menstrualHistoryApplicable;
        private String attainedMenarche;
        private String ageOfMenarche;
        private String periodicity;
        private String menstrualSignificantDetails;
        
        // Vocational History
        private String occupationalHistoryClient;
        private String vocationalTraining;
        private String employmentStatus;
    }
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class AssessmentSection {
        // Motor Assessment
        private String grossMotor;
        private String grossMotorRemarks;
        private String fineMotor;
        private String fineMotorRemarks;
        
        // Self-Help Assessment
        private String overallSelfHelp;
        private String overallSelfHelpRemarks;
        private String drinking;
        private String drinkingRemarks;
        private String eating;
        private String eatingRemarks;
        private String toileting;
        private String toiletingRemarks;
        private String brushing;
        private String brushingRemarks;
        private String undressing;
        private String undressingRemarks;
        private String dressing;
        private String dressingRemarks;
        private String bathing;
        private String bathingRemarks;
        private String grooming;
        private String groomingRemarks;
        private String selfHelpOtherInfo;
        
        // Social Assessment
        private String receptiveLanguage;
        private String receptiveLanguageRemarks;
        private String expressiveLanguage;
        private String expressiveLanguageRemarks;
        private String socialBehaviour;
        private String socialBehaviourRemarks;
        private String neighbourhoodInteraction;
        private String neighbourhoodInteractionRemarks;
        private String socialOtherInfo;
        
        // Pre-Academics Assessment
        private String preAcademicsStatus;
        private String preAcademicsStatusRemarks;
        private String colour;
        private String colourRemarks;
        private String shape;
        private String shapeRemarks;
        private String size;
        private String sizeRemarks;
        private String gender;
        private String genderRemarks;
        private String bodyParts;
        private String bodyPartsRemarks;
        private String fruits;
        private String fruitsRemarks;
        private String vegetables;
        private String vegetablesRemarks;
        private String animals;
        private String animalsRemarks;
        private String vehicles;
        private String vehiclesRemarks;
        private String pictureReading;
        private String preAcademicsOtherInfo;
        
        // Reading Assessment
        private String overallReadingStatus;
        private String overallReadingStatusRemarks;
        private String alphabets;
        private String alphabetsRemarks;
        private String words;
        private String wordsRemarks;
        private String sentences;
        private String sentencesRemarks;
        private String paragraphs;
        private String paragraphsRemarks;
        private String comprehension;
        private String comprehensionRemarks;
        private String readingOtherInfo;
        
        // Writing Assessment
        private String overallWritingStatus;
        private String overallWritingStatusRemarks;
        private String writingAbility;
        private String writingAbilityRemarks;
        private String tracing;
        private String tracingRemarks;
        private String copying;
        private String copyingRemarks;
        private String wordWriting;
        private String wordWritingRemarks;
        private String sentenceWriting;
        private String sentenceWritingRemarks;
        private String paragraphWriting;
        private String paragraphWritingRemarks;
        private String writingOtherInfo;
        
        // Arithmetic Assessment
        private String overallArithmeticStatus;
        private String overallArithmeticStatusRemarks;
        private String meaningfulCounting;
        private String meaningfulCountingRemarks;
        private String addition;
        private String additionRemarks;
        private String subtraction;
        private String subtractionRemarks;
        private String multiplication;
        private String multiplicationRemarks;
        private String division;
        private String divisionRemarks;
        private String statementProblems;
        private String statementProblemsRemarks;
        private String time;
        private String timeRemarks;
        private String money;
        private String moneyRemarks;
        private String measurement;
        private String measurementRemarks;
        private String arithmeticOtherInfo;
    }
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Metadata {
        private String submittedBy;
        private LocalDateTime submissionDate;
        private LocalDateTime lastUpdated;
        private String status; // 'draft', 'completed', 'submitted'
        private Integer totalSections;
        private Integer completedSections;
        private Integer completionPercentage;
        private List<String> completedSectionNames;
    }
}