package com.cdac.esaadhya.ChildCaseRecord.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class PresentingComplaintDTO {

    @NotBlank(message = "Complaint description is required")
    @Size(min = 5, message = "Complaint must be at least 5 characters")
    private String verbatim;

    private String onset;
    private String duration;
}
