package com.cdac.esaadhya.niti.exception;

/**
 * Custom exception for resource not found errors.
 */
public class ResourceNotFoundExceptionNiti extends RuntimeException {
    public ResourceNotFoundExceptionNiti(String message) {
        super(message);
    }
}

