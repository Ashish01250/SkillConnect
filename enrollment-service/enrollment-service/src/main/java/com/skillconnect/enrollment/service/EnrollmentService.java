package com.skillconnect.enrollment.service;

import com.skillconnect.enrollment.entity.Enrollment;
import com.skillconnect.enrollment.repository.EnrollmentRepository;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class EnrollmentService {

    private final EnrollmentRepository enrollmentRepository;
    private final RestClient courseRestClient;

    public EnrollmentService(
            EnrollmentRepository enrollmentRepository,
            RestClient courseRestClient) {

        this.enrollmentRepository = enrollmentRepository;
        this.courseRestClient = courseRestClient;
    }

    // Enroll authenticated student
    public Enrollment enrollStudent(
            Long studentId, Long courseId) {

        // Verify course exists
        verifyCourse(courseId);

        // Check duplicate enrollment
        if (enrollmentRepository.existsByStudentIdAndCourseId(
                studentId, courseId)) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Student is already enrolled in this course"
            );
        }

        Enrollment enrollment = new Enrollment();

        enrollment.setStudentId(studentId);
        enrollment.setCourseId(courseId);

        try {
            return enrollmentRepository.saveAndFlush(enrollment);

        } catch (DataIntegrityViolationException e) {

            if (enrollmentRepository.existsByStudentIdAndCourseId(
                    studentId, courseId)) {

                throw new ResponseStatusException(
                        HttpStatus.CONFLICT,
                        "Student is already enrolled in this course"
                );
            }

            throw e;
        }
    }

    // Verify course using Course Microservice
    private void verifyCourse(Long courseId) {

        try {
            courseRestClient.get()
                    .uri("/api/courses/{id}", courseId)
                    .retrieve()
                    .toBodilessEntity();

        } catch (HttpClientErrorException.NotFound e) {

            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Course not found"
            );

        } catch (RestClientException e) {

            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "Course Service is unavailable"
            );
        }
    }

    // Get authenticated student's enrollments
    public List<Enrollment> getStudentEnrollments(
            Long studentId) {

        return enrollmentRepository.findByStudentId(studentId);
    }

    // Check whether student is already enrolled
    public boolean isAlreadyEnrolled(
            Long studentId, Long courseId) {

        return enrollmentRepository
                .existsByStudentIdAndCourseId(studentId, courseId);
    }
    public boolean hasCourseEnrollments(Long courseId) {
        return enrollmentRepository.existsByCourseId(courseId);
    }
}