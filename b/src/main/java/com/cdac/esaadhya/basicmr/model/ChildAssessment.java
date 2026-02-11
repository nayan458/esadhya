package com.cdac.esaadhya.basicmr.model;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Document(collection = "child_assessments")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ChildAssessment {

	@Id
	private String id;

	@NotNull
	@Indexed(unique = true)
	private String childId;

	@NotNull
	private ChildDetails childDetails;

	private Map<String, AssessmentData> assessments = new HashMap<>();

	private ProgressSummary progressSummary;

	@CreatedDate
	private LocalDateTime createdAt;

	@LastModifiedDate
	private LocalDateTime updatedAt;
}
