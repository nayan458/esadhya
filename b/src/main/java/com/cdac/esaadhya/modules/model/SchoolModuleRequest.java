package com.cdac.esaadhya.modules.model;

import java.time.LocalDateTime;

import org.bson.types.ObjectId;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Document(collection = "School_Module_Requests")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class SchoolModuleRequest {
	
	@Id
	private String id;

	@Field("school_reg_number")
	private String schoolRegNumber;

	@Field("school_id")
	private ObjectId schoolId; // MongoDB ObjectId reference to t_school_registration

	@Field("module_code")
	private String moduleCode;

	@Field("request_type")
	private String requestType;

	@Field("requested_by")
	private String requestedBy;

	@Field("requested_date")
	private LocalDateTime requestedDate;

	private String status; // PENDING, APPROVED, DENIED

	@Field("reviewed_by")
	private String reviewedBy;

	@Field("reviewed_date")
	private LocalDateTime reviewedDate;

	@Field("approval_reason")
	private String approvalReason;

	@Field("denial_reason")
	private String denialReason;

	@Field("is_active")
	private Boolean isActive;

	@Field("created_date")
	private LocalDateTime createdDate;

	@Field("updated_date")
	private LocalDateTime updatedDate;
}
