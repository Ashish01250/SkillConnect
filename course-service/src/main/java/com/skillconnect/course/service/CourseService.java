package com.skillconnect.course.service;

import com.skillconnect.course.entity.Course;
import com.skillconnect.course.repository.CourseRepository;

import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;

import java.util.List;

@Service
public class CourseService {

    private final CourseRepository courseRepository;
    private final RestClient enrollmentRestClient;

    // Constructor Dependency Injection
    public CourseService(
            CourseRepository courseRepository,
            RestClient enrollmentRestClient) {

        this.courseRepository = courseRepository;
        this.enrollmentRestClient = enrollmentRestClient;
    }

    // 1. Add a new course
    public Course addCourse(Course course) {

        course.setId(null);

        return courseRepository.save(course);
    }

    // 2. Get all courses
    public List<Course> getAllCourses() {

        return courseRepository.findAll();
    }

    // 3. Get course by ID
    public Course getCourseById(Long id) {

        return courseRepository.findById(id)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Course not found"
                        ));
    }

    // 4. Update course
    public Course updateCourse(Long id, Course course) {

        Course existing = getCourseById(id);

        existing.setTitle(course.getTitle());
        existing.setCategory(course.getCategory());
        existing.setDescription(course.getDescription());
        existing.setDuration(course.getDuration());
        existing.setTrainer(course.getTrainer());
        existing.setFee(course.getFee());

        return courseRepository.save(existing);
    }

    // 5. Delete course
    public void deleteCourse(Long id, String authorization) {

        // Check whether course exists
        Course course = getCourseById(id);

        // Check whether students are enrolled
        if (hasEnrollments(id, authorization)) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Cannot delete course because students are enrolled"
            );
        }

        // Delete only when no enrollments exist
        courseRepository.delete(course);
    }

    // 6. Search courses
    public List<Course> searchCourses(String keyword) {

        return courseRepository
                .findByTitleContainingIgnoreCaseOrCategoryContainingIgnoreCase(
                        keyword, keyword
                );
    }

    // 7. Check enrollments using Enrollment Service
    private boolean hasEnrollments(
            Long courseId,
            String authorization) {

        try {

            Boolean result = enrollmentRestClient.get()
                    .uri(
                            "/api/enrollments/course/{courseId}/exists",
                            courseId
                    )
                    .header("Authorization", authorization)
                    .retrieve()
                    .body(Boolean.class);

            if (result == null) {

                throw new ResponseStatusException(
                        HttpStatus.SERVICE_UNAVAILABLE,
                        "Unable to verify course enrollments"
                );
            }

            return result;

        } catch (RestClientException e) {

            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "Unable to communicate with Enrollment Service",
                    e
            );
        }
    }
}