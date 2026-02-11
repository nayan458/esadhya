package com.cdac.esaadhya.glad.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class ChildRegistrationDTO {
    private String id;
    private String fullname;
    private String username;
    private String gender;

    @JsonDeserialize(using = com.fasterxml.jackson.datatype.jsr310.deser.LocalDateTimeDeserializer.class)
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'", timezone = "UTC")
    private LocalDateTime dateOfBirth;  // Using LocalDateTime instead of Date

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
