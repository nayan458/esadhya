// AssessmentResponse.java
package com.cdac.esaadhya.basicmr.dto;

import java.time.LocalDateTime;
import java.util.Map;

import com.cdac.esaadhya.basicmr.model.AssessmentData;
import com.cdac.esaadhya.basicmr.model.ChildDetails;
import com.cdac.esaadhya.basicmr.model.ProgressSummary;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AssessmentResponse {
    private String childId;
    private ChildDetails childDetails;
    private Map<String, AssessmentData> assessments;
    private ProgressSummary progressSummary;
    private LocalDateTime lastUpdated;
}
