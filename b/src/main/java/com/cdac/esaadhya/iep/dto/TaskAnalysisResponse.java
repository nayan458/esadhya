package com.cdac.esaadhya.iep.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TaskAnalysisResponse {

    private String subtaskId;
    private String subtaskText;
    private String response;
}
