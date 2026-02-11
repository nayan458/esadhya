package com.cdac.esaadhya.glad.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class GladRecommendationDTO {
    
	@NotBlank(message = "Child ID is required")
    @Size(min = 5, max = 50, message = "Child ID must be between 5 and 50 characters")
    private String childId;

    @NotBlank(message = "Instructor ID is required")
    @Size(min = 5, max = 50, message = "Instructor ID must be between 5 and 50 characters")
    private String instructorId;
    
    @NotBlank(message = "General recommendation must not empty")
    @Size(max = 500, message = "General recommendation must not exceed 500 characters")
    private String generalRecommendation;
    
    @NotBlank(message = "English recommendation must not empty")
    @Size(max = 500, message = "English recommendation must not exceed 500 characters")
    private String englishRecommendation;
    
    @NotBlank(message = "Hindi recommendation must not empty")
    @Size(max = 500, message = "Hindi recommendation must not exceed 500 characters")
    private String hindiRecommendation;
    
    @NotBlank(message = "Maths recommendation must not empty")
    @Size(max = 500, message = "Maths recommendation must not exceed 500 characters")
    private String mathsRecommendation;
    
    @NotBlank(message = "Grade level assessment must not empty")
    @Size(max = 1000, message = "Grade level assessment report must not exceed 1000 characters")
    private String gradeLevelAssesmentReport;

    @PastOrPresent(message = "Creation date cannot be in the future")
    private LocalDateTime dateOfCreation;

    @PastOrPresent(message = "Modification date cannot be in the future")
    private LocalDateTime dateOfModification;
}