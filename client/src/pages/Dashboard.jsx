
import { useNavigate } from "react-router-dom";
import TicketList from "../components/TicketList";
import "./Dashboard.css";

const Dashboard = () => {
    const navigate = useNavigate();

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
                    <p>0</p>
                </div>

                <div className="stat-card">
                    <h3>Open Tickets</h3>
                    <p>0</p>
                </div>

                <div className="stat-card">
                    <h3>Resolved Tickets</h3>
                    <p>0</p>
                </div>

            </div>

            {/* Recent Tickets */}
            <TicketList />

        </div>
    );
};

export default Dashboard;