package com.cdac.esaadhya.modules.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import java.time.LocalDateTime;

@Document(collection = "M_Modules")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Module {
    @Id
    private String id;

    @Field("module_code")
    private String moduleCode;

    @Field("module_name")
    private String moduleName;

    @Field("category_code")
    private String categoryCode;

    private String description;

    @Field("is_paid")
    private Boolean isPaid;

    @Field("is_active")
    private Boolean isActive;

    private String icon;

    @Field("route_path")
    private String routePath;

    @Field("display_order")
    private Integer displayOrder;

    @Field("created_date")
    private LocalDateTime createdDate;

    @Field("updated_date")
    private LocalDateTime updatedDate;

    @Field("roles")
    private String [] roles;
}
