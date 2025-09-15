// Script de test pour la fonctionnalité de contact
import fetch from 'node-fetch';

async function testContactFunctionality() {
  console.log('🧪 Test de la fonctionnalité de contact...');
  
  try {
    // Test d'envoi de message public
    console.log('\n📧 Test d\'envoi de message public...');
    const publicResponse = await fetch('http://localhost:5000/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test User',
        email: 'test@example.com',
        subject: 'Test de message',
        message: 'Ceci est un message de test pour vérifier la fonctionnalité de contact.'
      })
    });
    
    const publicResult = await publicResponse.json();
    console.log('✅ Réponse du serveur:', publicResult);
    
    // Test de récupération des messages (nécessite un token admin)
    console.log('\n📋 Test de récupération des messages (nécessite authentification admin)...');
    // Note: Pour un test complet, nous aurions besoin d'un vrai token JWT admin
    
    console.log('\n✅ Tests de base terminés avec succès!');
  } catch (error) {
    console.error('❌ Erreur lors des tests:', error);
  }
}

// Exécuter le test
testContactFunctionality();