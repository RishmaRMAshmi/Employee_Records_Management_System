package com.Rishma.backend.dto;

//LoginRequest class to carry data betwwen login page and backend
public class LoginRequest {
	
	//private variables
	private String username;
	private String password;
	
	//getters and setters for the private variables
	public void setUsername(String username) {
		this.username= username;
	}
	
	public String getUsername() {
		return username;
	}
	
	public void setPassword(String password) {
		this.password= password;
	}
	
	public String getPassword() {
		return password;
	}
}
