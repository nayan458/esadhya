package com.cdac.esaadhya.sensory_screening_checklist.model;

import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "M_AssessDetails")
public class SensoryScreeningAssessment {

    @Id
    private String id;

    private String assesstypeid;

    private String groupId;

    private String sectionid;

    private String sectionname;

    private List<Subsection> subsection_details;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Subsection {
        private String subsecid;
        private String subsecname;
        private String typeofsubsection;
    }
}
