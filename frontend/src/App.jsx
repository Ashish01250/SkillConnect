import {
    BrowserRouter,
    Routes,
    Route,
    Link
} from "react-router-dom";

import { Toaster } from "react-hot-toast";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";

import ProtectedRoute from "./components/ProtectedRoute";

import PublicLayout from "./layouts/PublicLayout";
import DashboardLayout from "./layouts/DashboardLayout";

import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageCourses from "./pages/admin/ManageCourses";
import AddCourse from "./pages/admin/AddCourse";
import EditCourse from "./pages/admin/EditCourse";

import StudentDashboard from "./pages/student/StudentDashboard";
import MyEnrollments from "./pages/student/MyEnrollments";

export default function App() {

    return (
        <BrowserRouter>

            <Toaster position="top-right" />

            <Routes>

                {/* Public Layout */}

                <Route element={<PublicLayout />}>

                    <Route path="/" element={<Home />} />

                    <Route path="/courses" element={<Courses />} />

                    <Route
                        path="/courses/:id"
                        element={<CourseDetails />}
                    />

                </Route>

                {/* Authentication */}

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                {/* Student Routes */}

                <Route
                    element={
                        <ProtectedRoute allowedRoles={["STUDENT"]} />
                    }
                >

                    <Route
                        path="/student"
                        element={<DashboardLayout />}
                    >

                        <Route index element={<StudentDashboard />} />

                        <Route
                            path="enrollments"
                            element={<MyEnrollments />}
                        />

                    </Route>

                </Route>

                {/* Admin Routes */}

                <Route
                    element={
                        <ProtectedRoute allowedRoles={["ADMIN"]} />
                    }
                >

                    <Route
                        path="/admin"
                        element={<DashboardLayout />}
                    >

                        <Route index element={<AdminDashboard />} />

                        <Route
                            path="courses"
                            element={<ManageCourses />}
                        />

                        <Route
                            path="courses/add"
                            element={<AddCourse />}
                        />

                        <Route
                            path="courses/edit/:id"
                            element={<EditCourse />}
                        />

                    </Route>

                </Route>

                {/* Not Found */}

                <Route
                    path="*"
                    element={
                        <div className="min-h-screen flex flex-col items-center justify-center">

                            <h1 className="text-7xl font-bold text-blue-600">
                                404
                            </h1>

                            <p className="text-xl text-slate-500 mt-4">
                                Page Not Found
                            </p>

                            <Link
                                to="/"
                                className="bg-blue-600 text-white px-6 py-3 rounded-lg mt-6"
                            >
                                Back to Home
                            </Link>

                        </div>
                    }
                />

            </Routes>

        </BrowserRouter>
    );
}