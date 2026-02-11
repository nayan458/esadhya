package com.cdac.esaadhya.glad.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ScoreSheetReportRequest {
	private String childId;
	private String className;
}
