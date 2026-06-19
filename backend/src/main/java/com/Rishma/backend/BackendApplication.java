package com.Rishma.backend;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.data.jdbc.JdbcRepositoriesAutoConfiguration;
import org.springframework.context.annotation.Bean;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@SpringBootApplication(exclude = { JdbcRepositoriesAutoConfiguration.class })
public class BackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(BackendApplication.class, args);
    }

    @Bean
    CommandLineRunner initDatabase(JdbcTemplate jdbcTemplate) {
        return args -> {
            try {
                // Check your existing users table
                Integer count = jdbcTemplate.queryForObject("SELECT COUNT(*) FROM user", Integer.class);
                
                if (count != null && count == 0) {
                    System.out.println(">> Users table found but empty! Inserting 5 default login accounts...");
                    
                    BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
                    
                    // Generating strong passwords that satisfy your AuthService validation criteria
                    String encryptedAdminPwd = encoder.encode("Admin@123"); 
                    String encryptedUser1Pwd = encoder.encode("Rishma@123");
                    String encryptedUser2Pwd = encoder.encode("Ramesh@123");
                    String encryptedUser3Pwd = encoder.encode("Ethan@123");
                    String encryptedUser4Pwd = encoder.encode("Malar@123");

                    // 1. Core Admin Profile
                    jdbcTemplate.update("INSERT INTO user (username, password, role) VALUES (?, ?, ?)", "admin", encryptedAdminPwd, "ADMIN");
                    
                    // 2. Core User Profiles (Bringing total user pool size to 5)
                    jdbcTemplate.update("INSERT INTO user (username, password, role) VALUES (?, ?, ?)", "Rishma", encryptedUser1Pwd, "USER");
                    jdbcTemplate.update("INSERT INTO user (username, password, role) VALUES (?, ?, ?)", "Ramesh", encryptedUser2Pwd, "USER");
                    jdbcTemplate.update("INSERT INTO user (username, password, role) VALUES (?, ?, ?)", "Ethan", encryptedUser3Pwd, "USER");
                    jdbcTemplate.update("INSERT INTO user (username, password, role) VALUES (?, ?, ?)", "Malar", encryptedUser4Pwd, "USER");
                    
                    System.out.println(">> 5 Accounts Loaded successfully!");
                    
                } else {
                    System.out.println(">> Database connected! Existing user accounts detected: " + count);
                }
            } catch (Exception exception) {
                System.err.println(">> Warning: Database initialization pipeline skipped: " + exception.getMessage());
            }
        };
    }
}