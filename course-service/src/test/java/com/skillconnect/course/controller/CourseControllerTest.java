package com.skillconnect.course.controller;

import com.skillconnect.course.config.SecurityConfig;
import com.skillconnect.course.config.CorsConfig;
import com.skillconnect.course.entity.Course;
import com.skillconnect.course.security.JwtService;
import com.skillconnect.course.service.CourseService;

import io.jsonwebtoken.Claims;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.http.MediaType;

import java.math.BigDecimal;
import java.util.List;

import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(CourseController.class)
@Import({SecurityConfig.class, CorsConfig.class})
@TestPropertySource(properties = {
        "app.cors.allowed-origins=http://localhost:5173"
})
class CourseControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private CourseService courseService;

    @MockitoBean
    private JwtService jwtService;

    private Course course;

    private String courseJson;

    @BeforeEach
    void setUp() {

        course = new Course();

        course.setId(1L);
        course.setTitle("Java Full Stack");
        course.setCategory("Programming");
        course.setDescription("Learn Java and Spring Boot");
        course.setDuration("12 Weeks");
        course.setTrainer("Java Trainer");
        course.setFee(new BigDecimal("4999"));

        courseJson = """
                {
                    "title": "Java Full Stack",
                    "category": "Programming",
                    "description": "Learn Java and Spring Boot",
                    "duration": "12 Weeks",
                    "trainer": "Java Trainer",
                    "fee": 4999
                }
                """;
    }

    // Test 1: Anyone can retrieve courses
    @Test
    void testGetAllCourses() throws Exception {

        when(courseService.getAllCourses())
                .thenReturn(List.of(course));

        mockMvc.perform(get("/api/courses"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value(1))
                .andExpect(jsonPath("$[0].title")
                        .value("Java Full Stack"));

        verify(courseService).getAllCourses();
    }

    // Test 2: Unauthenticated user cannot create course
    @Test
    void testCreateCourseWithoutAuthentication()
            throws Exception {

        mockMvc.perform(post("/api/courses")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(courseJson))
                .andExpect(status().isUnauthorized());

        verify(courseService, never())
                .addCourse(any(Course.class));
    }

    // Test 3: Student cannot create course
    @Test
    @WithMockUser(roles = "STUDENT")
    void testCreateCourseAsStudent() throws Exception {

        mockMvc.perform(post("/api/courses")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(courseJson))
                .andExpect(status().isForbidden());

        verify(courseService, never())
                .addCourse(any(Course.class));
    }

    // Test 4: Admin can create course
    @Test
    @WithMockUser(roles = "ADMIN")
    void testCreateCourseAsAdmin() throws Exception {

        when(courseService.addCourse(any(Course.class)))
                .thenReturn(course);

        mockMvc.perform(post("/api/courses")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(courseJson))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.title")
                        .value("Java Full Stack"));

        verify(courseService)
                .addCourse(any(Course.class));
    }

    // Test 5: Admin can update course
    @Test
    @WithMockUser(roles = "ADMIN")
    void testUpdateCourseAsAdmin() throws Exception {

        when(courseService.updateCourse(
                eq(1L), any(Course.class)))
                .thenReturn(course);

        mockMvc.perform(put("/api/courses/1")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(courseJson))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1));

        verify(courseService)
                .updateCourse(eq(1L), any(Course.class));
    }

    // Test 6: Admin can delete course using JWT
    @Test
    void testDeleteCourseAsAdmin() throws Exception {

        String token = "test-token";
        String authorization = "Bearer " + token;

        // Mock JWT claims
        Claims claims = mock(Claims.class);

        when(claims.getSubject())
                .thenReturn("admin@skillconnect.com");

        when(claims.get("userId"))
                .thenReturn(1L);

        when(claims.get("role"))
                .thenReturn("ADMIN");

        // Mock JWT parsing
        when(jwtService.extractAllClaims(token))
                .thenReturn(claims);

        // Perform DELETE request
        mockMvc.perform(delete("/api/courses/1")
                        .header("Authorization", authorization))
                .andExpect(status().isNoContent());

        // Verify JWT processing
        verify(jwtService).extractAllClaims(token);

        // Verify course deletion
        verify(courseService)
                .deleteCourse(1L, authorization);
    }

    // Test 7: Student cannot delete course
    @Test
    @WithMockUser(roles = "STUDENT")
    void testDeleteCourseAsStudent() throws Exception {

        mockMvc.perform(delete("/api/courses/1"))
                .andExpect(status().isForbidden());

        verify(courseService, never())
                .deleteCourse(anyLong(), anyString());
    }
}