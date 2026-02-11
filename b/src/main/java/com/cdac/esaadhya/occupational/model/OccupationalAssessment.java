// com.cdac.esaadhya.occupational.model.OccupationalAssessment.java

package com.cdac.esaadhya.occupational.model;

import java.time.LocalDateTime;

import org.bson.types.ObjectId;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Data;

@Data
@Document(collection = "t_occupational_assessment")
public class OccupationalAssessment {

	@Id
	@JsonIgnore // ✅ ADD THIS: Hide the ObjectId from JSON
	private ObjectId id;

	// ✅ ADD THIS METHOD: Custom getter to return ID as string
	@JsonProperty("id")
	public String getIdAsString() {
		return id != null ? id.toHexString() : null;
	}

	@Field("child_id")
	@JsonIgnore // ✅ ADD THIS: Hide ObjectId
	private ObjectId childId;

	// ✅ ADD THIS METHOD: Return childId as string
	@JsonProperty("childId")
	public String getChildIdAsString() {
		return childId != null ? childId.toHexString() : null;
	}

	@Field("child_reg_number")
	private String childRegNumber;

	@Field("assessment_date")
	private LocalDateTime assessmentDate;

	@Field("assessor_name")
	private String assessorName;

	@Field("assessor_id")
	@JsonIgnore // ✅ ADD THIS: Hide ObjectId
	private ObjectId assessorId;

	// ✅ ADD THIS METHOD: Return assessorId as string
	@JsonProperty("assessorId")
	public String getAssessorIdAsString() {
		return assessorId != null ? assessorId.toHexString() : null;
	}

	// Medical History - Mandatory
	@Field("medical_history")
	private MedicalHistory medicalHistory;

	// Reflex Evaluation - All fields mandatory
	@Field("reflex_evaluation")
	private ReflexEvaluation reflexEvaluation;

	// Motor Evaluation - All fields mandatory
	@Field("motor_evaluation")
	private MotorEvaluation motorEvaluation;

	// Sensory System Evaluation - All fields mandatory
	@Field("sensory_evaluation")
	private SensoryEvaluation sensoryEvaluation;

	// Functional Evaluation - All fields mandatory
	@Field("functional_evaluation")
	private FunctionalEvaluation functionalEvaluation;

	// Oro-Motor Evaluation - All fields mandatory
	@Field("oro_motor_evaluation")
	private OroMotorEvaluation oroMotorEvaluation;

	// Cognitive Perceptual Evaluation - All fields mandatory
	@Field("cognitive_perceptual_evaluation")
	private CognitivePerceptualEvaluation cognitivePerceptualEvaluation;

	// Activities of Daily Living Evaluation - All fields mandatory
	@Field("adl_evaluation")
	private AdlEvaluation adlEvaluation;

	// Play Evaluation - All fields mandatory
	@Field("play_evaluation")
	private PlayEvaluation playEvaluation;

	// Summary and Diagnosis - All mandatory
	private String summary;

	@Field("provisional_diagnosis")
	private String provisionalDiagnosis;

	@Field("management_plan")
	private String managementPlan;

	@Field("created_at")
	private LocalDateTime createdAt;

	@Field("updated_at")
	private LocalDateTime updatedAt;

	// NEW: Medical History Class
	@Data
	public static class MedicalHistory {
		@Field("chief_complaints")
		private String chiefComplaints;

		@Field("medical_family_history")
		private String medicalFamilyHistory;

		@Field("developmental_history")
		private String developmentalHistory;

		private ClinicalObservations observations;

		@Field("higher_functions")
		private HigherFunctions higherFunctions;
	}

	@Data
	public static class ClinicalObservations {
		@Field("built_nourishment")
		private StatusRemarks builtNourishment;

		@Field("hand_dominance")
		private StatusRemarks handDominance;

		@Field("activity_level")
		private StatusRemarks activityLevel;
	}

	@Data
	public static class HigherFunctions {
		private StatusRemarks vision;
		private StatusRemarks hearing;
		private StatusRemarks speech;
	}

	// Existing nested classes remain the same...
	@Data
	public static class ReflexEvaluation {
		// PRIMITIVE REFLEXES - All mandatory
		private PrimitiveReflexes primitive;

		// SPINAL REFLEXES - All mandatory
		private SpinalReflexes spinal;

		// BRAINSTEM REFLEXES - All mandatory
		private BrainstemReflexes brainstem;

		// MIDBRAIN REFLEXES - All mandatory
		private MidbrainReflexes midbrain;

		// CORTICAL-EQUILIBRIUM REACTIONS - All mandatory
		private CorticalEquilibriumReflexes corticalEquilibrium;

		// AUTOMATIC REACTIONS - All mandatory
		private AutomaticReflexes automaticReactions;
	}

	@Data
	public static class PrimitiveReflexes {
		private ReflexWithRange rooting; // (0-3 M)
		private ReflexWithRange sucking; // (0-2/5 M)
		private ReflexWithRange palmarGrasp; // (0-4 M)
		private ReflexWithRange plantarGrasp; // (0-2 M)
	}

	@Data
	public static class SpinalReflexes {
		private ReflexWithRange flexorWithdrawal; // (0-2 M)
		private ReflexWithRange extensorThrust; // (0-2 M)
		private ReflexWithRange crossedExtension; // (0-2 M)
	}

	@Data
	public static class BrainstemReflexes {
		private ReflexWithRange atnr; // (0-6 M)
		private ReflexWithRange stnr; // (0-6 M)
		private ReflexWithRange tlr; // (0-6 M)
		private ReflexWithRange positiveSupportingReaction; // (3-8 M)
		private ReflexWithRange negativeSupportingReaction; // (3-8 M)
	}

	@Data
	public static class MidbrainReflexes {
		private ReflexWithRange neckRighting; // (0-6 M)
		private ReflexWithRange bodyRightingOnBody; // (6M -5 Yrs)
		private ReflexWithRange bodyRightingOnHead; // (6M -5 Yrs)
		private ReflexWithRange labyrinthineRighting; // (>2-6 M)
		private ReflexWithRange opticalRighting; // (>2-6M)
	}

	@Data
	public static class CorticalEquilibriumReflexes {
		private ReflexWithRange prone; // (>6 M)
		private ReflexWithRange supine; // (>-7-8 M)
		private ReflexWithRange quadruped; // (>-9-12 M)
		private ReflexWithRange sitting; // (>- 7/8 M)
		private ReflexWithRange standing; // (12-21 M)
		private ReflexWithRange staggering; // (>-15-18 M)
	}

	@Data
	public static class AutomaticReflexes {
		private ReflexWithRange moros; // (0-6M)
		private ReflexWithRange landaus; // (6 -18/24 M)
		private ReflexWithRange protectiveExtension; // (> 6-9 M)
	}

	@Data
	public static class MotorEvaluation {
		// All motor evaluation fields mandatory
		private MuscleTone muscleTone;
		private RangeOfMotion rangeOfMotion;
		private MusclePower musclePower;
		private Coordination coordination;
		private AssociatedMovements associatedMovements;
		private InvoluntaryMovements involuntaryMovements;
		private ReflexesDTRS reflexesDTRS;
		private Clonus clonus;
		private TightnessContractureDeformity tightnessContractureDeformity;
		private ShorteningWasting shorteningWasting;
		private StatusRemarks balanceEvaluation;
		private StatusRemarks sensation;
		private StatusRemarks postureGaitEvaluation;
	}

	@Data
	public static class MuscleTone {
		private LeftRightRemarks upperExtremity;
		private LeftRightRemarks lowerExtremity;
	}

	@Data
	public static class RangeOfMotion {
		private LeftRightRemarks upperExtremity;
		private LeftRightRemarks lowerExtremity;
	}

	@Data
	public static class MusclePower {
		private LeftRightRemarks upperExtremity;
		private LeftRightRemarks lowerExtremity;
	}

	@Data
	public static class Coordination {
		private LeftRightRemarks eyeHand;
		private LeftRightRemarks handToHand;
		private LeftRightRemarks handToMouth;
		private LeftRightRemarks heelToKnee;
		private LeftRightRemarks lowerExtremity;
		private LeftRightRemarks footToObject;
		private LeftRightRemarks footToFoot;
	}

	@Data
	public static class AssociatedMovements {
		private LeftRightRemarks upperExtremity;
		private LeftRightRemarks lowerExtremity;
	}

	@Data
	public static class InvoluntaryMovements {
		private LeftRightRemarks upperExtremity;
		private LeftRightRemarks lowerExtremity;
	}

	@Data
	public static class ReflexesDTRS {
		private LeftRightRemarks biceps;
		private LeftRightRemarks triceps;
		private LeftRightRemarks supinator;
		private LeftRightRemarks knee;
		private LeftRightRemarks ankle;
	}

	@Data
	public static class Clonus {
		private LeftRightRemarks patellar;
		private LeftRightRemarks ankle;
	}

	@Data
	public static class TightnessContractureDeformity {
		private LeftRightRemarks upperExtremity;
		private LeftRightRemarks lowerExtremity;
	}

	@Data
	public static class ShorteningWasting {
		private LeftRightRemarks upperExtremity;
		private LeftRightRemarks lowerExtremity;
	}

	@Data
	public static class SensoryEvaluation {
		private StatusRemarks visual;
		private StatusRemarks auditory;
		private StatusRemarks olfactory;
		private StatusRemarks gustatory;
		private StatusRemarks tactile;
		private StatusRemarks proprioceptive;
		private StatusRemarks vestibular;
	}

	@Data
	public static class FunctionalEvaluation {
		private GrossMotorSkills grossMotorSkills;
		private FineMotorSkills fineMotorSkills;
	}

	@Data
	public static class GrossMotorSkills {
		private StatusRemarks neckControl;
		private StatusRemarks comingUpToSit;
		private StatusRemarks sitting;
		private StatusRemarks creeping;
		private StatusRemarks crawling;
		private StatusRemarks squatting;
		private StatusRemarks kneeling;
		private StatusRemarks standing;
		private StatusRemarks stooping;
		private StatusRemarks walking;
		private StatusRemarks stairClimbingUpstairs;
		private StatusRemarks stairClimbingDownstairs;
	}

	@Data
	public static class FineMotorSkills {
		private ReachSkills reach;
		private GraspSkills grasp;
		private PrehensionSkills prehension;
		private InHandManipulationSkills inHandManipulation;
		private LeftRightRemarks release;
		private StrengthSkills strength;
		private LeftRightRemarks handwritingSkills;
	}

	@Data
	public static class ReachSkills {
		private LeftRightRemarks forwards;
		private LeftRightRemarks backwards;
		private LeftRightRemarks sidewards;
		private LeftRightRemarks upwards;
		private LeftRightRemarks downwards;
	}

	@Data
	public static class GraspSkills {
		private LeftRightRemarks palmar;
		private LeftRightRemarks cylindrical;
		private LeftRightRemarks spherical;
		private LeftRightRemarks hook;
		private LeftRightRemarks span;
	}

	@Data
	public static class PrehensionSkills {
		private LeftRightRemarks pulpToPulp; // (pincer)
		private LeftRightRemarks tipToTip; // (fine pincer)
		private LeftRightRemarks keyPinch; // (lateral pinch)
		private LeftRightRemarks medialTripod;
		private LeftRightRemarks lateralTripod;
		private LeftRightRemarks opponence;
		private LeftRightRemarks cascading;
	}

	@Data
	public static class InHandManipulationSkills {
		private LeftRightRemarks translation;
		private LeftRightRemarks rotation;
		private LeftRightRemarks shift;
	}

	@Data
	public static class StrengthSkills {
		private LeftRightRemarks gripStrength;
		private LeftRightRemarks pinchStrength;
	}

	@Data
	public static class OroMotorEvaluation {
		private StatusRemarks innerOralStatus;
		private StatusRemarks outerOralStatus;
		private StatusRemarks oroMotorAbilities;
	}

	@Data
	public static class CognitivePerceptualEvaluation {
		private StatusRemarks attentionConcentration;
		private StatusRemarks orientation;
		private StatusRemarks memory;
		private StatusRemarks conceptFormation; // (Shape, Size, Color & Number)
		private StatusRemarks figureGroundPerception;
		private StatusRemarks bodyScheme;
		private StatusRemarks judgment;
		private StatusRemarks planningOrganization;
		private StatusRemarks problemSolving;
	}

	@Data
	public static class AdlEvaluation {
		private StatusRemarks selfCare;
		private StatusRemarks mobility;
		private StatusRemarks communication;
		private StatusRemarks environmentalManipulation;
		private StatusRemarks homeManagement;
		private StatusRemarks communityLivingSkills;
	}

	@Data
	public static class PlayEvaluation {
		private StatusRemarks typeStageOfPlay;
		private StatusRemarks durationOfPlaySession;
	}

	// Helper Classes
	@Data
	public static class StatusRemarks {
		private String status;
		private String remarks;
	}

	@Data
	public static class LeftRightRemarks {
		private String right;
		private String left;
		private String remarks;
	}

	@Data
	public static class ReflexWithRange {
		private String fieldName;
		private String ageRange;
		private String status;
		private String remarks;
	}
}
