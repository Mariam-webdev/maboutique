// Script pour créer l'utilisateur admin spécifique
import bcrypt from "bcrypt";
import { query } from "./config/db.js";

async function createSpecificAdmin() {
  const adminData = {
    nom: "Admin",
    prenom: "Boutique", 
    email: "mariamkorkadiallo999@gmail.com",
    mot_de_passe: "622890839",
    role: "admin"
  };

  console.log("🔧 Création de l'utilisateur admin spécifique...");
  console.log("Email:", adminData.email);
  console.log("=" .repeat(50));

  try {
    // Vérifier si l'utilisateur existe déjà
    const existingUser = await query("SELECT * FROM users WHERE email = $1", [adminData.email]);
    
    if (existingUser.rows.length > 0) {
      console.log("⚠️  Utilisateur existant trouvé, suppression...");
      await query("DELETE FROM users WHERE email = $1", [adminData.email]);
      console.log("🗑️  Ancien utilisateur supprimé");
    }

    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(adminData.mot_de_passe, 12);
    
    // Créer l'utilisateur admin
    const result = await query(
      "INSERT INTO users (nom, prenom, email, mot_de_passe, role) VALUES ($1, $2, $3, $4, $5) RETURNING id, nom, prenom, email, role, created_at",
      [adminData.nom, adminData.prenom, adminData.email, hashedPassword, adminData.role]
    );

    const newAdmin = result.rows[0];
    
    console.log("✅ Utilisateur admin créé avec succès !");
    console.log("📋 Détails:");
    console.log(`   ID: ${newAdmin.id}`);
    console.log(`   Nom: ${newAdmin.nom} ${newAdmin.prenom}`);
    console.log(`   Email: ${newAdmin.email}`);
    console.log(`   Rôle: ${newAdmin.role}`);
    console.log(`   Créé le: ${newAdmin.created_at}`);
    
    // Test de connexion
    console.log("\n🔐 Test de validation du mot de passe...");
    const testUser = await query("SELECT * FROM users WHERE email = $1", [adminData.email]);
    const isPasswordValid = await bcrypt.compare(adminData.mot_de_passe, testUser.rows[0].mot_de_passe);
    
    if (isPasswordValid) {
      console.log("✅ Mot de passe validé avec succès !");
    } else {
      console.log("❌ Erreur de validation du mot de passe !");
    }
    
    console.log("\n🎉 Configuration terminée !");
    console.log("=" .repeat(50));
    console.log("Vous pouvez maintenant vous connecter avec :");
    console.log(`📧 Email: ${adminData.email}`);
    console.log(`🔑 Mot de passe: ${adminData.mot_de_passe}`);
    console.log(`👤 Rôle: Admin (accès complet)`);
    
  } catch (error) {
    console.error("❌ Erreur lors de la création de l'admin:", error);
  }
  
  process.exit(0);
}

createSpecificAdmin();