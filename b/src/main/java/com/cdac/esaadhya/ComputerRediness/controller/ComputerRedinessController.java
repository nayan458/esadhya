package com.cdac.esaadhya.ComputerRediness.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.cdac.esaadhya.ComputerRediness.model.ComputerRedinessAssessment;
import com.cdac.esaadhya.ComputerRediness.service.CompterRedinessReportService;
import com.cdac.esaadhya.ComputerRediness.service.ComputerRedinessService;

@RestController
@RequestMapping("/api/computer-rediness")
@CrossOrigin
public class ComputerRedinessController {

	@Autowired
	ComputerRedinessService computerservice;
	@Autowired
	CompterRedinessReportService reportService;

	@PostMapping("/submit")
	public ResponseEntity<?> submitAssessment(@RequestBody ComputerRedinessAssessment requestDTO) {
		try {
			ComputerRedinessAssessment result = computerservice.saveAssessment(requestDTO);
			if (result != null)
				return ResponseEntity.ok().build();
			else
				return ResponseEntity.badRequest().body("Not Saved");
		} catch (Exception e) {
			return ResponseEntity.internalServerError().build();
		}
	}

	@GetMapping("/child/{childId}")
	public ResponseEntity<?> getAssessmentByChildId(@PathVariable String childId) {
		boolean flag = computerservice.isAssessmentExist(childId);
		return ResponseEntity.ok(flag);
	}

	@GetMapping("/existing-computer-rediness/{childId}")
	public ResponseEntity<?> getExistingAssessment(@PathVariable String childId) {

		return computerservice.getExistingAssessment(childId);
	}

	@GetMapping("/generate/{childId}")
	public ResponseEntity<byte[]> generatePDF(
			@PathVariable String childId,
			@RequestParam String childName) {
		try {
			byte[] pdfBytes = reportService.generateAssessmentReport(childId, childName);

			HttpHeaders headers = new HttpHeaders();
			headers.setContentType(MediaType.APPLICATION_PDF);
			headers.setContentDispositionFormData("filename", "assessment-report.pdf");

			return ResponseEntity
					.ok()
					.headers(headers)
					.body(pdfBytes);
		} catch (Exception e) {
			return ResponseEntity.internalServerError().build();
		}
	}
}
