package com.cdac.esaadhya.iep.model;

import java.time.LocalDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@Document(collection = "T_IepPartB_details")
public class IepPartB {

    @Id
    private String id;

//    private String registrationNo;
    private String childId; 
    private String dateoffilingitp;     // from IepA
    private String dateofcompletion;
    private String itpno;
    private String dateofprogramming;
    private String dateofevaluation;
    private String personresponsible;
    private String domain;
    private String shorttermgoal;
    private String annualgoal;
    private String presentfunctioninglevel;
    private String specificobjectives;
    private String materialneeded;
    private String procedure;
    private String reinforcement;
    private String evaluation;
    private String signaturefile;

    private LocalDate dateoffilinfieppartB = LocalDate.now();
    private Boolean subtasksetted = false;
}
