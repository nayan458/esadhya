// com.cdac.esaadhya.niti.controller.NitiWorksheetController.java
package com.cdac.esaadhya.niti.controller;

import com.cdac.esaadhya.niti.dto.DimensionRequestDTO;
import com.cdac.esaadhya.niti.model.ApiResponseNiti;
import com.cdac.esaadhya.niti.service.NitiWorksheetService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/niti/worksheets")
@RequiredArgsConstructor
public class NitiWorksheetController {

	private final NitiWorksheetService worksheetService;

	@PostMapping
	public ResponseEntity<ApiResponseNiti<Object>> getWorksheets(@RequestBody DimensionRequestDTO requestDTO) {
		return ResponseEntity.ok(worksheetService.getWorksheetsByDimension(requestDTO));
	}
}
