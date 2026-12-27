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

                console.log("JWT Token:", token);
                console.log("API Status:", response.status);
                console.log("API Response:", data);

                console.log("Ticket Count:", data.count);
                console.log("Tickets Array:", data.tickets);
                console.log("Number of Tickets:", data.tickets?.length);

                if (!response.ok) {
                    throw new Error(data.message || "Failed to fetch tickets");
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

    const totalTickets = tickets.length;
    const openTickets = tickets.filter(
        (ticket) => ticket.status === "Open"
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

                <div className="stat-card">
                    <h3>Total Tickets</h3>
                    <p>{totalTickets}</p>
                </div>

                <div className="stat-card">
                    <h3>Open Tickets</h3>
                    <p>{openTickets}</p>
                </div>

                <div className="stat-card">
                    <h3>Resolved Tickets</h3>
                    <p>{resolvedTickets}</p>
                </div>

            </div>

            {/* Recent Tickets */}
            {loading ? (
                <p>Loading tickets...</p>
            ) : error ? (
                <p>{error}</p>
            ) : (
                <TicketList tickets={tickets} />
            )}

        </div>
    );
};

export default Dashboard;