import express from "express";
import { 
  sendContactMessage, 
  sendContactMessageFromUser,
  getContactMessages, 
  markMessageAsRead, 
  updateMessageStatus,
  replyToMessage,
  deleteContactMessage 
} from "../controllers/contactController.js";
import { authenticateToken, isAdmin } from "../middleware/auth.js";

const router = express.Router();

// Route publique pour envoyer un message
router.post("/", sendContactMessage);

// Route pour les utilisateurs authentifiés
router.post("/user", authenticateToken, sendContactMessageFromUser);

// Routes admin pour gérer les messages
router.get("/", authenticateToken, isAdmin, getContactMessages);
router.put("/:id/read", authenticateToken, isAdmin, markMessageAsRead);
router.put("/:id/status", authenticateToken, isAdmin, updateMessageStatus);
router.post("/:id/reply", authenticateToken, isAdmin, replyToMessage);
router.delete("/:id", authenticateToken, isAdmin, deleteContactMessage);

export default router;