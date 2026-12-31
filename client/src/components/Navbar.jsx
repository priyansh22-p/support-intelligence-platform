
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

const Navbar = () => {
    const { logout, token, user  } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="navbar">
            <h2>Support Intelligence</h2>
            
            {user && (
    <span>
        {user.name} | Role: {user.role}
    </span>
)}

            {token && (
                <div className="navbar-links">
                    <Link to="/dashboard">Dashboard</Link>

                    <Link to="/create-ticket">
                        Create Ticket
                    </Link>

                    <button onClick={handleLogout}>
                        Logout
                    </button>
                </div>
            )}
        </nav>
    );
};

export default Navbar;