// Migration script to alter the image column in products table
// Changes image column from VARCHAR(500) to TEXT to support base64 encoded images

import { query } from '../config/db.js';

async function up() {
  try {
    console.log('🚀 Starting migration: Altering image column in products table');
    
    // Alter the image column to TEXT type
    await query(`
      ALTER TABLE products 
      ALTER COLUMN image TYPE TEXT
    `);
    
    console.log('✅ Migration completed successfully: image column changed to TEXT');
  } catch (error) {
    console.error('❌ Migration failed:', error);
    throw error;
  }
}

async function down() {
  try {
    console.log('🔄 Rolling back migration: Reverting image column to VARCHAR(500)');
    
    // Revert the image column back to VARCHAR(500)
    await query(`
      ALTER TABLE products 
      ALTER COLUMN image TYPE VARCHAR(500)
    `);
    
    console.log('✅ Rollback completed successfully: image column reverted to VARCHAR(500)');
  } catch (error) {
    console.error('❌ Rollback failed:', error);
    throw error;
  }
}

// Export the functions
export { up, down };