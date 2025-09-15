import { query } from './config/db.js';
import dotenv from 'dotenv';

dotenv.config();

console.log('🔍 Test de connexion à la base de données...');

async function testDatabaseConnection() {
    try {
        // Test de connexion basique
        console.log('1. Test de connexion...');
        const testResult = await query('SELECT NOW()');
        console.log('✅ Connexion OK:', testResult.rows[0].now);

        // Vérifier si la table products existe
        console.log('\n2. Vérification de la table products...');
        const tableCheck = await query(`
            SELECT column_name, data_type, is_nullable 
            FROM information_schema.columns 
            WHERE table_name = 'products'
            ORDER BY ordinal_position;
        `);
        
        if (tableCheck.rows.length > 0) {
            console.log('✅ Table products trouvée avec les colonnes:');
            tableCheck.rows.forEach(col => {
                console.log(`   - ${col.column_name}: ${col.data_type} (nullable: ${col.is_nullable})`);
            });
        } else {
            console.log('❌ Table products non trouvée!');
            return;
        }

        // Test d'insertion simple
        console.log('\n3. Test d\'insertion de produit...');
        
        const testProduct = {
            nom: 'Test Product Debug',
            prix: 50.00,
            description: 'Produit de test pour diagnostic',
            image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZTBiNGQwIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIiBmaWxsPSIjNzQzYWQwIj5URVNUPC90ZXh0Pjwvc3ZnPg==',
            colors: JSON.stringify(['Rouge', 'Bleu']),
            sizes: JSON.stringify(['S', 'M']),
            category: 'robes',
            featured: false,
            stock: 5
        };

        console.log('📝 Données à insérer:', testProduct);

        const insertResult = await query(`
            INSERT INTO products (nom, prix, description, image, colors, sizes, category, featured, stock) 
            VALUES ($1, $2, $3, $4, $5::jsonb, $6::jsonb, $7, $8, $9) 
            RETURNING *
        `, [
            testProduct.nom,
            testProduct.prix,
            testProduct.description,
            testProduct.image,
            testProduct.colors,
            testProduct.sizes,
            testProduct.category,
            testProduct.featured,
            testProduct.stock
        ]);

        console.log('✅ Produit inséré avec succès!');
        console.log('🆔 ID:', insertResult.rows[0].id);
        console.log('📛 Nom:', insertResult.rows[0].nom);
        console.log('🎨 Colors:', insertResult.rows[0].colors);
        console.log('📏 Sizes:', insertResult.rows[0].sizes);

        // Nettoyer le produit de test
        await query('DELETE FROM products WHERE id = $1', [insertResult.rows[0].id]);
        console.log('🧹 Produit de test supprimé');

    } catch (error) {
        console.error('❌ Erreur:', error);
        console.error('💡 Détails:', error.message);
        console.error('🔍 Stack:', error.stack);
    }
}

testDatabaseConnection().then(() => {
    console.log('\n🏁 Test terminé');
    process.exit(0);
}).catch(error => {
    console.error('💥 Erreur fatale:', error);
    process.exit(1);
});