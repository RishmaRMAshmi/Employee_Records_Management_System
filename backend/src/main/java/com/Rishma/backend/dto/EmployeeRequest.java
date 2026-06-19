package com.Rishma.backend.dto;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotNull;

//EmployeeRequest class to carry between frontend and backend
public class EmployeeRequest {
	
	//private variables
	//annotations to make sure that they are of the required type
	@NotNull(message = "Employee ID is required")
	private Long employeeId;
	
	@NotNull(message = "First name is required")
	private String firstName;
	
	@NotNull(message = "Last name is required")
	private String lastName;
	
	@NotNull(message = "Designation is required")
	private String designation;
	
	@NotNull(message = "Email is required")
    @Email(message = "Please provide a valid email address")
	private String email;
	@NotNull(message = "Contact number is required")
	private String contactNo;
	
	
	//getters and setters for the private variables
	public void setEmployeeTd(Long employeeId) {
		this.employeeId=employeeId;
	}
	
	public Long getEmployeeId() {
		return employeeId;
	}
	
	public void setLastName(String lastName) {
		this.lastName=lastName;
	}
	
	public String getLastName() {
		return lastName;
	}
	
	public void setDesignation(String designation) {
		this.designation=designation;
	}
	
	public String getDesignation() {
		return designation;
	}
	
	public void setFirstName(String firstName) {
		this.firstName=firstName;
	}
	
	public String getFirstName() {
		return firstName;
	}
	
	public void setEmail(String email) {
		this.email=email;
	}
	
	public String getEmail() {
		return email;
	}
	
	public void setContactNo(String contactNo) {
		this.contactNo=contactNo;
	}
	
	public String getContactNo() {
		return contactNo;
	}
	
	
}
