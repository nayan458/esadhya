package com.cdac.esaadhya.ChildCaseRecord.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class CaseHistoryRequestDTO {

    @NotBlank(message = "childId is required")
    private String childId;

    @NotBlank(message = "registrationNo is required")
    private String registrationNo;

    private String fullname;

    @Valid
    @NotNull(message = "Case history section is required")
    private CaseHistorySectionDTO caseHistory;
}
