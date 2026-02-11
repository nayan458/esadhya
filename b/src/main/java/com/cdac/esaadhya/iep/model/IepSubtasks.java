package com.cdac.esaadhya.iep.model;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@Document(collection = "T_IepSubtasks")
public class IepSubtasks {

    @Id
    private String id;

//    private String registrationNo;
    private String childId; 
    private String domain;
    private String shorttermgoal;
    private String annualgoal;

    private LocalDate subtasksdate = LocalDate.now();

    private List<String> subtasks;
}
