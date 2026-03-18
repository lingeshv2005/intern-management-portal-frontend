import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Suspense, lazy } from "react";

import "./index.css";
import "./App.css";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/common/ProtectedRoute";
import Loader from "./components/common/Loader";

/* ── Lazy-loaded pages ───────────────────────────────────── */

// Public
const LandingPage     = lazy(() => import("./pages/landing/LandingPage"));
const Login           = lazy(() => import("./pages/auth/Login"));
const Register        = lazy(() => import("./pages/auth/Register"));
const ForgotPassword  = lazy(() => import("./pages/auth/ForgotPassword"));

// Student
const StudentDashboard  = lazy(() => import("./components/student/StudentDashboard"));
const StudentProfile    = lazy(() => import("./components/student/Profile"));
const BrowseInternships = lazy(() => import("./components/student/BrowseInternships"));
const ApplyInternship   = lazy(() => import("./components/student/ApplyInternship"));
const MyApplications    = lazy(() => import("./components/student/MyApplications"));
const Milestones        = lazy(() => import("./components/student/Milestones"));

// Employer
const EmployerDashboard    = lazy(() => import("./components/employer/EmployerDashboard"));
const EmployerProfile      = lazy(() => import("./components/employer/Profile"));
const PostInternship       = lazy(() => import("./components/employer/PostInternship"));
const ManageInternships    = lazy(() => import("./components/employer/ManageInternships"));
const ApplicationsReceived = lazy(() => import("./components/employer/ApplicationsReceived"));
const TrackProgress        = lazy(() => import("./components/employer/TrackProgress"));

// Admin
const AdminDashboard    = lazy(() => import("./components/admin/AdminDashboard"));
const ManageUsers       = lazy(() => import("./components/admin/ManageUsers"));
const AdminInternships  = lazy(() => import("./components/admin/ManageInternships"));
const Approvals         = lazy(() => import("./components/admin/Approvals"));
const Reports           = lazy(() => import("./components/admin/Reports"));

/* ── App ─────────────────────────────────────────────────── */

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Suspense fallback={<Loader />}>
          <Routes>

            {/* ── Public ──────────────────────────────────── */}
            <Route path="/"                 element={<LandingPage />} />
            <Route path="/login"            element={<Login />} />
            <Route path="/register"         element={<Register />} />
            <Route path="/forgot-password"  element={<ForgotPassword />} />

            {/* ── Student (role: student) ──────────────────── */}
            <Route element={<ProtectedRoute allowedRoles={["student"]} />}>
              <Route path="/student/dashboard"    element={<StudentDashboard />} />
              <Route path="/student/profile"      element={<StudentProfile />} />
              <Route path="/student/browse"       element={<BrowseInternships />} />
              <Route path="/student/apply/:id"    element={<ApplyInternship />} />
              <Route path="/student/applications" element={<MyApplications />} />
              <Route path="/student/milestones"   element={<Milestones />} />
            </Route>

            {/* ── Employer (role: employer) ────────────────── */}
            <Route element={<ProtectedRoute allowedRoles={["employer"]} />}>
              <Route path="/employer/dashboard"     element={<EmployerDashboard />} />
              <Route path="/employer/profile"       element={<EmployerProfile />} />
              <Route path="/employer/post"          element={<PostInternship />} />
              <Route path="/employer/internships"   element={<ManageInternships />} />
              <Route path="/employer/applications"  element={<ApplicationsReceived />} />
              <Route path="/employer/progress"      element={<TrackProgress />} />
            </Route>

            {/* ── Admin (role: admin) ──────────────────────── */}
            <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
              <Route path="/admin/dashboard"    element={<AdminDashboard />} />
              <Route path="/admin/users"        element={<ManageUsers />} />
              <Route path="/admin/internships"  element={<AdminInternships />} />
              <Route path="/admin/approvals"    element={<Approvals />} />
              <Route path="/admin/reports"      element={<Reports />} />
            </Route>

            {/* ── Catch-all ────────────────────────────────── */}
            <Route path="*" element={<Navigate to="/" replace />} />

          </Routes>
        </Suspense>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;