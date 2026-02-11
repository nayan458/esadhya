package com.cdac.esaadhya.master.model;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "m_roles")
public class Role {
    @Id
    private String id;
    
    @Field("role_code")
    private String roleCode;
    
    @Field("role_name")
    private String roleName;
}
