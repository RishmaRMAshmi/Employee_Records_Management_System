package com.Rishma.backend.controller;

import com.Rishma.backend.dto.EmployeeRequest;
import com.Rishma.backend.service.EmployeeService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import java.util.Map;

@RestController
@RequestMapping("/api/employees")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true") // Allow React connection
public class EmployeeController {

    private final EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    
    //Pages 2 & 3: Get Employees with Live Search & Pagination
    //URL parameters: page (default 0), size (default 5 items per page), and search keyword
    
    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllEmployees(
            @RequestParam(defaultValue = "") String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {
        try {
        	Map<String, Object> employeeData = employeeService.getEmployees(search, page, size);
        	return ResponseEntity.ok(employeeData);
        }catch (Exception exception) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of("success", false, "message", "Failed to retrieve employee grid data: " + exception.getMessage()));
        }
    }

    //Page 5: Add Employee
    // @Valid ensures incoming fields meet basic structural validation checks
    
    @PostMapping
    public ResponseEntity<?> addEmployee(
            @Valid @RequestBody EmployeeRequest employeeRequest,
            @RequestParam String adminUsername) {
        try {
            employeeService.addEmployee(employeeRequest, adminUsername);
            return ResponseEntity.ok(Map.of("success", true, "message", "Employee data saved successfully!"));
        } catch (IllegalArgumentException illegalArgument) {
            // Catches matching business logic warnings (like duplicate employee IDs)
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("success", false, "message", illegalArgument.getMessage()));
        } catch (Exception exception) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of("success", false, "message", "Database write exception: " + exception.getMessage()));
        }
        
    }

    //Page 6: Update Employee
 
    @PutMapping
    public ResponseEntity<?> updateEmployee(
            @Valid @RequestBody EmployeeRequest employeeRequest,
            @RequestParam String adminUsername) {
        try {
            employeeService.updateEmployee(employeeRequest, adminUsername);
            return ResponseEntity.ok(Map.of("success", true, "message", "Employee details updated successfully!"));
        } catch (IllegalArgumentException illegalArgument) {
            // Returns a clean 404 Not Found if the service says the employee ID isn't there
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("success", false, "message", illegalArgument.getMessage()));
        } catch (Exception exception) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of("success", false, "message", "Update pipeline runtime error: " + exception.getMessage()));
        }
    }

    //Delete Employee
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteEmployee(
            @PathVariable Long id,
            @RequestParam String adminUsername) {
        try {
            employeeService.deleteEmployee(id, adminUsername);
            return ResponseEntity.ok(Map.of("success", true, "message", "Employee record deleted successfully!"));
        } catch (IllegalArgumentException illegalArgument) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("success", false, "message", illegalArgument.getMessage()));
        } catch (Exception exception) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of("success", false, "message", "Transaction processing error: " + exception.getMessage()));
        }
    }
}