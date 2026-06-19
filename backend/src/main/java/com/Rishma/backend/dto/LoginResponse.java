package com.Rishma.backend.dto;

//LoginResponse carry success/failure information between backend and frontend
public class LoginResponse {
	
	//to store the success state after entering password
	private boolean success;
	//Message if its logged in or not
	private String message;
	//role- admin/user
	private String role;
	private String username;
	
	public LoginResponse(boolean success, String message, String role, String username ) {
		this.success= success;
		this.message=message;
		this.role=role;
		this.username=username;
	}
	
	//getters and setters for private variables
	public void setSuccess(boolean success) {
		this.success=success;
	}
	
	public boolean getSuccess() {
		return success;
	}
	
	public void setMessage(String message) {
		this.message= message;
	}
	
	public String getMessage() {
		return message;
	}
	
	public void setRole(String role) {
		this.role= role;
	}
	
	public String getRole() {
		return role;
	}
	
	public void setUsername(String username) {
		this.username= username;
	}
	
	public String getUsername() {
		return username;
	}
	
}
