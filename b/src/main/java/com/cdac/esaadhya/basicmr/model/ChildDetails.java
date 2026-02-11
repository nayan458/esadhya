// ChildDetails.java
package com.cdac.esaadhya.basicmr.model;

import java.time.LocalDate;

import org.springframework.data.mongodb.core.mapping.Field;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ChildDetails {
    private String fullname;
    private String registrationNo;
    private LocalDate dateOfBirth;
    private String gender;
    
    @Field("class_s")  // MongoDB field name
    private String classS;  // Java field name in camelCase
    
    private String academicYear;
}
