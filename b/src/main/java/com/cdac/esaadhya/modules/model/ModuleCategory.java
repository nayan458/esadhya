package com.cdac.esaadhya.modules.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import java.time.LocalDateTime;

@Document(collection = "M_Module_Categories")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ModuleCategory {
    @Id
    private String id;
    
    @Field("category_code")
    private String categoryCode;
    
    @Field("category_name")
    private String categoryName;
    
    private String description;
    
    @Field("is_active")
    private Boolean isActive;
    
    @Field("created_date")
    private LocalDateTime createdDate;
    
    @Field("updated_date")
    private LocalDateTime updatedDate;
}
