package com.cdac.esaadhya.niti.model;

import lombok.Data;

import org.bson.types.ObjectId;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import java.util.Map;

@Data
@Document(collection = "m_niti_test_items_details")
public class NitiTestItem {

    @Id
    private String id;

    @Field("dimension_id")
    private ObjectId dimensionId;

    @Field("item_no")
    private String itemNo;

    @Field("item_type")
    private String itemType;

    private Map<String, Object> content;
}
