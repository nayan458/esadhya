package com.cdac.esaadhya.glad.controller;

import com.cdac.esaadhya.glad.model.Subject;
import com.cdac.esaadhya.glad.service.SubjectService;
import com.cdac.esaadhya.glad.model.ApiResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/subjects")
public class SubjectController {

    @Autowired
    private SubjectService subjectService;

    /**
     * GET endpoint to fetch all subjects
     */
    @GetMapping("/all")
    public ApiResponse<List<Subject>> getAllSubjects() {
        List<Subject> subjects = subjectService.getAllSubjects();
        
        if (subjects.isEmpty()) {
            return ApiResponse.error("No subjects found.", HttpStatus.NOT_FOUND);
        }
        
        return ApiResponse.success(subjects, "Subjects fetched successfully.");
    }
}
