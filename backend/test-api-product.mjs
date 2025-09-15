// Script de test pour l'API produits
import http from 'http';

// Données de test
const testProduct = {
  name: "Robe de Test API",
  price: 50000,
  description: "Robe de test pour vérifier l'API",
  category: "robes",
  colors: ["Rouge", "Bleu"],
  sizes: ["S", "M", "L"],
  featured: false,
  stock: 5,
  image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZTBiNGQwIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIiBmaWxsPSIjNzQzYWQwIj5URVNUPC90ZXh0Pjwvc3ZnPg=="
};

// Options de la requête
const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/products',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  }
};

console.log('🧪 Test de l\'API produits...');
console.log('Données envoyées:', JSON.stringify(testProduct, null, 2));

// Créer la requête
const req = http.request(options, (res) => {
  console.log(`Status: ${res.statusCode}`);
  console.log(`Headers: ${JSON.stringify(res.headers, null, 2)}`);
  
  let data = '';
  
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('Réponse du serveur:');
    try {
      const response = JSON.parse(data);
      console.log(JSON.stringify(response, null, 2));
    } catch (e) {
      console.log(data);
    }
  });
});

req.on('error', (error) => {
  console.error('Erreur de requête:', error);
});

// Envoyer les données
req.write(JSON.stringify(testProduct));
req.end();