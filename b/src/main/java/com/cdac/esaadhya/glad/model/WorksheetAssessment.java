package com.cdac.esaadhya.glad.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.util.Date;
import java.util.List;

@Data
@Document(collection = "t_asm_glad_worksheet_assesment")
public class WorksheetAssessment {
	// IDs first
	@Id
	private String id;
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

	private String completionStatus; // "Completed", "Partially Completed", "Not Started"
	private Integer answeredCount; // Number of items answered (yes or no)
	private Integer totalItemsCount; // Total number of items in worksheet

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
	private List<ItemDetail> items;

	// Metadata
	private Date dateOfAnswering;

	@Data
	public static class ItemDetail {
		private String itemId;
		private String itemName;
		private String whetherAnswered;
	}
}
