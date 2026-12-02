import { enrollmentApi } from "./axiosConfig";

export const registerUser = async (userData) => {

    const response = await enrollmentApi.post(
        "/auth/register",
        userData
    );

    return response.data;
};

export const loginUser = async (credentials) => {

    const response = await enrollmentApi.post(
        "/auth/login",
        credentials
    );

    return response.data;
};

export const getCurrentUser = async () => {

    const response = await enrollmentApi.get(
        "/auth/me"
    );

    return response.data;
};