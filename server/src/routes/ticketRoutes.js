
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
import authorizeRoles from "../middleware/roleMiddleware.js";

const router = express.Router();

// All routes require authentication
router.use(protect);

// Allow only supported roles
router.use(authorizeRoles("user", "admin", "agent"));

// Ticket CRUD routes
router.post("/", createTicket);
router.get("/", getTickets);
router.get("/:id", getTicketById);
router.put("/:id", updateTicket);
router.delete("/:id", deleteTicket);

// Update ticket status
router.patch("/:id/status", updateTicketStatus);

// Comment routes
router.post("/:id/comments", addComment);
router.get("/:id/comments", getComments);

export default router;
