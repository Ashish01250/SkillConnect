import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";

export default function Footer() {

    return (
        <footer className="bg-slate-900 text-slate-300">

            <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">

                <div>
                    <Link
                        to="/"
                        className="flex items-center gap-2 text-white text-2xl font-bold"
                    >
                        <GraduationCap size={34} />
                        SkillConnect
                    </Link>

                    <p className="mt-5 text-slate-400 leading-relaxed">
                        Discover new skills, explore professional courses
                        and take the next step in your learning journey.
                    </p>
                </div>

                <div>
                    <h3 className="text-white font-semibold text-lg mb-5">
                        Quick Links
                    </h3>

                    <div className="flex flex-col gap-3">
                        <Link to="/" className="hover:text-white">
                            Home
                        </Link>

                        <Link to="/courses" className="hover:text-white">
                            Explore Courses
                        </Link>

                        <Link to="/login" className="hover:text-white">
                            Login
                        </Link>

                        <Link to="/register" className="hover:text-white">
                            Register
                        </Link>
                    </div>
                </div>

                <div>
                    <h3 className="text-white font-semibold text-lg mb-5">
                        About SkillConnect
                    </h3>

                    <p className="text-slate-400 leading-relaxed">
                        A modern course discovery and enrollment platform
                        powered by Spring Boot microservices and React.
                    </p>
                </div>

            </div>

            <div className="border-t border-slate-700 text-center px-5 py-6 text-sm text-slate-400">
                © {new Date().getFullYear()} SkillConnect.
                All rights reserved.
            </div>

        </footer>
    );
}