package com.cdac.esaadhya.FACP.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.cdac.esaadhya.FACP.dto.FACPResponseDTO;
import com.cdac.esaadhya.FACP.dto.FACPResponseOrQuestionDTO;
import com.cdac.esaadhya.FACP.dto.QuestionRequestDTO;
import com.cdac.esaadhya.FACP.service.FACPService;

@RestController
@CrossOrigin
public class FACPController {
	
	@Autowired FACPService facpService;
	
	@GetMapping("api/gethelloooo")
	public String sayHello() {
		return "hello";
	}
	
	@GetMapping("api/facp/getallgroups")
	public ResponseEntity<?> getAllFacpGroups(){
		
		return facpService.getallfacpgroups();
	}
	
	@GetMapping("api/facp/getallyears")
	public ResponseEntity<?> getAllFacpYears(){
		return facpService.getAllfacpYears();
	}
	
	@GetMapping("api/facp/getalltermnames") // entry 1st term 2nd term ....
	public ResponseEntity<?> getAllFacpTermNames(){
		return facpService.getAllfacpTerms();
	}
	
//	@GetMapping("api/facp/getsectionnames/{groupId}")
//	public ResponseEntity<?> getAllSectionsForGroup(@PathVariable String groupId){
//		return facpService.getAllsectionNamebyGroup(groupId);
//	}
	//to get question first we will see if this term can be done if previous are already done
	@PostMapping("api/facp/getquestions")
	public ResponseEntity<?> getAllQuestions(@RequestBody QuestionRequestDTO request){
		
		//System.out.println("hello jiii");
		return facpService.checkIfTermValidSendQuestion(request);
	}
	
	@GetMapping("api/facp/getsectionId/{groupId}/{sectionname}")
	public String getquestionofsections(@PathVariable String groupId,@PathVariable String sectionname){
		
		return facpService.getsectionId(groupId, sectionname);
	}
	
	//if assessment is already done than it will send responses or if not than questions
	@PostMapping("api/facp/getquestionorresponses")
	public ResponseEntity<?> getquestionorResponse(@RequestBody FACPResponseOrQuestionDTO response){
		System.out.println(response.getChildId());
		return facpService.getQuestionorResponse(response);
	}
	
	@PostMapping("api/facp/submitassessmentofsection")
	public ResponseEntity<?> saveassessmentResponse(@RequestBody FACPResponseDTO response){
		return facpService.saveAssessmentFACP(response);
	}
	
	@GetMapping("api/facp/gettabledata/{childId}")
	public ResponseEntity<?> getalltabledata(@PathVariable String childId){
		return facpService.fetchTableData(childId);
	}
	
	@GetMapping("api/facp/getyearwisereport/{childId}/{groupName}/{academicYear}")
	public ResponseEntity<?> generatereport(@PathVariable String childId,@PathVariable String groupName,@PathVariable String academicYear) {
		try {
			
		byte[] pdfBytes =facpService.generateReport(childId, groupName, academicYear);
		HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_PDF);
        headers.setContentDispositionFormData("filename", "assessment-report.pdf");
		return ResponseEntity
                .ok()
                .headers(headers)
                .body(pdfBytes);
		}catch(Exception e) {
			return ResponseEntity.badRequest().body("error");
		}
	}
	
}
