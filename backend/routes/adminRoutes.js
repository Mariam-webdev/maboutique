import express from "express";
import { 
  getAllUsers, 
  getUserStats,
  promoteToAdmin,
  demoteFromAdmin,
  deleteUser,
  getAllOrders,
  getOrderStats
} from "../controllers/adminController.js";
import { authenticateToken, isAdmin } from "../middleware/auth.js";

const router = express.Router();

// Toutes les routes admin nécessitent authentification + permissions admin
router.use(authenticateToken, isAdmin);

// Routes de gestion des utilisateurs
router.get("/users", getAllUsers);           // GET /api/admin/users
router.get("/users/stats", getUserStats);    // GET /api/admin/users/stats
router.put("/users/:userId/promote", promoteToAdmin);   // PUT /api/admin/users/:id/promote
router.put("/users/:userId/demote", demoteFromAdmin);   // PUT /api/admin/users/:id/demote
router.delete("/users/:userId", deleteUser);   // DELETE /api/admin/users/:id

// Routes de gestion des commandes
router.get("/orders", getAllOrders);         // GET /api/admin/orders
router.get("/orders/stats", getOrderStats);  // GET /api/admin/orders/stats

export default router;