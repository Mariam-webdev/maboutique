#!/usr/bin/env node

// Script to test database connection with fixed configuration
import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

// Test database connection with explicit string password
const testDb = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT) || 5432,
  user: process.env.DB_USER || 'boutique_user',
  password: String(process.env.DB_PASSWORD || 'boutique_password'), // Ensure it's a string
  database: process.env.DB_NAME || 'maboutique',
  max: 1,
  idleTimeoutMillis: 1000,
  connectionTimeoutMillis: 2000,
});

async function testConnection() {
  try {
    console.log('Testing database connection with fixed configuration...');
    console.log('DB Config:', {
      host: process.env.DB_HOST,
      port: process.env.DB_PORT,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD ? '[HIDDEN]' : 'NOT SET',
      database: process.env.DB_NAME
    });
    
    const client = await testDb.connect();
    console.log('✅ Database connection successful!');
    
    // Test a simple query
    const result = await client.query('SELECT NOW() as time');
    console.log('Current time from DB:', result.rows[0].time);
    
    client.release();
    await testDb.end();
    console.log('✅ Test completed successfully!');
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    console.error('Error code:', error.code);
    console.error('Error details:', error);
    try {
      await testDb.end();
    } catch (endError) {
      console.error('Error closing connection:', endError.message);
    }
  }
}

testConnection();