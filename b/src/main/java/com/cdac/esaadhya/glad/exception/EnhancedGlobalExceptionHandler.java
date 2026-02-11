package com.cdac.esaadhya.glad.exception;

import com.cdac.esaadhya.glad.model.ApiResponse;
import jakarta.validation.ConstraintViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.List;
import java.util.stream.Collectors;

@RestControllerAdvice
public class EnhancedGlobalExceptionHandler {

	@ExceptionHandler(MethodArgumentNotValidException.class)
	public ResponseEntity<ApiResponse<Object>> handleValidationExceptions(MethodArgumentNotValidException ex) {
		// Concatenate all error messages into one single string
		List<String> errorMessages = ex.getBindingResult().getAllErrors().stream()
				.map(error -> error.getDefaultMessage()).collect(Collectors.toList());

		String concatenatedErrorMessage = "Validation Failed:" + String.join(" ", errorMessages);

		return new ResponseEntity<>(
				ApiResponse.errorWithDetails(null, concatenatedErrorMessage, HttpStatus.BAD_REQUEST),
				HttpStatus.BAD_REQUEST);
	}

	@ExceptionHandler(ConstraintViolationException.class)
	public ResponseEntity<ApiResponse<Object>> handleConstraintViolationExceptions(ConstraintViolationException ex) {
		// Concatenate all error messages into one single string
		List<String> errorMessages = ex.getConstraintViolations().stream().map(violation -> violation.getMessage())
				.collect(Collectors.toList());

		String concatenatedErrorMessage = "Validation Failed:" + String.join(" ", errorMessages);

		return new ResponseEntity<>(
				ApiResponse.errorWithDetails(null, concatenatedErrorMessage, HttpStatus.BAD_REQUEST),
				HttpStatus.BAD_REQUEST);
	}

	// @ExceptionHandler(Exception.class)
	// public ResponseEntity<ApiResponse<String>> handleGenericException(Exception ex) {
	// 	return new ResponseEntity<>(ApiResponse.error(ex.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR),
	// 			HttpStatus.INTERNAL_SERVER_ERROR);
	// }

	@ExceptionHandler(ResourceNotFoundException.class)
	public ResponseEntity<ApiResponse<String>> handleResourceNotFoundException(ResourceNotFoundException ex) {
		return new ResponseEntity<>(ApiResponse.error(ex.getMessage(), HttpStatus.NOT_FOUND), HttpStatus.NOT_FOUND);
	}

	@ExceptionHandler(IllegalArgumentException.class)
	public ResponseEntity<ApiResponse<String>> handleIllegalArgumentException(IllegalArgumentException ex) {
		return ResponseEntity.status(HttpStatus.CONFLICT).body(ApiResponse.error(ex.getMessage(), HttpStatus.CONFLICT));
	}
}
