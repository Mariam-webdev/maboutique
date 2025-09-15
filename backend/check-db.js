#!/usr/bin/env node

// Script pour vérifier la connexion à la base de données
import db, { query } from './config/db.js';
import { redisClient } from './config/db.js';

async function checkDatabase() {
  console.log('🔍 Vérification de la connexion à la base de données...\n');

  try {
    // Test PostgreSQL
    console.log('📊 Test PostgreSQL...');
    const result = await query('SELECT NOW() as current_time, version() as pg_version');
    console.log('✅ PostgreSQL connecté!');
    console.log('   Heure:', result.rows[0].current_time);
    console.log('   Version:', result.rows[0].pg_version.split(',')[0]);

    // Vérifier la structure des tables
    console.log('\n🗄️ Vérification des tables...');
    const tables = await query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      ORDER BY table_name
    `);
    
    console.log('   Tables trouvées:', tables.rows.map(t => t.table_name).join(', '));

    // Compter les utilisateurs
    const userCount = await query('SELECT COUNT(*) as count FROM users');
    console.log(`   Nombre d'utilisateurs: ${userCount.rows[0].count}`);

    // Test Redis
    console.log('\n🔴 Test Redis...');
    await redisClient.set('test_key', 'test_value', { EX: 60 });
    const redisTest = await redisClient.get('test_key');
    
    if (redisTest === 'test_value') {
      console.log('✅ Redis connecté et fonctionnel!');
      await redisClient.del('test_key');
    } else {
      console.log('❌ Redis ne fonctionne pas correctement');
    }

  } catch (error) {
    console.error('❌ Erreur de connexion:', error.message);
    console.log('\n💡 Solutions possibles:');
    console.log('   1. Vérifiez que PostgreSQL est démarré (docker-compose up -d)');
    console.log('   2. Vérifiez les variables d\'environnement dans .env');
    console.log('   3. Vérifiez que la base de données "maboutique" existe');
    
    process.exit(1);
  }

  console.log('\n🎉 Toutes les connexions fonctionnent correctement!');
  process.exit(0);
}

checkDatabase();