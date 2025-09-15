import db, { query } from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import cacheService from "../services/cacheService.js";

// 🔹 Inscription
export const registerUser = async (req, res) => {
  const { nom, prenom, email, mot_de_passe } = req.body;

  // Validation des champs requis
  if (!nom || !prenom || !email || !mot_de_passe) {
    return res.status(400).json({ 
      success: false,
      message: "Veuillez remplir tous les champs",
      code: "MISSING_FIELDS"
    });
  }

  // Validation et nettoyage des données
  const nomClean = nom.trim();
  const prenomClean = prenom.trim();
  const emailClean = email.trim().toLowerCase();

  // Validation du nom et prénom
  if (nomClean.length < 2 || prenomClean.length < 2) {
    return res.status(400).json({ 
      success: false,
      message: "Le nom et le prénom doivent contenir au moins 2 caractères",
      code: "INVALID_NAME_LENGTH"
    });
  }

  // Validation des caractères du nom et prénom
  const nameRegex = /^[a-zA-ZÀ-ÿ\s'-]+$/;
  if (!nameRegex.test(nomClean) || !nameRegex.test(prenomClean)) {
    return res.status(400).json({ 
      success: false,
      message: "Le nom et le prénom ne peuvent contenir que des lettres",
      code: "INVALID_NAME_FORMAT"
    });
  }

  // Validation de l'email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailClean)) {
    return res.status(400).json({ 
      success: false,
      message: "Format d'email invalide",
      code: "INVALID_EMAIL_FORMAT"
    });
  }

  // Validation du mot de passe renforcée
  if (mot_de_passe.length < 6) {
    return res.status(400).json({ 
      success: false,
      message: "Le mot de passe doit contenir au moins 6 caractères",
      code: "WEAK_PASSWORD_LENGTH"
    });
  }

  // Validation de la complexité du mot de passe
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/;
  if (!passwordRegex.test(mot_de_passe)) {
    return res.status(400).json({ 
      success: false,
      message: "Le mot de passe doit contenir au moins une minuscule, une majuscule et un chiffre",
      code: "WEAK_PASSWORD_COMPLEXITY"
    });
  }

  try {
    // Vérifier si l'email existe déjà
    const userCheck = await query("SELECT * FROM users WHERE email = $1", [emailClean]);
    
    if (userCheck.rows.length > 0) {
      return res.status(409).json({ 
        success: false,
        message: "Cet email est déjà utilisé. Essayez de vous connecter.",
        code: "EMAIL_EXISTS"
      });
    }

    // Hasher le mot de passe avec un coût plus élevé
    const hashedPassword = await bcrypt.hash(mot_de_passe, 12);

    // Insérer le nouvel utilisateur
    const result = await query(
      "INSERT INTO users (nom, prenom, email, mot_de_passe) VALUES ($1, $2, $3, $4) RETURNING id, nom, prenom, email, role, created_at",
      [nomClean, prenomClean, emailClean, hashedPassword]
    );

    const newUser = result.rows[0];
    
    // Log de l'inscription pour le suivi (sans données sensibles)
    console.log(`✅ Nouvel utilisateur inscrit: ${emailClean} (ID: ${newUser.id}) - ${new Date().toISOString()}`);
    
    res.status(201).json({ 
      success: true,
      message: "🎉 Inscription réussie ! Bienvenue !",
      user: {
        id: newUser.id,
        nom: newUser.nom,
        prenom: newUser.prenom,
        email: newUser.email,
        role: newUser.role,
        created_at: newUser.created_at
      }
    });
  } catch (error) {
    console.error("❌ Erreur lors de l'inscription:", {
      error: error.message,
      stack: error.stack,
      timestamp: new Date().toISOString(),
      email: emailClean
    });
    
    // Ne pas exposer les détails de l'erreur en production
    res.status(500).json({ 
      success: false,
      message: "Une erreur technique est survenue. Veuillez réessayer.",
      code: "INTERNAL_ERROR"
    });
  }
};

// 🔹 Connexion
export const loginUser = async (req, res) => {
  const { email, mot_de_passe } = req.body;

  // Validation des champs requis
  if (!email || !mot_de_passe) {
    return res.status(400).json({ 
      success: false,
      message: "Veuillez remplir tous les champs",
      code: "MISSING_FIELDS"
    });
  }

  // Nettoyage et normalisation de l'email
  const emailClean = email.trim().toLowerCase();

  // Validation du format email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailClean)) {
    return res.status(400).json({ 
      success: false,
      message: "Format d'email invalide",
      code: "INVALID_EMAIL_FORMAT"
    });
  }

  // Validation basique du mot de passe
  if (mot_de_passe.length < 6) {
    return res.status(400).json({ 
      success: false,
      message: "Mot de passe trop court",
      code: "INVALID_PASSWORD"
    });
  }

  try {
    // Récupérer l'utilisateur
    const result = await query("SELECT * FROM users WHERE email = $1", [emailClean]);
    
    if (result.rows.length === 0) {
      // Log de tentative de connexion avec email inexistant
      console.log(`⚠️ Tentative de connexion avec email inexistant: ${emailClean} - ${new Date().toISOString()}`);
      return res.status(401).json({ 
        success: false,
        message: "Email ou mot de passe incorrect",
        code: "INVALID_CREDENTIALS"
      });
    }

    const user = result.rows[0];

    // Vérifier le mot de passe
    const isPasswordValid = await bcrypt.compare(mot_de_passe, user.mot_de_passe);
    
    if (!isPasswordValid) {
      // Log de tentative de connexion avec mot de passe incorrect
      console.log(`⚠️ Tentative de connexion avec mot de passe incorrect: ${emailClean} - ${new Date().toISOString()}`);
      return res.status(401).json({ 
        success: false,
        message: "Email ou mot de passe incorrect",
        code: "INVALID_CREDENTIALS"
      });
    }

    // Vérifier que JWT_SECRET est défini
    if (!process.env.JWT_SECRET) {
      console.error('❌ JWT_SECRET non défini dans les variables d\'environnement');
      return res.status(500).json({ 
        success: false,
        message: "Erreur de configuration serveur",
        code: "CONFIG_ERROR"
      });
    }

    // Générer le token JWT avec plus d'informations
    const tokenPayload = { 
      id: user.id, 
      email: user.email, 
      role: user.role,
      nom: user.nom,
      prenom: user.prenom
    };
    
    const token = jwt.sign(
      tokenPayload, 
      process.env.JWT_SECRET, 
      { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
    );
    
    // Mettre en cache les données de session
    const sessionData = {
      id: user.id,
      nom: user.nom,
      prenom: user.prenom,
      email: user.email,
      role: user.role,
      last_login: new Date().toISOString()
    };
    
    await cacheService.cacheUserSession(user.id, sessionData);
    
    // Log de la connexion réussie (sans données sensibles)
    console.log(`✅ Connexion réussie: ${emailClean} (ID: ${user.id}, Rôle: ${user.role}) - ${new Date().toISOString()}`);
    
    res.json({ 
      success: true,
      message: "🎉 Connexion réussie ! Bienvenue !", 
      token,
      user: sessionData
    });
  } catch (error) {
    console.error("❌ Erreur lors de la connexion:", {
      error: error.message,
      stack: error.stack,
      timestamp: new Date().toISOString(),
      email: emailClean
    });
    
    res.status(500).json({ 
      success: false,
      message: "Une erreur technique est survenue. Veuillez réessayer.",
      code: "INTERNAL_ERROR"
    });
  }
};

// 🔹 Récupérer le profil utilisateur
export const getUserProfile = async (req, res) => {
  const userId = req.user.id;

  try {
    // Essayer de récupérer depuis le cache
    let userProfile = await cacheService.getUserSession(userId);
    
    if (!userProfile) {
      // Si pas en cache, récupérer depuis la DB
      const result = await query(
        "SELECT id, nom, prenom, email, role, created_at FROM users WHERE id = $1", 
        [userId]
      );
      
      if (result.rows.length === 0) {
        return res.status(404).json({ 
          success: false,
          message: "Utilisateur non trouvé",
          code: "USER_NOT_FOUND"
        });
      }
      
      userProfile = result.rows[0];
      // Mettre en cache pour la prochaine fois
      await cacheService.cacheUserSession(userId, userProfile);
    }

    console.log(`📋 Profil récupéré pour l'utilisateur ID: ${userId} - ${new Date().toISOString()}`);
    res.json({
      success: true,
      user: userProfile
    });
  } catch (error) {
    console.error("❌ Erreur lors de la récupération du profil:", {
      error: error.message,
      userId,
      timestamp: new Date().toISOString()
    });
    
    res.status(500).json({ 
      success: false,
      message: "Erreur lors de la récupération du profil",
      code: "INTERNAL_ERROR"
    });
  }
};

// 🔹 Déconnexion
export const logoutUser = async (req, res) => {
  const userId = req.user.id;

  try {
    // Supprimer la session du cache
    await cacheService.invalidateUserSession(userId);
    
    console.log(`✅ Déconnexion réussie: ID ${userId} - ${new Date().toISOString()}`);
    
    res.json({ 
      success: true,
      message: "👋 Déconnexion réussie ! À bientôt !"
    });
  } catch (error) {
    console.error("❌ Erreur lors de la déconnexion:", {
      error: error.message,
      userId,
      timestamp: new Date().toISOString()
    });
    
    // Même en cas d'erreur de cache, on considère la déconnexion réussie
    res.json({ 
      success: true,
      message: "Déconnexion effectuée"
    });
  }
};