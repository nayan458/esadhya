// com.cdac.esaadhya.niti.model.NitiDimension.java
package com.cdac.esaadhya.niti.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Document(collection = "m_niti_dimensions")
public class NitiDimension {
    @Id
    private String id;
    private String factor_id;
    private String name;
    private int max_score;
    private int total_questions;
    private int max_points_per_question;
    private int score_evaluation_levels;
}
