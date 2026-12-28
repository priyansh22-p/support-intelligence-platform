
import express from "express";

import {
  createTicket,
  getTickets,
  getTicketById,
  updateTicket,
  updateTicketStatus,
  deleteTicket,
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

export default router;
