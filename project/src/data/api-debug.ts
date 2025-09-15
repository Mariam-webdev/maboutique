import { Product } from '../types';
import { products } from './products';

const API_URL = "http://localhost:5000/api";

// Version forcée qui utilise TOUJOURS les données locales (pour debug)
export const getProductsLocal = async (): Promise<Product[]> => {
  console.log('🏠 [API LOCAL] Utilisation forcée des données locales...');
  console.log('🏠 [API LOCAL] Nombre de produits locaux:', products.length);
  
  // Vérifier que toutes les images sont présentes
  products.forEach((product, index) => {
    if (!product.image) {
      console.warn(`⚠️ [API LOCAL] Produit ${index + 1} sans image:`, product.name);
    } else {
      console.log(`✅ [API LOCAL] Produit ${index + 1} avec image:`, product.name);
    }
  });
  
  // Simuler un délai d'API
  await new Promise(resolve => setTimeout(resolve, 300));
  console.log('🎉 [API LOCAL] Retour de', products.length, 'produits locaux avec toutes les images');
  return products;
};

// Fonction principale modifiée pour basculer facilement
export const getProducts = async (): Promise<Product[]> => {
  // Pour le debug, forcer l'utilisation des données locales
  const FORCE_LOCAL = true; // Changez à false pour utiliser le backend
  
  if (FORCE_LOCAL) {
    return getProductsLocal();
  }
  
  try {
    console.log('🔄 [API] Tentative de récupération des produits depuis le backend...');
    const response = await fetch(`${API_URL}/products`);
    if (response.ok) {
      const backendProducts = await response.json();
      console.log('📊 [API] Produits backend reçus:', backendProducts.length);
      console.log('🔍 [API] Exemple de produit backend:', backendProducts[0]);
      
      // Vérifier si les produits backend ont toutes les propriétés nécessaires
      const validProducts = backendProducts.every((p: any) => 
        p && typeof p.id === 'number' && p.name && typeof p.price === 'number' && p.image
      );
      
      if (validProducts && backendProducts.length >= 10) {
        console.log('✅ [API] Produits backend valides, utilisation de ces données');
        return backendProducts;
      } else {
        console.warn('⚠️ [API] Produits backend incomplets, basculement vers les données locales');
        throw new Error('Données backend incomplètes');
      }
    }
    throw new Error('API non disponible');
  } catch (error) {
    console.warn('⚠️ [API] Backend non disponible ou données invalides, utilisation des données locales:', error);
    return getProductsLocal();
  }
};

// Récupérer un produit par ID
export const getProductById = async (id: number): Promise<Product> => {
  try {
    const response = await fetch(`${API_URL}/products/${id}`);
    if (response.ok) {
      return response.json();
    }
    throw new Error('API non disponible');
  } catch (error) {
    console.warn('Backend non disponible, recherche locale:', error);
    const product = products.find(p => p.id === id);
    if (!product) {
      throw new Error("Produit introuvable");
    }
    // Simuler un délai d'API
    await new Promise(resolve => setTimeout(resolve, 300));
    return product;
  }
};

// Ajouter un produit (si tu veux un formulaire d'ajout plus tard)
export const addProduct = async (product: Product): Promise<Product> => {
  const response = await fetch(`${API_URL}/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });
  if (!response.ok) {
    throw new Error("Erreur lors de l'ajout du produit");
  }
  return response.json();
};