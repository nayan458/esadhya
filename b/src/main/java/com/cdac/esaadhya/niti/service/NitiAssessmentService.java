// com.cdac.esaadhya.niti.service.NitiAssessmentService.java
package com.cdac.esaadhya.niti.service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.bson.types.ObjectId;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import com.cdac.esaadhya.niti.dto.AssessmentStatusRequestDTO;
import com.cdac.esaadhya.niti.dto.NitiAssessmentRequestDTO;
import com.cdac.esaadhya.niti.model.ApiResponseNiti;
import com.cdac.esaadhya.niti.model.NitiAssessment;
import com.cdac.esaadhya.niti.repository.NitiAssessmentRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class NitiAssessmentService {
	private final NitiAssessmentRepository repo;

	public ApiResponseNiti<Object> saveAssessment(NitiAssessmentRequestDTO dto) {
		ObjectId childId = new ObjectId(dto.getChild_id());
		ObjectId dimensionId = new ObjectId(dto.getDimension_id());
		String itemNo = dto.getItem_no();
		
		// Find existing document or create new one
		NitiAssessment document = repo.findByChildId(childId)
				.orElse(createNewAssessmentDocument(childId));
		
		// Find the dimension group in assessments array
		Optional<NitiAssessment.DimensionAssessment> dimensionGroupOpt = 
				findDimensionInList(document.getAssessments(), dimensionId);
		
		NitiAssessment.DimensionAssessment dimensionGroup;
		
		if (dimensionGroupOpt.isPresent()) {
			// Dimension group exists, check if item already exists
			dimensionGroup = dimensionGroupOpt.get();
			
			Optional<NitiAssessment.ItemAssessment> existingItem = 
					findItemInList(dimensionGroup.getItems(), itemNo);
			
			if (existingItem.isPresent()) {
				return ApiResponseNiti.error(
						"Assessment already exists for this item_no. Use edit endpoint to update.", 
						HttpStatus.CONFLICT);
			}
		} else {
			// Create new dimension group
			dimensionGroup = new NitiAssessment.DimensionAssessment();
			dimensionGroup.setDimensionId(dimensionId);
			dimensionGroup.setItems(new ArrayList<>());
			document.getAssessments().add(dimensionGroup);
		}
		
		// Create and add new item
		NitiAssessment.ItemAssessment newItem = createItemFromDTO(dto);
		dimensionGroup.getItems().add(newItem);
		
		// Save document
		NitiAssessment saved = repo.save(document);
		
		return ApiResponseNiti.success(saved, "Assessment saved successfully");
	}

	public ApiResponseNiti<Object> checkAssessmentStatus(AssessmentStatusRequestDTO dto) {
		ObjectId childId = new ObjectId(dto.getChild_id());
		ObjectId dimensionId = new ObjectId(dto.getDimension_id());
		String itemNo = dto.getItem_no();

		Optional<NitiAssessment> documentOpt = repo.findByChildId(childId);
		
		if (documentOpt.isEmpty()) {
			return ApiResponseNiti.error(
					"No assessment found for the given childId", 
					HttpStatus.NOT_FOUND);
		}
		
		NitiAssessment document = documentOpt.get();
		
		// Find dimension group
		Optional<NitiAssessment.DimensionAssessment> dimensionGroupOpt = 
				findDimensionInList(document.getAssessments(), dimensionId);
		
		if (dimensionGroupOpt.isEmpty()) {
			return ApiResponseNiti.error(
					"No assessment found for the given dimension_id", 
					HttpStatus.NOT_FOUND);
		}
		
		// Find item within dimension
		Optional<NitiAssessment.ItemAssessment> itemOpt = 
				findItemInList(dimensionGroupOpt.get().getItems(), itemNo);
		
		if (itemOpt.isPresent()) {
			return ApiResponseNiti.success(
					itemOpt.get(), 
					"Assessment exists for worksheet");
		} else {
			return ApiResponseNiti.error(
					"No assessment found for the given item_no", 
					HttpStatus.NOT_FOUND);
		}
	}

	public ApiResponseNiti<Object> editAssessment(NitiAssessmentRequestDTO dto) {
		ObjectId childId = new ObjectId(dto.getChild_id());
		ObjectId dimensionId = new ObjectId(dto.getDimension_id());
		String itemNo = dto.getItem_no();

		Optional<NitiAssessment> documentOpt = repo.findByChildId(childId);
		
		if (documentOpt.isEmpty()) {
			return ApiResponseNiti.error(
					"No assessment document found for the given childId", 
					HttpStatus.NOT_FOUND);
		}
		
		NitiAssessment document = documentOpt.get();
		
		// Find dimension group
		Optional<NitiAssessment.DimensionAssessment> dimensionGroupOpt = 
				findDimensionInList(document.getAssessments(), dimensionId);
		
		if (dimensionGroupOpt.isEmpty()) {
			return ApiResponseNiti.error(
					"Assessment not found for given dimension_id", 
					HttpStatus.NOT_FOUND);
		}
		
		// Find item within dimension
		Optional<NitiAssessment.ItemAssessment> itemOpt = 
				findItemInList(dimensionGroupOpt.get().getItems(), itemNo);
		
		if (itemOpt.isEmpty()) {
			return ApiResponseNiti.error(
					"Assessment not found to update for given item_no", 
					HttpStatus.NOT_FOUND);
		}
		
		NitiAssessment.ItemAssessment item = itemOpt.get();
		
		// Update fields (only if provided in DTO)
		if (dto.getSrlno() != null) {
			item.setSrlno(dto.getSrlno());
		}
		if (dto.getItem_type() != null) {
			item.setItem_type(dto.getItem_type());
		}
		if (dto.getMax_score() != null) {
			item.setMax_score(dto.getMax_score());
		}
		if (dto.getTotal_questions() != null) {
			item.setTotal_questions(dto.getTotal_questions());
		}
		if (dto.getMax_points_per_question() != null) {
			item.setMax_points_per_question(dto.getMax_points_per_question());
		}
		if (dto.getScore_evaluation_levels() != null) {
			item.setScore_evaluation_levels(dto.getScore_evaluation_levels());
		}
		if (dto.getContent() != null) {
			item.setContent(dto.getContent());
		}
		
		// Save the updated document
		NitiAssessment saved = repo.save(document);
		
		return ApiResponseNiti.success(item, "Assessment updated successfully");
	}
	
	// Helper method to create a new assessment document
	private NitiAssessment createNewAssessmentDocument(ObjectId childId) {
		NitiAssessment document = new NitiAssessment();
		document.setChildId(childId);
		document.setAssessments(new ArrayList<>());
		return document;
	}
	
	// Helper method to create item from DTO
	private NitiAssessment.ItemAssessment createItemFromDTO(NitiAssessmentRequestDTO dto) {
		NitiAssessment.ItemAssessment item = new NitiAssessment.ItemAssessment();
		item.setItemNo(dto.getItem_no());
		item.setSrlno(dto.getSrlno() != null ? dto.getSrlno() : 0);
		item.setItem_type(dto.getItem_type());
		item.setMax_score(dto.getMax_score() != null ? dto.getMax_score() : 0);
		item.setTotal_questions(dto.getTotal_questions() != null ? dto.getTotal_questions() : 0);
		item.setMax_points_per_question(
				dto.getMax_points_per_question() != null ? dto.getMax_points_per_question() : 0);
		item.setScore_evaluation_levels(
				dto.getScore_evaluation_levels() != null ? dto.getScore_evaluation_levels() : 0);
		item.setContent(dto.getContent());
		return item;
	}
	
	// Helper method to find dimension group in the list
	private Optional<NitiAssessment.DimensionAssessment> findDimensionInList(
			List<NitiAssessment.DimensionAssessment> assessments, 
			ObjectId dimensionId) {
		return assessments.stream()
				.filter(d -> d.getDimensionId().equals(dimensionId))
				.findFirst();
	}
	
	// Helper method to find specific item in the list
	private Optional<NitiAssessment.ItemAssessment> findItemInList(
			List<NitiAssessment.ItemAssessment> items, 
			String itemNo) {
		return items.stream()
				.filter(i -> i.getItemNo().equals(itemNo))
				.findFirst();
	}
}
