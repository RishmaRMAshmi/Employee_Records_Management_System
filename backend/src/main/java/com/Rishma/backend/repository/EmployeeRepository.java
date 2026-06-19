package com.Rishma.backend.repository;

import com.Rishma.backend.model.Employee;
import org.springframework.dao.EmptyResultDataAccessException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.List;

//EmployeeRepository class for communication with the database 
@Repository
public class EmployeeRepository {
	private final JdbcTemplate jdbcTemplate;
	
	//constructor
	public EmployeeRepository(JdbcTemplate jdbcTemplate) {
		this.jdbcTemplate= jdbcTemplate;
	}
	
	//RowMapper converts a database row into a java object
	//this function is used to get data from database rows into java object
	private final RowMapper<Employee> employeeRowMapper = (resultSet, rowNum) -> {
		Employee employee = new Employee();
        employee.setEmployeeId(resultSet.getLong("employee_id"));
        employee.setFirstName(resultSet.getString("first_name"));
        employee.setLastName(resultSet.getString("last_name"));
        employee.setDesignation(resultSet.getString("designation"));
        employee.setEmail(resultSet.getString("email"));
        employee.setContactNo(resultSet.getString("contact_no"));
        return employee;
	};
	
	//gets rows to be displayed in each page
	public List<Employee> findWithPaginationAndSearch(String searchKeyword, int page, int size) {
		
		//offset tells how many rows to skip
	    int offset = page * size;
	    
	    //get matching rows
	    String wildCardSearch = "%" + searchKeyword + "%";
	    
	    String sql = "SELECT * FROM employee WHERE first_name LIKE ? OR last_name LIKE ? OR designation LIKE ? LIMIT ? OFFSET ?";
	    
	    try {
	    // Explicitly wrap the 5 values into an Object array to prevent indexing mismatches
	    //executed for each rows
	    return jdbcTemplate.query(
	            sql, 
	            employeeRowMapper, 
	            wildCardSearch, wildCardSearch, wildCardSearch, size, offset
	        );
	    } catch (Exception exception) {
            throw new RuntimeException("Database error occurred while querying filtered employee list: " + exception.getMessage());
        }
	}
	
	//gets the counts of matching employees 
	public int countMatchingEmployees(String searchKeyword) {
	    String wildCardSearch = "%" + searchKeyword + "%";
	    
	    String sql = "SELECT COUNT(*) FROM employee WHERE first_name LIKE ? OR last_name LIKE ? OR designation LIKE ?";
	    try {
	    	// Explicitly group the 3 wildcard search arguments into an Object array
	    	Integer count = jdbcTemplate.queryForObject(
	                sql, 
	                Integer.class,
	                wildCardSearch, wildCardSearch, wildCardSearch
	            );
	            return count != null ? count : 0;
	        } catch (Exception exception) {
	            throw new RuntimeException("Database error occurred while calculating total employee records: " + exception.getMessage());
	        }
	}
	
	//Method to add row to employee table
	public int addEmployee(Employee employee) {
		String sql = "Insert into employee (employee_id, first_name, last_name, designation, email,contact_no) values (?,?,?,?,?,?)";
		try {
			return jdbcTemplate.update(sql, employee.getEmployeeId(), employee.getFirstName(), employee.getLastName(), employee.getDesignation(), employee.getEmail(), employee.getContactno());
	
		} catch (Exception exception) {
            throw new RuntimeException("Failed to add new record. Ensure ID is unique and satisfies data constraints: " + exception.getMessage());
        }
    }
		
	
	//Method to update existing employee
	public int updateEmployee(Employee employee) {
		String sql = "update employee set first_name=? , last_name = ?, designation = ? , email = ? , contact_no =? where employee_id =?";
		try {
			int rowsAffected = jdbcTemplate.update(sql, employee.getFirstName(), employee.getLastName(), employee.getDesignation(), employee.getEmail(), employee.getContactno(), employee.getEmployeeId());
	            if (rowsAffected == 0) {
	                throw new IllegalArgumentException("Update rejected: No employee found with ID: " + employee.getEmployeeId());
	            }
	            return rowsAffected;
	        } catch (IllegalArgumentException illegalArg) {
	            throw illegalArg;
	        } catch (Exception exception) {
	            throw new RuntimeException("Database exception occurred while applying changes to Employee ID " + employee.getEmployeeId() + ": " + exception.getMessage());
	        }
		}
	
	//method to delete an employee
	public int deleteById(Long employeeId) {
        
		String sql = "DELETE FROM employee WHERE employee_id = ?";
        try {
        	int rowsAffected = jdbcTemplate.update(sql, employeeId);
            if (rowsAffected == 0) {
                throw new IllegalArgumentException("Deletion aborted: Target employee profile does not exist with ID: " + employeeId);
            }
            return rowsAffected;
        } catch (IllegalArgumentException illegalArg) {
            throw illegalArg;
        } catch (Exception exception) {
            throw new RuntimeException("Critical failure removing database profile entry for ID " + employeeId + ": " + exception.getMessage());
        }    
    }
	
	//method to search employee by id
	public Optional<Employee> findById(Long employeeId) {
        String sql = "SELECT * FROM employee WHERE employee_id = ?";
        try {
            Employee emp = jdbcTemplate.queryForObject(sql, employeeRowMapper, employeeId);
            return Optional.ofNullable(emp);
        } catch (EmptyResultDataAccessException emptyDataAccessException) {
            return Optional.empty();
        } catch (Exception exception) {
            throw new RuntimeException("Database failure reading data entry for profile record ID " + employeeId + ": " + exception.getMessage());
        }
    }
}
