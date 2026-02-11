package com.cdac.esaadhya.niti.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import org.springframework.http.HttpStatus;

@Data
@AllArgsConstructor
public class ApiResponseNiti<T> {
	private HttpStatus status;
	private String message;
	private T data;

	public static <T> ApiResponseNiti<T> success(T data, String message) {
		return new ApiResponseNiti<>(HttpStatus.OK, message, data);
	}

	public static <T> ApiResponseNiti<T> error(String message, HttpStatus status) {
		return new ApiResponseNiti<>(status, message, null);
	}

	public static ApiResponseNiti<Object> errorWithDetails(Object errorDetails, String message, HttpStatus status) {
		return new ApiResponseNiti<>(status, message, errorDetails);
	}
}