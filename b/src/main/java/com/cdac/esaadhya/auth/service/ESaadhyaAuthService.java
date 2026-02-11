package com.cdac.esaadhya.auth.service;

import org.springframework.http.ResponseEntity;

import com.cdac.esaadhya.auth.dto.Credentials;
import com.nimbusds.jose.JOSEException;

public interface ESaadhyaAuthService {

    ResponseEntity<?> loginAuth(Credentials credentials) throws JOSEException;

}
