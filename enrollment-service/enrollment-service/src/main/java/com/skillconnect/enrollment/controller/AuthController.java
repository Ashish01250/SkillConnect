package com.skillconnect.enrollment.controller;

import com.skillconnect.enrollment.dto.AuthResponse;
import com.skillconnect.enrollment.dto.LoginRequest;
import com.skillconnect.enrollment.dto.RegisterRequest;
import com.skillconnect.enrollment.service.AuthService;
import org.springframework.security.core.Authentication;
import java.util.Map;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public AuthResponse register(
            @Valid @RequestBody RegisterRequest request) {

        return authService.register(request);
    }

    @PostMapping("/login")
    public AuthResponse login(
            @Valid @RequestBody LoginRequest request) {

        return authService.login(request);
    }

    @GetMapping("/me")
    public Map<String, Object> getCurrentUser(
            Authentication authentication) {

        return Map.of(
                "userId", authentication.getPrincipal(),
                "authorities", authentication.getAuthorities()
        );
    }
}