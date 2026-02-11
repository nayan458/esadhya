package com.cdac.esaadhya.ChildCaseRecord.dto;

import java.util.Map;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SectionRequestDTO {
    private String childId;
    private String registrationNo;
    private String sectionName;
    private Map<String, Object> sectionData;
}
