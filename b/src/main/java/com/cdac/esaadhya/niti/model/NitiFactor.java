// com.cdac.esaadhya.niti.model.NitiFactor.java
package com.cdac.esaadhya.niti.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

@Data
@Document(collection = "m_niti_factors")
public class NitiFactor {
    @Id
    private String id;
    
    @Field("factor_name")  // This maps the MongoDB field to Java property
    private String factorName;  // Use camelCase in Java
}
