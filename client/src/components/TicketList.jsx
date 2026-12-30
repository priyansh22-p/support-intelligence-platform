
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./TicketList.css";

const TicketList = ({ tickets }) => {

    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [priorityFilter, setPriorityFilter] = useState("All");

    const [ticketList, setTicketList] = useState(tickets);
    const [updatingId, setUpdatingId] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        setTicketList(tickets);
    }, [tickets]);

    // Update ticket status
    const handleStatusChange = async (ticketId, newStatus) => {
        try {
            setUpdatingId(ticketId);
            setError("");

            const response = await API.patch(
                `/tickets/${ticketId}/status`,
                { status: newStatus }
            );

            setTicketList((prevTickets) =>
                prevTickets.map((ticket) =>
                    ticket._id === ticketId
                        ? response.data.ticket
                        : ticket
                )
            );

        } catch (error) {
            console.error("Status update failed:", error);

            setError(
                error.response?.data?.message ||
                "Failed to update ticket status."
            );

        } finally {
            setUpdatingId(null);
        }
    };

    // Search and filters
    const filteredTickets = ticketList.filter((ticket) => {

        const matchesSearch = ticket.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesStatus =
            statusFilter === "All" ||
            ticket.status === statusFilter;

        const matchesPriority =
            priorityFilter === "All" ||
            ticket.priority === priorityFilter;

        return matchesSearch && matchesStatus && matchesPriority;
    });

    return (
        <div className="ticket-list">

            <h2>Recent Tickets</h2>

            <input
                type="text"
                placeholder="Search tickets..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <div className="ticket-filters">

                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="All">All Statuses</option>
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                </select>

                <select
                    value={priorityFilter}
                    onChange={(e) => setPriorityFilter(e.target.value)}
                >
                    <option value="All">All Priorities</option>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>

            </div>

            {error && (
                <p className="ticket-error">{error}</p>
            )}

            {filteredTickets.length === 0 ? (
                <p>No matching tickets found.</p>
            ) : (
                filteredTickets.map((ticket) => (

                    <div className="ticket-item" key={ticket._id}>

                        <h3>{ticket.title}</h3>

                        <p>{ticket.description}</p>

                        <div className="ticket-details">

                            <span>
                                Category: {ticket.category}
                            </span>

                            <span>
                                Priority: {ticket.priority}
                            </span>

                            <span
                                className={`status-badge ${
                                    ticket.status.toLowerCase().replace(" ", "-")
                                }`}
                            >
                                {ticket.status}
                            </span>

                            <select
                                value={ticket.status}
                                disabled={updatingId === ticket._id}
                                onChange={(e) =>
                                    handleStatusChange(
                                        ticket._id,
                                        e.target.value
                                    )
                                }
                            >
                                <option value="Open">Open</option>
                                <option value="In Progress">
                                    In Progress
                                </option>
                                <option value="Resolved">
                                    Resolved
                                </option>
                            </select>

                            {updatingId === ticket._id && (
                                <span>Updating...</span>
                            )}

                            {/* View Ticket Details */}
                            <button
                                onClick={() =>
                                    navigate(`/tickets/${ticket._id}`)
                                }
                            >
                                View Details
                            </button>

                        </div>

                    </div>

                ))
            )}

        </div>
    );
};

export default TicketList;
