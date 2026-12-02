import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    BookOpen,
    Clock,
    CalendarDays,
    CheckCircle,
    LoaderCircle,
    AlertCircle,
    ArrowRight
} from "lucide-react";

import { getMyEnrollments } from "../../api/enrollmentApi";
import { getAllCourses } from "../../api/courseApi";

export default function MyEnrollments() {

    const [enrollments, setEnrollments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        let active = true;

        const fetchEnrollments = async () => {

            try {

                const [enrollmentData, courses] =
                    await Promise.all([
                        getMyEnrollments(),
                        getAllCourses()
                    ]);

                const combinedData = enrollmentData.map(
                    enrollment => ({

                        ...enrollment,

                        course: courses.find(
                            course =>
                                Number(course.id) ===
                                Number(enrollment.courseId)
                        )

                    })
                );

                if (active) {
                    setEnrollments(combinedData);
                }

            } catch (error) {

                if (active) {
                    setError(
                        error.response?.data?.message ||
                        "Failed to load enrollments"
                    );
                }

            } finally {

                if (active) {
                    setLoading(false);
                }
            }
        };

        fetchEnrollments();

        return () => {
            active = false;
        };

    }, []);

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
            <div className="bg-red-50 text-red-600 p-5 rounded-xl flex items-center gap-3">

                <AlertCircle />

                {error}

            </div>
        );
    }

    return (
        <div className="space-y-6">

            <div className="flex flex-wrap items-center justify-between gap-4">

                <div>

                    <h1 className="text-3xl font-bold">

                        My Enrollments

                    </h1>

                    <p className="text-slate-500 mt-2">

                        View and manage your enrolled courses.

                    </p>

                </div>

                <Link
                    to="/courses"
                    className="bg-blue-600 text-white px-5 py-3 rounded-lg flex items-center gap-2"
                >

                    Explore Courses

                    <ArrowRight size={18} />

                </Link>

            </div>

            <p className="text-slate-500">

                Total Enrollments: {enrollments.length}

            </p>

            {enrollments.length === 0 ? (

                <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">

                    <BookOpen
                        size={50}
                        className="mx-auto text-slate-400"
                    />

                    <h2 className="text-xl font-bold mt-5">

                        No Enrollments Yet

                    </h2>

                    <p className="text-slate-500 mt-3">

                        Explore available courses and enroll in your first course.

                    </p>

                    <Link
                        to="/courses"
                        className="inline-block bg-blue-600 text-white px-5 py-3 rounded-lg mt-6"
                    >

                        Browse Courses

                    </Link>

                </div>

            ) : (

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

                    {enrollments.map(enrollment => (

                        <div
                            key={enrollment.id}
                            className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm"
                        >

                            <div className="flex items-center justify-between mb-5">

                                <div className="bg-blue-50 p-3 rounded-xl">

                                    <BookOpen className="text-blue-600" />

                                </div>

                                <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs flex items-center gap-1">

                                    <CheckCircle size={14} />

                                    {enrollment.status}

                                </span>

                            </div>

                            <h2 className="text-xl font-bold">

                                {enrollment.course?.title ||
                                    "Course No Longer Available"}

                            </h2>

                            <p className="text-slate-500 mt-3">

                                {enrollment.course?.description ||
                                    "Course information is unavailable."}

                            </p>

                            <div className="space-y-3 mt-5 text-sm text-slate-600">

                                <div className="flex items-center gap-2">

                                    <Clock size={18} />

                                    {enrollment.course?.duration || "Unavailable"}

                                </div>

                                <div className="flex items-center gap-2">

                                    <CalendarDays size={18} />

                                    Enrolled on:{" "}

                                    {new Date(
                                        enrollment.enrollmentDate
                                    ).toLocaleDateString("en-IN")}

                                </div>

                            </div>

                            <div className="border-t border-slate-200 mt-5 pt-5">

                                {enrollment.course && (

                                    <Link
                                        to={`/courses/${enrollment.courseId}`}
                                        className="block text-center bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-3"
                                    >

                                        View Course

                                    </Link>

                                )}

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
}