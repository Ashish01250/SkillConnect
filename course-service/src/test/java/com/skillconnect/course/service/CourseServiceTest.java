package com.skillconnect.course.service;

import com.skillconnect.course.entity.Course;
import com.skillconnect.course.repository.CourseRepository;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.Mock;
import org.mockito.InjectMocks;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CourseServiceTest {

    @Mock
    private CourseRepository courseRepository;

    @InjectMocks
    private CourseService courseService;

    private Course course;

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
    }

    @Test
    void testGetAllCourses() {

        when(courseRepository.findAll())
                .thenReturn(List.of(course));

        List<Course> result =
                courseService.getAllCourses();

        assertNotNull(result);

        assertEquals(1, result.size());

        assertEquals(
                "Java Full Stack",
                result.get(0).getTitle()
        );

        verify(courseRepository, times(1))
                .findAll();
    }

    @Test
    void testGetCourseById() {

        when(courseRepository.findById(1L))
                .thenReturn(Optional.of(course));

        Course result =
                courseService.getCourseById(1L);

        assertNotNull(result);

        assertEquals(1L, result.getId());

        assertEquals(
                "Java Full Stack",
                result.getTitle()
        );

        verify(courseRepository, times(1))
                .findById(1L);
    }
}