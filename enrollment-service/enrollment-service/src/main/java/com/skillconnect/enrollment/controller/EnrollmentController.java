package com.skillconnect.enrollment.controller;

import com.skillconnect.enrollment.dto.EnrollmentRequest;
import com.skillconnect.enrollment.entity.Enrollment;
import com.skillconnect.enrollment.service.EnrollmentService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/enrollments")
public class EnrollmentController {

    private final EnrollmentService enrollmentService;

    public EnrollmentController(
            EnrollmentService enrollmentService) {

        this.enrollmentService = enrollmentService;
    }

    // Enroll authenticated student
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Enrollment enrollStudent(
            @Valid @RequestBody EnrollmentRequest request,
            Authentication authentication) {

        Long studentId =
                (Long) authentication.getPrincipal();

        return enrollmentService.enrollStudent(
                studentId,
                request.getCourseId()
        );
    }

    // Get logged-in student's enrollments
    @GetMapping("/my")
    public List<Enrollment> getMyEnrollments(
            Authentication authentication) {

        Long studentId =
                (Long) authentication.getPrincipal();

        return enrollmentService.getStudentEnrollments(
                studentId
        );
    }

    // Check whether logged-in student is enrolled
    @GetMapping("/check")
    public boolean checkEnrollment(
            @RequestParam Long courseId,
            Authentication authentication) {

        Long studentId =
                (Long) authentication.getPrincipal();

        return enrollmentService.isAlreadyEnrolled(
                studentId,
                courseId
        );
    }
}