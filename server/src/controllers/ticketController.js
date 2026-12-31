
import mongoose from "mongoose";
import Ticket from "../models/Ticket.js";


// ==============================
// Authorization Helper Functions
// ==============================

// Determine ticket access based on user role
const getAccessFilter = (user) => {

    // Admin can access all tickets
    if (user.role === "admin") {
        return {};
    }

    // Users and agents can access their own tickets
    return {
        createdBy: user._id
    };
};


// Filter a specific ticket based on permissions
const getTicketFilter = (req) => {

    return {
        _id: req.params.id,
        ...getAccessFilter(req.user)
    };
};


// Common error handler
const handleTicketError = (res, error) => {

    if (
        error.name === "ValidationError" ||
        error.name === "CastError"
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid ticket data or ticket ID"
        });
    }

    console.error("Ticket controller error:", error);

    return res.status(500).json({
        success: false,
        message: "Internal server error"
    });
};


// ==============================
// 1. Create Ticket
// ==============================

export const createTicket = async (req, res) => {

    try {

        const { title, description, priority, category } = req.body;

        if (
            typeof title !== "string" ||
            typeof description !== "string" ||
            !title.trim() ||
            !description.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Title and description are required"
            });
        }

        const ticket = await Ticket.create({
            title: title.trim(),
            description: description.trim(),
            priority,
            category,
            createdBy: req.user._id
        });

        return res.status(201).json({
            success: true,
            message: "Ticket created successfully",
            ticket
        });

    } catch (error) {

        return handleTicketError(res, error);
    }
};


// ==============================
// 2. Get All Tickets
// ==============================

export const getTickets = async (req, res) => {

    try {

        const filter = getAccessFilter(req.user);

        const tickets = await Ticket.find(filter)
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: tickets.length,
            tickets
        });

    } catch (error) {

        return handleTicketError(res, error);
    }
};


// ==============================
// 3. Get Single Ticket
// ==============================

export const getTicketById = async (req, res) => {

    try {

        const ticket = await Ticket.findOne(
            getTicketFilter(req)
        );

        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found"
            });
        }

        return res.status(200).json({
            success: true,
            ticket
        });

    } catch (error) {

        return handleTicketError(res, error);
    }
};


// ==============================
// 4. Update Ticket
// ==============================

export const updateTicket = async (req, res) => {

    try {

        const allowedFields = [
            "title",
            "description",
            "priority",
            "status",
            "category"
        ];

        const updates = {};

        // Only allow permitted fields to be updated
        for (const field of allowedFields) {

            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid fields provided for update"
            });
        }

        // Validate title if provided
        if (updates.title !== undefined) {

            if (
                typeof updates.title !== "string" ||
                !updates.title.trim()
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Title cannot be empty"
                });
            }

            updates.title = updates.title.trim();
        }

        // Validate description if provided
        if (updates.description !== undefined) {

            if (
                typeof updates.description !== "string" ||
                !updates.description.trim()
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Description cannot be empty"
                });
            }

            updates.description = updates.description.trim();
        }

        const ticket = await Ticket.findOneAndUpdate(
            getTicketFilter(req),
            { $set: updates },
            {
                new: true,
                runValidators: true
            }
        );

        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Ticket updated successfully",
            ticket
        });

    } catch (error) {

        return handleTicketError(res, error);
    }
};


// ==============================
// 5. Delete Ticket
// ==============================

export const deleteTicket = async (req, res) => {

    try {

        const ticket = await Ticket.findOneAndDelete(
            getTicketFilter(req)
        );

        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Ticket deleted successfully"
        });

    } catch (error) {

        return handleTicketError(res, error);
    }
};


// ==============================
// 6. Update Ticket Status
// ==============================

export const updateTicketStatus = async (req, res) => {

    try {

        const { status } = req.body;

        const allowedStatuses = [
            "Open",
            "In Progress",
            "Resolved"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid ticket status"
            });
        }

        const ticket = await Ticket.findOneAndUpdate(
            getTicketFilter(req),
            { $set: { status } },
            {
                new: true,
                runValidators: true
            }
        );

        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Ticket status updated successfully",
            ticket
        });

    } catch (error) {

        return handleTicketError(res, error);
    }
};


// ==============================
// 7. Add Comment to Ticket
// ==============================

export const addComment = async (req, res) => {

    try {

        const { message } = req.body;

        if (
            typeof message !== "string" ||
            !message.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Comment message is required"
            });
        }

        const ticket = await Ticket.findOneAndUpdate(
            getTicketFilter(req),
            {
                $push: {
                    comments: {
                        message: message.trim(),
                        author: req.user._id
                    }
                }
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found"
            });
        }

        return res.status(201).json({
            success: true,
            message: "Comment added successfully",
            ticket
        });

    } catch (error) {

        return handleTicketError(res, error);
    }
};


// ==============================
// 8. Get Ticket Comments
// ==============================

export const getComments = async (req, res) => {

    try {

        const ticket = await Ticket.findOne(
            getTicketFilter(req)
        ).populate("comments.author", "name email");

        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found"
            });
        }

        return res.status(200).json({
            success: true,
            comments: ticket.comments
        });

    } catch (error) {

        return handleTicketError(res, error);
    }
};
