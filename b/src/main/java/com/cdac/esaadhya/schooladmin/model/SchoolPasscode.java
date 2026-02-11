package com.cdac.esaadhya.schooladmin.model;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import lombok.Builder;

import java.time.LocalDateTime;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Document(collection = "t_school_passcode")
public class SchoolPasscode {

	@Id
	private String id; // MongoDB auto-generated ObjectId

	@Indexed
	private String email;

	private String passcode;

	@Indexed
	private String schoolId; // ✅ Primary identifier for school

	private LocalDateTime generatedDate;

	private LocalDateTime expiryDate;

	@Builder.Default
	private Boolean isActive = true;

	@Builder.Default
	private Boolean isUsed = false;

	private LocalDateTime usedDate;

	private String usedByUserId;

	// ✅ FIXED: Changed parameter name and assignment to use schoolId
	public SchoolPasscode(String email, String passcode, String schoolId) {
		this.email = email;
		this.passcode = passcode;
		this.schoolId = schoolId; // ✅ Changed from schoolRegNumber
		this.generatedDate = LocalDateTime.now();
		this.expiryDate = LocalDateTime.now().plusDays(7);
		this.isActive = true;
		this.isUsed = false;
	}
}
