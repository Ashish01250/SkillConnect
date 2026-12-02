package com.skillconnect.course.security;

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

    public JwtAuthenticationFilter(JwtService jwtService) {
        this.jwtService = jwtService;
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



        } catch (JwtException | IllegalArgumentException e) {

            logger.warn(
                    "JWT validation failed: {}",
                    e.getClass().getSimpleName()
            );

            SecurityContextHolder.clearContext();

            response.sendError(
                    HttpServletResponse.SC_UNAUTHORIZED,
                    "Invalid or expired token"
            );

            return;
        }

        // Extract JWT claims
        String email = claims.getSubject();

        Object userId = claims.get("userId");

        Object roleClaim = claims.get("role");

        // Validate identity and role
        if (email == null || email.isBlank()
                || !(userId instanceof Number number)
                || !(roleClaim instanceof String role)
                || (!role.equals("STUDENT")
                && !role.equals("ADMIN"))) {

            logger.warn("JWT claim validation failed");

            SecurityContextHolder.clearContext();

            response.sendError(
                    HttpServletResponse.SC_UNAUTHORIZED,
                    "Invalid token claims"
            );

            return;
        }



        // Set authentication
        if (SecurityContextHolder.getContext()
                .getAuthentication() == null) {

            SimpleGrantedAuthority authority =
                    new SimpleGrantedAuthority(
                            "ROLE_" + role
                    );

            UsernamePasswordAuthenticationToken authentication =
                    new UsernamePasswordAuthenticationToken(
                            number.longValue(),
                            null,
                            List.of(authority)
                    );

            authentication.setDetails(
                    new WebAuthenticationDetailsSource()
                            .buildDetails(request)
            );

            SecurityContextHolder.getContext()
                    .setAuthentication(authentication);


        }

        filterChain.doFilter(request, response);
    }
}