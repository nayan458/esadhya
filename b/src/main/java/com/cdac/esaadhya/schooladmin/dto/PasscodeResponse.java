package com.cdac.esaadhya.schooladmin.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import lombok.Builder;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PasscodeResponse {

	private String id;

	private String email;

	private String passcode;

//    private String schoolRegNumber; // Only identifier included
	private String schoolId;

	private LocalDateTime generatedDate;

	private LocalDateTime expiryDate;

	private Boolean isActive;

	private Boolean isUsed;

	private String message;

	public PasscodeResponse(String message) {
		this.message = message;
	}
}
