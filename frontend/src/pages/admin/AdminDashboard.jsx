import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    BookOpen,
    Layers,
    Users,
    IndianRupee,
    Plus,
    Pencil,
    LoaderCircle,
    AlertCircle
} from "lucide-react";

import { getAllCourses } from "../../api/courseApi";
import { useAuth } from "../../hooks/useAuth.js";
import StatCard from "../../components/StatCard";

export default function AdminDashboard() {

    const { user } = useAuth();

    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchCourses = async () => {

            try {

                const data = await getAllCourses();

                setCourses(data);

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

        fetchCourses();

    }, []);

    const totalCourses = courses.length;

    const totalCategories = new Set(
        courses.map(course => course.category)
    ).size;

    const totalTrainers = new Set(
        courses.map(course => course.trainer)
    ).size;

    const averageFee = totalCourses > 0
        ? courses.reduce(
            (sum, course) => sum + Number(course.fee), 0
        ) / totalCourses
        : 0;

    const recentCourses = [...courses]
        .sort((a, b) => b.id - a.id)
        .slice(0, 5);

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

            {/* Welcome Section */}

            <div className="flex flex-wrap items-center justify-between gap-4">

                <div>

                    <h1 className="text-3xl font-bold text-slate-900">
                        Dashboard Overview
                    </h1>

                    <p className="text-slate-500 mt-2">
                        Welcome back, {user?.name}.
                        Manage your learning platform.
                    </p>

                </div>

                <Link
                    to="/admin/courses/add"
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-medium"
                >

                    <Plus size={20} />

                    Add Course

                </Link>

            </div>

            {/* Statistics */}

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

                <StatCard
                    title="Total Courses"
                    value={totalCourses}
                    icon={BookOpen}
                    color="blue"
                />

                <StatCard
                    title="Categories"
                    value={totalCategories}
                    icon={Layers}
                    color="purple"
                />

                <StatCard
                    title="Trainers"
                    value={totalTrainers}
                    icon={Users}
                    color="green"
                />

                <StatCard
                    title="Average Course Fee"
                    value={`₹${averageFee.toLocaleString("en-IN", {
                        maximumFractionDigits: 2
                    })}`}
                    icon={IndianRupee}
                    color="orange"
                />

            </div>

            {/* Recent Courses */}

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm">

                <div className="flex items-center justify-between p-6 border-b border-slate-200">

                    <h2 className="text-xl font-bold">
                        Recent Courses
                    </h2>

                    <Link
                        to="/admin/courses"
                        className="text-blue-600 font-medium hover:underline"
                    >

                        View All

                    </Link>

                </div>

                <div className="overflow-x-auto">

                    <table className="w-full text-left whitespace-nowrap">

                        <thead className="bg-slate-50 text-slate-500 text-sm">

                            <tr>
                                <th className="p-4">ID</th>
                                <th className="p-4">Course Name</th>
                                <th className="p-4">Category</th>
                                <th className="p-4">Duration</th>
                                <th className="p-4">Fee</th>
                                <th className="p-4">Action</th>
                            </tr>

                        </thead>

                        <tbody>

                            {recentCourses.map(course => (

                                <tr
                                    key={course.id}
                                    className="border-t border-slate-100 hover:bg-slate-50"
                                >

                                    <td className="p-4 text-slate-500">
                                        #{course.id}
                                    </td>

                                    <td className="p-4 font-medium">
                                        {course.title}
                                    </td>

                                    <td className="p-4">

                                        <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm">

                                            {course.category}

                                        </span>

                                    </td>

                                    <td className="p-4">
                                        {course.duration}
                                    </td>

                                    <td className="p-4 font-semibold">

                                        ₹{Number(course.fee).toLocaleString("en-IN")}

                                    </td>

                                    <td className="p-4">

                                        <Link
                                            to={`/admin/courses/edit/${course.id}`}
                                            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800"
                                        >

                                            <Pencil size={18} />

                                            Edit

                                        </Link>

                                    </td>

                                </tr>

                            ))}

                            {recentCourses.length === 0 && (

                                <tr>

                                    <td
                                        colSpan={6}
                                        className="p-10 text-center text-slate-500"
                                    >

                                        No courses available.

                                    </td>

                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}