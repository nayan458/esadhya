package com.cdac.esaadhya.cai.service;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Optional;
import java.util.Set;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.cdac.esaadhya.cai.dto.CaiComprehensionDTO;
import com.cdac.esaadhya.cai.dto.CaiMatchingDTO;
import com.cdac.esaadhya.cai.dto.CaiSubjects;
import com.cdac.esaadhya.cai.dto.NewPictureEntryDTO;
import com.cdac.esaadhya.cai.dto.UtlCategoryItemDTO;
import com.cdac.esaadhya.cai.model.CAIComprehensions;
import com.cdac.esaadhya.cai.model.CaiAcquiitemdetails;
import com.cdac.esaadhya.cai.model.CaiTrainingPacakage;
import com.cdac.esaadhya.cai.model.Utl_PictureGlossary;
import com.cdac.esaadhya.cai.repository.CAIComprehensionRepository;
import com.cdac.esaadhya.cai.repository.CaiAcquiitemdetailsRepository;
import com.cdac.esaadhya.cai.repository.CaiSubjectsRepository;
import com.cdac.esaadhya.cai.repository.CaiTrainingPacakageRepository;
import com.cdac.esaadhya.cai.repository.Utl_PictureGlossary_repository;

@Service
public class CaiService {
	
	@Autowired 
	private CaiSubjectsRepository caisubrepo;
	@Autowired 
	private Utl_PictureGlossary_repository utlpicrepo;
	
	@Autowired 
	private CaiTrainingPacakageRepository trainingrepo;
	
	@Autowired 
	private CaiAcquiitemdetailsRepository acquiitemrepo;
	
	@Autowired
    private CAIComprehensionRepository comprehensionrepository;
	
	public List<String >getallSubjects(){
		
		List<CaiSubjects> allsub= caisubrepo.findAll();
		
		List<String> allsubjects = new ArrayList<>();
		
		for(CaiSubjects sub: allsub) {
			allsubjects.add(sub.getSubname());
		}
		return allsubjects;
	}
	
	public List<String> getallCategoryofSubject(String subname){
		String subid= caisubrepo.findBySubname(subname).getSubid();
		
		List<Utl_PictureGlossary> allutlpics= utlpicrepo.findBySubid(subid);
		
		Set<String> st= new HashSet<>();
		
		for(Utl_PictureGlossary utl:allutlpics) {
			if(!"COMPREHENSION".equals(utl.getPicturetype()))
			st.add(utl.getPicturetype());
		}
		System.out.println(st.size());
		return new ArrayList<>(st);
	}
	
    
    public List<UtlCategoryItemDTO> getallItems(String picturetype){
 	   List<Utl_PictureGlossary> allutlpics=utlpicrepo.findByPicturetype(picturetype);
 	   List<UtlCategoryItemDTO> items=new ArrayList<>();
 	   
 	   for(Utl_PictureGlossary utl:allutlpics) {
 			items.add(new UtlCategoryItemDTO(utl.getFilename(),utl.getDescription(),utl.getId()));
 		}
 	   return items;
    }
    
    public ResponseEntity<?> deletecategoryitembyid(String id){
    	
    	if (utlpicrepo.existsById(id)) {
            utlpicrepo.deleteById(id);
            return ResponseEntity.ok(true); // 200 OK with body = true
        } else {
            return ResponseEntity.notFound().build(); // 404 Not Found
        }
    }
    
    public ResponseEntity<?> editpictureglossarybyId(UtlCategoryItemDTO editItem){
    	
    	try {
            Optional<Utl_PictureGlossary> existingItem = utlpicrepo.findById(editItem.getId());
            
            if (!existingItem.isPresent()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Item with ID " + editItem.getId() + " not found");
            }
            
            Utl_PictureGlossary itemToUpdate = existingItem.get();
            
            if (editItem.getDescription() != null && !editItem.getDescription().isEmpty()) {
                itemToUpdate.setDescription(editItem.getDescription());
            }

            if (editItem.getFilename() != null && !editItem.getFilename().isEmpty()) {
                itemToUpdate.setFilename(editItem.getFilename());

            }
            
            utlpicrepo.save(itemToUpdate);
            
           
            return ResponseEntity.ok(true);
        } catch (Exception e) {
            
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body("Error updating item: " + e.getMessage());
        }
    }
    
    
    public ResponseEntity<?> saveNewEntry(NewPictureEntryDTO newEntry){
    	
    	try {
    		String subid= caisubrepo.findBySubname(newEntry.getSubject()).getSubid();
    	Utl_PictureGlossary newGlossaeyEntry= new Utl_PictureGlossary();
    	newGlossaeyEntry.setDescription(newEntry.getDescription());
    	newGlossaeyEntry.setFilename(newEntry.getFilename());
    	newGlossaeyEntry.setSubid(subid);
    	newGlossaeyEntry.setInstructorid(newEntry.getInstructorid());
    	newGlossaeyEntry.setPicturetype(newEntry.getCategory());
    	
    	utlpicrepo.save(newGlossaeyEntry);
    	
    	return ResponseEntity.ok(true);
    	}catch(Exception e) {
    		return ResponseEntity.badRequest().body("Error Occured"+e);
    	}
    }
    
    
    
    
    
    
    
    
    public String generatenextlessonid() {
    	
    	List<CaiTrainingPacakage> all = trainingrepo.findAll();
        int max = all.stream()
            .map(CaiTrainingPacakage::getLessonid)
            .map(id -> {
                try {
                    return Integer.parseInt(id.split("_")[1]);
                } catch (Exception e) {
                    return 0;
                }
            })
            .max(Integer::compareTo)
            .orElse(0);

        return "less_" + (max + 1);
    }
    public ResponseEntity<?> saveMatching(CaiMatchingDTO caimatching) {
    	
    	try {
    	String lessionid= generatenextlessonid();
//    	generatenextlessonid();
    	
    	CaiTrainingPacakage caitraining= new CaiTrainingPacakage();
    	caitraining.setLessonid(lessionid);
    	caitraining.setInstructorid(caimatching.getInstructorid());
    	caitraining.setLessondescription(caimatching.getDescription());
    	caitraining.setLessonname(caimatching.getCategory());
    	caitraining.setModuleid(caimatching.getModuleid());
    	caitraining.setSubject(caimatching.getSubject());
    	
    	
    	CaiAcquiitemdetails caiacqui=new CaiAcquiitemdetails();
    	caiacqui.setLessonid(lessionid);
    	caiacqui.setPictures(caimatching.getItems());
    	
    	trainingrepo.save(caitraining);
    	acquiitemrepo.save(caiacqui);
    	
    	return ResponseEntity.ok("Saved");
    	}catch(Exception e) {
    		e.printStackTrace();  
    	    return ResponseEntity.badRequest().body("Not Saved: " + e.getMessage());
    	}
    }
    
    public ResponseEntity<?> saveCaiComprehensiopns(CaiComprehensionDTO comprehension){
    	
    	try {
    		String lessionid= generatenextlessonid();
    		
    		if (comprehension.getPassages() != null && comprehension.getImages() != null &&
    	            comprehension.getPassages().size() != comprehension.getImages().size()) {
    	            return ResponseEntity.badRequest().build();
    	        }
    		
    		CAIComprehensions caicomprehensions=new CAIComprehensions();
    		caicomprehensions.setLessonid(lessionid);
    		caicomprehensions.setPassageModelSentence(comprehension.getPassageModelSentence());
    		caicomprehensions.setPassages(comprehension.getPassages());
    		caicomprehensions.setBoundaryConditionRangeOrKeywords(comprehension.getBoundaryConditionRangeOrKeywords());
    		caicomprehensions.setImages(comprehension.getImages());
    		
    		
        	CaiTrainingPacakage caitraining= new CaiTrainingPacakage();
        	caitraining.setLessonid(lessionid);
        	caitraining.setInstructorid(comprehension.getInstructorid());
        	caitraining.setSubject("ENGLISH");
        	caitraining.setLessonname(comprehension.getLessonname());
        	caitraining.setLessondescription("Comprehension on the title "+comprehension.getLessonname());
        	caitraining.setModuleid("MODULE_4");
        	
        	trainingrepo.save(caitraining);
        	comprehensionrepository.save(caicomprehensions);
        	
        	return ResponseEntity.ok("Saved");
    		
    	}catch(Exception e) {
    		e.printStackTrace();  
    	    return ResponseEntity.badRequest().body("Not Saved: " + e.getMessage());
    	}
    	
    }
    

}
