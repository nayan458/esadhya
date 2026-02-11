// com.cdac.esaadhya.niti.dto.NitiAssessmentRequestDTO.java

package com.cdac.esaadhya.niti.dto;

import lombok.Data;
import org.bson.types.ObjectId;

import java.util.Map;

@Data
public class NitiAssessmentRequestDTO {
    private String child_id;
    private String dimension_id;
    private String item_no;
    private Integer srlno; // optional, can be generated if not sent
    private String item_type;
    private Integer max_score;
    private Integer total_questions;
    private Integer max_points_per_question;
    private Integer score_evaluation_levels;
    private Map<String, Object> content;
}
