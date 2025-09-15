import { query } from './config/db.js';
import dotenv from 'dotenv';

dotenv.config();

console.log('🔧 Remise en admin du compte mariamkorkadiallo@gmail.com...');

async function fixAdminMariam() {
    try {
        const email = 'mariamkorkadiallo@gmail.com';
        
        // Vérifier si l'utilisateur existe
        console.log('🔍 Vérification de l\'utilisateur...');
        const userCheck = await query(
            "SELECT * FROM users WHERE email = $1", 
            [email]
        );

        if (userCheck.rows.length === 0) {
            console.log('❌ Utilisateur non trouvé:', email);
            return;
        }

        const user = userCheck.rows[0];
        console.log('👤 Utilisateur trouvé:');
        console.log('   ID:', user.id);
        console.log('   Nom:', user.nom, user.prenom);
        console.log('   Email:', user.email);
        console.log('   Rôle actuel:', user.role);

        // Mettre à jour le rôle en admin
        console.log('🔄 Mise à jour du rôle en admin...');
        const updateResult = await query(
            "UPDATE users SET role = 'admin' WHERE email = $1 RETURNING *",
            [email]
        );

        if (updateResult.rows.length > 0) {
            console.log('✅ Rôle mis à jour avec succès !');
            console.log('👑 Nouveau rôle:', updateResult.rows[0].role);
            
            // Test de connexion pour vérifier
            console.log('\n🧪 Test de connexion...');
            const loginResponse = await fetch('http://localhost:5000/api/users/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: email,
                    mot_de_passe: 'MotDePasseActuel' // Il faudra utiliser le vrai mot de passe
                })
            });
            
            if (loginResponse.ok) {
                const loginData = await loginResponse.json();
                console.log('✅ Test de connexion réussi !');
                console.log('👤 Rôle confirmé:', loginData.user.role);
            } else {
                console.log('⚠️ Test de connexion échoué (normal si mot de passe incorrect)');
                console.log('📝 Status:', loginResponse.status);
            }
            
        } else {
            console.log('❌ Échec de la mise à jour');
        }

    } catch (error) {
        console.error('❌ Erreur:', error.message);
        console.error(error.stack);
    }
}

// Fonction pour afficher tous les admins
async function listAdmins() {
    try {
        console.log('\n📋 Liste des administrateurs actuels:');
        const adminResult = await query(
            "SELECT id, nom, prenom, email, role FROM users WHERE role = 'admin'"
        );
        
        if (adminResult.rows.length === 0) {
            console.log('❌ Aucun administrateur trouvé !');
        } else {
            adminResult.rows.forEach((admin, index) => {
                console.log(`   ${index + 1}. ${admin.prenom} ${admin.nom} (${admin.email}) - ID: ${admin.id}`);
            });
        }
    } catch (error) {
        console.error('❌ Erreur lors de la liste des admins:', error.message);
    }
}

fixAdminMariam()
    .then(() => listAdmins())
    .then(() => {
        console.log('\n🏁 Terminé');
        process.exit(0);
    })
    .catch(error => {
        console.error('💥 Erreur fatale:', error);
        process.exit(1);
    });