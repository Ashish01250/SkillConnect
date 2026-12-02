import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
// import toast from "react-hot-toast";
import {
    GraduationCap,
    Mail,
    Lock,
    Eye,
    EyeOff,
    LoaderCircle
} from "lucide-react";

import toast from "react-hot-toast";
import { useAuth } from "../hooks/useAuth.js";

export default function Login() {

    const { login } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    // Display expired session message
    useEffect(() => {

        const message = sessionStorage.getItem("authMessage");

        if (message) {

            sessionStorage.removeItem("authMessage");

            toast.error(message);
        }

    }, []);

    // Handle input changes
    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Handle login submission
    const handleSubmit = async (e) => {

        e.preventDefault();
        setSubmitting(true);

        try {

            const user = await login(formData);

            toast.success("Login successful!");

            if (user.role === "ADMIN") {

                navigate("/admin", { replace: true });

            } else {

                navigate("/student", { replace: true });
            }

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                (error.response?.status === 401
                    ? "Invalid email or password"
                    : "Login failed. Please try again.")
            );

        } finally {

            setSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">

            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

                <div className="text-center mb-8">

                    <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <GraduationCap
                            size={36}
                            className="text-blue-600"
                        />
                    </div>

                    <h1 className="text-3xl font-bold text-slate-900">
                        Welcome back
                    </h1>

                    <p className="text-slate-500 mt-2">
                        Sign in to your SkillConnect account
                    </p>

                </div>

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>

                        <label htmlFor="email" className="block text-sm font-medium mb-2">
                            Email address
                        </label>

                        <div className="relative">

                            <Mail className="absolute left-3 top-3.5 text-slate-400" size={20} />

                            <input
                                id="email"
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                autoComplete="email"
                                required
                                className="w-full border border-slate-300 rounded-lg py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-blue-500"
                            />

                        </div>

                    </div>

                    <div>

                        <label htmlFor="password" className="block text-sm font-medium mb-2">
                            Password
                        </label>

                        <div className="relative">

                            <Lock className="absolute left-3 top-3.5 text-slate-400" size={20} />

                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Enter your password"
                                autoComplete="current-password"
                                required
                                className="w-full border border-slate-300 rounded-lg py-3 pl-11 pr-12 outline-none focus:ring-2 focus:ring-blue-500"
                            />

                            <button
                                type="button"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-3.5 text-slate-500"
                            >
                                {showPassword
                                    ? <EyeOff size={20} />
                                    : <Eye size={20} />}
                            </button>

                        </div>

                    </div>

                    <button
                        type="submit"
                        disabled={submitting}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition disabled:opacity-60 flex justify-center items-center gap-2"
                    >

                        {submitting ? (
                            <>
                                <LoaderCircle
                                    size={20}
                                    className="animate-spin"
                                />
                                Signing in...
                            </>
                        ) : "Sign In"}

                    </button>

                </form>

                <p className="text-center text-slate-500 mt-6">

                    Don't have an account?{" "}

                    <Link
                        to="/register"
                        className="text-blue-600 font-semibold hover:underline"
                    >
                        Register
                    </Link>

                </p>

                <Link
                    to="/"
                    className="block text-center text-sm text-slate-500 hover:text-blue-600 mt-4"
                >
                    Back to Home
                </Link>

            </div>

        </div>
    );


}
