package com.cdac.esaadhya.mdps.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.util.List;
import java.util.Date;

@Document(collection = "assessment_responses")
public class AssessmentResponse {
    @Id
    private String id;
    private String regNo;
    private Date assessmentDate;
    private List<QuestionResponse> responses;

    public static class QuestionResponse {
        private String subsecid;
        private String subsecname;
        private String response;

        public String getSubsecid() {
            return subsecid;
        }

        public void setSubsecid(String subsecid) {
            this.subsecid = subsecid;
        }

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

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getRegNo() {
        return regNo;
    }

    public void setRegNo(String regNo) {
        this.regNo = regNo;
    }

    public Date getAssessmentDate() {
        return assessmentDate;
    }

    public void setAssessmentDate(Date assessmentDate) {
        this.assessmentDate = assessmentDate;
    }

    public List<QuestionResponse> getResponses() {
        return responses;
    }

    public void setResponses(List<QuestionResponse> responses) {
        this.responses = responses;
    }
    
   
}