package com.cdac.esaadhya.glad.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Document(collection = "m_glad_subjects")
public class Subject {

    @Id
    private String id;
    private String subjectName;

}
