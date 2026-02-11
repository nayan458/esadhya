// com.cdac.esaadhya.niti.dto.NitiReportResponseDTO.java
package com.cdac.esaadhya.niti.dto;

import lombok.Data;
import java.util.List;
import java.util.Map;

@Data
public class NitiReportResponseDTO {
    // Child Info
    private ChildInfo childInfo;
    
    // Assessment Summary
    private List<SubtestScore> subtestScores;
    private List<FactorScore> factorScores;
    
    // Final Results
    private int sumOfScaledScores;
    private int fullScaleIQ;
    private int percentile;
    private ConfidenceInterval confidenceInterval;
    
    // Profile Data for Graph
    private List<ProfilePoint> profilePoints;
    
    @Data
    public static class ChildInfo {
        private String name;
        private String registrationNo;
        private String sex;
        private String dateOfBirth;
        private String dateOfTesting;
        private int ageYears;
        private int ageMonths;
        private int ageDays;
        private String examiner;
    }
    
    @Data
    public static class SubtestScore {
        private String subtestName;
        private int rawScore;
        private int scaledScore;
        private String factor;
    }
    
    @Data
    public static class FactorScore {
        private String factorName;
        private int sumOfScaledScores;
        private List<String> subtests;
    }
    
    @Data
    public static class ConfidenceInterval {
        private int confidence90Lower;
        private int confidence90Upper;
        private int confidence95Lower;
        private int confidence95Upper;
    }
    
    @Data
    public static class ProfilePoint {
        private String dimension;
        private int scaledScore;
        private int ageLevel;
    }
}
