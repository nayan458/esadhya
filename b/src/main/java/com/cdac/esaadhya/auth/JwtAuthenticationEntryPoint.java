
package com.cdac.esaadhya.auth;

import java.io.IOException;
import java.util.Collections;
import java.util.HashMap;
import java.util.Map;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.Builder;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.stereotype.Component;

import com.fasterxml.jackson.databind.ObjectMapper;

@Component
public class JwtAuthenticationEntryPoint implements AuthenticationEntryPoint {

    private final ObjectMapper objectMapper = new ObjectMapper();

     @Override
    public void commence(HttpServletRequest request, HttpServletResponse response,
                        AuthenticationException authException) throws IOException, ServletException {
        
        response.setStatus(HttpStatus.UNAUTHORIZED.value());
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        Map<String, Object> errorResp = new HashMap<>();
        errorResp.put("error_message", determineErrorMessage(authException));
        errorResp.put("http_status", HttpStatus.UNAUTHORIZED.getReasonPhrase());
        errorResp.put("http_status_code", HttpStatus.UNAUTHORIZED.value());

        String jsonResponse = objectMapper.writeValueAsString(errorResp);
        response.getWriter().write(jsonResponse);
        response.getWriter().flush();
    }

    private String determineErrorMessage(AuthenticationException ex) {
        if (ex instanceof BadCredentialsException) {
            return "Invalid JWT token or credentials";
        }
        if (ex.getMessage() != null && ex.getMessage().contains("Full authentication")) {
            return "Authentication required - please provide valid credentials";
        }
        return "Authentication error occurred";
    }



}


