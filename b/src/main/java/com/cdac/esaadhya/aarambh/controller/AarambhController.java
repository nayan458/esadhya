package com.cdac.esaadhya.aarambh.controller;

import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.cdac.esaadhya.aarambh.entity.AarambhAssessmentData;
import com.cdac.esaadhya.aarambh.entity.AarambhChildQuestions;
import com.cdac.esaadhya.aarambh.service.AarambhService;

import lombok.AllArgsConstructor;

@RestController
@RequestMapping("/aarambh")
@AllArgsConstructor
public class AarambhController {

    private AarambhService aarambhService;

    @PostMapping("questions")
    public ResponseEntity<?> getAarambhQuestions(@RequestParam String month, String childId) {
        return aarambhService.getAarambhQuestions(month, childId);
    }

    @PostMapping("assessement-data")
    public ResponseEntity<?> saveAarambhAssessementData(@RequestBody AarambhAssessmentData aarambhAssessmentData) {
        return aarambhService.saveAarambhAssessementData(aarambhAssessmentData);
    }

    @PostMapping("fetch-child-assessment-data")
    public ResponseEntity<?> fetchChildAssessmentData(@RequestParam String month, @RequestParam String childId) {
        return aarambhService.getfetchChildAssessmentDataAarambhQuestions(month, childId);
    }

    @PostMapping("add-child-questions")
    public ResponseEntity<?> addChildQuestions(@RequestBody AarambhChildQuestions aarambhChildQuestions) {
        return aarambhService.addChildQuestions(aarambhChildQuestions);
    }

    @PostMapping("delete-child-questions")
    public ResponseEntity<?> deleteChildQuestions(@RequestBody AarambhChildQuestions aarambhChildQuestions) {
        return aarambhService.deleteChildQuestions(aarambhChildQuestions);
    }
}
