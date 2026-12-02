package com.skillconnect.course.controller;

import com.skillconnect.course.entity.Course;
import com.skillconnect.course.service.CourseService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/courses")
public class CourseController {

    private final CourseService courseService;

    // Constructor Dependency Injection
    public CourseController(CourseService courseService) {
        this.courseService = courseService;
    }

    // 1. Add a new course
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Course addCourse(@Valid @RequestBody Course course) {
        return courseService.addCourse(course);
    }

    // 2. Get all courses
    @GetMapping
    public List<Course> getAllCourses() {
        return courseService.getAllCourses();
    }

    // 3. Get course by ID
    @GetMapping("/{id}")
    public Course getCourseById(@PathVariable Long id) {
        return courseService.getCourseById(id);
    }

    // 4. Update course
    @PutMapping("/{id}")
    public Course updateCourse(
            @PathVariable Long id,
            @Valid @RequestBody Course course) {

        return courseService.updateCourse(id, course);
    }

    // 5. Delete course
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCourse(
            @PathVariable Long id,
            @RequestHeader("Authorization") String authorization) {

        courseService.deleteCourse(id, authorization);

        return ResponseEntity.noContent().build();
    }

    // 6. Search courses
    @GetMapping("/search")
    public List<Course> searchCourses(
            @RequestParam String keyword) {

        return courseService.searchCourses(keyword);
    }
}