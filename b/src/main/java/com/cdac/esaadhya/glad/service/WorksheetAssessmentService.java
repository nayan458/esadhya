package com.cdac.esaadhya.glad.service;

import java.util.Date;
import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.cdac.esaadhya.glad.dto.WorksheetAssessmentDTO;
import com.cdac.esaadhya.glad.model.WorksheetAssessment;
import com.cdac.esaadhya.glad.repository.WorksheetAssessmentRepository;

@Service
public class WorksheetAssessmentService {

	private final WorksheetAssessmentRepository repository;

	public WorksheetAssessmentService(WorksheetAssessmentRepository repository) {
		this.repository = repository;
	}

//	public WorksheetAssessment saveAssessment(WorksheetAssessmentDTO dto) {
//		WorksheetAssessment assessment = new WorksheetAssessment();
//		assessment.setSrlno(dto.getSrlno());
//		assessment.setChildId(dto.getChildId());
//		assessment.setMarksObtainedInWrksheet(dto.getMarksObtainedInWrksheet());
//		assessment.setTotalMarksInWrksheet(dto.getTotalMarksInWrksheet());
//		assessment.setWorksheetId(dto.getWorksheetId());
//		assessment.setScoreSheetId(dto.getScoreSheetId());
//		assessment.setReadingStrengths(dto.getReadingStrengths());
//		assessment.setReadingWeaknesses(dto.getReadingWeaknesses());
//		assessment.setWritingStrengths(dto.getWritingStrengths());
//		assessment.setWritingWeaknesses(dto.getWritingWeaknesses());
//		assessment.setComprehStrengths(dto.getComprehStrengths());
//		assessment.setComprehWeaknesses(dto.getComprehWeaknesses());
//		assessment.setComputStrengths(dto.getComputStrengths());
//		assessment.setComputWeaknesses(dto.getComputWeaknesses());
//
//		// Automatically set the current date & time
//		assessment.setDateOfAnswering(new Date());
//
//		// Convert DTO Items to Model Items
//		assessment.setItems(dto.getItems().stream().map(itemDTO -> {
//			WorksheetAssessment.ItemDetail item = new WorksheetAssessment.ItemDetail();
//			item.setItemId(itemDTO.getItemId());
//			item.setItemName(itemDTO.getItemName());
//			item.setWhetherAnswered(itemDTO.getWhetherAnswered());
//			return item;
//		}).toList());
//
//		return repository.save(assessment);
//	}

//	public WorksheetAssessment saveAssessment(WorksheetAssessmentDTO dto) {
//	    WorksheetAssessment assessment = new WorksheetAssessment();
//	    assessment.setSrlno(dto.getSrlno());
//	    assessment.setChildId(dto.getChildId());
//	    assessment.setMarksObtainedInWrksheet(dto.getMarksObtainedInWrksheet());
//	    assessment.setTotalMarksInWrksheet(dto.getTotalMarksInWrksheet());
//	    assessment.setWorksheetId(dto.getWorksheetId());
//	    assessment.setScoreSheetId(dto.getScoreSheetId());
//	    assessment.setReadingStrengths(dto.getReadingStrengths());
//	    assessment.setReadingWeaknesses(dto.getReadingWeaknesses());
//	    assessment.setWritingStrengths(dto.getWritingStrengths());
//	    assessment.setWritingWeaknesses(dto.getWritingWeaknesses());
//	    assessment.setComprehStrengths(dto.getComprehStrengths());
//	    assessment.setComprehWeaknesses(dto.getComprehWeaknesses());
//	    assessment.setComputStrengths(dto.getComputStrengths());
//	    assessment.setComputWeaknesses(dto.getComputWeaknesses());
//
//	    // Set new fields
//	    assessment.setClassName(dto.getClassName());
//	    assessment.setSubjectName(dto.getSubjectName());
//
//	    // Automatically set the current date & time
//	    assessment.setDateOfAnswering(new Date());
//
//	    // Convert DTO Items to Model Items
//	    assessment.setItems(dto.getItems().stream().map(itemDTO -> {
//	        WorksheetAssessment.ItemDetail item = new WorksheetAssessment.ItemDetail();
//	        item.setItemId(itemDTO.getItemId());
//	        item.setItemName(itemDTO.getItemName());
//	        item.setWhetherAnswered(itemDTO.getWhetherAnswered());
//	        return item;
//	    }).toList());
//
//	    return repository.save(assessment);
//	}

//	public WorksheetAssessment saveAssessment(WorksheetAssessmentDTO dto) {
//		// Check if an assessment already exists for the given childId and worksheetId
//		Optional<WorksheetAssessment> existingAssessment = repository.findByChildIdAndWorksheetId(dto.getChildId(),
//				dto.getWorksheetId());
//
//		if (existingAssessment.isPresent()) {
//			throw new IllegalArgumentException("Assessment already exists for this childId and worksheetId.");
//		}
//
//		WorksheetAssessment assessment = new WorksheetAssessment();
//		assessment.setSrlno(dto.getSrlno());
//		assessment.setChildId(dto.getChildId());
//		assessment.setMarksObtainedInWrksheet(dto.getMarksObtainedInWrksheet());
//		assessment.setTotalMarksInWrksheet(dto.getTotalMarksInWrksheet());
//		assessment.setWorksheetId(dto.getWorksheetId());
//		assessment.setScoreSheetId(dto.getScoreSheetId());
//		assessment.setReadingStrengths(dto.getReadingStrengths());
//		assessment.setReadingWeaknesses(dto.getReadingWeaknesses());
//		assessment.setWritingStrengths(dto.getWritingStrengths());
//		assessment.setWritingWeaknesses(dto.getWritingWeaknesses());
//		assessment.setComprehStrengths(dto.getComprehStrengths());
//		assessment.setComprehWeaknesses(dto.getComprehWeaknesses());
//		assessment.setComputStrengths(dto.getComputStrengths());
//		assessment.setComputWeaknesses(dto.getComputWeaknesses());
//		assessment.setClassName(dto.getClassName());
//		assessment.setSubjectName(dto.getSubjectName());
//		assessment.setWorksheetNumber(dto.getWorksheetNumber());
//
//		// Automatically set the current date & time
//		assessment.setDateOfAnswering(new Date());
//
//		// Convert DTO Items to Model Items
//		assessment.setItems(dto.getItems().stream().map(itemDTO -> {
//			WorksheetAssessment.ItemDetail item = new WorksheetAssessment.ItemDetail();
//			item.setItemId(itemDTO.getItemId());
//			item.setItemName(itemDTO.getItemName());
//			item.setWhetherAnswered(itemDTO.getWhetherAnswered());
//			return item;
//		}).toList());
//
//		return repository.save(assessment);
//	}

	public WorksheetAssessment saveAssessment(WorksheetAssessmentDTO dto) {
		// Check if an assessment already exists for the given childId and worksheetId
		Optional<WorksheetAssessment> existingAssessment = repository.findByChildIdAndWorksheetId(dto.getChildId(),
				dto.getWorksheetId());

		if (existingAssessment.isPresent()) {
			throw new IllegalArgumentException("Assessment already exists for this childId and worksheetId.");
		}

		WorksheetAssessment assessment = new WorksheetAssessment();
		assessment.setSrlno(dto.getSrlno());
		assessment.setChildId(dto.getChildId());
		assessment.setMarksObtainedInWrksheet(dto.getMarksObtainedInWrksheet());
		assessment.setTotalMarksInWrksheet(dto.getTotalMarksInWrksheet());
		assessment.setWorksheetId(dto.getWorksheetId());
		assessment.setScoreSheetId(dto.getScoreSheetId());
		assessment.setReadingStrengths(dto.getReadingStrengths());
		assessment.setReadingWeaknesses(dto.getReadingWeaknesses());
		assessment.setWritingStrengths(dto.getWritingStrengths());
		assessment.setWritingWeaknesses(dto.getWritingWeaknesses());
		assessment.setComprehStrengths(dto.getComprehStrengths());
		assessment.setComprehWeaknesses(dto.getComprehWeaknesses());
		assessment.setComputStrengths(dto.getComputStrengths());
		assessment.setComputWeaknesses(dto.getComputWeaknesses());
		assessment.setClassName(dto.getClassName());
		assessment.setSubjectName(dto.getSubjectName());
		assessment.setWorksheetNumber(dto.getWorksheetNumber());

		// ✅ SET COMPLETION STATUS FIELDS
		assessment.setCompletionStatus(dto.getCompletionStatus());
		assessment.setAnsweredCount(dto.getAnsweredCount());
		assessment.setTotalItemsCount(dto.getTotalItemsCount());

		// Automatically set the current date & time
		assessment.setDateOfAnswering(new Date());

		// Convert DTO Items to Model Items
		assessment.setItems(dto.getItems().stream().map(itemDTO -> {
			WorksheetAssessment.ItemDetail item = new WorksheetAssessment.ItemDetail();
			item.setItemId(itemDTO.getItemId());
			item.setItemName(itemDTO.getItemName());
			item.setWhetherAnswered(itemDTO.getWhetherAnswered());
			return item;
		}).toList());

		return repository.save(assessment);
	}

//	public Optional<WorksheetAssessment> getAssessmentByChildAndWorksheet(String childId, String worksheetId) {
//		return repository.findByChildIdAndWorksheetId(childId, worksheetId);
//	}
	public Optional<WorksheetAssessment> getAssessmentByChildAndWorksheet(String childId, String worksheetId) {
		return repository.findByChildIdAndWorksheetId(childId, worksheetId);
	}

//	public WorksheetAssessment updateAssessment(WorksheetAssessment existingAssessment, WorksheetAssessmentDTO dto) {
//		existingAssessment.setMarksObtainedInWrksheet(dto.getMarksObtainedInWrksheet());
//		existingAssessment.setTotalMarksInWrksheet(dto.getTotalMarksInWrksheet());
//		existingAssessment.setScoreSheetId(dto.getScoreSheetId());
//		existingAssessment.setReadingStrengths(dto.getReadingStrengths());
//		existingAssessment.setReadingWeaknesses(dto.getReadingWeaknesses());
//		existingAssessment.setWritingStrengths(dto.getWritingStrengths());
//		existingAssessment.setWritingWeaknesses(dto.getWritingWeaknesses());
//		existingAssessment.setComprehStrengths(dto.getComprehStrengths());
//		existingAssessment.setComprehWeaknesses(dto.getComprehWeaknesses());
//		existingAssessment.setComputStrengths(dto.getComputStrengths());
//		existingAssessment.setComputWeaknesses(dto.getComputWeaknesses());
//
//		// Update Items List
//		if (dto.getItems() != null) {
//			existingAssessment.setItems(dto.getItems().stream().map(itemDTO -> {
//				WorksheetAssessment.ItemDetail item = new WorksheetAssessment.ItemDetail();
//				item.setItemId(itemDTO.getItemId());
//				item.setItemName(itemDTO.getItemName());
//				item.setWhetherAnswered(itemDTO.getWhetherAnswered());
//				return item;
//			}).toList());
//		}
//
//		// Update date of answering
//		existingAssessment.setDateOfAnswering(new Date());
//
//		return repository.save(existingAssessment);
//	}

	public WorksheetAssessment updateAssessment(WorksheetAssessment existingAssessment, WorksheetAssessmentDTO dto) {
		existingAssessment.setMarksObtainedInWrksheet(dto.getMarksObtainedInWrksheet());
		existingAssessment.setTotalMarksInWrksheet(dto.getTotalMarksInWrksheet());
		existingAssessment.setScoreSheetId(dto.getScoreSheetId());
		existingAssessment.setReadingStrengths(dto.getReadingStrengths());
		existingAssessment.setReadingWeaknesses(dto.getReadingWeaknesses());
		existingAssessment.setWritingStrengths(dto.getWritingStrengths());
		existingAssessment.setWritingWeaknesses(dto.getWritingWeaknesses());
		existingAssessment.setComprehStrengths(dto.getComprehStrengths());
		existingAssessment.setComprehWeaknesses(dto.getComprehWeaknesses());
		existingAssessment.setComputStrengths(dto.getComputStrengths());
		existingAssessment.setComputWeaknesses(dto.getComputWeaknesses());

		// ✅ UPDATE COMPLETION STATUS FIELDS
		existingAssessment.setCompletionStatus(dto.getCompletionStatus());
		existingAssessment.setAnsweredCount(dto.getAnsweredCount());
		existingAssessment.setTotalItemsCount(dto.getTotalItemsCount());

		// Update Items List
		if (dto.getItems() != null) {
			existingAssessment.setItems(dto.getItems().stream().map(itemDTO -> {
				WorksheetAssessment.ItemDetail item = new WorksheetAssessment.ItemDetail();
				item.setItemId(itemDTO.getItemId());
				item.setItemName(itemDTO.getItemName());
				item.setWhetherAnswered(itemDTO.getWhetherAnswered());
				return item;
			}).toList());
		}

		// Update date of answering
		existingAssessment.setDateOfAnswering(new Date());

		return repository.save(existingAssessment);
	}

	private String calculateCompletionStatus(List<WorksheetAssessmentDTO.ItemDetailDTO> items) {
		if (items == null || items.isEmpty()) {
			return "Not Started";
		}

		long answeredCount = items.stream()
				.filter(item -> item.getWhetherAnswered() != null && !item.getWhetherAnswered().isEmpty()).count();

		int totalItems = items.size();

		if (answeredCount == 0) {
			return "Not Started";
		} else if (answeredCount == totalItems) {
			return "Completed";
		} else {
			return "Partially Completed";
		}
	}

}
