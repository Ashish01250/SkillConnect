import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    BookOpen,
    Library,
    GraduationCap,
    ArrowRight,
    LoaderCircle,
    AlertCircle
} from "lucide-react";

import { useAuth } from "../../hooks/useAuth.js";
import { getAllCourses } from "../../api/courseApi";
import { getMyEnrollments } from "../../api/enrollmentApi";

import StatCard from "../../components/StatCard";

export default function StudentDashboard() {

    const { user } = useAuth();

    const [courses, setCourses] = useState([]);
    const [enrollments, setEnrollments] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchDashboard = async () => {

            try {

                const [courseData, enrollmentData] =
                    await Promise.all([
                        getAllCourses(),
                        getMyEnrollments()
                    ]);

                if (
                    !Array.isArray(courseData) ||
                    !Array.isArray(enrollmentData)
                ) {
                    throw new Error("Invalid dashboard response");
                }

                setCourses(courseData);
                setEnrollments(enrollmentData);

            } catch (error) {

                setError(
                    error.response?.data?.message ||
                    error.message ||
                    "Failed to load dashboard"
                );

            } finally {

                setLoading(false);
            }
        };

        fetchDashboard();

    }, []);

    const enrolledCourseIds = new Set(
        enrollments.map(enrollment => enrollment.courseId)
    );

    const availableCourses = courses.filter(
        course => !enrolledCourseIds.has(course.id)
    );

    if (loading) {

        return (
            <div className="flex justify-center py-24">

                <LoaderCircle
                    size={40}
                    className="animate-spin text-blue-600"
                />

            </div>
        );
    }

    if (error) {

        return (
            <div className="bg-red-50 text-red-600 rounded-xl p-5 flex items-center gap-3">

                <AlertCircle />

                {error}

            </div>
        );
    }

    return (
        <div className="space-y-8">

            {/* Welcome Banner */}

            <div className="bg-linear-to-r from-blue-700 to-blue-500 text-white rounded-2xl p-6 md:p-10">

                <GraduationCap
                    size={45}
                    className="mb-4"
                />

                <h1 className="text-3xl font-bold">

                    Welcome back, {user?.name}!

                </h1>

                <p className="text-blue-100 mt-3">

                    Explore new courses and continue your learning journey.

                </p>

                <Link
                    to="/courses"
                    className="inline-flex items-center gap-2 bg-white text-blue-700 px-5 py-3 rounded-lg font-semibold mt-6"
                >

                    Explore Courses

                    <ArrowRight size={18} />

                </Link>

            </div>

            {/* Statistics */}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

                <StatCard
                    title="Total Courses"
                    value={courses.length}
                    icon={BookOpen}
                    color="blue"
                />

                <StatCard
                    title="My Enrollments"
                    value={enrollments.length}
                    icon={Library}
                    color="green"
                />

                <StatCard
                    title="Not Yet Enrolled"
                    value={availableCourses.length}
                    icon={GraduationCap}
                    color="purple"
                />

            </div>

            {/* Recommended Courses */}

            <section>

                <div className="flex items-center justify-between mb-5">

                    <h2 className="text-2xl font-bold">
                        Explore New Courses
                    </h2>

                    <Link
                        to="/courses"
                        className="text-blue-600 font-medium"
                    >

                        View All

                    </Link>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

                    {availableCourses.slice(0, 6).map(course => (

                        <div
                            key={course.id}
                            className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm"
                        >

                            <div className="bg-blue-50 w-12 h-12 rounded-lg flex items-center justify-center mb-4">

                                <BookOpen
                                    size={25}
                                    className="text-blue-600"
                                />

                            </div>

                            <span className="text-sm text-blue-600 font-medium">

                                {course.category}

                            </span>

                            <h3 className="text-xl font-bold mt-2">

                                {course.title}

                            </h3>

                            <p className="text-slate-500 mt-3">

                                {course.description}

                            </p>

                            <p className="text-sm text-slate-500 mt-4">

                                Duration: {course.duration}

                            </p>

                            <div className="flex flex-wrap items-center justify-between gap-3 mt-6 pt-4 border-t border-slate-200">

                                <span className="text-xl font-bold text-blue-600">

                                    â‚¹{Number(course.fee).toLocaleString("en-IN")}

                                </span>

                                <Link
                                    to={`/courses/${course.id}`}
                                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                                >

                                    View Course

                                </Link>

                            </div>

                        </div>

                    ))}

                </div>

                {availableCourses.length === 0 && (

                    <div className="bg-white rounded-xl p-8 text-center text-slate-500">

                        No new courses available.

                    </div>

                )}

            </section>

        </div>
    );
}
