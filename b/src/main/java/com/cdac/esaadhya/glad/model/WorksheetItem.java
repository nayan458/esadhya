package com.cdac.esaadhya.glad.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Document(collection = "m_asm_glad_worksheet_item_details")
public class WorksheetItem {
    @Id
    private String id;
    private String itemId;
    private String itemName;
    private String itemDescription;
    private int maxScoreForEachItem;
    private String worksheetId;
}
