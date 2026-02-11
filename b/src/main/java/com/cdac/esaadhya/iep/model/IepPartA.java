package com.cdac.esaadhya.iep.model;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@Document(collection = "T_IepPartA_details")
public class IepPartA {

    @Id
    private String id;
//    private String registrationNo;
    private String childId;
    private String dateofitp;
    private String mothertounge;
    private String significantinformation;
    private String associatedcondition;
    private String refferaltoservices;
    private LocalDate dateoffilingitp = LocalDate.now();
    private List<AnnualGoal> annualGoals;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class AnnualGoal {
        private String domain;
        private String annualGoal;
        private HashMap<String, Boolean> shorttermgoal;
    }
}
