package com.cdac.esaadhya.reinforcer_assessment.controller;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.cdac.esaadhya.reinforcer_assessment.model.ReinforceAssessment;
import com.cdac.esaadhya.reinforcer_assessment.repository.ReinforceAssessmentRepository;
import com.cdac.esaadhya.reinforcer_assessment.service.ReinforceAssessmentService;
import com.cdac.esaadhya.sensory_screening_checklist.model.SensoryScreeningAssessment;
import com.cdac.esaadhya.sensory_screening_checklist.model.SensoryScreeningAssessment.Subsection;
import com.cdac.esaadhya.sensory_screening_checklist.repository.SensoryScreeningAssessmentRepository;

@RestController
@RequestMapping("/api/reinforce-assessments")
@CrossOrigin
public class ReinforceAssessmentController {

    @Autowired
    private ReinforceAssessmentService reinforceService;

    @Autowired
    private ReinforceAssessmentRepository reinforceRepository;
    @Autowired
    private SensoryScreeningAssessmentRepository assessmentRepository;

    @GetMapping("/child/{childId}")
    public ResponseEntity<Map<String, Object>> findByChildId(@PathVariable String childId) {
        try {
            // Fetch all questions
            List<SensoryScreeningAssessment> assessments = assessmentRepository.findByAssesstypeid("ASSESSTYPE_6");
            Map<String, List<Subsection>> questions = new LinkedHashMap<>();

            // Organize questions by section
            for (SensoryScreeningAssessment assessment : assessments) {
                questions.put(
                        assessment.getSectionname(),
                        assessment.getSubsection_details());
            }

            // Fetch existing responses for the child
            List<ReinforceAssessment> existingResults = reinforceService.findByChildId(childId);

            // Prepare response
            Map<String, Object> response = new HashMap<>();
            response.put("questions", questions);
            response.put("responses", !existingResults.isEmpty() ? existingResults.get(0) : null);

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }

    @PostMapping("/submit")
    public ResponseEntity<ReinforceAssessment> submitAssessment(@RequestBody ReinforceAssessment assessment) {
        try {
            ReinforceAssessment result = reinforceService.saveAssessment(assessment);
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @PostMapping("/update/{childId}")
    public ResponseEntity<?> updateAssessment(
            @PathVariable String childId,
            @RequestBody ReinforceAssessment updatedResult) {
        try {
            List<ReinforceAssessment> existingResults = reinforceService.findByChildId(childId);
            if (existingResults.isEmpty()) {
                throw new RuntimeException("Assessment not found");
            }

            ReinforceAssessment existingResult = existingResults.get(0);
            existingResult.setResponse(updatedResult.getResponse());
            existingResult.setAssessmentdate(LocalDateTime.now());

            reinforceRepository.save(existingResult);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error updating assessment: " + e.getMessage());
        }
    }

    @GetMapping("/generate/{childId}")
    public ResponseEntity<byte[]> generatePDF(
            @PathVariable String childId,
            @RequestParam String childName) {
        try {
            byte[] pdfBytes = reinforceService.generateAssessmentReport(childId, childName);

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_PDF);
            headers.setContentDispositionFormData("filename", "assessment-report.pdf");

            return ResponseEntity
                    .ok()
                    .headers(headers)
                    .body(pdfBytes);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

}
