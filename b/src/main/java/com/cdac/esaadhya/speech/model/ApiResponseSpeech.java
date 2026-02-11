// com.cdac.esaadhya.speech.model.ApiResponseSpeech.java

package com.cdac.esaadhya.speech.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import org.springframework.http.HttpStatus;

@Data
@AllArgsConstructor
public class ApiResponseSpeech<T> {
    private HttpStatus status;
    private String message;
    private T data;

    public static <T> ApiResponseSpeech<T> success(T data, String message) {
        return new ApiResponseSpeech<>(HttpStatus.OK, message, data);
    }

    public static <T> ApiResponseSpeech<T> error(String message, HttpStatus status) {
        return new ApiResponseSpeech<>(status, message, null);
    }

    public static ApiResponseSpeech<Object> errorWithDetails(Object errorDetails, String message,
            HttpStatus status) {
        return new ApiResponseSpeech<>(status, message, errorDetails);
    }
}
