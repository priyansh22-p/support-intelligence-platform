import "./TicketList.css";

const TicketList = ({ tickets }) => {

    return (
        <div className="ticket-list">
            <h2>Recent Tickets</h2>

            {tickets.length === 0 ? (
                <p>No tickets found.</p>
            ) : (
                tickets.map((ticket) => (
                    <div className="ticket-item" key={ticket._id}>

                        <h3>{ticket.title}</h3>

                        <p>{ticket.description}</p>

                        <div className="ticket-details">
                            <span>Category: {ticket.category}</span>
                            <span>Priority: {ticket.priority}</span>
                            <span>Status: {ticket.status}</span>
                        </div>

                    </div>
                ))
            )}
        </div>
    );
};

export default TicketList;