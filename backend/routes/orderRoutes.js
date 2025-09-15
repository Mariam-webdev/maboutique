import express from "express";
import { createOrder, getUserOrders, getOrderById } from "../controllers/orderController.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();

// Toutes les routes nécessitent une authentification
router.post("/", authenticateToken, createOrder);           // POST /api/orders
router.get("/", authenticateToken, getUserOrders);          // GET /api/orders
router.get("/:id", authenticateToken, getOrderById);        // GET /api/orders/:id

export default router;