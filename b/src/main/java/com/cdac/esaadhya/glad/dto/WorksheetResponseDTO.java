package com.cdac.esaadhya.glad.dto;

import lombok.Data;
import java.util.List;

@Data
public class WorksheetResponseDTO {
    private String id;
    private String worksheetId;
    private int srlno;
    private String worksheetNo;
    private String subid;
    private String classNo;
    private String responseType;
    private int totalScore;
    private List<ItemResponseDTO> items;  // Change from List<String> to List<ItemResponseDTO>
    private int noOfItems;
    private String worksheetFilename;
    private String worksheetFileURL;
    private String questionDesc;
}
