
import "./TicketList.css";

const TicketList = () => {

    const tickets = [
        {
            id: 1,
            title: "Unable to login",
            category: "Technical",
            priority: "High",
            status: "Open"
        },
        {
            id: 2,
            title: "Payment not processed",
            category: "Billing",
            priority: "Medium",
            status: "In Progress"
        },
        {
            id: 3,
            title: "Account issue",
            category: "General",
            priority: "Low",
            status: "Resolved"
        }
    ];

    return (
        <div className="ticket-list">
            <h2>Recent Tickets</h2>

            {tickets.map((ticket) => (
                <div className="ticket-item" key={ticket.id}>
                    <h3>{ticket.title}</h3>

                    <div className="ticket-details">
                        <span>Category: {ticket.category}</span>
                        <span>Priority: {ticket.priority}</span>
                        <span>Status: {ticket.status}</span>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default TicketList;