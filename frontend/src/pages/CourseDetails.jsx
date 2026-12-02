
import { useEffect, useState } from "react";

import {
    Link,
    useParams,
    useNavigate
} from "react-router-dom";

import {
    BookOpen,
    Clock,
    User,
    ArrowLeft,
    LoaderCircle,
    CheckCircle,
    AlertCircle
} from "lucide-react";

import toast from "react-hot-toast";

import { getCourseById } from "../api/courseApi";

import {
    enrollCourse,
    getMyEnrollments
} from "../api/enrollmentApi";

import { useAuth } from "../hooks/useAuth";

export default function CourseDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    const { user, isAuthenticated } = useAuth();

    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [enrolling, setEnrolling] = useState(false);
    const [enrolled, setEnrolled] = useState(false);
    const [error, setError] = useState("");

    const isStudent =
        isAuthenticated && user?.role === "STUDENT";

    useEffect(() => {

        let active = true;

        const fetchDetails = async () => {

            setLoading(true);
            setError("");
            setEnrolled(false);

            try {

                const data = await getCourseById(id);

                let alreadyEnrolled = false;

                if (isStudent) {

                    const enrollments = await getMyEnrollments();

                    alreadyEnrolled = enrollments.some(
                        enrollment =>
                            Number(enrollment.courseId) === Number(id)
                    );
                }

                if (active) {
                    setCourse(data);
                    setEnrolled(alreadyEnrolled);
                }

            } catch (error) {

                if (active) {
                    setError(
                        error.response?.data?.message ||
                        "Failed to load course details"
                    );
                }

            } finally {

                if (active) {
                    setLoading(false);
                }
            }
        };

        fetchDetails();

        return () => {
            active = false;
        };

    }, [id, isStudent, user?.id]);

    const handleEnroll = async () => {

        if (!isAuthenticated) {
            navigate("/login");
            return;
        }

        if (!isStudent || enrolled || enrolling) {
            return;
        }

        setEnrolling(true);

        try {

            await enrollCourse(Number(id));

            setEnrolled(true);
            toast.success("Enrollment successful!");

        } catch (error) {

            if (error.response?.status === 409) {

                setEnrolled(true);

                toast.error(
                    "You are already enrolled in this course"
                );

            } else {

                toast.error(
                    error.response?.data?.message ||
                    "Enrollment failed"
                );
            }

        } finally {

            setEnrolling(false);
        }
    };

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

    if (error || !course) {

        return (
            <div className="max-w-4xl mx-auto p-6">

                <div className="bg-red-50 text-red-600 p-5 rounded-xl flex items-center gap-3">

                    <AlertCircle />

                    {error || "Course not found"}

                </div>

                <Link
                    to="/courses"
                    className="inline-block mt-5 text-blue-600"
                >
                    Back to Courses
                </Link>

            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-100">

            <main className="max-w-6xl mx-auto px-5 py-10">

                <Link
                    to="/courses"
                    className="inline-flex items-center gap-2 text-blue-600 mb-8"
                >

                    <ArrowLeft size={20} />

                    Back to Courses

                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Course Information */}

                    <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-8">

                        <div className="bg-blue-50 rounded-xl flex items-center justify-center h-48 mb-8">

                            <BookOpen
                                size={80}
                                className="text-blue-600"
                            />

                        </div>

                        <span className="bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm">

                            {course.category}

                        </span>

                        <h1 className="text-3xl md:text-4xl font-bold mt-5">

                            {course.title}

                        </h1>

                        <h2 className="text-xl font-bold mt-8 mb-3">

                            About This Course

                        </h2>

                        <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">

                            {course.description}

                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-8">

                            {/* Course Duration */}

                            <div className="bg-slate-50 rounded-xl p-5">

                                <Clock className="text-blue-600 mb-3" />

                                <p className="text-slate-500 text-sm">
                                    Duration
                                </p>

                                <p className="font-semibold mt-1">
                                    {course.duration}
                                </p>

                            </div>

                            {/* Course Trainer */}

                            <div className="bg-slate-50 rounded-xl p-5">

                                <User className="text-blue-600 mb-3" />

                                <p className="text-slate-500 text-sm">
                                    Trainer
                                </p>

                                <p className="font-semibold mt-1">
                                    {course.trainer}
                                </p>

                            </div>

                        </div>

                    </div>

                    {/* Enrollment Card */}

                    <div className="bg-white border border-slate-200 rounded-2xl p-6 h-fit">

                        <p className="text-slate-500">
                            Course Fee
                        </p>

                        <h2 className="text-4xl font-bold text-blue-600 mt-3">

                            ₹{Number(course.fee).toLocaleString("en-IN")}

                        </h2>

                        <p className="text-sm text-slate-500 mt-3 mb-6">

                            No online payment is collected on this platform.

                        </p>

                        {user?.role === "ADMIN" ? (

                            <Link
                                to={`/admin/courses/edit/${course.id}`}
                                className="block text-center bg-blue-600 text-white rounded-lg py-3"
                            >

                                Edit Course

                            </Link>

                        ) : enrolled ? (

                            <>

                                <div className="flex items-center justify-center gap-2 bg-green-50 text-green-700 rounded-lg py-3">

                                    <CheckCircle size={20} />

                                    Already Enrolled

                                </div>

                                <Link
                                    to="/student/enrollments"
                                    className="block text-center text-blue-600 font-medium mt-5"
                                >

                                    View My Enrollments

                                </Link>

                            </>

                        ) : (

                            <button
                                onClick={handleEnroll}
                                disabled={enrolling}
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg disabled:opacity-60"
                            >

                                {enrolling
                                    ? "Enrolling..."
                                    : isAuthenticated
                                        ? "Enroll Now"
                                        : "Login to Enroll"}

                            </button>

                        )}

                    </div>

                </div>

            </main>

        </div>
    );
}
