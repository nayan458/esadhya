package com.cdac.esaadhya.glad.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import org.springframework.http.HttpStatus;

@Data
@AllArgsConstructor
public class ApiResponse<T> {
    private HttpStatus status;
    private String message;
    private T data;

    public static <T> ApiResponse<T> success(T data, String message) {
        return new ApiResponse<>(HttpStatus.OK, message, data);
    }

    public static <T> ApiResponse<T> error(String message, HttpStatus status) {
        return new ApiResponse<>(status, message, null);
    }

    public static ApiResponse<Object> errorWithDetails(Object errorDetails, String message, HttpStatus status) {
        return new ApiResponse<>(status, message, errorDetails);
    }
}