package com.Rishma.backend.repository;

import com.Rishma.backend.model.User;
import org.springframework.dao.EmptyResultDataAccessException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;
import java.util.Optional;

//UserRepository class to communicate with database
@Repository
public class UserRepository {
	private final JdbcTemplate jdbcTemplate;
	
	//constructor
	public UserRepository(JdbcTemplate jdbcTemplate) {
		this.jdbcTemplate=jdbcTemplate;
	}
	
	//method to convert database rows into java object
	private final RowMapper<User> userRowMapper = (resultSet, rowNum) -> {
		User user = new User();
		user.setId(resultSet.getLong("id"));
		user.setUsername(resultSet.getString("username"));
		user.setPassword(resultSet.getString("password"));
		user.setRole(resultSet.getString("role"));
		return user;
	};
	
	//Method to find user by username 
	public Optional<User> findByUsername(String username){
		String sql = "select * from user where username = ?";
		try {
			User user = jdbcTemplate.queryForObject(sql, userRowMapper, username);
			return Optional.ofNullable(user);
		} catch (EmptyResultDataAccessException emptyDataException) {
			return Optional.empty();
			//returns empty if no user matches the username.
		} catch (Exception exception) {
            // Catches any underlying hardware or connection exceptions during lookup
            throw new RuntimeException("Database error occurred while looking up user profile: " + exception.getMessage());
        }
	}
	
	//Method to update password
	public int updatePassword(String username, String encryptedPassword) {
		String sql = "update user set password = ? where username = ?";
		try {
			int rowsAffected = jdbcTemplate.update(sql, encryptedPassword, username);
            
            // Validation check: If no rows were changed, it means the username doesn't exist in the table
            if (rowsAffected == 0) {
                throw new IllegalArgumentException("Password update aborted: No user record exists with username: " + username);
            }
            
            return rowsAffected;
		} catch (IllegalArgumentException illegalArg) {
            throw illegalArg;
        } catch (Exception exception) {
            // Catches database writing locks, transaction constraint violations, or structural pipeline crashes
            throw new RuntimeException("Critical failure updating user credentials in database: " + exception.getMessage());
        }
    }
}
