import { enrollmentApi } from "./axiosConfig";

// Enroll authenticated student
export const enrollCourse = async (courseId) => {

    const response = await enrollmentApi.post(
        "/enrollments",
        { courseId }
    );

    return response.data;
};

// Get my enrollments
export const getMyEnrollments = async () => {

    const response = await enrollmentApi.get(
        "/enrollments/my"
    );

    return response.data;
};

// Check enrollment status
export const checkEnrollment = async (courseId) => {

    const response = await enrollmentApi.get(
        "/enrollments/check",
        {
            params: { courseId },
        }
    );

    return response.data;
};