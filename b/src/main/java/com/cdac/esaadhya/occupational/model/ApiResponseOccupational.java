package com.cdac.esaadhya.occupational.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import org.springframework.http.HttpStatus;

@Data
@AllArgsConstructor
public class ApiResponseOccupational<T> {
	private HttpStatus status;
	private String message;
	private T data;

	public static <T> ApiResponseOccupational<T> success(T data, String message) {
		return new ApiResponseOccupational<>(HttpStatus.OK, message, data);
	}

	public static <T> ApiResponseOccupational<T> error(String message, HttpStatus status) {
		return new ApiResponseOccupational<>(status, message, null);
	}

	public static ApiResponseOccupational<Object> errorWithDetails(Object errorDetails, String message,
			HttpStatus status) {
		return new ApiResponseOccupational<>(status, message, errorDetails);
	}
}
