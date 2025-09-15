// Script pour mettre à jour manuellement la base de données
import { query } from './config/db.js';

async function updateDatabaseSchema() {
  console.log('🔧 Mise à jour du schéma de la base de données...');
  
  try {
    // Ajout de la colonne phone si elle n'existe pas
    console.log('📱 Ajout de la colonne phone...');
    await query(`
      ALTER TABLE contact_messages 
      ADD COLUMN IF NOT EXISTS phone VARCHAR(20)
    `);
    
    // Ajout de la colonne subject si elle n'existe pas
    console.log('📝 Ajout de la colonne subject...');
    await query(`
      ALTER TABLE contact_messages 
      ADD COLUMN IF NOT EXISTS subject VARCHAR(255)
    `);
    
    // Ajout de la colonne reply si elle n'existe pas
    console.log('↩️ Ajout de la colonne reply...');
    await query(`
      ALTER TABLE contact_messages 
      ADD COLUMN IF NOT EXISTS reply TEXT
    `);
    
    // Ajout de la colonne reply_date si elle n'existe pas
    console.log('📅 Ajout de la colonne reply_date...');
    await query(`
      ALTER TABLE contact_messages 
      ADD COLUMN IF NOT EXISTS reply_date TIMESTAMP
    `);
    
    console.log('✅ Mise à jour du schéma terminée avec succès!');
  } catch (error) {
    console.error('❌ Erreur lors de la mise à jour du schéma:', error);
  }
}

// Exécuter la mise à jour
updateDatabaseSchema();