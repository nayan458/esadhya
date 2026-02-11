package com.cdac.esaadhya.iep.model;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import com.cdac.esaadhya.iep.dto.TaskAnalysisResponse;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data                   // Generates getters, setters, toString, equals & hashCode
@NoArgsConstructor      // Generates no-args constructor
@AllArgsConstructor     // Generates all-args constructor
@Document(collection = "T_Iep_taskanalysisRecord")
public class Iep_taskanalysisRecord {

    @Id
    private String id;

//    private String registrationNo;
    private String childId; 
    private String shorttermgoal;
    private LocalDateTime sessionDate;
    private List<TaskAnalysisResponse> responses;
}
