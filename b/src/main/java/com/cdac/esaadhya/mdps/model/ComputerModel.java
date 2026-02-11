package com.cdac.esaadhya.mdps.model;

import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "M_AssessDetails") // Updated collection name
public class ComputerModel {
    @Id
    private String id;
    private String sectionname;
    private List<SubsectionDetail> subsection_details;
    private int order;

    public static class SubsectionDetail {
        private String subsecid;
        private String subsecname;

        // Getters and Setters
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
    }

    // Getters and Setters
    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getSectionname() {
        return sectionname;
    }

    public void setSectionname(String sectionname) {
        this.sectionname = sectionname;
    }

    public List<SubsectionDetail> getSubsection_details() {
        return subsection_details;
    }

    public void setSubsection_details(List<SubsectionDetail> subsection_details) {
        this.subsection_details = subsection_details;
    }

    public int getOrder() {
        return order;
    }

    public void setOrder(int order) {
        this.order = order;
    }

}
