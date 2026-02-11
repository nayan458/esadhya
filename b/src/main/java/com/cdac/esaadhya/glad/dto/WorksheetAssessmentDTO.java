package com.cdac.esaadhya.glad.dto;

import lombok.Data;
import java.util.Date;
import java.util.List;

@Data
public class WorksheetAssessmentDTO {
	// IDs first
	private String childId;
	private String worksheetId;
	private String scoreSheetId;
	private String worksheetNumber;

	// Primary details
	private int srlno;
	private String className;
	private String subjectName;

	// Assessment details
	private int marksObtainedInWrksheet;
	private int totalMarksInWrksheet;

	private String completionStatus;
	private Integer answeredCount;
	private Integer totalItemsCount;

	// Strengths and weaknesses
	private String readingStrengths;
	private String readingWeaknesses;
	private String writingStrengths;
	private String writingWeaknesses;
	private String comprehStrengths;
	private String comprehWeaknesses;
	private String computStrengths;
	private String computWeaknesses;

	// List of items answered
	private List<ItemDetailDTO> items;

	// Metadata
	private Date dateOfAnswering;

	@Data
	public static class ItemDetailDTO {
		private String itemId;
		private String itemName;
		private String whetherAnswered;
	}
}
