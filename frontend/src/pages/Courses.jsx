import { useEffect, useState } from "react";

import {
    Search,
    BookOpen,
    LoaderCircle,
    AlertCircle
} from "lucide-react";

import {
    getAllCourses,
    searchCourses
} from "../api/courseApi";

import CourseCard from "../components/CourseCard";

export default function Courses() {

    const [courses, setCourses] = useState([]);
    const [keyword, setKeyword] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        let active = true;

        const timer = setTimeout(async () => {

            setLoading(true);
            setError("");

            try {

                const data = keyword.trim()
                    ? await searchCourses(keyword.trim())
                    : await getAllCourses();

                if (active) {
                    setCourses(data);
                }

            } catch (error) {

                if (active) {
                    setError(
                        error.message || "Failed to load courses"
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

    return (
        <div className="bg-slate-50 min-h-screen">

            <section className="bg-linear-to-r from-slate-900 to-blue-950 text-white py-16">

                <div className="max-w-7xl mx-auto px-6">

                    <h1 className="text-4xl md:text-5xl font-bold">
                        Explore Courses
                    </h1>

                    <p className="text-slate-300 mt-4">
                        Discover new skills and find the right course for you.
                    </p>

                    <div className="relative max-w-xl mt-8">

                        <Search
                            className="absolute left-4 top-4 text-slate-400"
                            size={22}
                        />

                        <input
                            type="text"
                            value={keyword}
                            onChange={e => setKeyword(e.target.value)}
                            placeholder="Search by course name or category..."
                            className="w-full bg-white text-slate-900 rounded-xl pl-12 pr-5 py-4 outline-none focus:ring-2 focus:ring-blue-400"
                        />

                    </div>

                </div>

            </section>

            <section className="max-w-7xl mx-auto px-6 py-12">

                {loading && (
                    <LoaderCircle
                        size={40}
                        className="animate-spin text-blue-600 mx-auto my-16"
                    />
                )}

                {!loading && error && (
                    <div className="bg-red-50 text-red-600 rounded-xl p-5 flex items-center gap-3">
                        <AlertCircle />
                        {error}
                    </div>
                )}

                {!loading && !error && (
                    <>

                        <p className="text-slate-500 mb-6">
                            Showing {courses.length} courses
                        </p>

                        {courses.length === 0 ? (

                            <div className="text-center py-20">

                                <BookOpen
                                    size={50}
                                    className="mx-auto text-slate-400"
                                />

                                <h2 className="text-xl font-bold mt-5">
                                    No Courses Found
                                </h2>

                                <p className="text-slate-500 mt-3">
                                    Try searching with another keyword.
                                </p>

                            </div>

                        ) : (

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                                {courses.map(course => (
                                    <CourseCard
                                        key={course.id}
                                        course={course}
                                    />
                                ))}

                            </div>

                        )}

                    </>
                )}

            </section>

        </div>
    );
}