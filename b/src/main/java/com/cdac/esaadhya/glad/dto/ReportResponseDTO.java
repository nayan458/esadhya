package com.cdac.esaadhya.glad.dto;

import lombok.Data;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Data
public class ReportResponseDTO {
    private String childId;
    private String name;
    private String age;
    private String gender;
    private String registrationNo;
    private String className;
    private LocalDateTime dateOfReportGeneration;
    private Map<String, List<WorksheetDetailDTO>> worksheetData;
    private Map<String, List<ObservationDTO>> observations;
    private Map<String, String> recommendations;

    @Data
    public static class WorksheetDetailDTO {
        private String worksheetId;
        private String worksheetNumber;
        private int marksObtained;
        private int totalMarks;
        private String readingStrengths;
        private String readingWeaknesses;
        private String writingStrengths;
        private String writingWeaknesses;
        private String comprehStrengths;
        private String comprehWeaknesses;
    }

    @Data
    public static class ObservationDTO {
        private String sectionId;
        private String sectionName;
        private List<ResponseDataDTO> responseData;
    }

    @Data
    public static class ResponseDataDTO {
        private String subSecId;
        private String subSecName;
        private String response;
    }
}
