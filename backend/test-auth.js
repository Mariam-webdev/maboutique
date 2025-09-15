#!/usr/bin/env node

// Script de test pour les fonctionnalités d'authentification
import fetch from 'node-fetch';

const API_BASE = 'http://localhost:5000/api';

// Couleurs pour les logs
const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  reset: '\x1b[0m'
};

const log = (color, message) => console.log(`${colors[color]}${message}${colors.reset}`);

// Test des APIs d'authentification
async function testAuthentication() {
  log('blue', '🧪 === Test du système d\'authentification ===');
  
  try {
    // 1. Test d'inscription
    log('yellow', '\n📝 Test d\'inscription...');
    const registerData = {
      nom: 'Dupont',
      prenom: 'Jean',
      email: `test_${Date.now()}@example.com`,
      mot_de_passe: 'motdepasse123'
    };

    const registerResponse = await fetch(`${API_BASE}/users/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(registerData)
    });

    const registerResult = await registerResponse.json();
    
    if (registerResponse.ok) {
      log('green', '✅ Inscription réussie!');
      console.log('   Utilisateur créé:', registerResult.user);
    } else {
      log('red', '❌ Échec de l\'inscription:');
      console.log('   Erreur:', registerResult.message);
      return;
    }

    // 2. Test de connexion
    log('yellow', '\n🔐 Test de connexion...');
    const loginData = {
      email: registerData.email,
      mot_de_passe: registerData.mot_de_passe
    };

    const loginResponse = await fetch(`${API_BASE}/users/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(loginData)
    });

    const loginResult = await loginResponse.json();
    
    if (loginResponse.ok) {
      log('green', '✅ Connexion réussie!');
      console.log('   Token reçu:', loginResult.token ? 'Oui' : 'Non');
      console.log('   Utilisateur:', loginResult.user);
      
      // 3. Test du profil utilisateur
      log('yellow', '\n👤 Test récupération profil...');
      const profileResponse = await fetch(`${API_BASE}/users/profile`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${loginResult.token}`,
          'Content-Type': 'application/json',
        }
      });

      const profileResult = await profileResponse.json();
      
      if (profileResponse.ok) {
        log('green', '✅ Profil récupéré avec succès!');
        console.log('   Profil:', profileResult);
      } else {
        log('red', '❌ Échec récupération profil:');
        console.log('   Erreur:', profileResult.message);
      }

    } else {
      log('red', '❌ Échec de la connexion:');
      console.log('   Erreur:', loginResult.message);
    }

  } catch (error) {
    log('red', `❌ Erreur lors des tests: ${error.message}`);
    log('yellow', '💡 Assurez-vous que le serveur backend est démarré sur le port 5000');
  }
}

// Test de connexion avec un compte inexistant
async function testInvalidLogin() {
  log('blue', '\n🧪 === Test avec des identifiants invalides ===');
  
  try {
    const loginData = {
      email: 'inexistant@example.com',
      mot_de_passe: 'mauvais_mot_de_passe'
    };

    const loginResponse = await fetch(`${API_BASE}/users/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(loginData)
    });

    const loginResult = await loginResponse.json();
    
    if (loginResponse.status === 401) {
      log('green', '✅ Gestion des erreurs de connexion fonctionne correctement');
      console.log('   Message d\'erreur:', loginResult.message);
    } else {
      log('red', '❌ La gestion des erreurs ne fonctionne pas comme attendu');
    }

  } catch (error) {
    log('red', `❌ Erreur lors du test: ${error.message}`);
  }
}

// Exécuter tous les tests
async function runAllTests() {
  await testAuthentication();
  await testInvalidLogin();
  log('blue', '\n🏁 Tests terminés!');
}

runAllTests();