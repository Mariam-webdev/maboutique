import bcrypt from 'bcrypt';
import pkg from 'pg';
const { Pool } = pkg;
import dotenv from 'dotenv';
dotenv.config();

// Configuration de la base de données
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || 'boutique_user',
  password: process.env.DB_PASSWORD || 'boutique_password',
  database: process.env.DB_NAME || 'maboutique',
  ssl: false
});

async function createAdminUser() {
  const client = await pool.connect();
  
  try {
    console.log('🔍 Connexion à la base de données...');
    
    // Données de l'utilisateur admin
    const adminData = {
      nom: 'Admin',
      prenom: 'Super',
      email: 'admin@maboutique.com',
      mot_de_passe: 'admin123', // Changez ce mot de passe !
      role: 'admin'
    };
    
    // Vérifier si l'utilisateur admin existe déjà
    const existingUser = await client.query(
      'SELECT id FROM users WHERE email = $1',
      [adminData.email]
    );
    
    if (existingUser.rows.length > 0) {
      console.log('👤 L\'utilisateur admin existe déjà !');
      
      // Mettre à jour le rôle pour s'assurer qu'il est admin
      await client.query(
        'UPDATE users SET role = $1 WHERE email = $2',
        ['admin', adminData.email]
      );
      
      console.log('✅ Rôle admin mis à jour pour:', adminData.email);
      return;
    }
    
    // Hacher le mot de passe
    console.log('🔒 Chiffrement du mot de passe...');
    const hashedPassword = await bcrypt.hash(adminData.mot_de_passe, 10);
    
    // Insérer le nouvel utilisateur admin
    console.log('👤 Création de l\'utilisateur admin...');
    const result = await client.query(
      `INSERT INTO users (nom, prenom, email, mot_de_passe, role, date_creation) 
       VALUES ($1, $2, $3, $4, $5, CURRENT_TIMESTAMP) 
       RETURNING id, nom, prenom, email, role`,
      [adminData.nom, adminData.prenom, adminData.email, hashedPassword, adminData.role]
    );
    
    const newAdmin = result.rows[0];
    
    console.log('✅ Utilisateur admin créé avec succès !');
    console.log('📧 Email:', newAdmin.email);
    console.log('🔑 Mot de passe:', adminData.mot_de_passe);
    console.log('👑 Rôle:', newAdmin.role);
    console.log('🆔 ID:', newAdmin.id);
    
    console.log('\n🚀 Vous pouvez maintenant vous connecter avec ces identifiants !');
    
  } catch (error) {
    console.error('❌ Erreur lors de la création de l\'admin:', error);
    
    if (error.code === '42P01') {
      console.log('\n📋 La table users n\'existe pas encore.');
      console.log('💡 Exécutez d\'abord la migration de la base de données :');
      console.log('   npm run migrate  ou  node check-db.js');
    }
  } finally {
    client.release();
    await pool.end();
  }
}

// Fonction pour mettre à jour un utilisateur existant en admin
async function makeUserAdmin(email) {
  const client = await pool.connect();
  
  try {
    console.log(`🔍 Recherche de l'utilisateur: ${email}`);
    
    const result = await client.query(
      'UPDATE users SET role = $1 WHERE email = $2 RETURNING id, nom, prenom, email, role',
      ['admin', email]
    );
    
    if (result.rows.length === 0) {
      console.log(`❌ Aucun utilisateur trouvé avec l'email: ${email}`);
      return;
    }
    
    const updatedUser = result.rows[0];
    console.log('✅ Utilisateur mis à jour avec succès !');
    console.log('👤 Nom:', updatedUser.prenom, updatedUser.nom);
    console.log('📧 Email:', updatedUser.email);
    console.log('👑 Nouveau rôle:', updatedUser.role);
    
  } catch (error) {
    console.error('❌ Erreur lors de la mise à jour:', error);
  } finally {
    client.release();
    await pool.end();
  }
}

// Récupérer les arguments de la ligne de commande
const args = process.argv.slice(2);

if (args.length > 0 && args[0] === '--update-user') {
  const email = args[1];
  if (!email) {
    console.log('❌ Veuillez fournir un email.');
    console.log('💡 Usage: node create-admin.js --update-user email@example.com');
    process.exit(1);
  }
  makeUserAdmin(email);
} else {
  createAdminUser();
}