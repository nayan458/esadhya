package com.cdac.esaadhya.auth.service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import com.cdac.esaadhya.auth.AppAuth;
import com.cdac.esaadhya.auth.JwtUtil;
import com.cdac.esaadhya.auth.dto.Credentials;
import com.cdac.esaadhya.auth.dto.ResponseLogin;
import com.cdac.esaadhya.exception.ESaadhyaException;
import com.cdac.esaadhya.modules.model.Module;
import com.cdac.esaadhya.modules.model.SchoolModuleAccess;
import com.cdac.esaadhya.modules.repository.ModuleRepository;
import com.cdac.esaadhya.modules.repository.SchoolModuleAccessRepository;
import com.cdac.esaadhya.school_registration.model.SchoolRegistration;
import com.cdac.esaadhya.school_registration.repository.SchoolRegistrationRepository;
import com.cdac.esaadhya.user_registration.model.User;
import com.cdac.esaadhya.user_registration.repository.UserRepository;
import com.cdac.esaadhya.utility.Response;
import com.nimbusds.jose.JOSEException;

@Service
public class ESaadhyaAuthServiceImp implements ESaadhyaAuthService {

	@Autowired
	private AppAuth appAuth;

	@Autowired
	private JwtUtil jwtUtil;

	@Autowired
	UserRepository userRepo;

	@Autowired
	private SchoolRegistrationRepository newsclrepo;

	@Autowired
	private AuthenticationManager authenticationManager;

	@Autowired
	private ModuleRepository moduleRepository;

	@Autowired
	private SchoolModuleAccessRepository schoolModuleAccessRepository;

	@Override
	public ResponseEntity<?> loginAuth(Credentials credentials) throws JOSEException {
		System.out.println(credentials);

		// Find user by any identifier
		Object userObj = findUserByAnyIdentifier(credentials.getUsername());

		if (userObj == null) {
			throw new ESaadhyaException("User Not Found", HttpStatus.NOT_FOUND);
		}

		try {
			authenticationManager.authenticate(
					new UsernamePasswordAuthenticationToken(credentials.getUsername(), credentials.getPassword()));
		} catch (DisabledException e) {
			throw new ESaadhyaException("User Disabled", HttpStatus.UNAUTHORIZED);
		} catch (BadCredentialsException e) {
			throw new ESaadhyaException("Invalid Credential", HttpStatus.UNAUTHORIZED);
		}

		// Check active status
		if (userObj instanceof User) {
			if (!((User) userObj).getUserActiveStatus()) {
				throw new ESaadhyaException("User is Inactive, Please contact Admin", HttpStatus.UNAUTHORIZED);
			}
		} else if (userObj instanceof SchoolRegistration) {
			if (!((SchoolRegistration) userObj).getSchoolActiveStatus()) {
				throw new ESaadhyaException("School is Inactive, Please contact Admin", HttpStatus.UNAUTHORIZED);
			}
		}

		List<String> roles = (userObj instanceof User) ? ((User) userObj).getRoles()
				: ((SchoolRegistration) userObj).getRoles();

		String schoolRegNumber = (userObj instanceof User) ? ((User) userObj).getSchoolRegNumber()
				: ((SchoolRegistration) userObj).getSchoolRegNumber();

		// Use actual username for token generation
		String actualUsername = (userObj instanceof User) ? ((User) userObj).getUsername()
				: ((SchoolRegistration) userObj).getUsername();

		UserDetails user = appAuth.loadUserByUsername(credentials.getUsername());
		String token = jwtUtil.generateToken(user, roles);

		List<Module> modules = moduleRepository.findByRolesIn(roles);
		List<SchoolModuleAccess> schoolAccessModule = schoolModuleAccessRepository
				.findBySchoolRegNumberAndIsActiveTrue(schoolRegNumber);

		List<Module> UserAccessModules = modules.stream()
				.filter(el -> schoolAccessModule.stream().anyMatch(sc -> sc.getModuleCode().equals(el.getModuleCode())))
				.collect(Collectors.toList());

		return Response.responseHandler("Login successfully", HttpStatus.OK,
				ResponseLogin.builder().token(token).modules(UserAccessModules).build());
	}

	private Object findUserByAnyIdentifier(String identifier) {
		// Check User repository
		Optional<User> userByUsername = userRepo.findByUsername(identifier);
		if (userByUsername.isPresent())
			return userByUsername.get();

		Optional<User> userByEmail = userRepo.findByEmail(identifier);
		if (userByEmail.isPresent())
			return userByEmail.get();

		Optional<User> userByContact = userRepo.findByContactNumber(identifier);
		if (userByContact.isPresent())
			return userByContact.get();

		// Check School repository
		Optional<SchoolRegistration> schoolByUsername = newsclrepo.findByUsername(identifier);
		if (schoolByUsername.isPresent())
			return schoolByUsername.get();

		Optional<SchoolRegistration> schoolByEmail = newsclrepo.findByAdminEmail(identifier);
		if (schoolByEmail.isPresent())
			return schoolByEmail.get();

		Optional<SchoolRegistration> schoolByContact = newsclrepo.findByAdminContactNumber(identifier);
		if (schoolByContact.isPresent())
			return schoolByContact.get();

		return null;
	}

}
