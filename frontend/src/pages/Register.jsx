import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    GraduationCap,
    LoaderCircle
} from "lucide-react";

import toast from "react-hot-toast";
import { useAuth } from "../hooks/useAuth.js";

export default function Register() {

    const { register } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        if (formData.password.length < 8) {
            toast.error("Password must contain at least 8 characters");
            return;
        }

        setSubmitting(true);

        try {

            await register({
                name: formData.name.trim(),
                email: formData.email.trim(),
                password: formData.password
            });

            toast.success("Account created successfully!");

            navigate("/student", { replace: true });

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                (error.response?.status === 409
                    ? "Email is already registered"
                    : "Registration failed. Please try again.")
            );

        } finally {

            setSubmitting(false);
        }
    };

    const inputClass =
        "w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500";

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

                    <h1 className="text-3xl font-bold">
                        Create an account
                    </h1>

                    <p className="text-slate-500 mt-2">
                        Start your learning journey today
                    </p>

                </div>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <div>

                        <label htmlFor="name" className="block text-sm font-medium mb-2">
                            Full name
                        </label>

                        <input
                            id="name"
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your name"
                            autoComplete="name"
                            required
                            className={inputClass}
                        />

                    </div>

                    <div>

                        <label htmlFor="email" className="block text-sm font-medium mb-2">
                            Email address
                        </label>

                        <input
                            id="email"
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            autoComplete="email"
                            required
                            className={inputClass}
                        />

                    </div>

                    <div>

                        <label htmlFor="password" className="block text-sm font-medium mb-2">
                            Password
                        </label>

                        <input
                            id="password"
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Create a password"
                            autoComplete="new-password"
                            minLength={8}
                            required
                            className={inputClass}
                        />

                    </div>

                    <div>

                        <label htmlFor="confirmPassword" className="block text-sm font-medium mb-2">
                            Confirm password
                        </label>

                        <input
                            id="confirmPassword"
                            type="password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            placeholder="Confirm your password"
                            autoComplete="new-password"
                            required
                            className={inputClass}
                        />

                    </div>

                    <button
                        type="submit"
                        disabled={submitting}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition disabled:opacity-60 flex items-center justify-center gap-2"
                    >

                        {submitting ? (
                            <>
                                <LoaderCircle
                                    size={20}
                                    className="animate-spin"
                                />
                                Creating account...
                            </>
                        ) : "Create Account"}

                    </button>

                </form>

                <p className="text-center text-slate-500 mt-6">

                    Already have an account?{" "}

                    <Link
                        to="/login"
                        className="text-blue-600 font-semibold hover:underline"
                    >
                        Sign In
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
