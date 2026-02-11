package com.cdac.esaadhya.glad.service;

import com.cdac.esaadhya.glad.dto.GladRecommendationDTO;
import com.cdac.esaadhya.glad.model.GladRecommendation;
import com.cdac.esaadhya.glad.repository.GladRecommendationRepository;
import com.cdac.esaadhya.glad.exception.ResourceNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class GladRecommendationService {

	@Autowired
	private GladRecommendationRepository gladRecommendationRepository;

	// Method to convert DTO to Entity
	private GladRecommendation convertToEntity(GladRecommendationDTO dto) {
		GladRecommendation recommendation = new GladRecommendation();
		recommendation.setChildId(dto.getChildId());
		recommendation.setInstructorId(dto.getInstructorId());
		recommendation.setGeneralRecommendation(dto.getGeneralRecommendation());
		recommendation.setEnglishRecommendation(dto.getEnglishRecommendation());
		recommendation.setHindiRecommendation(dto.getHindiRecommendation());
		recommendation.setMathsRecommendation(dto.getMathsRecommendation());
		recommendation.setGradeLevelAssesmentReport(dto.getGradeLevelAssesmentReport());
		return recommendation;
	}

	public GladRecommendation saveRecommendation(GladRecommendationDTO recommendationDTO) {
		// Check if a recommendation with the same childId already exists
		boolean exists = gladRecommendationRepository.existsByChildId(recommendationDTO.getChildId());
		if (exists) {
			throw new IllegalArgumentException(
					"Data for childId: " + recommendationDTO.getChildId() + " is already present.");
		}

		// Proceed with saving if no duplicate is found
		GladRecommendation recommendation = convertToEntity(recommendationDTO);
		recommendation.setDateOfCreation(LocalDateTime.now());
		recommendation.setDateOfModification(LocalDateTime.now());
		return gladRecommendationRepository.save(recommendation);
	}

	public GladRecommendation updateRecommendation(String childId, String instructorId,
			GladRecommendationDTO recommendationDTO) {
		GladRecommendation existingRecommendation = gladRecommendationRepository.findByChildIdAndInstructorId(childId,
				instructorId);

		if (existingRecommendation == null) {
			throw new ResourceNotFoundException(
					"Recommendation not found for childId: " + childId + " and instructorId: " + instructorId);
		}

		// Update only the fields from DTO
		existingRecommendation.setGeneralRecommendation(recommendationDTO.getGeneralRecommendation());
		existingRecommendation.setEnglishRecommendation(recommendationDTO.getEnglishRecommendation());
		existingRecommendation.setHindiRecommendation(recommendationDTO.getHindiRecommendation());
		existingRecommendation.setMathsRecommendation(recommendationDTO.getMathsRecommendation());
		existingRecommendation.setGradeLevelAssesmentReport(recommendationDTO.getGradeLevelAssesmentReport());
		existingRecommendation.setDateOfModification(LocalDateTime.now());

		return gladRecommendationRepository.save(existingRecommendation);
	}

	public List<GladRecommendation> getRecommendationsByChildId(String childId) {
		List<GladRecommendation> recommendations = gladRecommendationRepository.findByChildId(childId);

		if (recommendations == null || recommendations.isEmpty()) {
			throw new ResourceNotFoundException("No recommendations found for childId: " + childId);
		}

		return recommendations;
	}
}