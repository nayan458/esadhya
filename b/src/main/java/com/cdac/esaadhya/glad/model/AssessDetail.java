package com.cdac.esaadhya.glad.model;

import lombok.Data;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import java.util.List;

@Data
@Document(collection = "M_AssessDetails")
public class AssessDetail {

    @Field("_id")
    private String id;

    private String assesstypeid;
    private String sectionid;
    private String sectionname;
    private List<Subsection> subsection_details;

    @Data
    public static class Subsection {
        private String subsecid;
        private String subsecname;
    }
}
