// com.cdac.esaadhya.speech.exception.ResourceNotFoundExceptionSpeech.java

package com.cdac.esaadhya.speech.exception;

/**
 * Custom exception for resource not found errors.
 */
public class ResourceNotFoundExceptionSpeech extends RuntimeException {
    public ResourceNotFoundExceptionSpeech(String message) {
        super(message);
    }
}
