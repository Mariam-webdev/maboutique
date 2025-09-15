import pkg from 'pg';
import redis from 'redis';
import dotenv from "dotenv";

dotenv.config();
const { Pool } = pkg;

// Configuration PostgreSQL
const db = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT) || 5432,
  user: process.env.DB_USER || 'boutique_user',
  password: process.env.DB_PASSWORD || 'boutique_password',
  database: process.env.DB_NAME || 'maboutique',
  max: 20, // maximum de connexions
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

// Configuration Redis
const redisClient = redis.createClient({
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT) || 6379,
  password: process.env.REDIS_PASSWORD || undefined,
});

// Connexion PostgreSQL
db.on('connect', () => {
  console.log('✅ Connecté à PostgreSQL maboutique');
});

db.on('error', (err) => {
  console.error('❌ Erreur PostgreSQL:', err);
});

// Connexion Redis
redisClient.on('connect', () => {
  console.log('✅ Connecté à Redis cache');
});

redisClient.on('error', (err) => {
  console.error('❌ Erreur Redis:', err);
});

// Initialiser Redis
redisClient.connect().catch(console.error);

// Helper pour les requêtes avec gestion d'erreur
export const query = async (text, params) => {
  const start = Date.now();
  try {
    const res = await db.query(text, params);
    const duration = Date.now() - start;
    console.log('Executed query', { text, duration, rows: res.rowCount });
    return res;
  } catch (error) {
    console.error('Database query error:', error);
    throw error;
  }
};

export default db;
export { redisClient };