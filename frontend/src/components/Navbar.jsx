import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
    GraduationCap,
    Menu,
    X,
    LayoutDashboard,
    LogOut
} from "lucide-react";

import { useAuth } from "../hooks/useAuth.js";

export default function Navbar() {

    const { user, isAuthenticated, logout } = useAuth();
    const [menuOpen, setMenuOpen] = useState(false);
    const navigate = useNavigate();

    const dashboardPath =
        user?.role === "ADMIN" ? "/admin" : "/student";

    const handleLogout = () => {
        logout();
        setMenuOpen(false);
        navigate("/");
    };

    const navClass = ({ isActive }) =>
        `font-medium transition-colors ${
            isActive
                ? "text-blue-600"
                : "text-slate-600 hover:text-blue-600"
        }`;

    return (
        <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">

            <nav className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">

                <Link
                    to="/"
                    className="flex items-center gap-2 text-blue-600"
                >
                    <GraduationCap size={36} />
                    <span className="text-2xl font-bold">
                        SkillConnect
                    </span>
                </Link>

                <div className="hidden md:flex items-center gap-8">

                    <NavLink to="/" end className={navClass}>
                        Home
                    </NavLink>

                    <NavLink to="/courses" className={navClass}>
                        Courses
                    </NavLink>

                    {isAuthenticated ? (
                        <>
                            <Link
                                to={dashboardPath}
                                className="flex items-center gap-2 text-blue-600 font-medium"
                            >
                                <LayoutDashboard size={18} />
                                Dashboard
                            </Link>

                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 text-red-600 font-medium"
                            >
                                <LogOut size={18} />
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="font-medium">
                                Login
                            </Link>

                            <Link
                                to="/register"
                                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg"
                            >
                                Get Started
                            </Link>
                        </>
                    )}

                </div>

                <button
                    className="md:hidden"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? <X /> : <Menu />}
                </button>

            </nav>

            {menuOpen && (
                <div className="md:hidden border-t border-slate-200 px-5 py-5 flex flex-col gap-5">

                    <Link to="/" onClick={() => setMenuOpen(false)}>
                        Home
                    </Link>

                    <Link to="/courses" onClick={() => setMenuOpen(false)}>
                        Courses
                    </Link>

                    {isAuthenticated ? (
                        <>
                            <Link
                                to={dashboardPath}
                                onClick={() => setMenuOpen(false)}
                            >
                                Dashboard
                            </Link>

                            <button
                                onClick={handleLogout}
                                className="text-red-600 text-left"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" onClick={() => setMenuOpen(false)}>
                                Login
                            </Link>

                            <Link to="/register" onClick={() => setMenuOpen(false)}>
                                Register
                            </Link>
                        </>
                    )}

                </div>
            )}

        </header>
    );
}
