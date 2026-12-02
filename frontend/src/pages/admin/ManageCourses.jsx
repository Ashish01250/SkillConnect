import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    Plus,
    Search,
    Pencil,
    Trash2,
    BookOpen,
    LoaderCircle,
    AlertCircle,
    X
} from "lucide-react";

import toast from "react-hot-toast";

import {
    getAllCourses,
    searchCourses,
    deleteCourse
} from "../../api/courseApi";

export default function ManageCourses() {

    const [courses, setCourses] = useState([]);
    const [keyword, setKeyword] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [selectedCourse, setSelectedCourse] = useState(null);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {

        let active = true;

        const timer = setTimeout(async () => {

            try {

                setLoading(true);
                setError("");

                const data = keyword.trim()
                    ? await searchCourses(keyword.trim())
                    : await getAllCourses();

                if (active) {
                    setCourses(data);
                }

            } catch (error) {

                if (active) {
                    setError(
                        error.response?.data?.message ||
                        error.message ||
                        "Failed to load courses"
                    );
                }

            } finally {

                if (active) {
                    setLoading(false);
                }
            }

        }, 300);

        return () => {
            active = false;
            clearTimeout(timer);
        };

    }, [keyword]);

    const handleDelete = async () => {

        if (!selectedCourse) return;

        setDeleting(true);

        try {

            await deleteCourse(selectedCourse.id);

            setCourses(previous =>
                previous.filter(
                    course => course.id !== selectedCourse.id
                )
            );

            toast.success("Course deleted successfully");

            setSelectedCourse(null);

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to delete course"
            );

        } finally {

            setDeleting(false);
        }
    };

    return (
        <div className="space-y-6">

            {/* Page Header */}

            <div className="flex flex-wrap items-center justify-between gap-4">

                <div>

                    <h1 className="text-3xl font-bold text-slate-900">
                        Manage Courses
                    </h1>

                    <p className="text-slate-500 mt-2">
                        Create, update and manage your courses.
                    </p>

                </div>

                <Link
                    to="/admin/courses/add"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg flex items-center gap-2"
                >

                    <Plus size={20} />

                    Add Course

                </Link>

            </div>

            {/* Search */}

            <div className="bg-white rounded-xl border border-slate-200 p-5">

                <div className="relative max-w-lg">

                    <Search
                        size={20}
                        className="absolute left-3 top-3.5 text-slate-400"
                    />

                    <input
                        type="text"
                        value={keyword}
                        onChange={e => setKeyword(e.target.value)}
                        placeholder="Search by course name or category..."
                        className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                </div>

            </div>

            {/* Loading */}

            {loading && (

                <div className="flex justify-center py-20">

                    <LoaderCircle
                        size={40}
                        className="animate-spin text-blue-600"
                    />

                </div>

            )}

            {/* Error */}

            {!loading && error && (

                <div className="bg-red-50 text-red-600 rounded-lg p-4 flex items-center gap-3">

                    <AlertCircle size={22} />

                    {error}

                </div>

            )}

            {/* Course Table */}

            {!loading && !error && (

                <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">

                    <div className="p-5 border-b border-slate-200">

                        <h2 className="font-semibold text-lg">
                            Courses ({courses.length})
                        </h2>

                    </div>

                    <div className="overflow-x-auto">

                        <table className="w-full text-left whitespace-nowrap">

                            <thead className="bg-slate-50 text-slate-600 text-sm">

                                <tr>
                                    <th className="p-4">ID</th>
                                    <th className="p-4">Course Name</th>
                                    <th className="p-4">Category</th>
                                    <th className="p-4">Trainer</th>
                                    <th className="p-4">Duration</th>
                                    <th className="p-4">Fee</th>
                                    <th className="p-4">Actions</th>
                                </tr>

                            </thead>

                            <tbody>

                                {courses.map(course => (

                                    <tr
                                        key={course.id}
                                        className="border-t border-slate-100 hover:bg-slate-50"
                                    >

                                        <td className="p-4 text-slate-500">
                                            #{course.id}
                                        </td>

                                        <td className="p-4">

                                            <div className="flex items-center gap-3">

                                                <div className="bg-blue-50 p-3 rounded-lg">

                                                    <BookOpen
                                                        size={20}
                                                        className="text-blue-600"
                                                    />

                                                </div>

                                                <span className="font-semibold">
                                                    {course.title}
                                                </span>

                                            </div>

                                        </td>

                                        <td className="p-4">

                                            <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm">

                                                {course.category}

                                            </span>

                                        </td>

                                        <td className="p-4">
                                            {course.trainer}
                                        </td>

                                        <td className="p-4">
                                            {course.duration}
                                        </td>

                                        <td className="p-4 font-semibold">

                                            ₹{Number(course.fee).toLocaleString("en-IN")}

                                        </td>

                                        <td className="p-4">

                                            <div className="flex items-center gap-3">

                                                <Link
                                                    to={`/admin/courses/edit/${course.id}`}
                                                    title="Edit course"
                                                    className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100"
                                                >

                                                    <Pencil size={19} />

                                                </Link>

                                                <button
                                                    onClick={() => setSelectedCourse(course)}
                                                    title="Delete course"
                                                    className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"
                                                >

                                                    <Trash2 size={19} />

                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                ))}

                                {courses.length === 0 && (

                                    <tr>

                                        <td colSpan={7} className="text-center py-16 text-slate-500">

                                            <BookOpen
                                                size={40}
                                                className="mx-auto mb-3"
                                            />

                                            No courses found.

                                        </td>

                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            )}

            {/* Delete Confirmation Modal */}

            {selectedCourse && (

                <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="delete-title"
                        className="bg-white rounded-2xl p-6 max-w-md w-full shadow-xl"
                    >

                        <div className="flex justify-between items-center">

                            <div className="bg-red-100 text-red-600 p-3 rounded-full">

                                <Trash2 size={25} />

                            </div>

                            <button
                                disabled={deleting}
                                onClick={() => setSelectedCourse(null)}
                                aria-label="Close dialog"
                            >

                                <X size={22} />

                            </button>

                        </div>

                        <h2 id="delete-title" className="text-xl font-bold mt-5">
                            Delete Course?
                        </h2>

                        <p className="text-slate-500 mt-3">

                            Are you sure you want to delete{" "}

                            <strong>{selectedCourse.title}</strong>?

                            This action cannot be undone.

                        </p>

                        <div className="flex justify-end gap-3 mt-6">

                            <button
                                disabled={deleting}
                                onClick={() => setSelectedCourse(null)}
                                className="border border-slate-300 px-5 py-2 rounded-lg"
                            >
                                Cancel
                            </button>

                            <button
                                disabled={deleting}
                                onClick={handleDelete}
                                className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg disabled:opacity-60"
                            >

                                {deleting ? "Deleting..." : "Delete Course"}

                            </button>

                        </div>

                    </div>

                </div>

            )}

        </div>
    );
}