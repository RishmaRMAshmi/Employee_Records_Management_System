package com.Rishma.backend.dto;

// ChangePasswordRequest class to carry data between frontend and backend
public class ChangePasswordRequest {
	
	//private variables
	private String oldPassword;
	private String newPassword;
	private String confirmPassword;
	
	//getters and setters for those private variables
	public void setOldPassword(String oldPassword) {
		this.oldPassword= oldPassword;
	}
	
	public String getOldPassword() {
		return oldPassword;
	}
	
	public void setNewPassword(String newPassword) {
		this.newPassword= newPassword;
	}
	
	public String getNewPassword() {
		return newPassword;
	}
	
	public void setConfirmPassword(String confirmPassword) {
		this.confirmPassword= confirmPassword;
	}
	
	public String getConfirmPassword() {
		return confirmPassword;
	}
}
