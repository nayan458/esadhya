package com.cdac.esaadhya.glad.model;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;

@Data
@Document(collection = "m_childRegistration")
public class ChildRegistration {

    @Id
    private String id;
    private String fullname;
    private String username;
    private String gender;

    @JsonDeserialize(using = com.fasterxml.jackson.datatype.jsr310.deser.LocalDateTimeDeserializer.class)
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'", timezone = "UTC")
    private LocalDateTime dateOfBirth;  // Use LocalDateTime instead of Date

    private String registrationNo;
    private String email;
    private String contactNo;
    private String houseNo;
    private String street;
    private String country;
    private String state;
    private String district;
    private String belonging;
    private String cityOrMandal;
    private String address;
    private String class_s;
    private String academicYear;
    private String parentId;
}
