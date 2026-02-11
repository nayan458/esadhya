// ProgressSummary.java
package com.cdac.esaadhya.basicmr.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProgressSummary {
	private Integer totalItems;
	private Integer completedItems;
	private Double overallProgress;
	private String lastAssessmentType;
}
