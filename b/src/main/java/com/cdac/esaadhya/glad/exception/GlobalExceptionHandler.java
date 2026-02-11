package com.cdac.esaadhya.glad.exception;

import jakarta.validation.ConstraintViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import com.cdac.esaadhya.glad.model.ApiResponse;

/**
 * Global exception handler to catch all exceptions globally.
 */
@RestControllerAdvice
public class GlobalExceptionHandler {

	/**
	 * Handles all exceptions and formats the response.
	 */
	// @ExceptionHandler(Exception.class)
	// public ResponseEntity<ApiResponse<String>> handleException(Exception ex) {
	// 	// Log the exception (could use a logging framework like SLF4J)
	// 	return new ResponseEntity<>(ApiResponse.error(ex.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR),
	// 			HttpStatus.INTERNAL_SERVER_ERROR);
	// }

	/**
	 * Handle specific custom exceptions (e.g., ResourceNotFoundException).
	 */
	@ExceptionHandler(ResourceNotFoundException.class)
	public ResponseEntity<ApiResponse<String>> handleResourceNotFound(ResourceNotFoundException ex) {
		return new ResponseEntity<>(ApiResponse.error(ex.getMessage(), HttpStatus.NOT_FOUND), HttpStatus.NOT_FOUND);
	}

	/**
	 * Handle validation errors (e.g., from @Valid).
	 */
	@ExceptionHandler(ConstraintViolationException.class)
	public ResponseEntity<ApiResponse<String>> handleValidationException(ConstraintViolationException ex) {
		String message = "Validation failed: " + ex.getMessage();
		return new ResponseEntity<>(ApiResponse.error(message, HttpStatus.BAD_REQUEST), HttpStatus.BAD_REQUEST);
	}

	@ExceptionHandler(IllegalArgumentException.class)
	public ResponseEntity<ApiResponse<String>> handleIllegalArgumentException(IllegalArgumentException ex) {
		return new ResponseEntity<>(ApiResponse.error(ex.getMessage(), HttpStatus.BAD_REQUEST), HttpStatus.BAD_REQUEST);
	}
}
