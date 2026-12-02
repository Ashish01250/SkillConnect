
import {
    useState,
    useEffect,
    useCallback
} from "react";

import { AuthContext } from "./AuthContext.js";

import {
    loginUser,
    registerUser,
    getCurrentUser
} from "../api/authApi";

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const saveSession = (data) => {

        const userData = {
            id: data.id,
            name: data.name,
            email: data.email,
            role: data.role
        };

        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(userData));

        setUser(userData);

        return userData;
    };

    const logout = useCallback(() => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setUser(null);

    }, []);

    useEffect(() => {

        const initializeAuth = async () => {

            try {

                const token = localStorage.getItem("token");
                const storedUser = localStorage.getItem("user");

                if (!token || !storedUser) {
                    logout();
                    return;
                }

                const savedUser = JSON.parse(storedUser);

                const currentUser = await getCurrentUser();

                const role = currentUser.authorities
                    ?.find(item =>
                        item.authority.startsWith("ROLE_")
                    )
                    ?.authority.replace("ROLE_", "");

                if (
                    currentUser.userId !== savedUser.id ||
                    !role
                ) {
                    logout();
                    return;
                }

                const verifiedUser = {
                    ...savedUser,
                    role
                };

                localStorage.setItem(
                    "user",
                    JSON.stringify(verifiedUser)
                );

                setUser(verifiedUser);

            } catch {

                logout();

            } finally {

                setLoading(false);
            }
        };

        initializeAuth();

    }, [logout]);

    const login = async (credentials) => {

        const data = await loginUser(credentials);

        return saveSession(data);
    };

    const register = async (userData) => {

        const data = await registerUser(userData);

        return saveSession(data);
    };

    const value = {
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === "ADMIN",
        isStudent: user?.role === "STUDENT"
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}
