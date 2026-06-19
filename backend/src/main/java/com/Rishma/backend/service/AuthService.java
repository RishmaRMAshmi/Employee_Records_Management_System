package com.Rishma.backend.service;

import com.Rishma.backend.dto.ChangePasswordRequest;
import com.Rishma.backend.dto.LoginRequest;
import com.Rishma.backend.dto.LoginResponse;
import com.Rishma.backend.model.User;
import com.Rishma.backend.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

// AuthService class has the business logic for authentication
@Service
public class AuthService {
	//using logger to store logs
	private static final Logger logger = LoggerFactory.getLogger(AuthService.class);
	private final UserRepository userRepository;
	//BCryptPasswordEncoder for hashing password
	private final BCryptPasswordEncoder passwordEncoder;
	private final String adminUser = "admin";
	
	//constructor
	public AuthService(UserRepository userRepository, BCryptPasswordEncoder passwordEncoder) {
		this.userRepository = userRepository;
		this.passwordEncoder = passwordEncoder;
	}
	
	//Method to handle login
	public LoginResponse login(LoginRequest request) {
		
		//get data from frontend using dto package
		String username = request.getUsername();
		String password = request.getPassword();
		try {
			//Check if its admin 
			if (adminUser.equalsIgnoreCase(username)) {
				Optional<User> adminOptional = userRepository.findByUsername(adminUser);
				if (adminOptional.isPresent()) {
					User admin = adminOptional.get();
					if(passwordEncoder.matches(password, admin.getPassword())) {
						logger.info("Admin logged in successfully.");
						//return LoginResponse after successful login
						return new LoginResponse(true, "Login Successful", "ADMIN", username);
					
					}
				} else {
					logger.warn("Admin record missing from database. Please seed admin user.");
				}
				logger.warn("Failed login attempt for Admin");
				return new LoginResponse(false, "Invalid admin credentials", null, null);
			}
			
			Optional<User> userOptional = userRepository.findByUsername(username);
		
			//check if its any other user
			if (userOptional.isPresent()) {
				User user = userOptional.get();
				if (passwordEncoder.matches(password,  user.getPassword())) {
					logger.info("User [{}] logged in successfully.", username);
					//return LoginResponse after successful login
					return new LoginResponse(true, "Login successful", user.getRole(), username);
				}
			}
			logger.warn("Failed login attempt for username: {}", username);
			return new LoginResponse(false, "Invalid username or password", null, null);
		} catch (Exception exception) {
            // Catches connection timeouts or structural database reading crashes
            logger.error("CRITICAL AUTHENTICATION DATABASE FAILURE: Login execution aborted for username: {}", username, exception);
            throw new RuntimeException("Authentication engine failure: " + exception.getMessage());
        }
	}
	//Method to change password
	public boolean changePassword(String currentUsername, ChangePasswordRequest request) {
		
		//check if new password and confirm password same
		if (!request.getNewPassword().equals(request.getConfirmPassword())) {
			logger.warn("New Password and Confirm Password do not match");
			throw new IllegalArgumentException("New password and confirmation password do not match");
		}
		
		//find the user
		User user = userRepository.findByUsername(currentUsername)
			.orElseThrow(() -> new IllegalArgumentException("User not found."));
		
		//check if old password is correctly entered
		if (!passwordEncoder.matches(request.getOldPassword(), user.getPassword())) {
			logger.warn("Password change failed for [{}]: Old password incorrect.",currentUsername);
			throw new IllegalArgumentException("Incorrect old password.");			
		}
		
		//check if password is strong
		validatePasswordStrength(request.getNewPassword());
		
		try {
			String encryptedPassword = passwordEncoder.encode(request.getNewPassword());
			userRepository.updatePassword(currentUsername, encryptedPassword);
			logger.info("Password successfully changed and encrypted for user: {}", currentUsername);
			return true;
		}catch (Exception e) {
            // Catches connection timeouts or structural database reading crashes
            logger.error("CRITICAL AUTHENTICATION DATABASE FAILURE: Login execution aborted", e);
            throw new RuntimeException("Authentication engine failure: " + e.getMessage());
        }
	}
	
	//Method to check if password is strong
	private void validatePasswordStrength(String password) {
		if (password.length()<8 || password.length()>14) {
			throw new IllegalArgumentException("Password must be between 8 and 14 characters in length.");
		}
		if (!password.matches(".*[a-z].*")) {
			throw new IllegalArgumentException("Password must contain atleast one lowercase letter.");
		}
		if(!password.matches(".*[A-Z].*")) {
			throw new IllegalArgumentException("Password must contain atleast one uppercase letter.");
		}
		if (!password.matches(".*[0-9].*")) {
			throw new IllegalArgumentException("Password must contain atleast one numerical digit.");
		}
		if (!password.matches(".*[%~!@#\\$\\^*=\\+\\?\\[\\]\\{\\}].*")) {
            throw new IllegalArgumentException("Password must contain at least one valid symbol (%~!@#$^*=+?[]{}).");
        }
        if (password.contains(":") || password.contains(";")) {
            throw new IllegalArgumentException("Password must not contain semicolons (;) or colons (:).");
        }
	}
}
