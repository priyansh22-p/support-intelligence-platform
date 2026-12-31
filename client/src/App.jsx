
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
    Outlet
} from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import CreateTicket from "./pages/CreateTicket";
import Login from "./pages/Login";
import Register from "./pages/Register";
import TicketDetails from "./pages/TicketDetails";
import EditTicket from "./pages/EditTicket";

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>

                    <Route
                        path="/"
                        element={<Navigate to="/dashboard" replace />}
                    />

                    {/* Public Routes */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    {/* Protected Routes */}
                    <Route element={<ProtectedRoute />}>

                        {/* Shared Navbar Layout */}
                        <Route
                            element={
                                <>
                                    <Navbar />
                                    <Outlet />
                                </>
                            }
                        >

                            {/* Common User Routes */}
                            <Route
                                path="/dashboard"
                                element={<Dashboard />}
                            />

                            <Route
                                path="/create-ticket"
                                element={<CreateTicket />}
                            />

                            <Route
                                path="/tickets/:id"
                                element={<TicketDetails />}
                            />

                            <Route
                                path="/tickets/:id/edit"
                                element={<EditTicket />}
                            />

                            {/* Admin Only Routes */}
                            <Route
                                element={
                                    <ProtectedRoute
                                        allowedRoles={["admin"]}
                                    />
                                }
                            >
                                <Route
                                    path="/admin/dashboard"
                                    element={
                                        <div style={{ padding: "30px" }}>
                                            <h1>Admin Dashboard</h1>
                                            <p>
                                                Welcome, Administrator!
                                            </p>
                                            <p>
                                                Admin access verified successfully.
                                            </p>
                                        </div>
                                    }
                                />
                            </Route>

                        </Route>

                    </Route>

                    {/* Unknown Routes */}
                    <Route
                        path="*"
                        element={<Navigate to="/dashboard" replace />}
                    />

                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
