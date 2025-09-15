import jwt from "jsonwebtoken";
import { query } from "../config/db.js";
import cacheService from "../services/cacheService.js";

// Middleware pour vérifier le token JWT
export const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    console.log('❌ [AUTH] Aucun token fourni dans la requête');
    return res.status(401).json({ 
      success: false,
      message: "Token d'accès requis" 
    });
  }

  try {
    console.log('🔍 [AUTH] Vérification du token...');
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log('✅ [AUTH] Token décodé:', decoded);
    
    // Essayer de récupérer les données utilisateur depuis le cache
    let userData = await cacheService.getUserSession(decoded.id);
    
    if (!userData) {
      console.log('🔄 [AUTH] Données utilisateur non trouvées en cache, requête vers la base...');
      // Si pas en cache, récupérer depuis la DB
      const result = await query("SELECT id, email, role FROM users WHERE id = $1", [decoded.id]);
      
      if (result.rows.length === 0) {
        console.log('❌ [AUTH] Utilisateur non trouvé en base de données');
        return res.status(403).json({ 
          success: false,
          message: "Utilisateur non trouvé" 
        });
      }
      
      userData = result.rows[0];
      console.log('✅ [AUTH] Utilisateur trouvé:', userData);
      // Mettre en cache pour les prochaines requêtes
      await cacheService.cacheUserSession(decoded.id, userData);
    } else {
      console.log('✅ [AUTH] Données utilisateur récupérées du cache');
    }
    
    req.user = userData;
    console.log('✅ [AUTH] Authentification réussie pour utilisateur:', userData);
    next();
  } catch (err) {
    console.error('❌ [AUTH] Erreur d\'authentification:', err.message);
    if (err.name === 'TokenExpiredError') {
      return res.status(403).json({ 
        success: false,
        message: "Token expiré. Veuillez vous reconnecter." 
      });
    } else if (err.name === 'JsonWebTokenError') {
      return res.status(403).json({ 
        success: false,
        message: "Token invalide. Veuillez vous reconnecter." 
      });
    }
    return res.status(403).json({ 
      success: false,
      message: "Token invalide ou expiré" 
    });
  }
};

// Middleware pour vérifier si l'utilisateur est admin
export const isAdmin = async (req, res, next) => {
  // Vérifier que l'utilisateur est authentifié
  if (!req.user) {
    return res.status(401).json({ 
      success: false,
      message: "Authentification requise" 
    });
  }

  const userId = req.user.id;

  try {
    // Vérifier le rôle (peut être déjà en cache via authenticateToken)
    if (req.user.role === 'admin') {
      console.log('✅ [AUTH] Utilisateur admin vérifié:', userId);
      return next();
    }
    
    // Sinon, vérifier en base
    const result = await query("SELECT role FROM users WHERE id = $1", [userId]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ 
        success: false,
        message: "Utilisateur non trouvé" 
      });
    }

    if (result.rows[0].role !== 'admin') {
      return res.status(403).json({ 
        success: false,
        message: "Accès réservé aux administrateurs" 
      });
    }

    console.log('✅ [AUTH] Utilisateur admin vérifié en base:', userId);
    next();
  } catch (error) {
    console.error("Erreur lors de la vérification des permissions:", error);
    res.status(500).json({ 
      success: false,
      error: "Erreur lors de la vérification des permissions" 
    });
  }
};

// Middleware optionnel pour récupérer l'utilisateur (sans bloquer si pas de token)
export const optionalAuth = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    req.user = null;
    return next();
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Essayer le cache d'abord
    let userData = await cacheService.getUserSession(decoded.id);
    
    if (!userData) {
      const result = await query("SELECT id, email, role FROM users WHERE id = $1", [decoded.id]);
      userData = result.rows.length > 0 ? result.rows[0] : null;
    }
    
    req.user = userData;
  } catch (err) {
    req.user = null;
  }
  
  next();
};