package com.cdac.esaadhya.mdps.controller;

import com.cdac.esaadhya.mdps.model.AssessmentResponse;
import com.cdac.esaadhya.mdps.service.AssessmentResponseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/assessment-responses/v2")
public class AssessmentResponseController {

    @Autowired
    private AssessmentResponseService assessmentResponseService;

    @GetMapping("/{regNo}")
    public ResponseEntity<?> getResponseByRegNo(@PathVariable String regNo) {
    	
        try {
            AssessmentResponse response = assessmentResponseService.getResponseByRegistrationNumber(regNo);
            if (response != null) {
                return ResponseEntity.ok(response);
            }
            return ResponseEntity.notFound().build();
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error fetching response: " + e.getMessage());
        }
    }

    @PutMapping("/{regNo}")
    public ResponseEntity<?> updateResponse(@PathVariable String regNo, 
                                            @RequestBody AssessmentResponse response) {
        try {
            AssessmentResponse updatedResponse = assessmentResponseService.updateResponse(regNo, response);
            return ResponseEntity.ok(updatedResponse);
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error updating response: " + e.getMessage());
        }
    }
    
}
