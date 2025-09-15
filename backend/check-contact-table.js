// Script pour vérifier la structure de la table contact_messages
import { query } from './config/db.js';

async function checkContactMessagesTable() {
  try {
    console.log('🔍 Vérification de la structure de la table contact_messages...');
    
    // Vérifier si la table existe
    const tableExists = await query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_name = 'contact_messages'
      )
    `);
    
    if (!tableExists.rows[0].exists) {
      console.log('❌ La table contact_messages n\'existe pas');
      return;
    }
    
    console.log('✅ La table contact_messages existe');
    
    // Récupérer la structure de la table
    const columns = await query(`
      SELECT column_name, data_type, is_nullable 
      FROM information_schema.columns 
      WHERE table_name = 'contact_messages' 
      ORDER BY ordinal_position
    `);
    
    console.log('📋 Structure de la table:');
    columns.rows.forEach(column => {
      console.log(`  - ${column.column_name} (${column.data_type}) ${column.is_nullable === 'YES' ? 'NULL' : 'NOT NULL'}`);
    });
    
    // Vérifier si les colonnes nécessaires existent
    const requiredColumns = ['id', 'name', 'email', 'message', 'status', 'created_at', 'updated_at'];
    const existingColumns = columns.rows.map(col => col.column_name);
    
    const missingColumns = requiredColumns.filter(col => !existingColumns.includes(col));
    if (missingColumns.length > 0) {
      console.log(`❌ Colonnes manquantes: ${missingColumns.join(', ')}`);
    } else {
      console.log('✅ Toutes les colonnes requises sont présentes');
    }
    
    // Vérifier les nouvelles colonnes
    const newColumns = ['phone', 'subject', 'reply', 'reply_date'];
    const existingNewColumns = newColumns.filter(col => existingColumns.includes(col));
    if (existingNewColumns.length > 0) {
      console.log(`✅ Colonnes supplémentaires présentes: ${existingNewColumns.join(', ')}`);
    } else {
      console.log('ℹ️  Les colonnes supplémentaires (phone, subject, reply, reply_date) ne sont pas encore présentes');
    }
    
  } catch (error) {
    console.error('❌ Erreur lors de la vérification:', error);
  }
}

// Exécuter la vérification
checkContactMessagesTable();