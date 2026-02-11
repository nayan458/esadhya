package com.cdac.esaadhya.modules.dto;

import com.cdac.esaadhya.modules.model.Module;
import com.cdac.esaadhya.modules.model.SchoolModuleAccess;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ModuleAccessInfo {
    private Module module;
    private boolean hasAccess;
    private SchoolModuleAccess accessInfo;
    private String accessStatus; // AVAILABLE, PENDING, DENIED, NOT_REQUESTED
    
    public ModuleAccessInfo(Module module, boolean hasAccess) {
        this.module = module;
        this.hasAccess = hasAccess;
        this.accessStatus = hasAccess ? "AVAILABLE" : "NOT_REQUESTED";
    }
}
