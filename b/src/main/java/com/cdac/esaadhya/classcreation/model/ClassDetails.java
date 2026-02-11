package com.cdac.esaadhya.classcreation.model;

import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
@Document(collection = "t_classDetails")
public class ClassDetails {

    @Id
    private String id;

    @JsonProperty("groupId")
    private String groupId;

    @JsonProperty("schoolId")
    private String schoolId;

    @JsonProperty("className")
    private String className;

    @JsonProperty("fromAge")
    private Integer fromAge;

    @JsonProperty("toAge")
    private Integer toAge;

    @JsonProperty("classDuration")
    private String classDuration;

    @JsonProperty("sections")
    private List<String> sections;
}