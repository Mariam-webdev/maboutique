// Script de test pour valider le processus complet inscription -> base de données -> connexion
import bcrypt from "bcrypt";
import { query } from "./config/db.js";

async function testRegistrationFlow() {
  console.log("🧪 Test du flux d'inscription et de connexion");
  console.log("=" .repeat(50));

  const testUser = {
    nom: "Test",
    prenom: "User", 
    email: "test@example.com",
    mot_de_passe: "TestPass123"
  };

  try {
    // 1. Supprimer l'utilisateur test s'il existe
    console.log("🗑️  Nettoyage des données de test...");
    await query("DELETE FROM users WHERE email = $1", [testUser.email]);
    
    // 2. Tester l'inscription
    console.log("📝 Test d'inscription...");
    const hashedPassword = await bcrypt.hash(testUser.mot_de_passe, 12);
    
    const insertResult = await query(
      "INSERT INTO users (nom, prenom, email, mot_de_passe) VALUES ($1, $2, $3, $4) RETURNING id, nom, prenom, email, role, created_at",
      [testUser.nom, testUser.prenom, testUser.email, hashedPassword]
    );
    
    const newUser = insertResult.rows[0];
    console.log("✅ Utilisateur créé:", {
      id: newUser.id,
      nom: newUser.nom,
      prenom: newUser.prenom,
      email: newUser.email,
      role: newUser.role
    });
    
    // 3. Tester la connexion
    console.log("🔐 Test de connexion...");
    const loginResult = await query("SELECT * FROM users WHERE email = $1", [testUser.email]);
    
    if (loginResult.rows.length === 0) {
      throw new Error("Utilisateur non trouvé après insertion");
    }
    
    const user = loginResult.rows[0];
    const isPasswordValid = await bcrypt.compare(testUser.mot_de_passe, user.mot_de_passe);
    
    if (!isPasswordValid) {
      throw new Error("Mot de passe invalide");
    }
    
    console.log("✅ Connexion validée pour:", user.email);
    
    // 4. Nettoyage
    console.log("🧹 Nettoyage final...");
    await query("DELETE FROM users WHERE email = $1", [testUser.email]);
    
    console.log("🎉 Test complet réussi !");
    console.log("=" .repeat(50));
    process.exit(0);
    
  } catch (error) {
    console.error("❌ Erreur dans le test:", error.message);
    console.error("Stack:", error.stack);
    process.exit(1);
  }
}

// Exécuter le test
testRegistrationFlow();