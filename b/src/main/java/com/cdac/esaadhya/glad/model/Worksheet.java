package com.cdac.esaadhya.glad.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Document(collection = "m_asm_glad_worksheet")
public class Worksheet {
    @Id
    private String id;
    private String worksheetId;
    private int srlno;
    private String worksheetNo;
    private String subid;
    private String classNo;
    private String responseType;
    private int totalScore;
    private int noOfItems;
    private String worksheetFilename;
    private String worksheetFileURL;
    private String questionDesc;
}
