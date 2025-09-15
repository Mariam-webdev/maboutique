// Script to run database migrations
const { up: up1 } = require('./migrations/01_alter_products_image_column.js');
const up2 = require('./migrations/02_update_contact_messages_table.js');

async function runMigration() {
  try {
    console.log('🚀 Starting database migration...');
    
    // Run first migration
    console.log('🔧 Running migration 01: Alter products image column...');
    await up1();
    
    // Run second migration
    console.log('🔧 Running migration 02: Update contact messages table...');
    await up2();
    
    console.log('✅ All database migrations completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Database migration failed:', error);
    process.exit(1);
  }
}

runMigration();