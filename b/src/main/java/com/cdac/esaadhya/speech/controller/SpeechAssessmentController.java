// com.cdac.esaadhya.speech.controller.SpeechAssessmentController.java

package com.cdac.esaadhya.speech.controller;

import com.cdac.esaadhya.speech.model.ApiResponseSpeech;
import com.cdac.esaadhya.speech.dto.SpeechAssessmentRequestDTO;
import com.cdac.esaadhya.speech.model.SpeechAssessment;
import com.cdac.esaadhya.speech.service.SpeechAssessmentService;

import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/speech-assessment")
public class SpeechAssessmentController {

    @Autowired
    private SpeechAssessmentService speechAssessmentService;

    /**
     * Create a new speech assessment
     */
    @PostMapping("/create")
    public ResponseEntity<ApiResponseSpeech<SpeechAssessment>> createAssessment(
            @Valid @RequestBody SpeechAssessmentRequestDTO requestDTO) {

        SpeechAssessment createdAssessment = speechAssessmentService.createAssessment(requestDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(
                ApiResponseSpeech.success(createdAssessment, "Speech assessment created successfully"));
    }

    /**
     * Get assessment by ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponseSpeech<SpeechAssessment>> getAssessmentById(@PathVariable String id) {
        SpeechAssessment assessment = speechAssessmentService.getAssessmentById(id);
        return ResponseEntity.ok(ApiResponseSpeech.success(assessment, "Assessment retrieved successfully"));
    }

    /**
     * Get all assessments for a specific child
     */
    @GetMapping("/child/{childId}")
    public ResponseEntity<ApiResponseSpeech<List<SpeechAssessment>>> getAssessmentsByChildId(
            @PathVariable String childId) {
        List<SpeechAssessment> assessments = speechAssessmentService.getAssessmentsByChildId(childId);
        return ResponseEntity
                .ok(ApiResponseSpeech.success(assessments, "Child assessments retrieved successfully"));
    }

    /**
     * Get latest assessment for a child
     */
    @GetMapping("/child/{childId}/latest")
    public ResponseEntity<ApiResponseSpeech<SpeechAssessment>> getLatestAssessmentByChildId(
            @PathVariable String childId) {
        SpeechAssessment assessment = speechAssessmentService.getLatestAssessmentByChildId(childId);
        return ResponseEntity
                .ok(ApiResponseSpeech.success(assessment, "Latest assessment retrieved successfully"));
    }

    /**
     * Update an existing assessment
     */
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponseSpeech<SpeechAssessment>> updateAssessment(@PathVariable String id,
            @Valid @RequestBody SpeechAssessmentRequestDTO requestDTO) {

        SpeechAssessment updatedAssessment = speechAssessmentService.updateAssessment(id, requestDTO);
        return ResponseEntity.ok(ApiResponseSpeech.success(updatedAssessment, "Assessment updated successfully"));
    }

    /**
     * Get all assessments
     */
    @GetMapping("/all")
    public ResponseEntity<ApiResponseSpeech<List<SpeechAssessment>>> getAllAssessments() {
        List<SpeechAssessment> assessments = speechAssessmentService.getAllAssessments();
        return ResponseEntity
                .ok(ApiResponseSpeech.success(assessments, "All assessments retrieved successfully"));
    }

    /**
     * Get assessments by child registration number
     */
    @GetMapping("/reg-number/{regNumber}")
    public ResponseEntity<ApiResponseSpeech<List<SpeechAssessment>>> getAssessmentsByChildRegNumber(
            @PathVariable String regNumber) {
        List<SpeechAssessment> assessments = speechAssessmentService
                .getAssessmentsByChildRegNumber(regNumber);
        return ResponseEntity.ok(ApiResponseSpeech.success(assessments,
                "Assessments by registration number retrieved successfully"));
    }

    /**
     * Delete an assessment
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponseSpeech<String>> deleteAssessment(@PathVariable String id) {
        speechAssessmentService.deleteAssessment(id);
        return ResponseEntity.ok(
                ApiResponseSpeech.success("Assessment deleted successfully", "Assessment deleted successfully"));
    }

    /**
     * Check if assessment exists for a child
     */
    @GetMapping("/isexist/{childId}")
    public ResponseEntity<Boolean> checkIfAssessmentExists(@PathVariable String childId) {
        boolean exists = speechAssessmentService.checkIfAssessmentExists(childId);
        return ResponseEntity.ok(exists);
    }
}
