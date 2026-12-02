import { courseApi } from "./axiosConfig";

export const getAllCourses = async () => {

    const response = await courseApi.get("/courses");

    if (!Array.isArray(response.data)) {
        throw new Error("Invalid course response");
    }

    return response.data;
};

export const getCourseById = async id => {

    const response = await courseApi.get(`/courses/${id}`);

    return response.data;
};

export const searchCourses = async keyword => {

    const response = await courseApi.get("/courses/search", {
        params: { keyword }
    });

    if (!Array.isArray(response.data)) {
        throw new Error("Invalid search response");
    }

    return response.data;
};

export const createCourse = async courseData => {

    const response = await courseApi.post("/courses", courseData);

    return response.data;
};

export const updateCourse = async (id, courseData) => {

    const response = await courseApi.put(
        `/courses/${id}`,
        courseData
    );

    return response.data;
};

export const deleteCourse = async id => {

    await courseApi.delete(`/courses/${id}`);
};