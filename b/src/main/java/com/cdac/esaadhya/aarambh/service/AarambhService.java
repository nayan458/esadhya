package com.cdac.esaadhya.aarambh.service;

import org.springframework.http.ResponseEntity;

import com.cdac.esaadhya.aarambh.entity.AarambhAssessmentData;
import com.cdac.esaadhya.aarambh.entity.AarambhChildQuestions;

public interface AarambhService {

    ResponseEntity<?> getAarambhQuestions(String month ,String childId);

    ResponseEntity<?> saveAarambhAssessementData(AarambhAssessmentData aarambhAssessmentData);

    ResponseEntity<?> getfetchChildAssessmentDataAarambhQuestions(String month, String childId);

    ResponseEntity<?> addChildQuestions(AarambhChildQuestions aarambhChildQuestions);

    ResponseEntity<?> deleteChildQuestions(AarambhChildQuestions aarambhChildQuestions);

}
