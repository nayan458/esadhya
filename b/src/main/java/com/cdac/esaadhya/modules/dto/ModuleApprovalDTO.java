package com.cdac.esaadhya.modules.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ModuleApprovalDTO {
    private String approvedBy;
    private String reason;
    private String action; // APPROVE, DENY
}
