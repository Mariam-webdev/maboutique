import { query } from './config/db.js';

async function testProductAdd() {
  console.log('🧪 Test d\'ajout de produit');
  console.log('========================');
  
  const testProduct = {
    nom: 'Test Produit',
    prix: 10000,
    description: 'Produit de test pour vérifier l\'ajout',
    image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZTBiNGQwIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIiBmaWxsPSIjNzQzYWQwIj5URVNUPC90ZXh0Pjwvc3ZnPg==',
    colors: ['Rouge', 'Bleu'],
    sizes: ['S', 'M', 'L'],
    category: 'robes',
    featured: false,
    stock: 10
  };
  
  try {
    console.log('💾 Insertion du produit de test...');
    
    const result = await query(
      `INSERT INTO products (nom, prix, description, image, colors, sizes, category, featured, stock) 
       VALUES ($1, $2, $3, $4, $5::jsonb, $6::jsonb, $7, $8, $9) RETURNING *`,
      [
        testProduct.nom,
        testProduct.prix,
        testProduct.description,
        testProduct.image,
        JSON.stringify(testProduct.colors),
        JSON.stringify(testProduct.sizes),
        testProduct.category,
        testProduct.featured,
        testProduct.stock
      ]
    );
    
    console.log('✅ Produit inséré avec succès:');
    console.log(result.rows[0]);
    
    // Nettoyage
    console.log('🧹 Suppression du produit de test...');
    await query('DELETE FROM products WHERE id = $1', [result.rows[0].id]);
    console.log('✅ Nettoyage terminé');
    
  } catch (error) {
    console.error('❌ Erreur lors du test:', error);
    console.error('Message:', error.message);
    console.error('Code:', error.code);
  }
  
  process.exit(0);
}

testProductAdd();