package com.cdac.esaadhya.ChildCaseRecord.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class DemographicsSectionDTO {

    @NotBlank(message = "Father name is required")
    @Size(min = 2, max = 100, message = "Father name must be between 2 and 100 characters")
    @Pattern(
        regexp = "^[A-Za-z\\s\\.\\-',]+$",
        message = "Father name can contain only letters, spaces, dots, hyphens, commas and apostrophes"
    )
    private String fathername;

    @NotBlank(message = "Mother name is required")
    @Size(min = 2, max = 100, message = "Mother name must be between 2 and 100 characters")
    @Pattern(
        regexp = "^[A-Za-z\\s\\.\\-',]+$",
        message = "Mother name can contain only letters, spaces, dots, hyphens, commas and apostrophes"
    )
    private String mothername;

    @NotBlank(message = "Local address is required")
    @Size(min = 10, max = 500, message = "Local address must be between 10 and 500 characters")
    private String localaddress;

    @Size(min = 10, max = 500, message = "Permanent address must be between 10 and 500 characters")
    private String permannentaddress;

    @Size(max = 100, message = "Father education must not exceed 100 characters")
    private String fathereducation;

    @Size(max = 100, message = "Mother education must not exceed 100 characters")
    private String mothereducation;

    @Size(max = 100, message = "Father occupation must not exceed 100 characters")
    private String fatheroccupation;

    @Size(max = 100, message = "Mother occupation must not exceed 100 characters")
    private String motheroccupation;

    @Size(max = 50, message = "Family income value too long")
    private String familyincome;
}
