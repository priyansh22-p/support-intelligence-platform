
import express from "express";

import {
    createTicket,
    getTickets,
    getTicketById,
    updateTicket,
    updateTicketStatus,
    deleteTicket,
    addComment,
    getComments,
} from "../controllers/ticketController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// All routes require authentication
router.use(protect);

// Ticket CRUD routes
router.post("/", createTicket);
router.get("/", getTickets);
router.get("/:id", getTicketById);
router.put("/:id", updateTicket);

// Update ticket status
router.patch("/:id/status", updateTicketStatus);

router.delete("/:id", deleteTicket);

// Comment routes
router.post("/:id/comments", addComment);
router.get("/:id/comments", getComments);

export default router;
