package com.cdac.esaadhya.auth.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.ldap.embedded.EmbeddedLdapProperties.Credential;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cdac.esaadhya.auth.JwtUtil;
import com.cdac.esaadhya.auth.dto.Credentials;
import com.cdac.esaadhya.auth.service.ESaadhyaAuthService;
import com.cdac.esaadhya.exception.ESaadhyaException;
import com.nimbusds.jose.JOSEException;

import jakarta.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/auth")
public class ESaadhyaAuthController {

    @Autowired
    private ESaadhyaAuthService eSaadhyaAuthServiceImp;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/login")
    public ResponseEntity<?> loginAuth(Credentials credentials) throws JOSEException {
        return eSaadhyaAuthServiceImp.loginAuth(credentials);
    }

    @PostMapping("/authenticated/refresh-token")
    public ResponseEntity<?> refreshToken(HttpServletRequest request) {

        try {
            String oldToken = request.getHeader("Authorization").substring(7);
            System.out.println(oldToken);
            String newToken = jwtUtil.refreshToken(oldToken);
            return ResponseEntity.ok(Map.of("token", newToken));
        } catch (Exception e) {

            throw new ESaadhyaException("Invalid or expired token.", HttpStatus.BAD_REQUEST);
        }
    }

}
