#!/usr/bin/env node

// Script to apply database migrations
import fs from 'fs';
import path from 'path';
import db, { query } from './config/db.js';

async function applyMigrations() {
  console.log('🔄 Applying database migrations...');
  
  try {
    // Read and apply the migration file
    const migrationPath = path.join(process.cwd(), 'migrations', '001-increase-image-column-size.sql');
    const migrationSQL = fs.readFileSync(migrationPath, 'utf8');
    
    console.log('📝 Executing migration:', migrationSQL);
    
    await query(migrationSQL);
    
    console.log('✅ Migration applied successfully!');
    console.log('✅ Image column size increased to VARCHAR(5000)');
    
    // Test the change by checking the column info
    const result = await query(`
      SELECT column_name, data_type, character_maximum_length 
      FROM information_schema.columns 
      WHERE table_name = 'products' AND column_name = 'image'
    `);
    
    console.log('🔍 Updated column info:', result.rows[0]);
    
    await db.end();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error applying migration:', error.message);
    console.error('Details:', error);
    await db.end();
    process.exit(1);
  }
}

applyMigrations();