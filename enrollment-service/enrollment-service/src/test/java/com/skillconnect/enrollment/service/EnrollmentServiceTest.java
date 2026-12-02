package com.skillconnect.enrollment.service;

import com.skillconnect.enrollment.entity.Enrollment;
import com.skillconnect.enrollment.repository.EnrollmentRepository;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.Mock;
import org.mockito.InjectMocks;
import org.mockito.junit.jupiter.MockitoExtension;

import org.springframework.http.HttpStatus;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class EnrollmentServiceTest {

    @Mock
    private EnrollmentRepository enrollmentRepository;

    @Mock
    private RestClient courseRestClient;

    @Mock
    private RestClient.RequestHeadersUriSpec<?> uriSpec;

    @Mock
    private RestClient.RequestHeadersSpec<?> headersSpec;

    @Mock
    private RestClient.ResponseSpec responseSpec;

    @InjectMocks
    private EnrollmentService enrollmentService;

    private Enrollment enrollment;

    @BeforeEach
    void setUp() {

        enrollment = new Enrollment();

        enrollment.setId(1L);
        enrollment.setStudentId(1L);
        enrollment.setCourseId(2L);
        enrollment.setStatus("ENROLLED");
        enrollment.setEnrollmentDate(LocalDateTime.now());
    }

    // Helper method for mocking Course Service
    private void mockCourseRequest() {

        doReturn(uriSpec)
                .when(courseRestClient).get();

        doReturn(headersSpec)
                .when(uriSpec)
                .uri("/api/courses/{id}", 2L);

        when(headersSpec.retrieve())
                .thenReturn(responseSpec);
    }

    // Test 1: Retrieve student enrollments
    @Test
    void testGetStudentEnrollments() {

        when(enrollmentRepository.findByStudentId(1L))
                .thenReturn(List.of(enrollment));

        List<Enrollment> result =
                enrollmentService.getStudentEnrollments(1L);

        assertNotNull(result);
        assertEquals(1, result.size());
        assertEquals(2L, result.get(0).getCourseId());
        assertEquals("ENROLLED", result.get(0).getStatus());

        verify(enrollmentRepository).findByStudentId(1L);
    }

    // Test 2: Student has no enrollments
    @Test
    void testStudentHasNoEnrollments() {

        when(enrollmentRepository.findByStudentId(1L))
                .thenReturn(List.of());

        List<Enrollment> result =
                enrollmentService.getStudentEnrollments(1L);

        assertNotNull(result);
        assertTrue(result.isEmpty());

        verify(enrollmentRepository).findByStudentId(1L);
    }

    // Test 3: Student already enrolled
    @Test
    void testStudentAlreadyEnrolled() {

        when(enrollmentRepository
                .existsByStudentIdAndCourseId(1L, 2L))
                .thenReturn(true);

        boolean result =
                enrollmentService.isAlreadyEnrolled(1L, 2L);

        assertTrue(result);

        verify(enrollmentRepository)
                .existsByStudentIdAndCourseId(1L, 2L);
    }

    // Test 4: Student not enrolled
    @Test
    void testStudentNotEnrolled() {

        when(enrollmentRepository
                .existsByStudentIdAndCourseId(1L, 2L))
                .thenReturn(false);

        boolean result =
                enrollmentService.isAlreadyEnrolled(1L, 2L);

        assertFalse(result);

        verify(enrollmentRepository)
                .existsByStudentIdAndCourseId(1L, 2L);
    }

    // Test 5: Successful enrollment
    @Test
    void testSuccessfulEnrollment() {

        mockCourseRequest();

        when(responseSpec.toBodilessEntity())
                .thenReturn(ResponseEntity.ok().build());

        when(enrollmentRepository
                .existsByStudentIdAndCourseId(1L, 2L))
                .thenReturn(false);

        when(enrollmentRepository
                .saveAndFlush(any(Enrollment.class)))
                .thenReturn(enrollment);

        Enrollment result =
                enrollmentService.enrollStudent(1L, 2L);

        assertNotNull(result);
        assertEquals(1L, result.getStudentId());
        assertEquals(2L, result.getCourseId());
        assertEquals("ENROLLED", result.getStatus());

        verify(enrollmentRepository)
                .saveAndFlush(argThat(saved ->
                        Long.valueOf(1L).equals(saved.getStudentId())
                                && Long.valueOf(2L).equals(saved.getCourseId())
                ));
    }

    // Test 6: Duplicate enrollment
    @Test
    void testDuplicateEnrollment() {

        mockCourseRequest();

        when(responseSpec.toBodilessEntity())
                .thenReturn(ResponseEntity.ok().build());

        when(enrollmentRepository
                .existsByStudentIdAndCourseId(1L, 2L))
                .thenReturn(true);

        ResponseStatusException exception =
                assertThrows(
                        ResponseStatusException.class,
                        () -> enrollmentService
                                .enrollStudent(1L, 2L)
                );

        assertEquals(
                HttpStatus.CONFLICT,
                exception.getStatusCode()
        );

        verify(enrollmentRepository, never())
                .saveAndFlush(any(Enrollment.class));
    }

    // Test 7: Course does not exist
    @Test
    void testCourseNotFound() {

        mockCourseRequest();

        HttpClientErrorException notFound =
                HttpClientErrorException.create(
                        HttpStatus.NOT_FOUND,
                        "Not Found",
                        HttpHeaders.EMPTY,
                        new byte[0],
                        null
                );

        when(responseSpec.toBodilessEntity())
                .thenThrow(notFound);

        ResponseStatusException exception =
                assertThrows(
                        ResponseStatusException.class,
                        () -> enrollmentService
                                .enrollStudent(1L, 2L)
                );

        assertEquals(
                HttpStatus.NOT_FOUND,
                exception.getStatusCode()
        );

        verifyNoInteractions(enrollmentRepository);
    }

    // Test 8: Course Service unavailable
    @Test
    void testCourseServiceUnavailable() {

        mockCourseRequest();

        when(responseSpec.toBodilessEntity())
                .thenThrow(
                        new RestClientException(
                                "Course Service unavailable"
                        )
                );

        ResponseStatusException exception =
                assertThrows(
                        ResponseStatusException.class,
                        () -> enrollmentService
                                .enrollStudent(1L, 2L)
                );

        assertEquals(
                HttpStatus.SERVICE_UNAVAILABLE,
                exception.getStatusCode()
        );

        verifyNoInteractions(enrollmentRepository);
    }
}