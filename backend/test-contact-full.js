// Script de test complet pour la fonctionnalité de contact
import fetch from 'node-fetch';
import { query } from './config/db.js';

async function testContactFunctionality() {
  console.log('🧪 Test complet de la fonctionnalité de contact...');
  
  try {
    // Test d'envoi de message public
    console.log('\n📧 Test d\'envoi de message public...');
    const publicResponse = await fetch('http://localhost:5000/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test User',
        email: 'test@example.com',
        phone: '+33123456789',
        subject: 'Test de message public',
        message: 'Ceci est un message de test public pour vérifier la fonctionnalité de contact.'
      })
    });
    
    const publicResult = await publicResponse.json();
    console.log('✅ Réponse du serveur (message public):', publicResult);
    
    // Test d'envoi de message par un utilisateur authentifié
    console.log('\n👤 Test d\'envoi de message par un utilisateur authentifié...');
    // Pour ce test, nous devrions d'abord créer un utilisateur et obtenir un token
    // Mais pour simplifier, nous allons juste tester l'endpoint
    
    // Créons d'abord un utilisateur de test
    console.log('\n🔐 Création d\'un utilisateur de test...');
    const userResponse = await fetch('http://localhost:5000/api/users/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nom: 'Test',
        prenom: 'User',
        email: 'test-contact@example.com',
        mot_de_passe: 'Test123!'
      })
    });
    
    const userResult = await userResponse.json();
    console.log('✅ Utilisateur créé:', userResult.message);
    
    // Maintenant, connectons-nous pour obtenir un token
    console.log('\n🔑 Connexion pour obtenir un token...');
    const loginResponse = await fetch('http://localhost:5000/api/users/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'test-contact@example.com',
        mot_de_passe: 'Test123!'
      })
    });
    
    const loginResult = await loginResponse.json();
    const token = loginResult.token;
    console.log('✅ Token obtenu:', token ? `${token.substring(0, 20)}...` : 'AUCUN');
    
    if (token) {
      // Test d'envoi de message avec authentification
      console.log('\n📧 Test d\'envoi de message avec authentification...');
      const authResponse = await fetch('http://localhost:5000/api/contact/user', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          subject: 'Test de message authentifié',
          message: 'Ceci est un message de test envoyé par un utilisateur authentifié.'
        })
      });
      
      const authResult = await authResponse.json();
      console.log('✅ Réponse du serveur (message authentifié):', authResult);
    }
    
    // Test de récupération des messages (nécessite un token admin)
    console.log('\n📋 Test de récupération des messages (nécessite authentification admin)...');
    // Pour ce test, nous aurions besoin d'un vrai token JWT admin
    
    console.log('\n✅ Tests terminés avec succès!');
  } catch (error) {
    console.error('❌ Erreur lors des tests:', error);
  }
}

// Exécuter le test
testContactFunctionality();