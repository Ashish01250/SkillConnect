import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    ArrowRight,
    BookOpen,
    GraduationCap,
    Users,
    ShieldCheck,
    LoaderCircle,
    Code2,
    Monitor
} from "lucide-react";

import { getAllCourses } from "../api/courseApi";
import { useAuth } from "../hooks/useAuth.js";
import CourseCard from "../components/CourseCard";

export default function Home() {

    const { user, isAuthenticated } = useAuth();

    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const dashboardPath =
        user?.role === "ADMIN" ? "/admin" : "/student";

    useEffect(() => {

        let active = true;

        const fetchCourses = async () => {

            try {

                const data = await getAllCourses();

                if (active) {
                    setCourses(data);
                }

            } catch (error) {

                if (active) {
                    setError(
                        error.message || "Unable to load courses"
                    );
                }

            } finally {

                if (active) {
                    setLoading(false);
                }
            }
        };

        fetchCourses();

        return () => {
            active = false;
        };

    }, []);

    const features = [
        {
            icon: BookOpen,
            title: "Discover Courses",
            description: "Explore courses across different categories and find the right skills for your goals."
        },
        {
            icon: Users,
            title: "Course Trainers",
            description: "View trainer information, course duration and learning details before enrolling."
        },
        {
            icon: ShieldCheck,
            title: "Secure Enrollment",
            description: "Register securely and manage your course enrollments from your personal dashboard."
        }
    ];

    return (
        <div>

            {/* Hero Section */}

            <section className="bg-linear-to-br from-slate-950 via-slate-900 to-blue-950 text-white">

                <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-2 items-center gap-12">

                    <div>

                        <span className="inline-block bg-blue-500/15 text-blue-300 px-4 py-2 rounded-full text-sm font-medium">
                            Your learning journey starts here
                        </span>

                        <h1 className="text-4xl md:text-6xl font-bold leading-tight mt-6">

                            Build Your Skills.

                            <span className="block text-blue-400">
                                Shape Your Future.
                            </span>

                        </h1>

                        <p className="text-slate-300 text-lg leading-relaxed mt-6 max-w-xl">

                            Discover professional courses, develop new
                            skills and take the next step in your career
                            with SkillConnect.

                        </p>

                        <div className="flex flex-wrap gap-4 mt-8">

                            <Link
                                to="/courses"
                                className="bg-blue-600 hover:bg-blue-500 px-6 py-4 rounded-xl font-semibold flex items-center gap-2"
                            >
                                Explore Courses
                                <ArrowRight size={20} />
                            </Link>

                            <Link
                                to={isAuthenticated ? dashboardPath : "/register"}
                                className="border border-slate-500 hover:bg-white/10 px-6 py-4 rounded-xl font-semibold"
                            >
                                {isAuthenticated ? "My Dashboard" : "Join Now"}
                            </Link>

                        </div>

                    </div>

                    {/* Hero Illustration */}

                    <div className="flex items-center justify-center py-8">

                        <div className="relative w-64 h-64 md:w-80 md:h-80 bg-blue-500/10 rounded-full flex items-center justify-center border border-blue-400/20">

                            <Monitor
                                size={160}
                                strokeWidth={1.2}
                                className="text-blue-400"
                            />

                            <Code2
                                size={65}
                                className="absolute text-blue-200 -translate-y-3"
                            />

                            <div className="absolute -top-3 right-8 bg-blue-600 p-5 rounded-2xl shadow-xl">
                                <GraduationCap size={36} />
                            </div>

                            <div className="absolute bottom-3 -left-4 bg-slate-800 border border-slate-600 p-5 rounded-2xl">
                                <BookOpen size={32} className="text-blue-400" />
                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* Features */}

            <section className="bg-white py-16">

                <div className="max-w-7xl mx-auto px-6">

                    <h2 className="text-3xl font-bold text-center">
                        Why SkillConnect?
                    </h2>

                    <p className="text-slate-500 text-center mt-3">
                        Everything you need to begin your learning journey.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">

                        {features.map(feature => {

                            const Icon = feature.icon;

                            return (
                                <div
                                    key={feature.title}
                                    className="border border-slate-200 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow"
                                >

                                    <div className="bg-blue-50 w-16 h-16 mx-auto rounded-2xl flex items-center justify-center">

                                        <Icon
                                            size={32}
                                            className="text-blue-600"
                                        />

                                    </div>

                                    <h3 className="text-xl font-bold mt-5">
                                        {feature.title}
                                    </h3>

                                    <p className="text-slate-500 leading-relaxed mt-3">
                                        {feature.description}
                                    </p>

                                </div>
                            );
                        })}

                    </div>

                </div>

            </section>

            {/* Courses */}

            <section className="bg-slate-50 py-16">

                <div className="max-w-7xl mx-auto px-6">

                    <div className="flex flex-wrap items-center justify-between gap-5 mb-10">

                        <div>

                            <h2 className="text-3xl font-bold">
                                Discover Our Courses
                            </h2>

                            <p className="text-slate-500 mt-3">
                                Explore available learning opportunities.
                            </p>

                        </div>

                        <Link
                            to="/courses"
                            className="text-blue-600 font-semibold flex items-center gap-2"
                        >
                            View All Courses
                            <ArrowRight size={20} />
                        </Link>

                    </div>

                    {loading && (
                        <LoaderCircle
                            size={40}
                            className="animate-spin text-blue-600 mx-auto"
                        />
                    )}

                    {!loading && error && (
                        <p className="bg-red-50 text-red-600 p-5 rounded-xl">
                            {error}
                        </p>
                    )}

                    {!loading && !error && courses.length === 0 && (
                        <p className="text-slate-500 text-center py-10">
                            No courses are available yet.
                        </p>
                    )}

                    {!loading && !error && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                            {courses.slice(0, 6).map(course => (
                                <CourseCard
                                    key={course.id}
                                    course={course}
                                />
                            ))}

                        </div>
                    )}

                </div>

            </section>

            {/* Call to Action */}

            <section className="bg-blue-600 text-white py-16 px-6 text-center">

                <GraduationCap size={50} className="mx-auto mb-5" />

                <h2 className="text-3xl md:text-4xl font-bold">
                    Ready to Start Learning?
                </h2>

                <p className="text-blue-100 mt-4">
                    Take the next step toward your learning goals today.
                </p>

                <Link
                    to={isAuthenticated ? "/courses" : "/register"}
                    className="inline-flex items-center gap-2 bg-white text-blue-600 font-semibold px-6 py-3 rounded-xl mt-7"
                >
                    {isAuthenticated ? "Browse Courses" : "Create Your Account"}
                    <ArrowRight size={20} />
                </Link>

            </section>

        </div>
    );
}