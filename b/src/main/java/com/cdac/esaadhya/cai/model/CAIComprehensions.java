package com.cdac.esaadhya.cai.model;

import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "T_CAI_Comprehensions")
public class CAIComprehensions {
	@Id
    private String id;
    private String lessonid;
    private List<String> passages;
    private List<String> images;
    private String boundaryConditionRangeOrKeywords;
    private String passageModelSentence;

    // Getters and Setters
    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getLessonid() {
        return lessonid;
    }

    public void setLessonid(String lessonid) {
        this.lessonid = lessonid;
    }

    public List<String> getPassages() {
        return passages;
    }

    public void setPassages(List<String> passages) {
        this.passages = passages;
    }

    public List<String> getImages() {
        return images;
    }

    public void setImages(List<String> images) {
        this.images = images;
    }

    public String getBoundaryConditionRangeOrKeywords() {
        return boundaryConditionRangeOrKeywords;
    }

    public void setBoundaryConditionRangeOrKeywords(String boundaryConditionRangeOrKeywords) {
        this.boundaryConditionRangeOrKeywords = boundaryConditionRangeOrKeywords;
    }

    public String getPassageModelSentence() {
        return passageModelSentence;
    }

    public void setPassageModelSentence(String passageModelSentence) {
        this.passageModelSentence = passageModelSentence;
    }
    
}
