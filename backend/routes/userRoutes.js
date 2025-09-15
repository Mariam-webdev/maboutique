// backend/routes/userRoutes.js
import express from "express";
import { registerUser, loginUser, logoutUser, getUserProfile } from "../controllers/userController.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();

// Inscription
router.post("/register", registerUser);

// Connexion
router.post("/login", loginUser);

// Profil utilisateur (nécessite authentification)
router.get("/profile", authenticateToken, getUserProfile);

// Déconnexion
router.post("/logout", authenticateToken, logoutUser);

export default router;