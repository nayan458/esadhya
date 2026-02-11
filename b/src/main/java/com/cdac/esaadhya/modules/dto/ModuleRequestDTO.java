package com.cdac.esaadhya.modules.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ModuleRequestDTO {
//    private String schoolRegNumber;
	private String schoolId;
	private String moduleCode;
	private String requestedBy;
	private String reason;
}
