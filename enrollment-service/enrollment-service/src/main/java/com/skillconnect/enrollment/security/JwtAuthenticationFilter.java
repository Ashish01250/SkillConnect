package com.skillconnect.enrollment.security;

import com.skillconnect.enrollment.entity.User;
import com.skillconnect.enrollment.repository.UserRepository;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;

public class JwtAuthenticationFilter
        extends OncePerRequestFilter {

    private static final Logger logger =
            LoggerFactory.getLogger(
                    JwtAuthenticationFilter.class
            );

    private final JwtService jwtService;
    private final UserRepository userRepository;

    public JwtAuthenticationFilter(
            JwtService jwtService,
            UserRepository userRepository) {

        this.jwtService = jwtService;
        this.userRepository = userRepository;
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain)
            throws ServletException, IOException {

        String authHeader =
                request.getHeader("Authorization");

        // Check Authorization header
        if (authHeader == null ||
                !authHeader.startsWith("Bearer ")) {

            filterChain.doFilter(request, response);
            return;
        }

        String token = authHeader.substring(7).trim();

        Claims claims;

        // Validate JWT signature and expiration
        try {

            claims = jwtService.extractAllClaims(token);

            logger.debug("Enrollment JWT signature verified");

        } catch (JwtException | IllegalArgumentException e) {



            SecurityContextHolder.clearContext();

            response.sendError(
                    HttpServletResponse.SC_UNAUTHORIZED,
                    "Invalid or expired token"
            );

            return;
        }

        // Extract email
        String email = claims.getSubject();

        if (email == null || email.isBlank()) {

            SecurityContextHolder.clearContext();

            response.sendError(401, "Invalid token");
            return;
        }

        // Retrieve actual user from database
        User user = userRepository.findByEmail(email)
                .orElse(null);

        if (user == null) {

            SecurityContextHolder.clearContext();

            response.sendError(401, "User not found");
            return;
        }

        // Verify token belongs to this user
        Object tokenUserId = claims.get("userId");

        if (!(tokenUserId instanceof Number number)
                || user.getId() == null
                || number.longValue() != user.getId()) {

            SecurityContextHolder.clearContext();

            response.sendError(401, "Invalid user identity");
            return;
        }

        // Validate database role
        if (user.getRole() == null) {

            SecurityContextHolder.clearContext();

            response.sendError(401, "Invalid user role");
            return;
        }

        // Set authentication
        if (SecurityContextHolder.getContext()
                .getAuthentication() == null) {

            SimpleGrantedAuthority authority =
                    new SimpleGrantedAuthority(
                            "ROLE_" + user.getRole().name()
                    );

            UsernamePasswordAuthenticationToken authentication =
                    new UsernamePasswordAuthenticationToken(
                            user.getId(),
                            null,
                            List.of(authority)
                    );

            authentication.setDetails(
                    new WebAuthenticationDetailsSource()
                            .buildDetails(request)
            );

            SecurityContextHolder.getContext()
                    .setAuthentication(authentication);

            logger.debug(
                    "Enrollment authentication successful"
            );
        }

        filterChain.doFilter(request, response);
    }
}