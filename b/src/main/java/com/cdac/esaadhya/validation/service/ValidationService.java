package com.cdac.esaadhya.validation.service;

import org.springframework.stereotype.Service;
import com.cdac.esaadhya.school_registration.repository.SchoolRegistrationRepository;
import com.cdac.esaadhya.user_registration.repository.UserRepository;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ValidationService {

    private final SchoolRegistrationRepository schoolRepository;
    private final UserRepository userRepository;

    // ============================================
    // EMAIL VALIDATION
    // ============================================
    
    public boolean isEmailAvailableGlobally(String email) {
        boolean existsInSchool = schoolRepository.findByAdminEmail(email).isPresent();
        boolean existsInUser = userRepository.findByEmail(email).isPresent();
        return !existsInSchool && !existsInUser;
    }

    public boolean emailExistsAnywhere(String email) {
        return !isEmailAvailableGlobally(email);
    }

    public ValidationInfo getEmailValidationInfo(String email) {
        boolean inSchool = schoolRepository.findByAdminEmail(email).isPresent();
        boolean inUser = userRepository.findByEmail(email).isPresent();
        return new ValidationInfo(inSchool, inUser, "Email");
    }

    // ============================================
    // USERNAME VALIDATION
    // ============================================
    
    public boolean isUsernameAvailableGlobally(String username) {
        boolean existsInSchool = schoolRepository.findByUsername(username).isPresent();
        boolean existsInUser = userRepository.findByUsername(username).isPresent();
        return !existsInSchool && !existsInUser;
    }

    public boolean usernameExistsAnywhere(String username) {
        return !isUsernameAvailableGlobally(username);
    }

    public ValidationInfo getUsernameValidationInfo(String username) {
        boolean inSchool = schoolRepository.findByUsername(username).isPresent();
        boolean inUser = userRepository.findByUsername(username).isPresent();
        return new ValidationInfo(inSchool, inUser, "Username");
    }

    // ============================================
    // CONTACT NUMBER VALIDATION
    // ============================================
    
    public boolean isContactNumberAvailableGlobally(String contactNumber) {
        boolean existsInSchool = schoolRepository.findByAdminContactNumber(contactNumber).isPresent();
        boolean existsInUser = userRepository.findByContactNumber(contactNumber).isPresent();
        return !existsInSchool && !existsInUser;
    }

    public boolean contactNumberExistsAnywhere(String contactNumber) {
        return !isContactNumberAvailableGlobally(contactNumber);
    }

    public ValidationInfo getContactNumberValidationInfo(String contactNumber) {
        boolean inSchool = schoolRepository.findByAdminContactNumber(contactNumber).isPresent();
        boolean inUser = userRepository.findByContactNumber(contactNumber).isPresent();
        return new ValidationInfo(inSchool, inUser, "Contact number");
    }

    // ============================================
    // HELPER CLASS
    // ============================================
    
    public static class ValidationInfo {
        private final boolean existsInSchoolRegistration;
        private final boolean existsInUserRegistration;
        private final String fieldName;

        public ValidationInfo(boolean existsInSchoolRegistration, boolean existsInUserRegistration, String fieldName) {
            this.existsInSchoolRegistration = existsInSchoolRegistration;
            this.existsInUserRegistration = existsInUserRegistration;
            this.fieldName = fieldName;
        }

        public boolean existsInSchoolRegistration() {
            return existsInSchoolRegistration;
        }

        public boolean existsInUserRegistration() {
            return existsInUserRegistration;
        }

        public boolean existsAnywhere() {
            return existsInSchoolRegistration || existsInUserRegistration;
        }

        public String getErrorMessage() {
            if (existsInSchoolRegistration && existsInUserRegistration) {
                return fieldName + " already registered in both school and user registrations";
            } else if (existsInSchoolRegistration) {
                return fieldName + " already registered in school registration";
            } else if (existsInUserRegistration) {
                return fieldName + " already registered in user registration";
            }
            return fieldName + " is available";
        }
    }
}
