import { useState } from "react";
import {
    NavLink,
    Outlet,
    useNavigate
} from "react-router-dom";

import {
    GraduationCap,
    LayoutDashboard,
    BookOpen,
    Library,
    PlusCircle,
    LogOut,
    Menu,
    X,
    Globe,
    UserCircle
} from "lucide-react";

import { useAuth } from "../hooks/useAuth.js";

export default function DashboardLayout() {

    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [sidebarOpen, setSidebarOpen] = useState(false);

    const isAdmin = user?.role === "ADMIN";

    const adminLinks = [
        {
            name: "Dashboard",
            path: "/admin",
            icon: LayoutDashboard
        },
        {
            name: "Manage Courses",
            path: "/admin/courses",
            icon: BookOpen
        },
        {
            name: "Add Course",
            path: "/admin/courses/add",
            icon: PlusCircle
        }
    ];

    const studentLinks = [
        {
            name: "Dashboard",
            path: "/student",
            icon: LayoutDashboard
        },
        {
            name: "Explore Courses",
            path: "/courses",
            icon: BookOpen
        },
        {
            name: "My Enrollments",
            path: "/student/enrollments",
            icon: Library
        }
    ];

    const links = isAdmin ? adminLinks : studentLinks;

    const handleLogout = () => {
        logout();
        navigate("/login", { replace: true });
    };

    return (
        <div className="min-h-screen bg-slate-100">

            {/* Mobile Overlay */}

            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-40 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}

            <aside
                className={`fixed top-0 left-0 h-screen w-64 bg-slate-900 text-white z-50 flex flex-col transition-transform duration-300
                ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
                lg:translate-x-0`}
            >

                <div className="flex items-center justify-between px-5 py-6 border-b border-slate-700">

                    <div className="flex items-center gap-3">

                        <GraduationCap
                            size={32}
                            className="text-blue-400"
                        />

                        <span className="text-xl font-bold">
                            SkillConnect
                        </span>

                    </div>

                    <button
                        onClick={() => setSidebarOpen(false)}
                        className="lg:hidden"
                        aria-label="Close sidebar"
                    >
                        <X size={24} />
                    </button>

                </div>

                <div className="px-5 py-6">

                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">

                        {isAdmin ? "Admin Portal" : "Student Portal"}

                    </p>

                </div>

                <nav className="flex-1 px-3 space-y-2 overflow-y-auto">

                    {links.map(link => {

                        const Icon = link.icon;

                        return (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                end
                                onClick={() => setSidebarOpen(false)}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-4 py-3 rounded-lg transition
                                    ${isActive
                                        ? "bg-blue-600 text-white"
                                        : "text-slate-300 hover:bg-slate-800"
                                    }`
                                }
                            >

                                <Icon size={20} />

                                <span>{link.name}</span>

                            </NavLink>
                        );
                    })}

                    <NavLink
                        to="/"
                        className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800"
                    >

                        <Globe size={20} />

                        View Website

                    </NavLink>

                </nav>

                <div className="p-4 border-t border-slate-700">

                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-slate-800"
                    >

                        <LogOut size={20} />

                        Logout

                    </button>

                </div>

            </aside>

            {/* Main Area */}

            <div className="lg:ml-64">

                {/* Top Navbar */}

                <header className="bg-white border-b border-slate-200 sticky top-0 z-30">

                    <div className="flex items-center justify-between px-5 py-4">

                        <div className="flex items-center gap-3">

                            <button
                                onClick={() => setSidebarOpen(true)}
                                className="lg:hidden"
                                aria-label="Open sidebar"
                            >

                                <Menu size={25} />

                            </button>

                            <h2 className="text-lg font-semibold">

                                {isAdmin ? "Admin Portal" : "Student Portal"}

                            </h2>

                        </div>

                        <div className="flex items-center gap-3">

                            <div className="hidden sm:block text-right">

                                <p className="font-semibold text-sm">
                                    {user?.name}
                                </p>

                                <p className="text-xs text-slate-500">
                                    {user?.role}
                                </p>

                            </div>

                            <UserCircle
                                size={36}
                                className="text-blue-600"
                            />

                        </div>

                    </div>

                </header>

                {/* Dynamic Page Content */}

                <main className="p-4 md:p-8">

                    <Outlet />

                </main>

            </div>

        </div>
    );
}
