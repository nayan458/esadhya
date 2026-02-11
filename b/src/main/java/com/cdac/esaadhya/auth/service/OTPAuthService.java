package com.cdac.esaadhya.auth.service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import com.cdac.esaadhya.auth.AppAuth;
import com.cdac.esaadhya.auth.dto.ResponseLogin;
import com.cdac.esaadhya.exception.ESaadhyaException;
import com.cdac.esaadhya.auth.JwtUtil;
import com.cdac.esaadhya.modules.model.Module;
import com.cdac.esaadhya.modules.repository.ModuleRepository;
import com.cdac.esaadhya.otp.service.MobileOTPService;
import com.cdac.esaadhya.otp.service.OTPService;
import com.cdac.esaadhya.utility.Response;
import com.cdac.esaadhya.modules.model.SchoolModuleAccess;
import com.cdac.esaadhya.modules.repository.SchoolModuleAccessRepository;
import com.cdac.esaadhya.school_registration.model.SchoolRegistration;
import com.cdac.esaadhya.school_registration.repository.SchoolRegistrationRepository;
import com.cdac.esaadhya.user_registration.model.User;
import com.cdac.esaadhya.user_registration.repository.UserRepository;
import com.nimbusds.jose.JOSEException;

@Service
public class OTPAuthService {

    @Autowired
    private OTPService emailOTPService;

    @Autowired
    private MobileOTPService mobileOTPService;

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private SchoolRegistrationRepository newsclrepo;

    @Autowired
    private AppAuth appAuth;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private ModuleRepository moduleRepository;

    @Autowired
    private SchoolModuleAccessRepository schoolModuleAccessRepository;

    // Add throws JOSEException here
    public ResponseEntity<?> loginWithOTP(String identifier, String otp) throws JOSEException {
        // Validate OTP first
        boolean isValid = false;
        
        try {
            if (identifier.contains("@")) {
                // Email OTP validation
                isValid = emailOTPService.validateOTP(identifier, otp);
            } else {
                // Mobile OTP validation
                isValid = mobileOTPService.validateMobileOTP(identifier, otp);
            }
        } catch (Exception e) {
            throw new ESaadhyaException(e.getMessage(), HttpStatus.UNAUTHORIZED);
        }

        if (!isValid) {
            throw new ESaadhyaException("Invalid OTP", HttpStatus.UNAUTHORIZED);
        }

        // Find user by identifier
        Object userObj = findUserByIdentifier(identifier);

        if (userObj == null) {
            throw new ESaadhyaException("User not found with provided email/phone", HttpStatus.NOT_FOUND);
        }

        // Check active status
        if (userObj instanceof User) {
            User user = (User) userObj;
            if (!user.getUserActiveStatus()) {
                throw new ESaadhyaException("User is Inactive, Please contact Admin", HttpStatus.UNAUTHORIZED);
            }
        } else if (userObj instanceof SchoolRegistration) {
            SchoolRegistration school = (SchoolRegistration) userObj;
            if (!school.getSchoolActiveStatus()) {
                throw new ESaadhyaException("School is Inactive, Please contact Admin", HttpStatus.UNAUTHORIZED);
            }
        }

        // Get user details
        String username = (userObj instanceof User) 
            ? ((User) userObj).getUsername()
            : ((SchoolRegistration) userObj).getUsername();

        List<String> roles = (userObj instanceof User) 
            ? ((User) userObj).getRoles()
            : ((SchoolRegistration) userObj).getRoles();

        String schoolRegNumber = (userObj instanceof User) 
            ? ((User) userObj).getSchoolRegNumber()
            : ((SchoolRegistration) userObj).getSchoolRegNumber();

        // Generate JWT token - this line throws JOSEException
        UserDetails userDetails = appAuth.loadUserByUsername(username);
        String token = jwtUtil.generateToken(userDetails, roles);

        // Get modules
        List<Module> modules = moduleRepository.findByRolesIn(roles);
        List<SchoolModuleAccess> schoolAccessModule = 
            schoolModuleAccessRepository.findBySchoolRegNumberAndIsActiveTrue(schoolRegNumber);

        List<Module> userAccessModules = modules.stream()
            .filter(el -> schoolAccessModule.stream()
                .anyMatch(sc -> sc.getModuleCode().equals(el.getModuleCode())))
            .collect(Collectors.toList());

        return Response.responseHandler("Login successfully", HttpStatus.OK,
            ResponseLogin.builder()
                .token(token)
                .modules(userAccessModules)
                .build());
    }

    private Object findUserByIdentifier(String identifier) {
        // Check if it's email or phone
        if (identifier.contains("@")) {
            // Try User email
            Optional<User> userByEmail = userRepo.findByEmail(identifier);
            if (userByEmail.isPresent()) return userByEmail.get();

            // Try School email
            Optional<SchoolRegistration> schoolByEmail = newsclrepo.findByAdminEmail(identifier);
            if (schoolByEmail.isPresent()) return schoolByEmail.get();
        } else {
            // Try User contact
            Optional<User> userByContact = userRepo.findByContactNumber(identifier);
            if (userByContact.isPresent()) return userByContact.get();

            // Try School contact
            Optional<SchoolRegistration> schoolByContact = newsclrepo.findByAdminContactNumber(identifier);
            if (schoolByContact.isPresent()) return schoolByContact.get();
        }

        return null;
    }
}
