package com.cdac.esaadhya.superadmin.model;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "t_school_registration")
public class NewSchoolReg {

    @Id
    private String id; // MongoDB auto-generated ObjectId

    // ========== ADMIN FIELDS ==========
    
    @Field("adminName")
    @NotBlank(message = "Admin name is required")
    private String adminName;

    @Field("username")
    @NotBlank(message = "Username is required")
    @Indexed(unique = true)
    private String username;

    @Field("password")
    @NotBlank(message = "Password is required")
    private String password;

    @Field("adminPasscode")
    @NotBlank(message = "Admin passcode is required")
    private String adminPasscode;

    @Field("adminEmail")
    @Email(message = "Invalid email format")
    @NotBlank(message = "Admin email is required")
    @Indexed(unique = true)
    private String adminEmail;

    @Field("adminContactNumber")
    @Pattern(regexp = "^[0-9]{10}$", message = "Contact number must be 10 digits")
    private String adminContactNumber;

    @Field("adminProfilePicBase64")
    private String adminProfilePicBase64;

    @Field("adminProfilePicOriginalName")
    private String adminProfilePicOriginalName;

    @Field("adminProfilePicContentType")
    private String adminProfilePicContentType;

    @Field("adminProfilePicSize")
    private Long adminProfilePicSize;

    // ========== SCHOOL FIELDS ==========

    @Field("schoolName")
    @NotBlank(message = "School name is required")
    private String schoolName;

    @Field("schoolRegNumber")
    @NotBlank(message = "School registration number is required")
    @Indexed(unique = true)
    private String schoolRegNumber;

    @Field("schoolType")
    @NotBlank(message = "School type is required")
    private String schoolType;

    @Field("schoolLandline")
    private String schoolLandline;

    @Field("schoolContactNumber")
    @Pattern(regexp = "^[0-9]{10}$", message = "School contact number must be 10 digits")
    private String schoolContactNumber;

    // ========== SCHOOL ADDRESS FIELDS ==========

    @Field("schoolBuildingNumber")
    private String schoolBuildingNumber;

    @Field("schoolStreet")
    private String schoolStreet;

    @Field("schoolPincode")
    @Pattern(regexp = "^[0-9]{6}$", message = "Pincode must be 6 digits")
    private String schoolPincode;

    @Field("schoolCountry")
    @Builder.Default
    private String schoolCountry = "India";

    @Field("schoolState")
    @NotBlank(message = "School state is required")
    private String schoolState;

    @Field("schoolDistrict")
    @NotBlank(message = "School district is required")
    private String schoolDistrict;

    @Field("schoolCityOrMandal")
    @NotBlank(message = "School city/mandal is required")
    private String schoolCityOrMandal;

    // ========== SCHOOL LOGO FIELDS ==========

    @Field("schoolLogoBase64")
    private String schoolLogoBase64;

    @Field("schoolLogoOriginalName")
    private String schoolLogoOriginalName;

    @Field("schoolLogoContentType")
    private String schoolLogoContentType;

    @Field("schoolLogoSize")
    private Long schoolLogoSize;

    // ========== STATUS AND METADATA FIELDS ==========

    @Field("schoolActivestatus")
    @NotNull(message = "School active status is required")
    @Builder.Default
    private Boolean schoolActivestatus = true;

    @Field("dateofCreation")
    @Builder.Default
    private LocalDateTime dateofCreation = LocalDateTime.now();

    @Field("dateofModification")
    private LocalDateTime dateofModification;

    @Field("roles")
    private List<String> roles;
}
