
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import TicketList from "../components/TicketList";
import "./Dashboard.css";

const Dashboard = () => {
    const navigate = useNavigate();
    const { token } = useAuth();

    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchTickets = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    "http://localhost:5000/api/tickets",
                    {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Failed to fetch tickets"
                    );
                }

                setTickets(data.tickets || []);

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        if (token) {
            fetchTickets();
        }
    }, [token]);

    // Dashboard Statistics
    const totalTickets = tickets.length;

    const openTickets = tickets.filter(
        (ticket) => ticket.status === "Open"
    ).length;

    const inProgressTickets = tickets.filter(
        (ticket) => ticket.status === "In Progress"
    ).length;

    const resolvedTickets = tickets.filter(
        (ticket) => ticket.status === "Resolved"
    ).length;

    return (
        <div className="dashboard">

            {/* Dashboard Header */}
            <div className="dashboard-header">
                <div>
                    <h1>Support Intelligence Platform</h1>
                    <p>Welcome to your dashboard!</p>
                </div>

                <button onClick={() => navigate("/create-ticket")}>
                    + Create New Ticket
                </button>
            </div>

            {/* Ticket Statistics */}
            <div className="stats-container">

                <div className="stat-card total-card">
                    <h3>Total Tickets</h3>
                    <p>{totalTickets}</p>
                </div>

                <div className="stat-card open-card">
                    <h3>Open Tickets</h3>
                    <p>{openTickets}</p>
                </div>

                <div className="stat-card progress-card">
                    <h3>In Progress</h3>
                    <p>{inProgressTickets}</p>
                </div>

                <div className="stat-card resolved-card">
                    <h3>Resolved Tickets</h3>
                    <p>{resolvedTickets}</p>
                </div>

            </div>

            {/* Recent Tickets */}
            {loading ? (
                <p>Loading tickets...</p>
            ) : error ? (
                <p className="error-message">{error}</p>
            ) : (
                <TicketList tickets={tickets} />
            )}

        </div>
    );
};

export default Dashboard;
