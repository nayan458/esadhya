package com.cdac.esaadhya.aarambh.entity;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import lombok.experimental.Accessors;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.Map;

@Data
@Accessors(fluent = true)
@Document(collection = "T_AarambhAssessmentData")
public class AarambhAssessmentData {

    @Id
    private String id;

    @JsonProperty("childId")
    private String childId;

    @JsonProperty("assessmentMonth")
    private String assessmentMonth;

    @JsonProperty("assessmentSteps")
    private Map<String, AssessmentStep> assessmentSteps;

    @Data
    @Accessors(fluent = true)
    public static class AssessmentStep {

        @JsonProperty("assessmentSections")
        private Map<String, Map<String, String>> assessmentSections;

        @JsonProperty("startDate")
        private String startDate;

        @JsonProperty("updateDate")
        private String updateDate;

        @JsonProperty("endDate")
        private String endDate;

        @JsonProperty("qualitativeReport")
        private QualitativeReport qualitativeReport;
    }

    @Data
    @Accessors(fluent = true)
    public static class QualitativeReport {

        @JsonProperty("conversation")
        private String conversation;

        @JsonProperty("games")
        private String games;

        @JsonProperty("songRhyme")
        private String songRhyme;

        @JsonProperty("story")
        private String story;

        @JsonProperty("creativeActivities")
        private String creativeActivities;
    }
}
