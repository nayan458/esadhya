package com.cdac.esaadhya.niti.exception;

import com.cdac.esaadhya.niti.model.ApiResponseNiti;
import jakarta.validation.ConstraintViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.List;
import java.util.stream.Collectors;

@RestControllerAdvice
public class EnhancedGlobalExceptionHandlerNiti {

	@ExceptionHandler(MethodArgumentNotValidException.class)
	public ResponseEntity<ApiResponseNiti<Object>> handleValidationExceptions(MethodArgumentNotValidException ex) {
		// Concatenate all error messages into one single string
		List<String> errorMessages = ex.getBindingResult().getAllErrors().stream()
				.map(error -> error.getDefaultMessage()).collect(Collectors.toList());

		String concatenatedErrorMessage = "Validation Failed:" + String.join(" ", errorMessages);

		return new ResponseEntity<>(
				ApiResponseNiti.errorWithDetails(null, concatenatedErrorMessage, HttpStatus.BAD_REQUEST),
				HttpStatus.BAD_REQUEST);
	}

	@ExceptionHandler(ConstraintViolationException.class)
	public ResponseEntity<ApiResponseNiti<Object>> handleConstraintViolationExceptions(ConstraintViolationException ex) {
		// Concatenate all error messages into one single string
		List<String> errorMessages = ex.getConstraintViolations().stream().map(violation -> violation.getMessage())
				.collect(Collectors.toList());

		String concatenatedErrorMessage = "Validation Failed:" + String.join(" ", errorMessages);

		return new ResponseEntity<>(
				ApiResponseNiti.errorWithDetails(null, concatenatedErrorMessage, HttpStatus.BAD_REQUEST),
				HttpStatus.BAD_REQUEST);
	}

	// @ExceptionHandler(Exception.class)
	// public ResponseEntity<ApiResponseNiti<String>> handleGenericException(Exception ex) {
	// 	return new ResponseEntity<>(ApiResponseNiti.error(ex.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR),
	// 			HttpStatus.INTERNAL_SERVER_ERROR);
	// }

	@ExceptionHandler(ResourceNotFoundExceptionNiti.class)
	public ResponseEntity<ApiResponseNiti<String>> handleResourceNotFoundException(ResourceNotFoundExceptionNiti ex) {
		return new ResponseEntity<>(ApiResponseNiti.error(ex.getMessage(), HttpStatus.NOT_FOUND), HttpStatus.NOT_FOUND);
	}

	@ExceptionHandler(IllegalArgumentException.class)
	public ResponseEntity<ApiResponseNiti<String>> handleIllegalArgumentException(IllegalArgumentException ex) {
		return ResponseEntity.status(HttpStatus.CONFLICT).body(ApiResponseNiti.error(ex.getMessage(), HttpStatus.CONFLICT));
	}
}
