// com.cdac.esaadhya.niti.model.NitiAssessment.java
package com.cdac.esaadhya.niti.model;

import lombok.Data;
import org.bson.types.ObjectId;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Data
@Document(collection = "t_niti_assessments")
public class NitiAssessment {

	@Id
	private ObjectId id;

	@Field("child_id")
	private ObjectId childId;

	@Field("assessments")
	private List<DimensionAssessment> assessments = new ArrayList<>();

	@Data
	public static class DimensionAssessment {
		@Field("dimension_id")
		private ObjectId dimensionId;
		
		@Field("items")
		private List<ItemAssessment> items = new ArrayList<>();
	}

	@Data
	public static class ItemAssessment {
		@Field("item_no")
		private String itemNo;
		
		private Integer srlno;
		private String item_type;
		private Integer max_score;
		private Integer total_questions;
		private Integer max_points_per_question;
		private Integer score_evaluation_levels;
		
		private Map<String, Object> content;
	}
}
