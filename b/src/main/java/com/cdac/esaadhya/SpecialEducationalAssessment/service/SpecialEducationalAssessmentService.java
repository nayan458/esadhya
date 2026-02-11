package com.cdac.esaadhya.SpecialEducationalAssessment.service;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.cdac.esaadhya.SpecialEducationalAssessment.model.SpecialEducationalAssessment;
import com.cdac.esaadhya.SpecialEducationalAssessment.repository.SpecialEducationalAssessmentRepository;

@Service
public class SpecialEducationalAssessmentService {
	
	@Autowired
    private SpecialEducationalAssessmentRepository repository;

    public SpecialEducationalAssessment saveOrUpdate(SpecialEducationalAssessment profile) {
    	Optional<SpecialEducationalAssessment> existingOpt = repository.findByChildId(profile.getChildId());

        existingOpt.ifPresent(existing -> profile.setId(existing.getId())); // Preserve _id if exists

        return repository.save(profile);
    }

    public Optional<SpecialEducationalAssessment> getByChildId(String childId) {
        return repository.findByChildId(childId);
    }

    public boolean exists(String childId) {
        return repository.existsByChildId(childId);
    }
}
