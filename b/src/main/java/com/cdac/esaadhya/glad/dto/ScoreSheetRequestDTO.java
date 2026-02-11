package com.cdac.esaadhya.glad.dto;

import lombok.Data;

@Data
public class ScoreSheetRequestDTO {
    private String childId;
    private String className;
    private String subjectName;
    private int dataLength;
}
