import { useState } from "react";
import "./CreateTicket.css";

const CreateTicket = () => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState("Medium");
    const [category, setCategory] = useState("Technical");

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log({
            title,
            description,
            priority,
            category
        });
    };

    return (
        <div className="create-ticket-container">
            <h1>Create Support Ticket</h1>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Ticket title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <br /><br />

                <textarea
                    placeholder="Describe your issue"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                />

                <br /><br />

                <label>Priority</label>
                <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>

                <br /><br />

                <label>Category</label>
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option value="Technical">Technical</option>
                    <option value="Billing">Billing</option>
                    <option value="General">General</option>
                </select>

                <br /><br />

                <button type="submit">Create Ticket</button>
            </form>
        </div>
    );
};

export default CreateTicket;