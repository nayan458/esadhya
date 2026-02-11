package com.cdac.esaadhya.aarambh.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Builder;
import lombok.Data;

@Document(collection = "aarambh_child_questions")
@Builder
@Data
public class AarambhChildQuestions {

    @Id
    private String id;

    @JsonProperty("question")
    private String question;

    @JsonProperty("domain")
    private String domain;

    
    @JsonProperty("month")
    private String month;

    @JsonProperty("childId")
    private String childId;

}
