import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Loader from "./Loader";

/**
 * ProtectedRoute
 * Wraps routes that require authentication and/or a specific role.
 *
 * Usage in App.jsx:
 *   <Route element={<ProtectedRoute allowedRoles={["student"]} />}>
 *     <Route path="/student/dashboard" element={<StudentDashboard />} />
 *   </Route>
 */
const ProtectedRoute = ({ allowedRoles = [] }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Still resolving auth state — show spinner
  if (loading) return <Loader />;

  // Not logged in → redirect to login, preserve intended destination
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Logged in but wrong role → redirect to their own dashboard
  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    const dashboardMap = {
      student:  "/student/dashboard",
      employer: "/employer/dashboard",
      admin:    "/admin/dashboard",
    };
    return <Navigate to={dashboardMap[user.role] ?? "/"} replace />;
  }

  // All checks passed — render child routes
  return <Outlet />;
};

export default ProtectedRoute;