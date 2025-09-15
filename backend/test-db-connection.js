import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

// Test database connection
const testDb = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT) || 5432,
  user: process.env.DB_USER || 'boutique_user',
  password: process.env.DB_PASSWORD || 'boutique_password',
  database: process.env.DB_NAME || 'maboutique',
});

async function testConnection() {
  try {
    console.log('Testing database connection...');
    const client = await testDb.connect();
    console.log('✅ Database connection successful!');
    
    // Test a simple query
    const result = await client.query('SELECT NOW() as time');
    console.log('Current time from DB:', result.rows[0].time);
    
    // Check products table structure
    const tableResult = await client.query(`
      SELECT column_name, data_type, character_maximum_length 
      FROM information_schema.columns 
      WHERE table_name = 'products' AND column_name = 'image'
    `);
    console.log('Image column info:', tableResult.rows[0]);
    
    client.release();
    await testDb.end();
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    console.error('Error details:', error);
  }
}

testConnection();