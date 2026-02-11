package com.cdac.esaadhya.glad.service;

import com.cdac.esaadhya.glad.model.Subject;
import com.cdac.esaadhya.glad.repository.SubjectRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SubjectService {

    @Autowired
    private SubjectRepository subjectRepository;

    public List<Subject> getAllSubjects() {
        return subjectRepository.findAll();
    }
}
