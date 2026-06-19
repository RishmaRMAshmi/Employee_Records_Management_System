package com.Rishma.backend.model;

//User class for retriving data from database(User table)
public class User {
	
	//private variables
	private Long id;
	private String username;
	private String password;
	private String role;
	
	//getters and setters for private variables
	public void setRole(String role) {
        this.role = role;
    }

    public String getRole() {
        return role;
    }
    
    public void setPassword(String password) {
        this.password = password;
    }
    
    public String getPassword() {
        return password ;
    }
    
    public String getUsername() {
        return username ;
    }
    
    public void setUsername(String username) {
        this.username = username;
    }
    
    public void setId(Long id) {
    	this.id=id;
    }
    
    public Long getId() {
    	return id;
    }
    
}
