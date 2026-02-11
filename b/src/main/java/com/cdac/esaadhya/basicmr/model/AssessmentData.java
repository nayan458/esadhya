// AssessmentData.java
package com.cdac.esaadhya.basicmr.model;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AssessmentData {
	private Map<String, Map<String, Integer>> partA = new HashMap<>();
	private Map<String, Map<String, Integer>> partB = new HashMap<>();
	private LocalDateTime createdAt;
	private LocalDateTime lastModified;
}
