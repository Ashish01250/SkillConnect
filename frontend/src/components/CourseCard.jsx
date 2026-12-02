import { Link } from "react-router-dom";
import {
    BookOpen,
    Clock,
    User,
    ArrowRight
} from "lucide-react";

export default function CourseCard({ course }) {

    return (
        <article className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col">

            <div className="bg-linear-to-br from-blue-50 to-indigo-100 h-44 flex items-center justify-center">

                <BookOpen size={65} className="text-blue-600" />

            </div>

            <div className="p-6 flex flex-col flex-1">

                <span className="self-start bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                    {course.category}
                </span>

                <h2 className="text-xl font-bold text-slate-900 mt-4">
                    {course.title}
                </h2>

                <p className="text-slate-500 mt-3 mb-5 line-clamp-3">
                    {course.description}
                </p>

                <div className="space-y-3 text-sm text-slate-600 mb-6">

                    <div className="flex items-center gap-2">
                        <Clock size={18} />
                        {course.duration}
                    </div>

                    <div className="flex items-center gap-2">
                        <User size={18} />
                        {course.trainer}
                    </div>

                </div>

                <div className="mt-auto border-t border-slate-200 pt-5 flex flex-wrap items-center justify-between gap-3">

                    <span className="text-2xl font-bold text-blue-600">
                        ₹{Number(course.fee).toLocaleString("en-IN")}
                    </span>

                    <Link
                        to={`/courses/${course.id}`}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg flex items-center gap-2"
                    >
                        View Course
                        <ArrowRight size={16} />
                    </Link>

                </div>

            </div>

        </article>
    );
}