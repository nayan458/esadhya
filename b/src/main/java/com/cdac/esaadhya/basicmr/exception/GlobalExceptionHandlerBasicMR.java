// GlobalExceptionHandler.java
package com.cdac.esaadhya.basicmr.exception;

import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

import com.cdac.esaadhya.basicmr.dto.ApiResponse;

import lombok.extern.slf4j.Slf4j;

@ControllerAdvice
@Slf4j
public class GlobalExceptionHandlerBasicMR {

	@ExceptionHandler(ResourceNotFoundException.class)
	public ResponseEntity<ApiResponse<String>> handleResourceNotFound(ResourceNotFoundException ex) {
		log.error("Resource not found: {}", ex.getMessage());
		return ResponseEntity.status(HttpStatus.NOT_FOUND).body(new ApiResponse<>(ex.getMessage(), null, false));
	}

	@ExceptionHandler(DuplicateResourceException.class)
	public ResponseEntity<ApiResponse<String>> handleDuplicateResource(DuplicateResourceException ex) {
		log.error("Duplicate resource: {}", ex.getMessage());
		return ResponseEntity.status(HttpStatus.CONFLICT).body(new ApiResponse<>(ex.getMessage(), null, false));
	}

	@ExceptionHandler(InvalidAssessmentDataException.class)
	public ResponseEntity<ApiResponse<String>> handleInvalidAssessmentData(InvalidAssessmentDataException ex) {
		log.error("Invalid assessment data: {}", ex.getMessage());
		return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(new ApiResponse<>(ex.getMessage(), null, false));
	}

	@ExceptionHandler(MethodArgumentNotValidException.class)
	public ResponseEntity<ApiResponse<String>> handleValidationExceptions(MethodArgumentNotValidException ex) {
		String message = ex.getBindingResult().getFieldErrors().stream()
				.map(error -> error.getField() + ": " + error.getDefaultMessage()).collect(Collectors.joining(", "));

		log.error("Validation failed: {}", message);

		return ResponseEntity.status(HttpStatus.BAD_REQUEST)
				.body(new ApiResponse<>("Validation failed: " + message, null, false));
	}

// 	@ExceptionHandler(Exception.class)
// 	public ResponseEntity<ApiResponse<String>> handleGenericException(Exception ex) {
// 		log.error("Unexpected error: ", ex);
// 		return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
// 				.body(new ApiResponse<>("An unexpected error occurred", null, false));
// 	}
}
