
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ allowedRoles }) => {

    const { token, user, loading } = useAuth();

    // Wait until authentication is verified
    if (loading) {
        return (
            <div style={{
                textAlign: "center",
                padding: "50px"
            }}>
                <h2>Loading...</h2>
            </div>
        );
    }

    // Check authentication
    if (!token || !user) {
        return <Navigate to="/login" replace />;
    }

    // Check role permissions
    if (
        allowedRoles &&
        !allowedRoles.includes(user.role)
    ) {
        return <Navigate to="/dashboard" replace />;
    }

    // Allow access
    return <Outlet />;
};

export default ProtectedRoute;
