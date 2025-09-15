import bcrypt from 'bcrypt';
import { query } from './config/db.js';
import dotenv from 'dotenv';

dotenv.config();

console.log('🔍 Création d\'un admin avec mot de passe correct...');

async function createCorrectAdmin() {
    try {
        const adminData = {
            nom: 'Admin',
            prenom: 'System',
            email: 'admin@maboutique.com',
            mot_de_passe: 'Admin123'  // Respecte les critères : majuscule + minuscule + chiffre
        };

        console.log(`📧 Email admin: ${adminData.email}`);
        console.log(`🔑 Mot de passe: ${adminData.mot_de_passe}`);

        // Vérifier si l'admin existe déjà
        const existingUser = await query(
            "SELECT * FROM users WHERE email = $1", 
            [adminData.email]
        );

        if (existingUser.rows.length > 0) {
            console.log('👤 Admin existe déjà, mise à jour du mot de passe...');
            
            // Hasher le nouveau mot de passe
            const hashedPassword = await bcrypt.hash(adminData.mot_de_passe, 12);
            
            // Mettre à jour le mot de passe et le rôle
            await query(
                "UPDATE users SET mot_de_passe = $1, role = 'admin' WHERE email = $2",
                [hashedPassword, adminData.email]
            );
            
            console.log('✅ Mot de passe admin mis à jour avec succès !');
        } else {
            console.log('➕ Création d\'un nouvel admin...');
            
            // Hasher le mot de passe
            const hashedPassword = await bcrypt.hash(adminData.mot_de_passe, 12);
            
            // Créer le nouvel admin
            const result = await query(
                "INSERT INTO users (nom, prenom, email, mot_de_passe, role) VALUES ($1, $2, $3, $4, 'admin') RETURNING *",
                [adminData.nom, adminData.prenom, adminData.email, hashedPassword]
            );
            
            console.log('✅ Admin créé avec succès !');
            console.log('🆔 ID:', result.rows[0].id);
        }

        // Test de connexion
        console.log('\n🧪 Test de connexion...');
        const loginData = {
            email: adminData.email,
            mot_de_passe: adminData.mot_de_passe
        };

        console.log('📡 Test API login...');
        const response = await fetch('http://localhost:5000/api/users/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(loginData)
        });

        const loginResult = await response.json();
        console.log('📊 Résultat login:', response.status, loginResult);

        if (response.ok && loginResult.token) {
            console.log('🎉 ✅ ADMIN PRÊT À UTILISER !');
            console.log('📧 Email: admin@maboutique.com');
            console.log('🔑 Mot de passe: Admin123');
            console.log('🎫 Token obtenu:', loginResult.token.substring(0, 20) + '...');
        } else {
            console.log('❌ Problème de connexion:', loginResult);
        }

    } catch (error) {
        console.error('❌ Erreur:', error.message);
        console.error(error.stack);
    }
}

createCorrectAdmin().then(() => {
    console.log('🏁 Terminé');
    process.exit(0);
}).catch(error => {
    console.error('💥 Erreur fatale:', error);
    process.exit(1);
});