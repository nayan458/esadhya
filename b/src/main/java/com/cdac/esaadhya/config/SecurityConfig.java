package com.cdac.esaadhya.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.builders.AuthenticationManagerBuilder;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import com.cdac.esaadhya.auth.JwtAuthenticationEntryPoint;
import com.cdac.esaadhya.auth.JwtRequestFilter;
import com.cdac.esaadhya.exception.ExceptionHandlerFilter;

import java.util.Arrays;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity(prePostEnabled = true, securedEnabled = true, jsr250Enabled = true)
public class SecurityConfig {

	@Autowired
	private JwtRequestFilter jwtRequestFilter;

	@Autowired
	private JwtAuthenticationEntryPoint jwtAuthenticationEntryPoint;

	@Autowired
	private UserDetailsService eSaadhyaAuthService;

	@Autowired
	private ExceptionHandlerFilter exceptionHandlerFilter;

//	@Bean
//	public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
//	    return http.cors(cors -> cors.configurationSource(corsConfigurationSource()))
//	            .csrf(csrf -> csrf.disable())
//	            .authorizeHttpRequests(authz -> authz
//	                    
//	                    // Authentication Endpoints
//	                    .requestMatchers("/auth/login", "/auth/register/**").permitAll()
//
//	                    // User Registration Validation Endpoints
//	                    .requestMatchers("/api/user/register").permitAll()
//	                    .requestMatchers("/api/user/validate/username/**").permitAll()
//	                    .requestMatchers("/api/user/validate/email/**").permitAll()
//	                    .requestMatchers("/api/user/validate/contact/**").permitAll()
//	                    .requestMatchers("/api/user/roles").permitAll()
//
//	                    // School Registration Validation Endpoints
//	                    .requestMatchers("/api/school-registration/register").permitAll()
//	                    .requestMatchers("/api/school-registration/validate/username/**").permitAll()
//	                    .requestMatchers("/api/school-registration/validate/email/**").permitAll()
//	                    .requestMatchers("/api/school-registration/validate/contact/**").permitAll()
//	                    .requestMatchers("/api/school-registration/validate/school-id/**").permitAll()
//	                    .requestMatchers("/api/school-registration/validate/school-reg-number/**").permitAll()
//	                    .requestMatchers("/api/school-registration/**").permitAll()
//
//	                    // OTP & Supporting Endpoints
//	                    .requestMatchers("/api/otp/**", "/sendmobileotp", "/mobileotpvalidate", "/countries").permitAll()
//
//	                    // Protected Endpoints
//	                    .requestMatchers("/auth/authenticated/**").hasAnyRole("MEDICAL_OFFICER", "SPECIAL_EDUCATOR")
//	                    .requestMatchers("/api/**").authenticated()
//	                    
//	                    
//	                    .anyRequest().authenticated()
//	            )
//	            .exceptionHandling(exceptionHandling -> exceptionHandling.authenticationEntryPoint(jwtAuthenticationEntryPoint))
//	            .sessionManagement(sessionManagement -> sessionManagement.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
//	            .addFilterBefore(exceptionHandlerFilter, UsernamePasswordAuthenticationFilter.class)
//	            .addFilterBefore(jwtRequestFilter, UsernamePasswordAuthenticationFilter.class)
//	            .build();
//	}

//	@Bean
//	public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
//		return http.cors(cors -> cors.configurationSource(corsConfigurationSource())).csrf(csrf -> csrf.disable())
//				.authorizeHttpRequests(authz -> authz.anyRequest().permitAll() // SIMPLEST: Allow everything
//				)
//				.sessionManagement(
//						sessionManagement -> sessionManagement.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
//				.addFilterBefore(exceptionHandlerFilter, UsernamePasswordAuthenticationFilter.class)
//				.addFilterBefore(jwtRequestFilter, UsernamePasswordAuthenticationFilter.class).build();
//	}

	@Bean
	public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
		return http.cors(cors -> cors.configurationSource(corsConfigurationSource())).csrf(csrf -> csrf.disable())
				.authorizeHttpRequests(authz -> authz

				// ==========================================
				// PUBLIC ENDPOINTS - NO AUTHENTICATION REQUIRED
				// ==========================================
						.requestMatchers("/**").permitAll()

						// =========================
						// FRONTEND (REACT / SPA)
						// =========================
//						.requestMatchers("/", "/index.html", "/favicon.ico", "/manifest.json", "/logo192.png",
//								"/logo512.png", "/static/**", "/assets/**")
//						.permitAll()

						// =========================
						// SWAGGER / OPENAPI
						// =========================
						.requestMatchers("/v3/api-docs/**", "/swagger-ui/**", "/swagger-ui.html").permitAll()

						// Authentication & OTP Endpoints (MUST BE FIRST)
						.requestMatchers("/auth/**").permitAll().requestMatchers("/api/auth/**").permitAll() // Add this
																												// for
																												// auth
																												// controller
						.requestMatchers("/api/otp/**").permitAll() // Email OTP
						.requestMatchers("/sendmobileotp").permitAll() // Mobile OTP send
						.requestMatchers("/mobileotpvalidate").permitAll() // Mobile OTP validate
						.requestMatchers("/countries").permitAll().requestMatchers("/auth/refresh-token").permitAll()

						// User Registration & Validation
						.requestMatchers("/api/user/register").permitAll().requestMatchers("/api/user/validate/**")
						.permitAll().requestMatchers("/api/user/roles").permitAll()
						.requestMatchers("/api/user/username/**").permitAll()

						.requestMatchers("/class-creation/**").permitAll()

						// School Registration & Validation
						.requestMatchers("/api/school-registration/register").permitAll()
						.requestMatchers("/api/school-registration/validate/**").permitAll()
						.requestMatchers("/api/school-registration/**").permitAll()

						// serve static contents
						.requestMatchers("/worksheets/**").permitAll().requestMatchers("/niti_images/**").permitAll()

						// ==========================================
						// ROLE-BASED PROTECTED ENDPOINTS
						// ==========================================

						// update user
						.requestMatchers("/api/user/update/**")
						.hasAnyRole("SUPER_ADMIN", "SCHOOL_ADMIN", "SPECIAL_EDUCATOR", "MEDICAL_OFFICER",
								"CLINICAL_PSYCHOLOGIST", "SUPERVISOR", "OCCUPATIONAL_THERAPIST", "SPEECH_THERAPIST",
								"PHYSIOTHERAPIST")

						// ROLE: SUPER ADMIN
						.requestMatchers("/api/superadmin/**", "/api/modules/all-requests/**",
								"/api/modules/approve-request/**", "/api/modules/revoke-access/**",
								"/api/modules/reactivate-access/**")
						.hasAnyRole("SUPER_ADMIN")

						// ROLE: SCHOOL ADMIN
						.requestMatchers("/api/schooladmin/**").hasAnyRole("SCHOOL_ADMIN")
						.requestMatchers("/api/user/school/**", "/api/user/update-user-status/**",
								"/api/user/update-user-roles/**", "/api/user/delete-user/**")
						.hasAnyRole("SCHOOL_ADMIN")
						.requestMatchers("/api/modules/school/**", "/api/modules/assign-free/**",
								"/api/modules/request-access/**")
						.hasAnyRole("SCHOOL_ADMIN")

						// ROLE: EDUCATORS and SPECIALISTS
						.requestMatchers("/api/speech-assessment/**")
						.hasAnyRole("SPECIAL_EDUCATOR", "MEDICAL_OFFICER", "CLINICAL_PSYCHOLOGIST", "SUPERVISOR",
								"OCCUPATIONAL_THERAPIST", "SPEECH_THERAPIST", "PHYSIOTHERAPIST")

						.requestMatchers("/api/occupational-assessment/**")
						.hasAnyRole("SPECIAL_EDUCATOR", "MEDICAL_OFFICER", "CLINICAL_PSYCHOLOGIST", "SUPERVISOR",
								"OCCUPATIONAL_THERAPIST", "SPEECH_THERAPIST", "PHYSIOTHERAPIST")

						.requestMatchers("/api/getallchilddetails/**", "/api/child/**", "/api/updatechild/**")
						.hasAnyRole("SPECIAL_EDUCATOR", "MEDICAL_OFFICER", "CLINICAL_PSYCHOLOGIST", "SUPERVISOR",
								"OCCUPATIONAL_THERAPIST", "SPEECH_THERAPIST", "PHYSIOTHERAPIST")

						.requestMatchers("/api/registerchild/**", "/api/ischildexist/**")
						.hasAnyRole("SPECIAL_EDUCATOR", "MEDICAL_OFFICER", "CLINICAL_PSYCHOLOGIST", "SUPERVISOR",
								"OCCUPATIONAL_THERAPIST", "SPEECH_THERAPIST", "PHYSIOTHERAPIST")
						.requestMatchers("/api/child-case-record/**")
						.hasAnyRole("SPECIAL_EDUCATOR", "MEDICAL_OFFICER", "CLINICAL_PSYCHOLOGIST", "SUPERVISOR",
								"OCCUPATIONAL_THERAPIST", "SPEECH_THERAPIST", "PHYSIOTHERAPIST")

						// Diagnosis Tools
						.requestMatchers("/api/niti/**")
						.hasAnyRole("SPECIAL_EDUCATOR", "MEDICAL_OFFICER", "CLINICAL_PSYCHOLOGIST", "SUPERVISOR",
								"OCCUPATIONAL_THERAPIST", "SPEECH_THERAPIST", "PHYSIOTHERAPIST")

						.requestMatchers("/api/getallchilddetails/**", "/api/child/**", "/api/updatechild/**")
						.hasAnyRole("SPECIAL_EDUCATOR", "MEDICAL_OFFICER", "CLINICAL_PSYCHOLOGIST", "SUPERVISOR",
								"OCCUPATIONAL_THERAPIST", "SPEECH_THERAPIST", "PHYSIOTHERAPIST")

						.requestMatchers("/api/isaa-assessment/**", "/api/assessments/type/**")
						.hasAnyRole("SPECIAL_EDUCATOR", "MEDICAL_OFFICER", "CLINICAL_PSYCHOLOGIST", "SUPERVISOR",
								"OCCUPATIONAL_THERAPIST", "SPEECH_THERAPIST", "PHYSIOTHERAPIST")
						.requestMatchers("/api/assessments/existing-sensoryassessment/**", "/api/pdf/generate/**",
								"/api/assessments/updatesensoryassessment/**", "/api/sensory-assessment/**")
						.hasAnyRole("SPECIAL_EDUCATOR", "MEDICAL_OFFICER", "CLINICAL_PSYCHOLOGIST", "SUPERVISOR",
								"OCCUPATIONAL_THERAPIST", "SPEECH_THERAPIST", "PHYSIOTHERAPIST")
						.requestMatchers("/api/computer-rediness/**")
						.hasAnyRole("SPECIAL_EDUCATOR", "MEDICAL_OFFICER", "CLINICAL_PSYCHOLOGIST", "SUPERVISOR",
								"OCCUPATIONAL_THERAPIST", "SPEECH_THERAPIST", "PHYSIOTHERAPIST")

						// Assessments
						.requestMatchers("/api/reinforce-assessments/**")
						.hasAnyRole("SPECIAL_EDUCATOR", "MEDICAL_OFFICER", "CLINICAL_PSYCHOLOGIST", "SUPERVISOR",
								"OCCUPATIONAL_THERAPIST", "SPEECH_THERAPIST", "PHYSIOTHERAPIST")
						.requestMatchers("/api/special-educational-assessment/**")
						.hasAnyRole("SPECIAL_EDUCATOR", "MEDICAL_OFFICER", "CLINICAL_PSYCHOLOGIST", "SUPERVISOR",
								"OCCUPATIONAL_THERAPIST", "SPEECH_THERAPIST", "PHYSIOTHERAPIST")
						.requestMatchers("/api/facp/**")
						.hasAnyRole("SPECIAL_EDUCATOR", "MEDICAL_OFFICER", "CLINICAL_PSYCHOLOGIST", "SUPERVISOR",
								"OCCUPATIONAL_THERAPIST", "SPEECH_THERAPIST", "PHYSIOTHERAPIST")
						.requestMatchers("/api/mdps/**")
						.hasAnyRole("SPECIAL_EDUCATOR", "MEDICAL_OFFICER", "CLINICAL_PSYCHOLOGIST", "SUPERVISOR",
								"OCCUPATIONAL_THERAPIST", "SPEECH_THERAPIST", "PHYSIOTHERAPIST")
						.requestMatchers("/aarambh/**")
						.hasAnyRole("SPECIAL_EDUCATOR", "MEDICAL_OFFICER", "CLINICAL_PSYCHOLOGIST", "SUPERVISOR",
								"OCCUPATIONAL_THERAPIST", "SPEECH_THERAPIST", "PHYSIOTHERAPIST")
						.requestMatchers("/api/assessdetails/**", "/api/children/**", "/api/gladobservation/**",
								"/api/gladRecommendations/**", "/api/scoresheet/**", "/api/assessments/**",
								"/api/worksheets/**", "/api/subjects/**")
						.hasAnyRole("SPECIAL_EDUCATOR", "MEDICAL_OFFICER", "CLINICAL_PSYCHOLOGIST", "SUPERVISOR",
								"OCCUPATIONAL_THERAPIST", "SPEECH_THERAPIST", "PHYSIOTHERAPIST")

						// IEP
						.requestMatchers("/api/getiepparta/**", "/api/iepparta/**", "/api/getieppartb/**",
								"/api/ieppartb/**", "/api/iepsubtasks/**", "/api/get/iep/shorttermgoal/**",
								"/api/sessions/**", "/api/submit-session/**")
						.hasAnyRole("SPECIAL_EDUCATOR", "MEDICAL_OFFICER", "CLINICAL_PSYCHOLOGIST", "SUPERVISOR",
								"OCCUPATIONAL_THERAPIST", "SPEECH_THERAPIST", "PHYSIOTHERAPIST")

						// All other API requests require authentication
						.requestMatchers("/api/**").authenticated()

						// Any other request
						.anyRequest().authenticated())
				.exceptionHandling(
						exceptionHandling -> exceptionHandling.authenticationEntryPoint(jwtAuthenticationEntryPoint))
				.sessionManagement(
						sessionManagement -> sessionManagement.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
				.addFilterBefore(exceptionHandlerFilter, UsernamePasswordAuthenticationFilter.class)
				.addFilterBefore(jwtRequestFilter, UsernamePasswordAuthenticationFilter.class).build();
	}

	@Bean
	public CorsConfigurationSource corsConfigurationSource() {
		CorsConfiguration configuration = new CorsConfiguration();

		configuration.setAllowedOrigins(Arrays.asList("http://localhost:3000"));
		configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"));
		configuration.setAllowedHeaders(Arrays.asList("*"));
		configuration.setAllowCredentials(true);
		configuration.setMaxAge(3600L);
		configuration.setExposedHeaders(Arrays.asList("Authorization", "Content-Type"));

		UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
		source.registerCorsConfiguration("/**", configuration);

		return source;
	}

	@Bean
	public AuthenticationManager authenticationManager(HttpSecurity http) throws Exception {
		AuthenticationManagerBuilder authenticationManagerBuilder = http
				.getSharedObject(AuthenticationManagerBuilder.class);
		authenticationManagerBuilder.userDetailsService(eSaadhyaAuthService).passwordEncoder(passwordEncoder());
		return authenticationManagerBuilder.build();
	}

	@Bean
	public PasswordEncoder passwordEncoder() {
		return new BCryptPasswordEncoder();
	}
}
