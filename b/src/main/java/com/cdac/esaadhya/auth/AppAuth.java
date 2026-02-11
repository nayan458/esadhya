package com.cdac.esaadhya.auth;

import java.util.ArrayList;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.cdac.esaadhya.school_registration.model.SchoolRegistration;
import com.cdac.esaadhya.school_registration.repository.SchoolRegistrationRepository;
import com.cdac.esaadhya.user_registration.model.User;
import com.cdac.esaadhya.user_registration.repository.UserRepository;

@Service
public class AppAuth implements UserDetailsService {

    @Autowired
    UserRepository userRepo;

    @Autowired
    private SchoolRegistrationRepository newsclrepo;

    @Override
    public UserDetails loadUserByUsername(String identifier) throws UsernameNotFoundException {
        System.out.println("load userName Called with identifier: " + identifier);

        Object user = findUserByIdentifier(identifier);

        if (user != null) {
            if (user instanceof User) {
                return new org.springframework.security.core.userdetails.User(
                    ((User) user).getUsername(),
                    ((User) user).getPassword(), 
                    new ArrayList<>()
                );
            } else if (user instanceof SchoolRegistration) {
                return new org.springframework.security.core.userdetails.User(
                    ((SchoolRegistration) user).getUsername(),
                    ((SchoolRegistration) user).getPassword(), 
                    new ArrayList<>()
                );
            }
        }

        throw new UsernameNotFoundException("User not found with identifier: " + identifier);
    }

    private Object findUserByIdentifier(String identifier) {
        // Try username first
        Optional<User> userByUsername = userRepo.findByUsername(identifier);
        if (userByUsername.isPresent()) {
            return userByUsername.get();
        }

        // Try email
        Optional<User> userByEmail = userRepo.findByEmail(identifier);
        if (userByEmail.isPresent()) {
            return userByEmail.get();
        }

        // Try contact number
        Optional<User> userByContact = userRepo.findByContactNumber(identifier);
        if (userByContact.isPresent()) {
            return userByContact.get();
        }

        // Try school username
        Optional<SchoolRegistration> schoolByUsername = newsclrepo.findByUsername(identifier);
        if (schoolByUsername.isPresent()) {
            return schoolByUsername.get();
        }

        // Try school email
        Optional<SchoolRegistration> schoolByEmail = newsclrepo.findByAdminEmail(identifier);
        if (schoolByEmail.isPresent()) {
            return schoolByEmail.get();
        }

        // Try school contact number
        Optional<SchoolRegistration> schoolByContact = newsclrepo.findByAdminContactNumber(identifier);
        if (schoolByContact.isPresent()) {
            return schoolByContact.get();
        }

        return null;
    }
}

