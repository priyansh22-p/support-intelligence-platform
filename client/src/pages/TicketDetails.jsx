
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";
import "./TicketDetails.css";

const TicketDetails = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [ticket, setTicket] = useState(null);
    const [comments, setComments] = useState([]);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState("");

    // Fetch ticket details
    useEffect(() => {

        const fetchTicket = async () => {

            try {
                setLoading(true);
                setError("");

                const response = await API.get(`/tickets/${id}`);
                setTicket(response.data.ticket);

                const commentsResponse = await API.get(
                    `/tickets/${id}/comments`
                );

                setComments(commentsResponse.data.comments);

            } catch (error) {

                console.error("Error fetching ticket:", error);

                setError(
                    error.response?.data?.message ||
                    "Unable to load ticket details."
                );

            } finally {
                setLoading(false);
            }
        };

        fetchTicket();

    }, [id]);

    // Add comment
    const handleAddComment = async (e) => {

        e.preventDefault();

        if (!message.trim() || deleting) return;

        try {
            setSubmitting(true);
            setError("");

            await API.post(`/tickets/${id}/comments`, {
                message: message.trim()
            });

            // Fetch updated comments
            const response = await API.get(
                `/tickets/${id}/comments`
            );

            setComments(response.data.comments);
            setMessage("");

        } catch (error) {

            console.error("Error adding comment:", error);

            setError(
                error.response?.data?.message ||
                "Failed to add comment."
            );

        } finally {
            setSubmitting(false);
        }
    };

    // Delete ticket
    const handleDeleteTicket = async () => {

        if (deleting || submitting) return;

        const confirmed = window.confirm(
            "Are you sure you want to delete this ticket? This action cannot be undone."
        );

        if (!confirmed) return;

        try {
            setDeleting(true);
            setError("");

            await API.delete(`/tickets/${id}`);

            navigate("/dashboard", { replace: true });

        } catch (error) {

            console.error("Error deleting ticket:", error);

            setError(
                error.response?.data?.message ||
                "Failed to delete ticket."
            );

        } finally {
            setDeleting(false);
        }
    };

    // Loading state
    if (loading) {
        return (
            <div className="details-message">
                Loading ticket details...
            </div>
        );
    }

    // Error state
    if (error && !ticket) {
        return (
            <div className="details-message">

                <h2>Ticket Not Found</h2>
                <p>{error}</p>

                <button onClick={() => navigate("/dashboard")}>
                    Back to Dashboard
                </button>

            </div>
        );
    }

    if (!ticket) return null;

    return (
        <div className="ticket-details-page">

            {/* Header */}
            <div className="details-header">

                <div>
                    <button
                        className="back-button"
                        onClick={() => navigate("/dashboard")}
                        disabled={deleting}
                    >
                        ← Back to Dashboard
                    </button>

                    <h1>Ticket Details</h1>

                    <p>
                        View information about your support request.
                    </p>
                </div>

                {/* Ticket Actions */}
                <div className="ticket-actions">

                    <button
                        className="edit-ticket-button"
                        onClick={() =>
                            navigate(`/tickets/${id}/edit`)
                        }
                        disabled={deleting || submitting}
                    >
                        Edit Ticket
                    </button>

                    <button
                        className="delete-ticket-button"
                        onClick={handleDeleteTicket}
                        disabled={deleting || submitting}
                    >
                        {deleting ? "Deleting..." : "Delete Ticket"}
                    </button>

                </div>

            </div>

            {/* Error Message */}
            {error && (
                <p className="ticket-error">{error}</p>
            )}

            {/* Ticket Information */}
            <div className="details-card">

                <div className="details-card-header">

                    <div>
                        <span className="section-label">
                            SUPPORT REQUEST
                        </span>

                        <h2>{ticket.title}</h2>
                    </div>

                    <span
                        className={`detail-status ${
                            ticket.status.toLowerCase().replace(" ", "-")
                        }`}
                    >
                        {ticket.status}
                    </span>

                </div>

                <div className="details-divider"></div>

                {/* Description */}
                <div className="description-section">

                    <h3>Description</h3>

                    <p>{ticket.description}</p>

                </div>

                <div className="details-divider"></div>

                <h3 className="information-heading">
                    Ticket Information
                </h3>

                <div className="information-grid">

                    <div className="information-item">

                        <span>Category</span>

                        <strong>{ticket.category}</strong>

                    </div>

                    <div className="information-item">

                        <span>Priority</span>

                        <strong
                            className={`priority-value ${
                                ticket.priority.toLowerCase()
                            }`}
                        >
                            {ticket.priority}
                        </strong>

                    </div>

                    <div className="information-item">

                        <span>Current Status</span>

                        <strong>{ticket.status}</strong>

                    </div>

                    <div className="information-item">

                        <span>Created On</span>

                        <strong>
                            {new Date(
                                ticket.createdAt
                            ).toLocaleDateString()}
                        </strong>

                    </div>

                </div>

            </div>

            {/* Conversation Section */}
            <div className="conversation-card">

                <div className="conversation-header">

                    <div>

                        <h2>Conversation</h2>

                        <p>
                            Comments and updates related to this ticket.
                        </p>

                    </div>

                    <span className="comment-count">
                        {comments.length} Comments
                    </span>

                </div>

                <div className="details-divider"></div>

                {/* Existing Comments */}
                <div className="comments-list">

                    {comments.length === 0 ? (

                        <p className="no-comments">
                            No comments yet. Start the conversation!
                        </p>

                    ) : (

                        comments.map((comment) => (

                            <div
                                className="comment-item"
                                key={comment._id}
                            >

                                <div className="comment-avatar">

                                    {comment.author?.name
                                        ?.charAt(0).toUpperCase() || "U"}

                                </div>

                                <div className="comment-content">

                                    <div className="comment-meta">

                                        <strong>
                                            {comment.author?.name || "User"}
                                        </strong>

                                        <span>
                                            {new Date(
                                                comment.createdAt
                                            ).toLocaleString()}
                                        </span>

                                    </div>

                                    <p>{comment.message}</p>

                                </div>

                            </div>

                        ))

                    )}

                </div>

                {/* Add Comment */}
                <form
                    className="comment-form"
                    onSubmit={handleAddComment}
                >

                    <h3>Add a Comment</h3>

                    <textarea
                        placeholder="Write your comment here..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required
                        rows="4"
                        disabled={deleting || submitting}
                    />

                    <button
                        type="submit"
                        disabled={
                            submitting ||
                            deleting ||
                            !message.trim()
                        }
                    >
                        {submitting ? "Posting..." : "Post Comment"}
                    </button>

                </form>

            </div>

        </div>
    );
};

export default TicketDetails;
