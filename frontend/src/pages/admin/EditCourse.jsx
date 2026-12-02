import { useEffect, useState } from "react";

import {
    Link,
    useNavigate,
    useParams
} from "react-router-dom";

import {
    ArrowLeft,
    LoaderCircle,
    AlertCircle
} from "lucide-react";

import toast from "react-hot-toast";

import CourseForm from "../../components/CourseForm";

import {
    getCourseById,
    updateCourse
} from "../../api/courseApi";

export default function EditCourse() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {

        let active = true;

        const fetchCourse = async () => {

            setLoading(true);
            setError("");
            setCourse(null);

            try {

                const data = await getCourseById(id);

                if (active) {
                    setCourse(data);
                }

            } catch (error) {

                if (active) {
                    setError(
                        error.response?.data?.message ||
                        "Course not found or unavailable"
                    );
                }

            } finally {

                if (active) {
                    setLoading(false);
                }
            }
        };

        fetchCourse();

        return () => {
            active = false;
        };

    }, [id]);

    const handleUpdate = async courseData => {

        setSubmitting(true);

        try {

            await updateCourse(id, courseData);

            toast.success("Course updated successfully!");

            navigate("/admin/courses");

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to update course"
            );

        } finally {

            setSubmitting(false);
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
            <div className="space-y-4">

                <div className="bg-red-50 text-red-600 p-5 rounded-lg flex items-center gap-3">

                    <AlertCircle size={24} />

                    {error || "Course not found"}

                </div>

                <Link
                    to="/admin/courses"
                    className="text-blue-600"
                >

                    Back to Courses

                </Link>

            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6">

            <Link
                to="/admin/courses"
                className="inline-flex items-center gap-2 text-slate-600 hover:text-blue-600"
            >

                <ArrowLeft size={20} />

                Back to Courses

            </Link>

            <div>

                <h1 className="text-3xl font-bold text-slate-900">
                    Edit Course
                </h1>

                <p className="text-slate-500 mt-2">
                    Update the details of {course.title}.
                </p>

            </div>

            <CourseForm
                key={course.id}
                initialData={course}
                onSubmit={handleUpdate}
                submitting={submitting}
                buttonText="Update Course"
            />

        </div>
    );
}