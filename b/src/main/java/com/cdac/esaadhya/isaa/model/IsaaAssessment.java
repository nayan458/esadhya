package com.cdac.esaadhya.isaa.model;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import com.cdac.esaadhya.sensory_screening_checklist.model.SensoryAssessmentResult.SensoryResponse;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@Document(collection = "T_isaa_assess_result_details")
public class IsaaAssessment {

    @Id
    private String id;

    private String childId;

    private List<SensoryResponse> responses;

    private Integer score;

    private String recommendation;

    private LocalDateTime assessmentDate = LocalDateTime.now();
}
