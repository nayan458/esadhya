package com.cdac.esaadhya.aarambh.dto;

import java.util.*;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Data;
import lombok.experimental.Accessors;

@Data
@Accessors(fluent = true)
public class AarambhAssessdetailsDTO {

    @JsonProperty("id")
    private String id;
    @JsonProperty("title")
    private String title;
    @JsonProperty("questions")
    private List<String> questions;
    @JsonProperty("domain")
    private String domain;
    @JsonProperty("buttons")
    private List<Integer> buttons = new LinkedList<>();


    public AarambhAssessdetailsDTO() {
        this.questions = new LinkedList<>();
    }

    public List<String> getQuestions() {
        return questions;
    }

    public void setQuestions(List<String> questions) {
        this.questions = new LinkedList<>(questions);
    }
}
