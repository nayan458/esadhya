package com.cdac.esaadhya.superadmin.exception;

import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandlerSuperAdmin {

	@ExceptionHandler(RuntimeException.class)
	public ResponseEntity<Map<String, Object>> handleRuntimeException(RuntimeException ex) {
		log.error("Runtime exception occurred: {}", ex.getMessage(), ex);

		Map<String, Object> response = new HashMap<>();
		response.put("success", false);
		response.put("message", ex.getMessage());
		response.put("timestamp", LocalDateTime.now());
		response.put("status", HttpStatus.NOT_FOUND.value());

		return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
	}

	// @ExceptionHandler(Exception.class)
	// public ResponseEntity<Map<String, Object>> handleGenericException(Exception ex) {
	// 	log.error("Unexpected exception occurred: {}", ex.getMessage(), ex);

	// 	Map<String, Object> response = new HashMap<>();
	// 	response.put("success", false);
	// 	response.put("message", "An unexpected error occurred");
	// 	response.put("timestamp", LocalDateTime.now());
	// 	response.put("status", HttpStatus.INTERNAL_SERVER_ERROR.value());

	// 	return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
	// }
}
