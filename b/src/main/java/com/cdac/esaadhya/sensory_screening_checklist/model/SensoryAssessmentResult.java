package com.cdac.esaadhya.sensory_screening_checklist.model;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@Document(collection = "T_sensory_assess_result_details")
public class SensoryAssessmentResult {

    @Id
    private String id;

    private String childId;

    private List<SensoryResponse> responses;

    private LocalDateTime assessmentDate = LocalDateTime.now();

    @Data
    public static class SensoryResponse {
        private String subsecid;
        private String option;
    }
}
