package com.cdac.esaadhya.occupational.exception;

/**
 * Custom exception for resource not found errors.
 */
public class ResourceNotFoundExceptionOccupational extends RuntimeException {
    public ResourceNotFoundExceptionOccupational(String message) {
        super(message);
    }
}

