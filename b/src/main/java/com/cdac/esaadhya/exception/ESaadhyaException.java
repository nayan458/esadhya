package com.cdac.esaadhya.exception;

import org.springframework.http.HttpStatus;

public class ESaadhyaException extends RuntimeException {

    private HttpStatus httpStatus;

    public ESaadhyaException(String message, HttpStatus status) {
        super(message);
        httpStatus = status;
    }

    public HttpStatus getHttpStatus() {
        return httpStatus;
    }

}
