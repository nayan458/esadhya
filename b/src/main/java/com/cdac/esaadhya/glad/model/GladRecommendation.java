package com.cdac.esaadhya.glad.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Data
@Document(collection = "t_asm_glad_recommendations")
public class GladRecommendation {

    @Id
    private String id;
    private String childId;
    private String instructorId;
    private String generalRecommendation;
    private String englishRecommendation;
    private String hindiRecommendation;
    private String mathsRecommendation;
    private String gradeLevelAssesmentReport;
    private LocalDateTime dateOfCreation;
    private LocalDateTime dateOfModification;
}
