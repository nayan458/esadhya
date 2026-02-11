package com.cdac.esaadhya.classcreation.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
@Document(collection = "M_GroupAndClass")
public class GroupAndClass {

    @Id
    @JsonProperty("id")
    private String id;

    @JsonProperty("groupName")
    private String groupName;

    @JsonProperty("fromAge")
    private Integer fromAge;

    @JsonProperty("toAge")
    private Integer toAge;

}
