
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";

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

                        </Route>

                    </Route>

                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
