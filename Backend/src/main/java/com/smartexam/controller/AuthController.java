package com.smartexam.controller;

import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        String role = request.get("role");
        
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        
        Map<String, String> user = new HashMap<>();
        user.put("id", "mock-id-123");
        user.put("email", email);
        user.put("role", role);
        user.put("name", "Test User");
        
        response.put("user", user);
        response.put("token", "mock-jwt-token-xyz");
        
        return response;
    }
}
