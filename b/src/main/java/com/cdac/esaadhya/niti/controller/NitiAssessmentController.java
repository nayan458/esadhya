// com.cdac.esaadhya.niti.controller.NitiAssessmentController.java

package com.cdac.esaadhya.niti.controller;

import com.cdac.esaadhya.niti.dto.AssessmentStatusRequestDTO;
import com.cdac.esaadhya.niti.dto.NitiAssessmentRequestDTO;
import com.cdac.esaadhya.niti.model.ApiResponseNiti;
import com.cdac.esaadhya.niti.service.NitiAssessmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/niti/assessments")
@RequiredArgsConstructor
public class NitiAssessmentController {

	private final NitiAssessmentService service;

	@PostMapping
	public ResponseEntity<ApiResponseNiti<Object>> saveAssessment(@RequestBody NitiAssessmentRequestDTO dto) {
		return ResponseEntity.ok(service.saveAssessment(dto));
	}

	@PostMapping("/status")
	public ResponseEntity<ApiResponseNiti<Object>> checkStatus(@RequestBody AssessmentStatusRequestDTO dto) {
		ApiResponseNiti<Object> response = service.checkAssessmentStatus(dto);
		return ResponseEntity.status(response.getStatus()).body(response);
	}

	@PutMapping
	public ResponseEntity<ApiResponseNiti<Object>> editAssessment(@RequestBody NitiAssessmentRequestDTO dto) {
		ApiResponseNiti<Object> response = service.editAssessment(dto);
		return ResponseEntity.status(response.getStatus()).body(response);
	}
}
