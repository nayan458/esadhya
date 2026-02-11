package com.cdac.esaadhya.occupational.exception;

import com.cdac.esaadhya.occupational.model.ApiResponseOccupational;

import jakarta.validation.ConstraintViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.List;
import java.util.stream.Collectors;

@RestControllerAdvice
public class EnhancedGlobalExceptionHandlerOccupational {

	@ExceptionHandler(ResourceNotFoundExceptionOccupational.class)
	public ResponseEntity<ApiResponseOccupational<String>> handleResourceNotFound(
			ResourceNotFoundExceptionOccupational ex) {
		return ResponseEntity.status(HttpStatus.NOT_FOUND)
				.body(ApiResponseOccupational.error(ex.getMessage(), HttpStatus.NOT_FOUND));
	}

	@ExceptionHandler(IllegalArgumentException.class)
	public ResponseEntity<ApiResponseOccupational<String>> handleIllegalArgumentException(IllegalArgumentException ex) {
		return ResponseEntity.status(HttpStatus.BAD_REQUEST)
				.body(ApiResponseOccupational.error(ex.getMessage(), HttpStatus.BAD_REQUEST));
	}

	// @ExceptionHandler(Exception.class)
	// public ResponseEntity<ApiResponseOccupational<String>> handleGenericException(Exception ex) {
	// 	return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
	// 			.body(ApiResponseOccupational.error(ex.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR));
	// }

}
