// com.cdac.esaadhya.speech.exception.EnhancedGlobalExceptionHandlerSpeech.java

package com.cdac.esaadhya.speech.exception;

import com.cdac.esaadhya.speech.model.ApiResponseSpeech;

import jakarta.validation.ConstraintViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.List;
import java.util.stream.Collectors;

@RestControllerAdvice
public class EnhancedGlobalExceptionHandlerSpeech {

    @ExceptionHandler(ResourceNotFoundExceptionSpeech.class)
    public ResponseEntity<ApiResponseSpeech<String>> handleResourceNotFound(
            ResourceNotFoundExceptionSpeech ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(ApiResponseSpeech.error(ex.getMessage(), HttpStatus.NOT_FOUND));
    }

    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<ApiResponseSpeech<String>> handleIllegalArgumentException(IllegalArgumentException ex) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(ApiResponseSpeech.error(ex.getMessage(), HttpStatus.BAD_REQUEST));
    }
}
