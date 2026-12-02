package com.skillconnect.enrollment.repository;

import com.skillconnect.enrollment.entity.Enrollment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface EnrollmentRepository
        extends JpaRepository<Enrollment, Long> {

    List<Enrollment> findByStudentId(Long studentId);

    boolean existsByStudentIdAndCourseId(
            Long studentId,
            Long courseId
    );

    // New method
    boolean existsByCourseId(Long courseId);
}