const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Servir les images locales depuis /backend/images
app.use("/images", express.static(path.join(__dirname, "images")));

// Importer les routes
const productRoutes = require("./routes/productRoutes");
app.use("/api/products", productRoutes);

// Route test
app.get("/", (req, res) => {
  res.send("Bienvenue sur l’API de ma boutique 👗🧕");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur backend démarré sur http://localhost:${PORT}`);
});
