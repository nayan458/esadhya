package com.cdac.esaadhya.aarambh.entity;

import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Data;
import lombok.experimental.Accessors;

@Data
@Accessors(fluent = true)
@Document(collection = "M_AssessDetails")

public class AarambhQuesrions {

    @Id
    @JsonProperty("_id")
    private String id;

    @Field("assesstypeid")
    @JsonProperty("assessTypeId")
    private String assessTypeId;

    @Field("sectionid")
    @JsonProperty("sectionId")
    private String sectionId;

    @Field("sectionname")
    @JsonProperty("sectionName")
    private String sectionName;

    @Field("subsection_details")
    @JsonProperty("subsectionDetails")
    private List<SubsectionDetail> subsectionDetails;

    @Field("monthNo")
    @JsonProperty("monthNo")
    private String monthNo;

    @Field("domainName")
    @JsonProperty("domainName")
    private String domainName;

    @Data
    @Accessors(fluent = true)
    public static class SubsectionDetail {

        @Field("subsecid")
        @JsonProperty("subsecId")
        private String subsecId;

        @Field("subsecname")
        @JsonProperty("subsecName")
        private String subsecName;
    }
}
