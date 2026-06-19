package com.Rishma.backend.service;

import com.Rishma.backend.dto.EmployeeRequest;
import com.Rishma.backend.model.Employee;
import com.Rishma.backend.repository.EmployeeRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map; 

//EmployeeService class takes care of the business logic 
@Service
public class EmployeeService {
	//Logger to save logs
    private static final Logger logger = LoggerFactory.getLogger(EmployeeService.class);
    private final EmployeeRepository employeeRepository;
    
    //constructor
    public EmployeeService(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }
    
    //Method to get all employess to implement search functionality
    public Map<String, Object> getEmployees(String searchKeyword, int page, int size) {
        logger.debug("Fetching employee grid view. Query Parameters -> Search Keyword: '{}', Page: {}, Size: {}", searchKeyword, page, size);
        
        try {
            List<Employee> employees = employeeRepository.findWithPaginationAndSearch(searchKeyword, page, size);
            //total number of matches found
            int totalElements = employeeRepository.countMatchingEmployees(searchKeyword);
            //Calculate total number of pages required
            int totalPages = (int) Math.ceil((double) totalElements / size);
            //store the details in a hashmap            
            Map<String, Object> response = new HashMap<>();
            response.put("employees", employees);
            response.put("currentPage", page);
            response.put("totalElements", totalElements);
            response.put("totalPages", totalPages);
            // return the result
            return response;
            
        } catch (Exception exception) {
            //ERROR: Crucial for unexpected system crashes (e.g., database connection down, SQL syntax failure)
            logger.error("SYSTEM CRASH: Failed to retrieve employee listings from database due to an internal exception!", exception);
            throw new RuntimeException("Internal database error occurred while querying records: " + exception.getMessage());        }
    }

    //Method to add employee
    public void addEmployee(EmployeeRequest request, String adminUsername) {
        logger.debug("Request received from Controller to ADD new profile. Payload details: ID={}", request.getEmployeeId());
        
        //check if id already present 
        if (employeeRepository.findById(request.getEmployeeId()).isPresent()) {
            logger.warn("ADMIN SECURITY/VALIDATION WARNING: Admin [{}] failed to add employee. ID {} already exists in the system.", adminUsername, request.getEmployeeId());
            throw new IllegalArgumentException("Employee ID already exists.");
        }
        
        
        try {
        	//store the details into an object
            Employee employee = new Employee();
            employee.setEmployeeId(request.getEmployeeId());
            employee.setFirstName(request.getFirstName());
            employee.setLastName(request.getLastName());
            employee.setDesignation(request.getDesignation());
            employee.setEmail(request.getEmail());
            employee.setContactNo(request.getContactNo());
            
            //use created object to add Employee
            employeeRepository.addEmployee(employee);
            
            logger.info("ADMIN SUCCESS: Admin [{}] successfully ADDED new employee record. ID: {}, Name: {} {}", 
                    adminUsername, employee.getEmployeeId(), employee.getFirstName(), employee.getLastName());
                    
        } catch (Exception exception) {
            logger.error("DATABASE PERSISTENCE ERROR: Admin [{}] encountered an internal repository failure while saving Employee ID: {}", adminUsername, request.getEmployeeId(), exception);
            throw new RuntimeException("Database write failure: Unable to commit new employee profile: " + exception.getMessage());        }
    }
     
    //Method to update employee details
    public void updateEmployee(EmployeeRequest request, String adminUsername) {
        logger.debug("Request received to UPDATE employee record. Context target: ID={}", request.getEmployeeId());
        
        //check if employee present
        Employee existingEmployee = employeeRepository.findById(request.getEmployeeId())
                .orElseThrow(() -> {
                    logger.warn("ADMIN VALIDATION WARNING: Admin [{}] attempted to update non-existent Employee ID: {}", adminUsername, request.getEmployeeId());
                    return new IllegalArgumentException("Employee not found with ID: " + request.getEmployeeId());
                });

        try {
        	//store employee details into object 'existingEmployee'
            existingEmployee.setFirstName(request.getFirstName());
            existingEmployee.setLastName(request.getLastName());
            existingEmployee.setDesignation(request.getDesignation());
            existingEmployee.setEmail(request.getEmail());
            existingEmployee.setContactNo(request.getContactNo());

            employeeRepository.updateEmployee(existingEmployee);

            logger.info("ADMIN SUCCESS: Admin [{}] successfully UPDATED employee details for ID: {}", adminUsername, existingEmployee.getEmployeeId());
            
        } catch (Exception exception) {
            logger.error("DATABASE PERSISTENCE ERROR: Admin [{}] encountered an internal failure while modifying fields for Employee ID: {}", adminUsername, request.getEmployeeId(), exception);
            throw new RuntimeException("Database transaction failure: Unable to apply modifications: " + exception.getMessage());        }
    }
    
    //Method to delete Employee
    public void deleteEmployee(Long employeeId, String adminUsername) {
        logger.debug("Request received to DELETE data segment. Target record: ID={}", employeeId);
        
        //check if employee present
        if (employeeRepository.findById(employeeId).isEmpty()) {
            logger.warn("ADMIN VALIDATION WARNING: Admin [{}] tried to run a deletion method against a non-existent record ID: {}", adminUsername, employeeId);
            throw new IllegalArgumentException("Employee not found with ID: " + employeeId);
        }

        try {
            employeeRepository.deleteById(employeeId);

            logger.info("ADMIN SUCCESS: Admin [{}] successfully DELETED employee record with ID: {}", adminUsername, employeeId);
            
        } catch (Exception exception) {
            logger.error("DATABASE TRANSACTION ERROR: Admin [{}] failed to purge record from database for Employee ID: {}", adminUsername, employeeId, exception);
            throw new RuntimeException("Database processing failure: Unable to erase employee file: " + exception.getMessage());        }
    }
}