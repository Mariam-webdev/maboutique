import express from "express";
import { 
  getProducts, 
  getProductById, 
  addProduct, 
  updateProduct, 
  deleteProduct,
  getPopularProducts
} from "../controllers/productController.js";
import { authenticateToken, isAdmin } from "../middleware/auth.js";

const router = express.Router();

// Routes publiques
router.get("/", getProducts);           // GET /api/products
router.get("/popular", getPopularProducts); // GET /api/products/popular
router.get("/:id", getProductById);     // GET /api/products/:id

// Routes admin (nécessitent authentification)
router.post("/", authenticateToken, isAdmin, addProduct);        // POST /api/products
router.put("/:id", authenticateToken, isAdmin, updateProduct);   // PUT /api/products/:id
router.delete("/:id", authenticateToken, isAdmin, deleteProduct); // DELETE /api/products/:id

export default router;
