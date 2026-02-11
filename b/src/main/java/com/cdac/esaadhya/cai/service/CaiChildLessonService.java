package com.cdac.esaadhya.cai.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.cdac.esaadhya.cai.model.CaiChildLessons;
import com.cdac.esaadhya.cai.repository.CaiChildLessonsRepository;

@Service
public class CaiChildLessonService {
	
	@Autowired
	private CaiChildLessonsRepository childlessonrepository;
	
	//controllers are in caicontroller
	public ResponseEntity<?> savechildlesson(CaiChildLessons childlesson){
		
		return ResponseEntity.ok(childlessonrepository.save(childlesson));
	}
	
    public ResponseEntity<?> getcaichildlesson(String lessonid){
    	return ResponseEntity.ok(
    	childlessonrepository.findByLessonid(lessonid));
    }
    
}
