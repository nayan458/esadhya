package com.cdac.esaadhya.modules.dto;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AssignFreeModulesDTO {
//    private String schoolRegNumber;
	private String schoolId;
	private List<String> moduleCodes; // selected free modules
	// Getters and setters
}
