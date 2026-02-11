package com.cdac.esaadhya.glad.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.index.Indexed;

import java.util.List;

@Data
@Document(collection = "t_asm_glad_observation")
public class GladObservationResponse {

    @Id
    private String id;

    @Indexed
    private String childId;

    private String subjectId;

    private String instructorId;
    private List<Section> responses;

    @Data
    public static class Section {
        private String sectionid;
        private String sectionname;
        private List<Subsection> responseData;
    }

    @Data
    public static class Subsection {
        private String subsecid;
        private String subsecname;
        private String response;
    }

    @Data
    public static class Response {
        private String subsecname;
        private String response;
    }
}
