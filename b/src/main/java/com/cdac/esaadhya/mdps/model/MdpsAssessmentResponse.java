package com.cdac.esaadhya.mdps.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import java.util.Date;
import java.util.List;

@Document(collection = "T_Mdps_Assessment_Response")
public class MdpsAssessmentResponse {
    @Id
    private String id;
    private String childId;
    private String sectionid;
    private Date fromDate;
    private Date toDate;
    private int term;

    @Field("sectionname")  // Use the field annotation to explicitly map the field name in MongoDB
    private String sectionname; // Added field to align with service and controller

    private List<QuestionResponse> responses;

    // Nested class for individual question responses
    public static class QuestionResponse {
        private String subsecname;  // Name of the question (subsection)
        private String response; // Result achieved ("Yes", "No", etc.)

        // Getters and Setters
        public String getSubsecname() {
            return subsecname;
        }

        public void setSubsecname(String subsecname) {
            this.subsecname = subsecname;
        }

        public String getResponse() {
            return response;
        }

        public void setResponse(String response) {
            this.response = response;
        }
    }

    // Getters and Setters for all fields
    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getChildId() {
        return childId;
    }

    public void setChildId(String childId) {
        this.childId = childId;
    }

    public String getSectionid() {
        return sectionid;
    }

    public void setSectionid(String sectionid) {
        this.sectionid = sectionid;
    }

    public Date getFromDate() {
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public int getTerm() {
        return term;
    }

    public void setTerm(int term) {
        this.term = term;
    }

    public String getSectionname() {
        return sectionname;
    }

    public void setSectionname(String sectionname) {
        this.sectionname = sectionname;
    }

    public List<QuestionResponse> getResponses() {
        return responses;
    }

    public void setResponses(List<QuestionResponse> responses) {
        this.responses = responses;
    }
}
