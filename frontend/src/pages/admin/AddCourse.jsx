import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import toast from "react-hot-toast";

import CourseForm from "../../components/CourseForm";
import { createCourse } from "../../api/courseApi";

export default function AddCourse() {

    const navigate = useNavigate();

    const [submitting, setSubmitting] = useState(false);

    const handleCreate = async courseData => {

        setSubmitting(true);

        try {

            await createCourse(courseData);

            toast.success("Course created successfully!");

            navigate("/admin/courses");

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to create course"
            );

        } finally {

            setSubmitting(false);
        }
    };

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
                    Add New Course
                </h1>

                <p className="text-slate-500 mt-2">
                    Enter the details of your new course.
                </p>

            </div>

            <CourseForm
                onSubmit={handleCreate}
                submitting={submitting}
                buttonText="Create Course"
            />

        </div>
    );
}