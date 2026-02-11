package com.cdac.esaadhya.SpecialEducationalAssessment.controller;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cdac.esaadhya.SpecialEducationalAssessment.model.SpecialEducationalAssessment;
import com.cdac.esaadhya.SpecialEducationalAssessment.service.SpecialEducationalAssessmentReportService;
import com.cdac.esaadhya.SpecialEducationalAssessment.service.SpecialEducationalAssessmentService;
import com.cdac.esaadhya.child_registration.model.ChildRegistration;
import com.cdac.esaadhya.child_registration.repository.ChildRegistrationRepository;

@RestController
@RequestMapping("/api/special-educational-assessment")
@CrossOrigin
public class SpecialEducationalAssessmentController {

	@Autowired
	private SpecialEducationalAssessmentService service;
	@Autowired
	private SpecialEducationalAssessmentReportService reportService;
	@Autowired
	ChildRegistrationRepository childrepository;

	// Upsert: Submit or Update
	@PostMapping("/submit")
	public ResponseEntity<SpecialEducationalAssessment> submitOrUpdate(
			@RequestBody SpecialEducationalAssessment profile) {

		SpecialEducationalAssessment saved = service.saveOrUpdate(profile);
		return ResponseEntity.ok(saved);
	}

	// Fetch Existing
	@GetMapping("/{childId}")
	public ResponseEntity<?> getByChildId(@PathVariable String childId) {
		return service.getByChildId(childId).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
	}

	// Check if Exists
	@GetMapping("/exists/{childId}")
	public ResponseEntity<Boolean> checkExistence(@PathVariable String childId) {
		boolean exists = service.exists(childId);
		return ResponseEntity.ok(exists);
	}

	// Report Controller Stub
//    @GetMapping("/report/{childId}")
//    public ResponseEntity<byte[]> generateReport(@PathVariable String childId) {
//        try {
//        	String childName= childrepository.findByRegistrationNo(childId).getFullname();
//            byte[] pdfBytes = reportService.generateSpecialEducationAssessmentReport(childId, childName);
//            
//            HttpHeaders headers = new HttpHeaders();
//            headers.setContentType(MediaType.APPLICATION_PDF);
//            headers.setContentDispositionFormData("attachment", "assessment-report-" + childId + ".pdf");
//            
//            return ResponseEntity.ok().headers(headers).body(pdfBytes);
//        } catch (Exception e) {
//            return ResponseEntity.internalServerError().build();
//        }
//    }
	@GetMapping("/report/{childId}")
	public ResponseEntity<byte[]> generateReport(@PathVariable String childId) {
		try {
			System.out.println("📄 Generating report for child MongoDB ID: " + childId);

			// ✅ Find child by MongoDB _id
			Optional<ChildRegistration> childOptional = childrepository.findById(childId);

			if (!childOptional.isPresent()) {
				System.err.println("❌ Child not found for MongoDB ID: " + childId);
				return ResponseEntity.notFound().build();
			}

			ChildRegistration child = childOptional.get();
			String childName = child.getFullname();
			String registrationNo = child.getRegistrationNo(); // ✅ Get registration number

			System.out.println("✅ Found child: " + childName + " (Reg No: " + registrationNo + ")");
			System.out.println("✅ Generating PDF report...");

			// ✅ Pass both childId (for fetching assessment) and registrationNo (for
			// display)
			byte[] pdfBytes = reportService.generateSpecialEducationAssessmentReport(childId, // MongoDB _id (to fetch
																								// assessment)
					childName, // Child name
					registrationNo // Registration number (for display in PDF)
			);

			HttpHeaders headers = new HttpHeaders();
			headers.setContentType(MediaType.APPLICATION_PDF);
			headers.setContentDispositionFormData("attachment", "assessment-" + registrationNo + ".pdf" // ✅ Use reg
																										// number in
																										// filename
			);

			System.out.println("✅ Report generated successfully");

			return ResponseEntity.ok().headers(headers).body(pdfBytes);

		} catch (Exception e) {
			System.err.println("❌ Error generating report: " + e.getMessage());
			e.printStackTrace();
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
		}
	}

}
