// com.cdac.esaadhya.speech.model.SpeechAssessment.java

package com.cdac.esaadhya.speech.model;

import java.time.LocalDateTime;
import java.util.Map;

import org.bson.types.ObjectId;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Data;

@Data
@Document(collection = "t_speech_assessment")
public class SpeechAssessment {

    @Id
    @JsonIgnore
    private ObjectId id;

    @JsonProperty("id")
    public String getIdAsString() {
        return id != null ? id.toHexString() : null;
    }

    @Field("child_id")
    @JsonIgnore
    private ObjectId childId;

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
    @JsonIgnore
    private ObjectId assessorId;

    @JsonProperty("assessorId")
    public String getAssessorIdAsString() {
        return assessorId != null ? assessorId.toHexString() : null;
    }

    // Complaints Section
    private String complaints;
    
    @Field("significant_history")
    private String significantHistory;
    
    @Field("treatment_history")
    private String treatmentHistory;

    // Language Input Section
    @Field("language_input")
    private LanguageInput languageInput;

    // Speech Mechanism Section
    @Field("speech_mechanism")
    private SpeechMechanism speechMechanism;

    // Hearing Assessment Section
    @Field("hearing_assessment")
    private HearingAssessment hearingAssessment;

    // Developmental Milestones Section
    @Field("developmental_milestones")
    private DevelopmentalMilestones developmentalMilestones;

    // Speech Characteristics Section
    @Field("speech_characteristics")
    private SpeechCharacteristics speechCharacteristics;

    // Language Assessment Section
    @Field("language_assessment")
    private LanguageAssessment languageAssessment;

    // Play Development Section
    @Field("play_development")
    private PlayDevelopment playDevelopment;

    // Clinical Impression & Intervention
    @Field("clinical_impression")
    private String clinicalImpression;
    
    @Field("intervention_plan")
    private String interventionPlan;

    @Field("created_at")
    private LocalDateTime createdAt;

    @Field("updated_at")
    private LocalDateTime updatedAt;

    // ===== NESTED CLASSES LanguageInput =====

    @Data
    public static class LanguageInput {
        @Field("home_language")
        private String homeLanguage;
        
        @Field("school_language")
        private String schoolLanguage;
        
        @Field("preferred_language")
        private String preferredLanguage;
        
        @Field("multilingual_exposure")
        private String multilingualExposure;
        
        @Field("language_environment")
        private String languageEnvironment;
        
        @Field("languages_exposed")
        private String languagesExposed;
        
        @Field("languages_exposed_details")
        private String languagesExposedDetails;
        
        @Field("number_of_models")
        private String numberOfModels;
        
        @Field("model_child_interaction")
        private String modelChildInteraction;
        
        @Field("interaction_quantity")
        private String interactionQuantity;
        
        @Field("quantity_details")
        private String quantityDetails;
        
        @Field("interaction_quality")
        private String interactionQuality;
        
        @Field("quality_details")
        private String qualityDetails;
        
        @Field("behaviors_observed")
        private String behaviorsObserved;
    }

    // ===== SPEECH MECHANISM - COMPLETELY RESTRUCTURED =====
    @Data
    public static class SpeechMechanism {
        private LipsMechanism lips;
        private TongueMechanism tongue;
        private TeethMechanism teeth;
        
        @Field("hard_palate")
        private HardPalateMechanism hardPalate;
        
        @Field("soft_palate")
        private SoftPalateMechanism softPalate;
        
        private JawMechanism jaw;
    }

    @Data
    public static class LipsMechanism {
        private MechanismDetail protruding;
        private MechanismDetail retracting;
        private MechanismDetail spreading;
        private MechanismDetail rounding;
        
        @Field("additional_option")
        private String additionalOption;
        
        @Field("general_observations")
        private String generalObservations;
    }

    @Data
    public static class TongueMechanism {
        @Field("pulling_out")
        private MechanismDetail pullingOut;
        
        @Field("taking_back")
        private MechanismDetail takingBack;
        
        @Field("lifting_up")
        private MechanismDetail liftingUp;
        
        @Field("moving_to_side")
        private MechanismDetail movingToSide;
        
        @Field("additional_option")
        private String additionalOption;
        
        @Field("general_observations")
        private String generalObservations;
    }

    @Data
    public static class TeethMechanism {
        private MechanismDetail structure;
        
        @Field("ability_to_chew")
        private MechanismDetail abilityToChew;
        
        private MechanismDetail alignment;
        private MechanismDetail occlusion;
        private MechanismDetail spacing;
        
        @Field("additional_option")
        private String additionalOption;
        
        @Field("general_observations")
        private String generalObservations;
    }

    @Data
    public static class HardPalateMechanism {
        private MechanismDetail structure;
        
        @Field("hard_palate_function")
        private MechanismDetail hardPalateFunction;
        
        @Field("additional_option")
        private String additionalOption;
        
        @Field("general_observations")
        private String generalObservations;
    }

    @Data
    public static class SoftPalateMechanism {
        private MechanismDetail structure;
        
        @Field("movement_during_production")
        private MechanismDetail movementDuringProduction;
        
        @Field("additional_option")
        private String additionalOption;
        
        @Field("general_observations")
        private String generalObservations;
    }

    @Data
    public static class JawMechanism {
        private MechanismDetail structure;
        
        @Field("jaw_function")
        private MechanismDetail jawFunction;
        
        @Field("ability_to_swallow")
        private MechanismDetail abilityToSwallow;
        
        @Field("ability_to_suck_through_straw")
        private MechanismDetail abilityToSuckThroughStraw;
        
        @Field("ability_to_blow")
        private MechanismDetail abilityToBlow;
        
        @Field("additional_option")
        private String additionalOption;
        
        @Field("general_observations")
        private String generalObservations;
    }

    @Data
    public static class MechanismDetail {
        private String status;
        private String observations;
    }

    // ===== HEARING ASSESSMENT - COMPLETELY RESTRUCTURED =====
    @Data
    public static class HearingAssessment {
        @Field("general_observations")
        private String generalObservations;
        
        @Field("at_birth")
        private AtBirthHearing atBirth;
        
        @Field("three_months")
        private ThreeMonthsHearing threeMonths;
        
        @Field("six_months")
        private SixMonthsHearing sixMonths;
        
        @Field("nine_months_one_year")
        private NineMonthsOneYearHearing nineMonthsOneYear;
        
        @Field("two_half_to_four_years")
        private TwoHalfToFourYearsHearing twoHalfToFourYears;
        
        @Field("hearing_loss")
        private String hearingLoss;
        
        @Field("hearing_loss_observations")
        private String hearingLossObservations;
        
        private String diagnosis;
        
        @Field("hearing_diagnosis")
        private String hearingDiagnosis;
        
        @Field("auditory_test_details")
        private String auditoryTestDetails;
        
        @Field("pure_tone_audiometry")
        private TestResult pureToneAudiometry;
        
        @Field("impedance_audiometry")
        private TestResult impedanceAudiometry;
        
        private TestResult abr;
        private TestResult oae;
        private TestResult assr;
        
        @Field("amplification_advised")
        private String amplificationAdvised;
        
        @Field("amplification_advised_observations")
        private String amplificationAdvisedObservations;
        
        @Field("auditory_localisation")
        private String auditoryLocalisation;
        
        @Field("auditory_localisation_observations")
        private String auditoryLocalisationObservations;
        
        @Field("discrimination_ability")
        private String discriminationAbility;
        
        @Field("discrimination_ability_observations")
        private String discriminationAbilityObservations;
        
        @Field("auditory_closure")
        private String auditoryClosure;
        
        @Field("auditory_closure_observations")
        private String auditoryClosureObservations;
        
        @Field("other_sensory_modalities")
        private String otherSensoryModalities;
        
        @Field("other_sensory_modalities_observations")
        private String otherSensoryModalitiesObservations;
        
        @Field("motor_aspects")
        private String motorAspects;
        
        @Field("motor_aspects_observations")
        private String motorAspectsObservations;
    }

    @Data
    public static class AtBirthHearing {
        @Field("awaken_at_loud_sounds")
        private HearingResponse awakenAtLoudSounds;
        
        @Field("startle_or_cry_at_noises")
        private HearingResponse startleOrCryAtNoises;
        
        @Field("listen_to_speech")
        private HearingResponse listenToSpeech;
    }

    @Data
    public static class ThreeMonthsHearing {
        @Field("listen_to_soft_sounds")
        private HearingResponse listenToSoftSounds;
        
        @Field("recognise_mother_voice")
        private HearingResponse recogniseMotherVoice;
        
        @Field("stop_playing_and_listen")
        private HearingResponse stopPlayingAndListen;
        
        @Field("turn_toward_speaker")
        private HearingResponse turnTowardSpeaker;
    }

    @Data
    public static class SixMonthsHearing {
        @Field("respond_to_no_and_name")
        private HearingResponse respondToNoAndName;
        
        @Field("turn_head_toward_sound")
        private HearingResponse turnHeadTowardSound;
    }

    @Data
    public static class NineMonthsOneYearHearing {
        @Field("search_for_new_sounds")
        private HearingResponse searchForNewSounds;
        
        @Field("turn_to_look_when_called")
        private HearingResponse turnToLookWhenCalled;
        
        @Field("respond_to_requests")
        private HearingResponse respondToRequests;
    }

    @Data
    public static class TwoHalfToFourYearsHearing {
        @Field("notice_sounds")
        private HearingResponse noticeSounds;
        
        @Field("hear_tv_at_same_loudness")
        private HearingResponse hearTVAtSameLoudness;
        
        @Field("hear_from_another_room")
        private HearingResponse hearFromAnotherRoom;
    }

    @Data
    public static class HearingResponse {
        private String response;
        private String observations;
    }

    @Data
    public static class TestResult {
        private String results;
    }

    // ===== DEVELOPMENTAL MILESTONES - RESTRUCTURED =====
    @Data
    public static class DevelopmentalMilestones {
        @Field("reflexive_utterances")
        private String reflexiveUtterances;
        
        private String babbling;
        private String jargon;
        
        @Field("first_words")
        private String firstWords;
        
        private String phrases;
        
        @Field("sentence_level")
        private String sentenceLevel;
    }

    // ===== SPEECH CHARACTERISTICS - RESTRUCTURED =====
    @Data
    public static class SpeechCharacteristics {
        private VoiceCharacteristic pitch;
        private VoiceCharacteristic loudness;
        private VoiceCharacteristic quality;
        private FluencyCharacteristic fluency;
        private ArticulationCharacteristic articulation;
    }

    @Data
    public static class VoiceCharacteristic {
        private String status;
        private String remarks;
    }

    @Data
    public static class FluencyCharacteristic {
        private String status;
        private String remarks;
    }

    @Data
    public static class ArticulationCharacteristic {
        private String errors;
    }

    // ===== LANGUAGE ASSESSMENT - RESTRUCTURED =====
    @Data
    public static class LanguageAssessment {
        @Field("lat_delay")
        private String latDelay;
        
        @Field("receptive_level")
        private String receptiveLevel;
        
        @Field("expressive_level")
        private String expressiveLevel;
        
        @Field("mode_of_expression")
        private String modeOfExpression;
        
        @Field("communicative_functions")
        private String communicativeFunctions;
        
        @Field("topic_initiation")
        private String topicInitiation;
        
        @Field("turn_taking")
        private String turnTaking;
        
        @Field("topic_maintenance")
        private String topicMaintenance;
        
        @Field("comprehensive_notes")
        private String comprehensiveNotes;
    }

    // ===== PLAY DEVELOPMENT - RESTRUCTURED =====
    @Data
    public static class PlayDevelopment {
        @Field("session_length")
        private String sessionLength;
        
        @Field("attention_span")
        private String attentionSpan;
        
        @Field("exploratory_play")
        private String exploratoryPlay;
        
        @Field("pretend_play")
        private String pretendPlay;
        
        @Field("relational_play")
        private String relationalPlay;
        
        @Field("constructive_play")
        private String constructivePlay;
        
        @Field("social_interaction")
        private String socialInteraction;
    }
}
