package com.cdac.esaadhya.glad.controller;

import com.cdac.esaadhya.glad.dto.WorksheetRequestDTO;
import com.cdac.esaadhya.glad.dto.WorksheetResponseDTO;
import com.cdac.esaadhya.glad.exception.ResourceNotFoundException;
import com.cdac.esaadhya.glad.service.WorksheetService;
import com.cdac.esaadhya.glad.model.ApiResponse;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/worksheets")
public class WorksheetController {

	private final WorksheetService worksheetService;

	public WorksheetController(WorksheetService worksheetService) {
		this.worksheetService = worksheetService;
	}

	@PostMapping("/fetch")
	public ResponseEntity<ApiResponse<List<WorksheetResponseDTO>>> getWorksheets(
			@RequestBody WorksheetRequestDTO request) {
		try {
			List<WorksheetResponseDTO> worksheets = worksheetService.getWorksheetsWithItems(request);
			return ResponseEntity.ok(ApiResponse.success(worksheets, "Worksheets fetched successfully"));
		} catch (ResourceNotFoundException ex) {
			return ResponseEntity.status(HttpStatus.NOT_FOUND)
					.body(ApiResponse.error(ex.getMessage(), HttpStatus.NOT_FOUND));
		}
	}
}
