import db, { query } from "../config/db.js";
import cacheService from "../services/cacheService.js";

// 🔹 Récupérer tous les produits
export const getProducts = async (req, res) => {
  try {
    console.log('📋 [BACKEND] Récupération des produits...');
    
    // Essayer de récupérer depuis le cache
    let products = await cacheService.getCachedProducts();
    
    if (!products) {
      // Si pas en cache, récupérer depuis la DB
      const result = await query("SELECT * FROM products ORDER BY created_at DESC");
      products = result.rows;
      
      // Mettre en cache
      await cacheService.cacheProducts(products);
    }
    
    // Convertir au format frontend
    const formattedProducts = products.map(product => ({
      id: product.id,
      name: product.nom,
      price: Number(product.prix),
      description: product.description,
      image: product.image,
      colors: typeof product.colors === 'string' 
        ? JSON.parse(product.colors) 
        : product.colors,
      sizes: typeof product.sizes === 'string' 
        ? JSON.parse(product.sizes) 
        : product.sizes,
      category: product.category,
      featured: product.featured,
      stock: product.stock
    }));

    console.log(`✅ [BACKEND] Retour de ${formattedProducts.length} produits formatés`);
    res.json(formattedProducts);
  } catch (error) {
    console.error('❌ [BACKEND] Erreur lors de la récupération des produits:', error);
    res.status(500).json({ error: "Erreur lors de la récupération des produits" });
  }
};

// 🔹 Récupérer un produit par ID
export const getProductById = async (req, res) => {
  const { id } = req.params;
  
  try {
    const result = await query("SELECT * FROM products WHERE id = $1", [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Produit non trouvé" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Erreur lors de la récupération du produit:", error);
    res.status(500).json({ error: "Erreur lors de la récupération du produit" });
  }
};

// 🔹 Ajouter un nouveau produit (admin seulement)
export const addProduct = async (req, res) => {
  console.log('📝 [BACKEND] === DÉBUT AJOUT PRODUIT ===');
  console.log('📝 [BACKEND] Données reçues pour ajout produit:', JSON.stringify(req.body, null, 2));
  console.log('📝 [BACKEND] Headers:', req.headers);
  console.log('📝 [BACKEND] User from middleware:', req.user);
  
  // Mapper les champs frontend vers backend
  const nom = req.body.name || req.body.nom;
  const prix = req.body.price || req.body.prix;
  const { description, image, colors, sizes, category, featured, stock } = req.body;

  console.log('🔍 [BACKEND] Champs mappés:', { nom, prix, description, category, featured, stock });
  console.log('🎨 [BACKEND] Colors:', colors, 'Type:', typeof colors);
  console.log('📏 [BACKEND] Sizes:', sizes, 'Type:', typeof sizes);
  console.log('🖼️ [BACKEND] Image length:', image ? image.length : 0);

  // Vérification des champs obligatoires
  if (!nom || !prix || !category) {
    console.log('❌ [BACKEND] Données manquantes:', { nom, prix, category });
    return res.status(400).json({ 
      success: false,
      message: "Nom, prix et catégorie sont obligatoires",
      code: 'MISSING_FIELDS',
      details: { nom: !!nom, prix: !!prix, category: !!category }
    });
  }

  // Vérifier la taille de l'image - Augmenté à 6MB
  if (image && image.length > 6 * 1024 * 1024) {
    console.log('❌ [BACKEND] Image trop grande:', image.length);
    return res.status(400).json({
      success: false,
      message: "L'image est trop grande. Veuillez sélectionner une image plus petite (max 6MB).",
      code: 'IMAGE_TOO_LARGE'
    });
  }

  try {
    console.log('💾 [BACKEND] Insertion en base:', {
      nom, prix: Number(prix), description, category, featured, stock
    });
    console.log('💾 [BACKEND] Préparation des données JSON...');
    
    // S'assurer que colors et sizes sont des tableaux
    const colorsArray = Array.isArray(colors) ? colors : (typeof colors === 'string' ? JSON.parse(colors) : colors || []);
    const sizesArray = Array.isArray(sizes) ? sizes : (typeof sizes === 'string' ? JSON.parse(sizes) : sizes || []);
    
    const colorsJson = JSON.stringify(colorsArray);
    const sizesJson = JSON.stringify(sizesArray);
    
    console.log('💾 [BACKEND] Colors JSON:', colorsJson);
    console.log('💾 [BACKEND] Sizes JSON:', sizesJson);
    
    const result = await query(
      `INSERT INTO products (nom, prix, description, image, colors, sizes, category, featured, stock) 
       VALUES ($1, $2, $3, $4, $5::jsonb, $6::jsonb, $7, $8, $9) RETURNING *`,
      [
        nom,
        Number(prix),
        description || '',
        image || '',
        colorsJson,
        sizesJson,
        category,
        featured || false,
        Number(stock) || 0
      ]
    );
    
    console.log('✅ [BACKEND] Insertion réussie dans la base de données');
    console.log('✅ [BACKEND] Produit inséré:', result.rows[0]);

    // Invalider le cache des produits
    await cacheService.invalidateProducts();
    
    // Convertir la réponse au format frontend
    const product = {
      id: result.rows[0].id,
      name: result.rows[0].nom,
      price: Number(result.rows[0].prix),
      description: result.rows[0].description,
      image: result.rows[0].image,
      colors: typeof result.rows[0].colors === 'string' 
        ? JSON.parse(result.rows[0].colors) 
        : result.rows[0].colors,
      sizes: typeof result.rows[0].sizes === 'string' 
        ? JSON.parse(result.rows[0].sizes) 
        : result.rows[0].sizes,
      category: result.rows[0].category,
      featured: result.rows[0].featured,
      stock: result.rows[0].stock
    };

    console.log('✅ [BACKEND] Produit ajouté avec succès:', product);
    res.status(201).json({ 
      success: true,
      message: "Produit ajouté avec succès", 
      ...product
    });
  } catch (error) {
    console.error('❌ [BACKEND] ===== ERREUR LORS DE L\'AJOUT DU PRODUIT =====');
    console.error('❌ [BACKEND] Message d\'erreur:', error.message);
    console.error('❌ [BACKEND] Stack trace:', error.stack);
    console.error('❌ [BACKEND] Code d\'erreur:', error.code);
    console.error('❌ [BACKEND] Détails complets:', error);
    
    // Vérifier si c'est une erreur de contrainte de taille
    if (error.code === '22001') { // String data right truncation
      return res.status(400).json({
        success: false,
        error: "L'image est trop grande pour être enregistrée.",
        details: "Veuillez sélectionner une image plus petite.",
        code: 'IMAGE_TOO_LARGE_DB'
      });
    }
    
    // Vérifier si c'est une erreur de validation
    if (error.code === '23502') { // Not null violation
      return res.status(400).json({
        success: false,
        error: "Données manquantes obligatoires.",
        details: error.detail,
        code: 'MISSING_REQUIRED_DATA'
      });
    }
    
    // Vérifier si c'est une erreur de type
    if (error.code === '22P02') { // Invalid text representation
      return res.status(400).json({
        success: false,
        error: "Format de données invalide.",
        details: "Vérifiez que les prix et stocks sont des nombres valides.",
        code: 'INVALID_DATA_FORMAT'
      });
    }
    
    res.status(500).json({ 
      success: false,
      error: "Erreur lors de l'ajout du produit",
      details: error.message,
      code: error.code
    });
  }
  
  console.log('📝 [BACKEND] === FIN AJOUT PRODUIT ===');
};

// 🔹 Mettre à jour un produit
export const updateProduct = async (req, res) => {
  const { id } = req.params;
  console.log('🔄 [BACKEND] Modification produit ID:', id, 'Données:', req.body);
  
  // Mapper les champs frontend vers backend
  const nom = req.body.name || req.body.nom;
  const prix = req.body.price || req.body.prix;
  const { description, image, colors, sizes, category, featured, stock } = req.body;

  try {
    const result = await query(
      `UPDATE products 
       SET nom = $1, prix = $2, description = $3, image = $4, colors = $5::jsonb, sizes = $6::jsonb, 
           category = $7, featured = $8, stock = $9, updated_at = CURRENT_TIMESTAMP
       WHERE id = $10 RETURNING *`,
      [
        nom, Number(prix), description, image,
        JSON.stringify(colors || []),
        JSON.stringify(sizes || []),
        category, featured, Number(stock) || 0, id
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ 
        success: false,
        message: "Produit non trouvé" 
      });
    }

    // Invalider le cache des produits
    await cacheService.invalidateProducts();
    
    // Convertir la réponse au format frontend
    const product = {
      id: result.rows[0].id,
      name: result.rows[0].nom,
      price: Number(result.rows[0].prix),
      description: result.rows[0].description,
      image: result.rows[0].image,
      colors: typeof result.rows[0].colors === 'string' 
        ? JSON.parse(result.rows[0].colors) 
        : result.rows[0].colors,
      sizes: typeof result.rows[0].sizes === 'string' 
        ? JSON.parse(result.rows[0].sizes) 
        : result.rows[0].sizes,
      category: result.rows[0].category,
      featured: result.rows[0].featured,
      stock: result.rows[0].stock
    };

    console.log('✅ [BACKEND] Produit modifié avec succès:', product);
    res.json({ 
      success: true,
      message: "Produit mis à jour avec succès",
      ...product
    });
  } catch (error) {
    console.error('❌ [BACKEND] Erreur lors de la mise à jour du produit:', error);
    res.status(500).json({ 
      success: false,
      error: "Erreur lors de la mise à jour du produit",
      details: error.message
    });
  }
};

// 🔹 Supprimer un produit
export const deleteProduct = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await query("DELETE FROM products WHERE id = $1 RETURNING *", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Produit non trouvé" });
    }

    // Invalider le cache des produits
    await cacheService.invalidateProducts();

    res.json({ message: "Produit supprimé avec succès" });
  } catch (error) {
    console.error("Erreur lors de la suppression du produit:", error);
    res.status(500).json({ error: "Erreur lors de la suppression du produit" });
  }
};

// 🔹 Récupérer les produits populaires
export const getPopularProducts = async (req, res) => {
  try {
    // Essayer de récupérer depuis le cache
    let popularProducts = await cacheService.getPopularProducts();
    
    if (!popularProducts) {
      // Requête pour les produits les plus vendus (basée sur les commandes)
      const result = await query(`
        SELECT p.*, COUNT(oi.product_id) as sales_count
        FROM products p
        LEFT JOIN order_items oi ON p.id = oi.product_id
        GROUP BY p.id
        ORDER BY sales_count DESC, p.featured DESC
        LIMIT 6
      `);
      
      popularProducts = result.rows;
      
      // Mettre en cache
      await cacheService.cachePopularProducts(popularProducts);
    }

    res.json(popularProducts);
  } catch (error) {
    console.error("Erreur lors de la récupération des produits populaires:", error);
    res.status(500).json({ error: "Erreur lors de la récupération des produits populaires" });
  }
};
