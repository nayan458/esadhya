package com.cdac.esaadhya.mdps.controller;

import com.cdac.esaadhya.mdps.model.AssessmentResponse;
import com.cdac.esaadhya.mdps.model.ComputerModel;
import com.cdac.esaadhya.mdps.service.AssessmentResponseService;
import com.cdac.esaadhya.mdps.service.ComputerService;
import java.util.Date;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
public class ComputerController {

    @Autowired
    private ComputerService computerService;

    @Autowired
    private AssessmentResponseService assessmentResponseService;

    @GetMapping("/api/fetch-assessment-questions")
    public ResponseEntity<?> getAssessmentQuestions(@RequestParam String sectionname) {
        try {
            ComputerModel computerModel = computerService.getComputerBySectionname(sectionname);
            if (computerModel != null) {
                return ResponseEntity.ok(computerModel.getSubsection_details());
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            System.err.println("Error processing assessment questions: " + e.getMessage());
            return ResponseEntity.internalServerError()
                .body("Error processing assessment questions: " + e.getMessage());
        }
    }

    @PostMapping("/api/assessment-responses")
    public ResponseEntity<?> saveAssessmentResponse(@RequestBody AssessmentResponse response) {
        try {
            if (response.getRegNo() == null || response.getResponses() == null) {
                return ResponseEntity.badRequest().body("Missing required fields");
            }

            if (response.getAssessmentDate() == null) {
                response.setAssessmentDate(new Date());
            }

            AssessmentResponse savedResponse = assessmentResponseService.saveResponse(response);
            return ResponseEntity.ok(savedResponse);
        } catch (Exception e) {
            System.err.println("Error saving assessment response: " + e.getMessage());
            return ResponseEntity.internalServerError()
                .body("Error saving assessment response: " + e.getMessage());
        }
    }

    @GetMapping("/api/computer/assessment-responses/{regNo}")
    public ResponseEntity<?> getAssessmentResponse(@PathVariable String regNo) {
        try {
            AssessmentResponse response = assessmentResponseService.getResponseByRegistrationNumber(regNo);
            if (response != null) {
                return ResponseEntity.ok(response);
            }
            return ResponseEntity.notFound().build();
        } catch (Exception e) {
            System.err.println("Error fetching assessment response: " + e.getMessage());
            return ResponseEntity.internalServerError()
                .body("Error fetching assessment response: " + e.getMessage());
        }
    }
}
 