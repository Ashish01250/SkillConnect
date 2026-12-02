package com.skillconnect.enrollment.controller;

import com.skillconnect.enrollment.config.SecurityConfig;
import com.skillconnect.enrollment.config.CorsConfig;
import com.skillconnect.enrollment.entity.Enrollment;
import com.skillconnect.enrollment.repository.UserRepository;
import com.skillconnect.enrollment.security.JwtService;
import com.skillconnect.enrollment.service.EnrollmentService;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.bean.override.mockito.MockitoBean;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;

import org.springframework.test.web.servlet.MockMvc;
import org.springframework.http.MediaType;

import java.time.LocalDateTime;
import java.util.List;

import static org.mockito.Mockito.*;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.authentication;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(EnrollmentController.class)
@Import({SecurityConfig.class, CorsConfig.class})
class EnrollmentControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private EnrollmentService enrollmentService;

    @MockitoBean
    private JwtService jwtService;

    @MockitoBean
    private UserRepository userRepository;

    private Enrollment enrollment;

    private UsernamePasswordAuthenticationToken studentAuth;

    @BeforeEach
    void setUp() {

        enrollment = new Enrollment();

        enrollment.setId(1L);
        enrollment.setStudentId(1L);
        enrollment.setCourseId(2L);
        enrollment.setStatus("ENROLLED");
        enrollment.setEnrollmentDate(LocalDateTime.now());

        studentAuth =
                new UsernamePasswordAuthenticationToken(
                        1L,
                        null,
                        List.of(
                                new SimpleGrantedAuthority(
                                        "ROLE_STUDENT"
                                )
                        )
                );
    }

    // Test 1: Unauthenticated enrollment
    @Test
    void testEnrollmentWithoutAuthentication()
            throws Exception {

        mockMvc.perform(post("/api/enrollments")

                        .contentType(MediaType.APPLICATION_JSON)

                        .content("""
                                {
                                    "courseId": 2
                                }
                                """))

                .andExpect(status().isUnauthorized());

        verifyNoInteractions(enrollmentService);
    }

    // Test 2: Retrieve own enrollments
    @Test
    void testGetMyEnrollments() throws Exception {

        when(enrollmentService.getStudentEnrollments(1L))
                .thenReturn(List.of(enrollment));

        mockMvc.perform(get("/api/enrollments/my")

                        .with(authentication(studentAuth)))

                .andExpect(status().isOk())

                .andExpect(jsonPath("$[0].id").value(1))

                .andExpect(jsonPath("$[0].studentId").value(1))

                .andExpect(jsonPath("$[0].courseId").value(2))

                .andExpect(jsonPath("$[0].status")
                        .value("ENROLLED"));

        verify(enrollmentService)
                .getStudentEnrollments(1L);
    }

    // Test 3: Retrieve enrollments without authentication
    @Test
    void testGetMyEnrollmentsWithoutAuthentication()
            throws Exception {

        mockMvc.perform(get("/api/enrollments/my"))

                .andExpect(status().isUnauthorized());

        verifyNoInteractions(enrollmentService);
    }

    // Test 4: Student cannot access another student's data
    @Test
    void testAccessAnotherStudentEnrollments()
            throws Exception {

        mockMvc.perform(get("/api/enrollments/student/99")

                        .with(authentication(studentAuth)))

                .andExpect(status().isForbidden());

        verifyNoInteractions(enrollmentService);
    }

    // Test 5: Check enrollment without authentication
    @Test
    void testCheckEnrollmentWithoutAuthentication()
            throws Exception {

        mockMvc.perform(get("/api/enrollments/check")

                        .param("courseId", "2"))

                .andExpect(status().isUnauthorized());

        verifyNoInteractions(enrollmentService);
    }

    // Test 6: Admin cannot enroll as a student
    @Test
    void testAdminCannotEnroll() throws Exception {

        UsernamePasswordAuthenticationToken adminAuth =
                new UsernamePasswordAuthenticationToken(
                        2L,
                        null,
                        List.of(
                                new SimpleGrantedAuthority(
                                        "ROLE_ADMIN"
                                )
                        )
                );

        mockMvc.perform(post("/api/enrollments")

                        .with(authentication(adminAuth))

                        .contentType(MediaType.APPLICATION_JSON)

                        .content("""
                                {
                                    "courseId": 2
                                }
                                """))

                .andExpect(status().isForbidden());

        verifyNoInteractions(enrollmentService);
    }
}