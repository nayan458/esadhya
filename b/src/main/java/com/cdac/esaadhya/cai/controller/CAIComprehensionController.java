package com.cdac.esaadhya.cai.controller;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cdac.esaadhya.cai.dto.CaiComprehensionDTO;
import com.cdac.esaadhya.cai.model.CAIComprehensions;
import com.cdac.esaadhya.cai.repository.CAIComprehensionRepository;
import com.cdac.esaadhya.cai.service.CaiService;

@RestController
@CrossOrigin
@RequestMapping("/api/comprehension")
public class CAIComprehensionController {

	@Autowired
	private CaiService caisubservice;
	    
	@Autowired
    private CAIComprehensionRepository repository;
	
	    @PostMapping("/create")
	    public ResponseEntity<?> create(@RequestBody CaiComprehensionDTO comprehension) {
	        
	        return caisubservice.saveCaiComprehensiopns(comprehension);
	    }
	    
	    
	    
	    //get and put are not used cueerntly and not will be used
	    @GetMapping("/{lessonid}")
	    public ResponseEntity<CAIComprehensions> getByLessonId(@PathVariable String lessonid) {
	        return repository.findByLessonid(lessonid)
	                .map(ResponseEntity::ok)
	                .orElse(ResponseEntity.notFound().build());
	    }
	    
	    // No need for a separate update endpoint anymore since we're submitting everything at once
	    // But keeping it for backward compatibility
	    @PutMapping("/{id}")
	    public ResponseEntity<CAIComprehensions> update(@PathVariable String id, @RequestBody CAIComprehensions update) {
	        Optional<CAIComprehensions> optional = repository.findById(id);
	        if (optional.isPresent()) {
	            CAIComprehensions existing = optional.get();
	            
	            // Update fields if they exist in the update object
	            if (update.getBoundaryConditionRangeOrKeywords() != null) {
	                existing.setBoundaryConditionRangeOrKeywords(update.getBoundaryConditionRangeOrKeywords());
	            }
	            
	            if (update.getPassageModelSentence() != null) {
	                existing.setPassageModelSentence(update.getPassageModelSentence());
	            }
	            
	            // Update passages and images if they exist
	            if (update.getPassages() != null) {
	                existing.setPassages(update.getPassages());
	            }
	            
	            if (update.getImages() != null) {
	                existing.setImages(update.getImages());
	            }
	            
	            return ResponseEntity.ok(repository.save(existing));
	        }
	        return ResponseEntity.notFound().build();
	    }
}

