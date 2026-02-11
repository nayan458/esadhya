package com.cdac.esaadhya.glad.controller;

import com.cdac.esaadhya.glad.dto.GladRecommendationDTO;
import com.cdac.esaadhya.glad.exception.ResourceNotFoundException;
import com.cdac.esaadhya.glad.model.GladRecommendation;
import com.cdac.esaadhya.glad.model.ApiResponse;
import com.cdac.esaadhya.glad.service.GladRecommendationService;
import jakarta.validation.Valid;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/gladRecommendations")
public class GladRecommendationController {

    @Autowired
    private GladRecommendationService gladRecommendationService;

    @PostMapping("/save")
    public ApiResponse<GladRecommendation> saveRecommendation(
        @Valid @RequestBody GladRecommendationDTO recommendationDTO) {
        try {
            GladRecommendation savedRecommendation = gladRecommendationService.saveRecommendation(recommendationDTO);
            return ApiResponse.success(savedRecommendation, "Recommendation saved successfully.");
        } catch (IllegalArgumentException e) {
            return ApiResponse.error(e.getMessage(), HttpStatus.CONFLICT);
        }
    }

    @PutMapping("/update/{childId}/{instructorId}")
    public ApiResponse<GladRecommendation> updateRecommendation(
            @PathVariable String childId,
            @PathVariable String instructorId,
            @Valid @RequestBody GladRecommendationDTO recommendationDTO) {
        GladRecommendation updatedRecommendation = gladRecommendationService.updateRecommendation(
            childId, instructorId, recommendationDTO);
        return ApiResponse.success(updatedRecommendation, "Recommendation updated successfully.");
    }
    
    @GetMapping("/getByChildId/{childId}")
    public ResponseEntity<ApiResponse<List<GladRecommendation>>> getRecommendationsByChildId(@PathVariable String childId) {
        try {
            List<GladRecommendation> recommendations = gladRecommendationService.getRecommendationsByChildId(childId);
            return ResponseEntity.ok(ApiResponse.success(recommendations, "Recommendations fetched successfully."));
        } catch (ResourceNotFoundException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(ApiResponse.error(e.getMessage(), HttpStatus.NOT_FOUND));
        }
    }
}