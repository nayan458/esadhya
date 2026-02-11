package com.cdac.esaadhya.glad.model;

import com.cdac.esaadhya.glad.dto.ReportResponseDTO;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Document(collection = "t_asm_glad_reports")
public class ReportDocument {

    @Id
    private String id;
    private String childId;
    private String className;
    private ReportResponseDTO reportData;
    private LocalDateTime generatedAt;

    // Constructors
    public ReportDocument() {}

    public ReportDocument(String childId, String className, ReportResponseDTO reportData) {
        this.childId = childId;
        this.className = className;
        this.reportData = reportData;
        this.generatedAt = LocalDateTime.now();
    }

    // Getters and Setters
    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getChildId() {
        return childId;
    }

    public void setChildId(String childId) {
        this.childId = childId;
    }

    public String getClassName() {
        return className;
    }

    public void setClassName(String className) {
        this.className = className;
    }

    public ReportResponseDTO getReportData() {
        return reportData;
    }

    public void setReportData(ReportResponseDTO reportData) {
        this.reportData = reportData;
    }

    public LocalDateTime getGeneratedAt() {
        return generatedAt;
    }

    public void setGeneratedAt(LocalDateTime generatedAt) {
        this.generatedAt = generatedAt;
    }
}
