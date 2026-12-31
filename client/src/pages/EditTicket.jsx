
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./CreateTicket.css";

const EditTicket = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState("Medium");
    const [category, setCategory] = useState("Technical");

    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);
    const [error, setError] = useState("");
    const [ticketLoaded, setTicketLoaded] = useState(false);

    // Fetch existing ticket
    useEffect(() => {

        const fetchTicket = async () => {

            try {
                setLoading(true);
                setError("");
                setTicketLoaded(false);

                const response = await API.get(`/tickets/${id}`);

                const ticket = response.data.ticket;

                setTitle(ticket.title);
                setDescription(ticket.description);
                setPriority(ticket.priority);
                setCategory(ticket.category);

                setTicketLoaded(true);

            } catch (error) {

                console.error("Error fetching ticket:", error);

                setError(
                    error.response?.data?.message ||
                    "Failed to fetch ticket."
                );

            } finally {
                setLoading(false);
            }
        };

        fetchTicket();

    }, [id]);

    // Update ticket
    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!title.trim() || !description.trim() || updating) {
            return;
        }

        try {
            setUpdating(true);
            setError("");

            await API.put(`/tickets/${id}`, {
                title: title.trim(),
                description: description.trim(),
                priority,
                category: category.trim()
            });

            navigate(`/tickets/${id}`);

        } catch (error) {

            console.error("Error updating ticket:", error);

            setError(
                error.response?.data?.message ||
                "Failed to update ticket."
            );

        } finally {
            setUpdating(false);
        }
    };

    if (loading) {
        return (
            <div className="create-ticket-container">
                <p>Loading ticket...</p>
            </div>
        );
    }

    if (!ticketLoaded) {
        return (
            <div className="create-ticket-container">

                <h2>Unable to load ticket</h2>

                <p>{error}</p>

                <button onClick={() => navigate("/dashboard")}>
                    Back to Dashboard
                </button>

            </div>
        );
    }

    return (
        <div className="create-ticket-container">

            <h1>Edit Support Ticket</h1>

            <p>Update your support request information.</p>

            <form onSubmit={handleSubmit}>

                <label>Title</label>

                <input
                    type="text"
                    placeholder="Ticket title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <label>Description</label>

                <textarea
                    placeholder="Describe your issue"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows="5"
                    required
                />

                <label>Priority</label>

                <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                </select>

                <label>Category</label>

                <input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                />

                {error && (
                    <p className="ticket-error">{error}</p>
                )}

                <button
                    type="submit"
                    disabled={updating}
                >
                    {updating ? "Updating..." : "Update Ticket"}
                </button>

                <button
                    type="button"
                    className="cancel-edit-button"
                    onClick={() => navigate(`/tickets/${id}`)}
                    disabled={updating}
                >
                    Cancel
                </button>

            </form>

        </div>
    );
};

export default EditTicket;
