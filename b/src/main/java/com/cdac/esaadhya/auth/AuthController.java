package com.cdac.esaadhya.auth;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpServletRequest;

import java.util.Map;

@CrossOrigin
@RestController
@RequestMapping("/api")
public class AuthController {

	private final JwtUtil jwtUtil;

	public AuthController(JwtUtil jwtUtil) {
		this.jwtUtil = jwtUtil;
	}

	// @PostMapping("/refresh-token")
	// public ResponseEntity<?> refreshToken(HttpServletRequest request) {

	// 	try {
	// 		String oldToken = request.getHeader("Authorization").substring(7);
	// 		System.out.println(oldToken);
	// 		String newToken = jwtUtil.refreshToken(oldToken);
	// 		return ResponseEntity.ok(Map.of("token", newToken));
	// 	} catch (Exception e) {
	// 		return ResponseEntity.status(403).body("Invalid or expired token.");
	// 	}
	// }
}
