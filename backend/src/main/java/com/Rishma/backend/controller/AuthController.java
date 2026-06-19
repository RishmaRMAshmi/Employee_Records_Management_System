package com.Rishma.backend.controller;

import com.Rishma.backend.dto.ChangePasswordRequest;
import com.Rishma.backend.dto.LoginRequest;
import com.Rishma.backend.dto.LoginResponse;
import com.Rishma.backend.service.AuthService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true") // Allow React connection

//class to handle authentication
public class AuthController {

    private final AuthService authService;
    
    //constructor
    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    
    //Page 1: Login Endpoint
    //React will send a POST request with username and password in the JSON body.
    
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest loginRequest) {
        try {
        	LoginResponse response = authService.login(loginRequest);
        	if (response.getSuccess()) {
        		return ResponseEntity.ok(response);
        	} else {
        		return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
        	}
        } catch (Exception exception) {
            throw exception;
        }
    }

    
     //Page 4: Change Password Endpoint
     //React sends old, new, and confirm passwords.
     //user's username via a request param 
     
    @PostMapping("/change-password")
    public ResponseEntity<?> changePassword(
            @RequestParam String username, 
            @RequestBody ChangePasswordRequest changePasswordRequest) {
        try {
            authService.changePassword(username, changePasswordRequest);
            // Return plain JSON map back to React for easy handling
            return ResponseEntity.ok(Map.of("success", true, "message", "Password saved successfully!"));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("success", false, "message", e.getMessage()));
        }
    }
}