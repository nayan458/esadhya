package com.cdac.esaadhya.ChildCaseRecord.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CaseRecordRequestDTO {
    private String childId;
    private String registrationNo;
    private String fullname;
    private Map<String, Object> identification;
    private Map<String, Object> demographics;
    private Map<String, Object> caseHistory;
    private Map<String, Object> medicalDevelopmental;
    private Map<String, Object> socialEnvironmental;
    private Map<String, Object> assessment;
    private String submittedBy;
}
