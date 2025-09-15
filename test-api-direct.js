// Test direct de l'API d'ajout de produits
const API_URL = 'http://localhost:5000/api';

async function testProductAdd() {
    console.log('🧪 Test d\'ajout de produit via API...');
    
    // 1. Connexion admin
    console.log('🔐 1. Connexion admin...');
    try {
        const loginResponse = await fetch(`${API_URL}/users/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'admin@maboutique.com',
                mot_de_passe: 'Admin123'  // Mot de passe avec la bonne complexité
            })
        });
        
        const loginData = await loginResponse.json();
        console.log('📡 Login response:', loginResponse.status, loginData);
        
        if (!loginResponse.ok || !loginData.token) {
            console.error('❌ Échec de connexion admin');
            return;
        }
        
        const token = loginData.token;
        console.log('✅ Connexion admin réussie, token obtenu');
        
        // 2. Test ajout produit
        console.log('📝 2. Ajout de produit...');
        const productData = {
            name: 'Test Robe API Direct',
            price: 75000,
            description: 'Robe de test ajoutée via l\'API directe pour diagnostic',
            category: 'robes',
            colors: ['Rouge', 'Bleu', 'Vert'],
            sizes: ['S', 'M', 'L'],
            featured: false,
            stock: 10,
            image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGQ2Yjk2Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTQiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIiBmaWxsPSJ3aGl0ZSI+VEVTVCBBUE08L3RleHQ+PC9zdmc+'
        };
        
        console.log('📊 Données produit:', productData);
        
        const addResponse = await fetch(`${API_URL}/products`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(productData)
        });
        
        const addResult = await addResponse.json();
        console.log('📡 Add response:', addResponse.status, addResult);
        
        if (addResponse.ok) {
            console.log('🎉 ✅ PRODUIT AJOUTÉ AVEC SUCCÈS!');
            console.log('🆔 Nouveau produit ID:', addResult.id);
            console.log('📛 Nom:', addResult.name);
            console.log('💰 Prix:', addResult.price, 'GNF');
            
            // Vérifier que le produit apparaît dans la liste
            console.log('🔍 3. Vérification dans la liste...');
            const listResponse = await fetch(`${API_URL}/products`);
            const products = await listResponse.json();
            
            const foundProduct = products.find(p => p.id === addResult.id);
            if (foundProduct) {
                console.log('✅ Produit trouvé dans la liste !');
                console.log('🎯 L\'AJOUT DE PRODUITS FONCTIONNE CORRECTEMENT !');
            } else {
                console.log('⚠️ Produit non trouvé dans la liste');
            }
            
        } else {
            console.error('❌ Échec de l\'ajout:', addResult);
        }
        
    } catch (error) {
        console.error('💥 Erreur:', error);
    }
}

testProductAdd();