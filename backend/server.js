import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./config/db.js";

dotenv.config();
const app = express();

// Middlewares
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5174", "http://127.0.0.1:5173"],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '10mb' })); // Augmenter la limite pour les images base64
app.use(express.urlencoded({ limit: '10mb', extended: true })); // Also increase URL encoded limit

// Log de la configuration CORS
console.log('🌐 CORS configuré pour: http://localhost:5173, http://localhost:5174');

// Middleware de debug pour toutes les requêtes
app.use((req, res, next) => {
  console.log(`🌐 [${new Date().toLocaleTimeString()}] ${req.method} ${req.path}`);
  if (req.body && Object.keys(req.body).length > 0) {
    console.log('📦 [REQUEST] Body:', JSON.stringify(req.body, null, 2));
  }
  if (req.headers.authorization) {
    console.log('🔐 [REQUEST] Auth header présent:', req.headers.authorization.substring(0, 20) + '...');
  }
  next();
});

// Import des routes
import productRoutes from "./routes/products.js";
import userRoutes from "./routes/userRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";

// Configuration des routes (temporairement désactivées pour débogage)
app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/contact", contactRoutes);

// Route de test
app.get("/", (req, res) => {
  res.json({ 
    message: "🚀 API Ma Boutique est fonctionnelle!", 
    version: "1.0.0",
    endpoints: {
      users: "/api/users",
      products: "/api/products", 
      orders: "/api/orders",
      contact: "/api/contact"
    }
  });
});

// Middleware de gestion des erreurs 404
app.use((req, res) => {
  res.status(404).json({ 
    message: "❌ Route non trouvée", 
    requested: req.originalUrl 
  });
});

// Middleware de gestion des erreurs globales
app.use((error, req, res, next) => {
  console.error("Erreur globale:", error);
  res.status(500).json({ 
    message: "❌ Erreur interne du serveur", 
    error: process.env.NODE_ENV === 'development' ? error.message : undefined
  });
});

// Port
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur backend lancé sur le port ${PORT}`);
  console.log(`📍 API disponible sur: http://localhost:${PORT}`);
  console.log(`🌐 CORS configuré pour: ${process.env.CORS_ORIGIN}`);
});
