package com.cdac.esaadhya.modules.model;

import java.time.LocalDateTime;

import org.bson.types.ObjectId;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Document(collection = "School_Module_Access")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class SchoolModuleAccess {
	@Id
	private String id;

	@Field("school_reg_number")
	private String schoolRegNumber;

	@Field("school_id")
	private ObjectId schoolId; // MongoDB ObjectId reference to t_school_registration

	@Field("module_code")
	private String moduleCode;

	@Field("access_type")
	private String accessType; // FREE, PAID

	@Field("granted_by")
	private String grantedBy;

	@Field("granted_date")
	private LocalDateTime grantedDate;

	@Field("is_active")
	private Boolean isActive;

	@Field("created_date")
	private LocalDateTime createdDate;

	@Field("updated_date")
	private LocalDateTime updatedDate;
}
