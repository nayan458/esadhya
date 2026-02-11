//package com.cdac.esaadhya.glad.controller;
//
//import com.cdac.esaadhya.glad.dto.ScoreSheetRequestDTO;
//import com.cdac.esaadhya.glad.dto.ScoreSheetResponseDTO;
//import com.cdac.esaadhya.glad.model.ApiResponse;
//import com.cdac.esaadhya.glad.service.ScoreSheetService;
//import org.springframework.http.ResponseEntity;
//import org.springframework.web.bind.annotation.*;
//
//@RestController
//@RequestMapping("/api/scoresheet")
//public class ScoreSheetController {
//
//    private final ScoreSheetService scoreSheetService;
//
//    public ScoreSheetController(ScoreSheetService scoreSheetService) {
//        this.scoreSheetService = scoreSheetService;
//    }
//
//    @PostMapping("/generate")
//    public ResponseEntity<ApiResponse<ScoreSheetResponseDTO>> generateScoreSheet(@RequestBody ScoreSheetRequestDTO request) {
//        ScoreSheetResponseDTO response = scoreSheetService.generateScoreSheet(request);
//
//        if (response.getWorksheetDetails().isEmpty()) {
//            return ResponseEntity
//                .status(400)
//                .body(ApiResponse.error("Insufficient data for generating scoresheet", org.springframework.http.HttpStatus.BAD_REQUEST));
//        }
//
//        return ResponseEntity.ok(ApiResponse.success(response, "ScoreSheet generated successfully"));
//    }
//}

package com.cdac.esaadhya.glad.controller;

import com.cdac.esaadhya.glad.dto.ReportResponseDTO;
import com.cdac.esaadhya.glad.dto.ScoreSheetRequestDTO;
import com.cdac.esaadhya.glad.dto.ScoreSheetResponseDTO;
import com.cdac.esaadhya.glad.model.ApiResponse;
import com.cdac.esaadhya.glad.service.ReportPdfService;
import com.cdac.esaadhya.glad.service.ScoreSheetService;

import java.io.IOException;
import java.util.Map;

import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/scoresheet")
public class ScoreSheetController {

	private final ScoreSheetService scoreSheetService;
	private final ReportPdfService reportPdfService;

	public ScoreSheetController(ScoreSheetService scoreSheetService, ReportPdfService reportPdfService) {
		this.scoreSheetService = scoreSheetService;
		this.reportPdfService = reportPdfService;
	}

	@PostMapping("/generate")
	public ResponseEntity<ApiResponse<ScoreSheetResponseDTO>> generateScoreSheet(
			@RequestBody ScoreSheetRequestDTO request) {
		ScoreSheetResponseDTO response = scoreSheetService.generateScoreSheet(request);
		return ResponseEntity.ok(ApiResponse.success(response, "ScoreSheet generated successfully"));
	}

//	@PostMapping("/report")
//	public ResponseEntity<ApiResponse<ReportResponseDTO>> generateReport(@RequestBody Map<String, String> requestBody) {
//		String childId = requestBody.get("childId");
//		if (childId == null || childId.isEmpty()) {
//			throw new IllegalArgumentException("childId is required");
//		}
//
//		ReportResponseDTO response = scoreSheetService.generateReport(childId);
//		return ResponseEntity.ok(ApiResponse.success(response, "Report generated successfully"));
//	}

	@PostMapping("/report/generate")
	public ResponseEntity<ApiResponse<ReportResponseDTO>> generateReport(@RequestBody Map<String, String> requestBody) {
		String childId = requestBody.get("childId");
		String className = requestBody.get("className");

		if (childId == null || childId.isEmpty()) {
			throw new IllegalArgumentException("childId is required");
		}
		if (className == null || className.isEmpty()) {
			throw new IllegalArgumentException("className is required");
		}

		ReportResponseDTO response = scoreSheetService.generateReport(childId, className);
		return ResponseEntity.ok(ApiResponse.success(response, "Report generated successfully"));
	}

	@PostMapping("/report/view")
	public ResponseEntity<ApiResponse<ReportResponseDTO>> viewReport(@RequestBody Map<String, String> request) {

		String childId = request.get("childId");
		String className = request.get("className");

		if (childId == null || className == null) {
			return ResponseEntity.badRequest()
					.body(ApiResponse.error("childId and className are required", HttpStatus.BAD_REQUEST));
		}

		ReportResponseDTO response = scoreSheetService.getReport(childId, className);
		return ResponseEntity.ok(ApiResponse.success(response, "Report fetched successfully"));
	}

	@PostMapping("/report/pdf")
	public ResponseEntity<org.springframework.core.io.ByteArrayResource> generatePdfReport(
			@RequestBody Map<String, String> requestBody) {
		String childId = requestBody.get("childId");
		String className = requestBody.get("className");

		if (childId == null || childId.isEmpty()) {
			throw new IllegalArgumentException("childId is required");
		}
		if (className == null || className.isEmpty()) {
			throw new IllegalArgumentException("className is required");
		}

		ReportResponseDTO report = scoreSheetService.generateReport(childId, className);

		try {
			byte[] pdfData = reportPdfService.generatePdf(report);

			ByteArrayResource resource = new ByteArrayResource(pdfData);
			return ResponseEntity.ok()
					.header(HttpHeaders.CONTENT_DISPOSITION,
							"attachment; filename=Report_" + childId + "_" + className + ".pdf")
					.contentType(MediaType.APPLICATION_PDF).contentLength(pdfData.length).body(resource);
		} catch (IOException e) {
			throw new RuntimeException("Error generating PDF", e);
		}
	}
}
