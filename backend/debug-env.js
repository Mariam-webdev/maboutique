import dotenv from 'dotenv';

// Charger les variables d'environnement
dotenv.config();

console.log('🔍 Vérification des variables d\'environnement...');
console.log('📍 Répertoire de travail:', process.cwd());

console.log('\n📋 Variables DB:');
console.log('DB_HOST:', process.env.DB_HOST);
console.log('DB_PORT:', process.env.DB_PORT);
console.log('DB_USER:', process.env.DB_USER);
console.log('DB_PASSWORD:', process.env.DB_PASSWORD ? '***' + process.env.DB_PASSWORD.slice(-3) : 'undefined');
console.log('DB_NAME:', process.env.DB_NAME);

console.log('\n🔍 Types:');
console.log('DB_HOST type:', typeof process.env.DB_HOST);
console.log('DB_PORT type:', typeof process.env.DB_PORT);
console.log('DB_USER type:', typeof process.env.DB_USER);
console.log('DB_PASSWORD type:', typeof process.env.DB_PASSWORD);
console.log('DB_NAME type:', typeof process.env.DB_NAME);

console.log('\n📊 Longueurs:');
console.log('DB_HOST length:', process.env.DB_HOST?.length);
console.log('DB_PORT length:', process.env.DB_PORT?.length);
console.log('DB_USER length:', process.env.DB_USER?.length);
console.log('DB_PASSWORD length:', process.env.DB_PASSWORD?.length);
console.log('DB_NAME length:', process.env.DB_NAME?.length);

// Vérifier le fichier .env
import fs from 'fs';
import path from 'path';

const envPath = path.join(process.cwd(), '.env');
console.log('\n📄 Contenu du fichier .env:');
console.log('Fichier existe:', fs.existsSync(envPath));

if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf8');
    console.log('Contenu (.env):');
    envContent.split('\n').forEach((line, index) => {
        if (line.trim() && !line.startsWith('#')) {
            console.log(`   ${index + 1}: ${line}`);
        }
    });
}

// Test de configuration PostgreSQL corrigée
import pkg from 'pg';
const { Pool } = pkg;

console.log('\n🔧 Test de configuration PostgreSQL...');

// Configuration avec validation
const dbConfig = {
    host: String(process.env.DB_HOST || 'localhost'),
    port: parseInt(process.env.DB_PORT || '5432'),
    user: String(process.env.DB_USER || 'boutique_user'),
    password: String(process.env.DB_PASSWORD || 'boutique_password'),
    database: String(process.env.DB_NAME || 'maboutique'),
};

console.log('Configuration finale:');
console.log({
    ...dbConfig,
    password: '***' + dbConfig.password.slice(-3)
});

try {
    const testPool = new Pool(dbConfig);
    
    console.log('\n⚡ Test de connexion...');
    const client = await testPool.connect();
    const result = await client.query('SELECT NOW()');
    console.log('✅ Connexion réussie!', result.rows[0].now);
    
    client.release();
    await testPool.end();
    
} catch (error) {
    console.error('❌ Erreur de connexion:', error.message);
}