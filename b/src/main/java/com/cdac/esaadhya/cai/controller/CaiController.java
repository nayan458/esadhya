package com.cdac.esaadhya.cai.controller;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.cdac.esaadhya.cai.dto.CaiMatchingDTO;
import com.cdac.esaadhya.cai.dto.NewPictureEntryDTO;
import com.cdac.esaadhya.cai.dto.UtlCategoryItemDTO;
import com.cdac.esaadhya.cai.model.CaiChildLessons;
import com.cdac.esaadhya.cai.service.CaiChildLessonService;
import com.cdac.esaadhya.cai.service.CaiService;

@RestController
@CrossOrigin
public class CaiController {
	
	@Autowired
	private CaiService caisubservice;
	
	@Autowired
	private CaiChildLessonService childlessonservice;

	@GetMapping("api/caisubjects/getall")
	public List<String> getallsubjec(){
		try {
		return caisubservice.getallSubjects();
			
		}catch(Exception e) {
			return new ArrayList<>();
		}
	}
	
	//getting all the subjects 
	@GetMapping("api/caisubjectscategory/getbysubject/{subname}")
	public List<String> getallsubjectcategory(@PathVariable String subname){
		
		return caisubservice.getallCategoryofSubject(subname);
	}
	
	// get all the subject category
	@GetMapping("api/caisubjectcategoryitems/getall/{picturetype}")
	public List<UtlCategoryItemDTO> getallsubjectcategoryitems(@PathVariable String picturetype){
		return caisubservice.getallItems(picturetype);
	}
	
	//deleting by object id
	@DeleteMapping("api/caisubjectcategoryitem/deletebyid/{id}")
	public ResponseEntity<?> deletecategoryitembyid(@PathVariable String id){
		return caisubservice.deletecategoryitembyid(id);
	}
	
	//updating
	@PutMapping("api/caisubjectcategoryitem/edit")
	public ResponseEntity<?> editcategoryitem(@RequestBody UtlCategoryItemDTO categoryItem){
		
		return caisubservice.editpictureglossarybyId(categoryItem);
	}
	
	//to add a new entry with subject and category
	@PostMapping("api/caisubjectcategorynewEntry")
	public ResponseEntity<?> savenewEntry(@RequestBody NewPictureEntryDTO newEntry){
		
		return caisubservice.saveNewEntry(newEntry);
	}
	
	
	
	
	// these are for creating matching lessons
	@PostMapping("api/caifuncandlearningmatching/save")
	public ResponseEntity<?> savematching(@RequestBody CaiMatchingDTO caimatching){
		return caisubservice.saveMatching(caimatching);
	}

	
	//save images in the backend
	@PostMapping("api/caichildlesson/save")
	public ResponseEntity<?> savechildLesson(@RequestParam("lessonId") String lessonId,
		    @RequestParam("acquiItem") MultipartFile acquiItem,
		    @RequestParam("distractors") List<MultipartFile> distractors) throws IOException{
		
		CaiChildLessons item = new CaiChildLessons();
		item.setLessonid(lessonId);
        item.setAcquiitem(acquiItem.getBytes());

        List<byte[]> distractor = new ArrayList<>();
        for (MultipartFile file : distractors) {
            distractor.add(file.getBytes());
        }
        item.setDistractors(distractor);
        
       return childlessonservice.savechildlesson(item);
	}
	
	@GetMapping("api/caichildlesson/get/{lessonid}")
	public ResponseEntity<?> getcaichildlessons(@PathVariable String lessonid){
		//System.out.println(lessonid+"shdab");
		return childlessonservice.getcaichildlesson(lessonid);
	}
}
