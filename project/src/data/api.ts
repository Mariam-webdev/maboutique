// src/data/api.ts
import { Product } from '../types';
import { products } from './products';

const API_URL = "http://localhost:5000/api"; // ton backend Express

// Récupérer tous les produits
export const getProducts = async (): Promise<Product[]> => {
  // Désactiver le mode forcé pour utiliser le backend
  const FORCE_LOCAL = false; // Changez à true pour utiliser les données locales
  
  if (FORCE_LOCAL) {
    console.log('🏠 [API] Mode forcé: utilisation des données locales pour toutes les images');
    console.log('🏠 [API] Nombre de produits locaux:', products.length);
    
    // Vérifier que toutes les images sont présentes
    products.forEach((product, index) => {
      if (!product.image) {
        console.warn(`⚠️ [API] Produit ${index + 1} sans image:`, product.name);
      } else {
        console.log(`✅ [API] Produit ${index + 1} avec image:`, product.name);
      }
    });
    
    await new Promise(resolve => setTimeout(resolve, 300));
    console.log('🎉 [API] Retour de', products.length, 'produits locaux avec toutes les images');
    return products;
  }
  
  try {
    console.log('🔄 [API] Tentative de récupération des produits depuis le backend...');
    // Essayer d'abord l'API backend
    const response = await fetch(`${API_URL}/products`);
    if (response.ok) {
      const backendProducts = await response.json();
      console.log('📊 [API] Produits backend reçus:', backendProducts.length);
      console.log('🔍 [API] Exemple de produit backend:', backendProducts[0]);
      
      // Vérifier si les produits backend ont toutes les propriétés nécessaires
      const validProducts = backendProducts.every((p: any) => 
        p && typeof p.id === 'number' && p.name && typeof p.price === 'number'
      );
      
      if (validProducts && backendProducts.length > 0) {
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
    console.log('📦 [API] Chargement des produits locaux:', products.length, 'produits');
    
    // Vérifier que toutes les images sont présentes
    const productsWithImages = products.map(product => {
      if (!product.image) {
        console.warn('⚠️ [API] Produit sans image détecté:', product.name, product.id);
      } else {
        console.log('🖼️ [API] Image OK pour:', product.name, '->', product.image);
      }
      return product;
    });
    
    // Simuler un délai d'API
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log('✅ [API] Retour de', productsWithImages.length, 'produits avec images');
    return productsWithImages;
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
  
  // Ajouter un produit (réservé aux admins)
  export const addProduct = async (productData: any): Promise<Product> => {
    try {
      console.log('➕ [API] Ajout d\'un nouveau produit:', productData);
      
      // Préparer les données pour l'API
      const apiData = {
        name: productData.name,
        description: productData.description,
        price: Number(productData.price),
        category: productData.category,
        colors: Array.isArray(productData.colors) ? productData.colors : productData.colors?.split(',').map((c: string) => c.trim()).filter((c: string) => c) || [],
        sizes: Array.isArray(productData.sizes) ? productData.sizes : productData.sizes?.split(',').map((s: string) => s.trim()).filter((s: string) => s) || [],
        featured: productData.featured,
        stock: productData.stock || 0,
        image: productData.image // Base64 ou URL
      };
      
      // Vérifier la taille de l'image - Augmenté à 6MB
      if (apiData.image && apiData.image.length > 6 * 1024 * 1024) {
        throw new Error("L'image est trop grande. Veuillez sélectionner une image plus petite (max 6MB).");
      }
      
      const token = localStorage.getItem('token');
      console.log('🔐 [API] Token utilisé pour la requête:', token ? `${token.substring(0, 10)}...` : 'AUCUN');
      
      if (!token) {
        throw new Error("Vous n'êtes pas connecté. Veuillez vous reconnecter.");
      }
      
      const response = await fetch(`${API_URL}/products`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(apiData),
      });
      
      const responseData = await response.json();
      console.log('📡 [API] Réponse du serveur:', response.status, responseData);
      
      if (!response.ok) {
        // Gérer spécifiquement les erreurs d'authentification
        if (response.status === 401 || response.status === 403) {
          // Effacer le token invalide
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          throw new Error("Votre session a expiré. Veuillez vous reconnecter.");
        }
        
        const errorMessage = responseData.message || responseData.error || "Erreur lors de l'ajout du produit";
        console.error('❌ [API] Erreur serveur:', response.status, errorMessage);
        throw new Error(errorMessage);
      }
      
      const newProduct = responseData;
      console.log('✅ [API] Produit ajouté avec succès:', newProduct);
      return newProduct;
    } catch (error: any) {
      console.error('❌ [API] Erreur lors de l\'ajout:', error);
      if (error.message) {
        throw new Error(error.message);
      } else {
        throw new Error("Erreur de connexion. Veuillez vérifier que le serveur est démarré.");
      }
    }
  };

// Modifier un produit (réservé aux admins)
export const updateProduct = async (id: number, productData: any): Promise<Product> => {
  try {
    console.log('🔄 [API] Modification du produit ID:', id, productData);
    
    const apiData = {
      name: productData.name,
      description: productData.description,
      price: Number(productData.price),
      category: productData.category,
      colors: Array.isArray(productData.colors) ? productData.colors : productData.colors?.split(',').map((c: string) => c.trim()).filter((c: string) => c) || [],
      sizes: Array.isArray(productData.sizes) ? productData.sizes : productData.sizes?.split(',').map((s: string) => s.trim()).filter((s: string) => s) || [],
      featured: productData.featured,
      stock: productData.stock || 0,
      image: productData.image
    };
    
    const token = localStorage.getItem('token');
    console.log('🔐 [API] Token utilisé pour la requête:', token ? `${token.substring(0, 10)}...` : 'AUCUN');
    
    if (!token) {
      throw new Error("Vous n'êtes pas connecté. Veuillez vous reconnecter.");
    }
    
    const response = await fetch(`${API_URL}/products/${id}`, {
      method: "PUT",
      headers: { 
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify(apiData),
    });
    
    if (!response.ok) {
      // Gérer spécifiquement les erreurs d'authentification
      if (response.status === 401 || response.status === 403) {
        // Effacer le token invalide
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        throw new Error("Votre session a expiré. Veuillez vous reconnecter.");
      }
      
      const errorData = await response.json();
      throw new Error(errorData.message || "Erreur lors de la modification du produit");
    }
    
    const updatedProduct = await response.json();
    console.log('✅ [API] Produit modifié avec succès:', updatedProduct);
    return updatedProduct;
  } catch (error) {
    console.error('❌ [API] Erreur lors de la modification:', error);
    throw error;
  }
};

// Supprimer un produit (réservé aux admins)
export const deleteProduct = async (id: number): Promise<void> => {
  try {
    console.log('🗑️ [API] Suppression du produit ID:', id);
    
    const token = localStorage.getItem('token');
    console.log('🔐 [API] Token utilisé pour la requête:', token ? `${token.substring(0, 10)}...` : 'AUCUN');
    
    if (!token) {
      throw new Error("Vous n'êtes pas connecté. Veuillez vous reconnecter.");
    }
    
    const response = await fetch(`${API_URL}/products/${id}`, {
      method: "DELETE",
      headers: { 
        "Authorization": `Bearer ${token}`
      },
    });
    
    if (!response.ok) {
      // Gérer spécifiquement les erreurs d'authentification
      if (response.status === 401 || response.status === 403) {
        // Effacer le token invalide
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        throw new Error("Votre session a expiré. Veuillez vous reconnecter.");
      }
      
      const errorData = await response.json();
      throw new Error(errorData.message || "Erreur lors de la suppression du produit");
    }
    
    console.log('✅ [API] Produit supprimé avec succès');
  } catch (error) {
    console.error('❌ [API] Erreur lors de la suppression:', error);
    throw error;
  }
};

// === GESTION DES UTILISATEURS ADMIN ===

// Récupérer tous les utilisateurs (admin seulement)
export const getAllUsers = async (): Promise<any[]> => {
  try {
    console.log('👥 [API] Récupération de tous les utilisateurs...');
    
    const token = localStorage.getItem('token');
    console.log('🔐 [API] Token utilisé pour la requête:', token ? `${token.substring(0, 10)}...` : 'AUCUN');
    
    if (!token) {
      throw new Error("Vous n'êtes pas connecté. Veuillez vous reconnecter.");
    }
    
    const response = await fetch(`${API_URL}/admin/users`, {
      method: "GET",
      headers: { 
        "Authorization": `Bearer ${token}`
      },
    });
    
    if (!response.ok) {
      // Gérer spécifiquement les erreurs d'authentification
      if (response.status === 401 || response.status === 403) {
        // Effacer le token invalide
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        throw new Error("Votre session a expiré. Veuillez vous reconnecter.");
      }
      
      const errorData = await response.json();
      throw new Error(errorData.message || "Erreur lors de la récupération des utilisateurs");
    }
    
    const data = await response.json();
    console.log('✅ [API] Utilisateurs récupérés:', data.total);
    return data.users;
  } catch (error) {
    console.error('❌ [API] Erreur récupération utilisateurs:', error);
    throw error;
  }
};

// Récupérer les statistiques utilisateurs
export const getUserStats = async (): Promise<any> => {
  try {
    console.log('📊 [API] Récupération statistiques utilisateurs...');
    
    const token = localStorage.getItem('token');
    console.log('🔐 [API] Token utilisé pour la requête:', token ? `${token.substring(0, 10)}...` : 'AUCUN');
    
    if (!token) {
      throw new Error("Vous n'êtes pas connecté. Veuillez vous reconnecter.");
    }
    
    const response = await fetch(`${API_URL}/admin/users/stats`, {
      method: "GET",
      headers: { 
        "Authorization": `Bearer ${token}`
      },
    });
    
    if (!response.ok) {
      // Gérer spécifiquement les erreurs d'authentification
      if (response.status === 401 || response.status === 403) {
        // Effacer le token invalide
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        throw new Error("Votre session a expiré. Veuillez vous reconnecter.");
      }
      
      const errorData = await response.json();
      throw new Error(errorData.message || "Erreur lors des statistiques");
    }
    
    const data = await response.json();
    console.log('✅ [API] Statistiques reçues:', data.stats);
    return data.stats;
  } catch (error) {
    console.error('❌ [API] Erreur statistiques:', error);
    throw error;
  }
};

// Promouvoir un utilisateur en admin
export const promoteToAdmin = async (userId: number): Promise<any> => {
  try {
    console.log('👑 [API] Promotion utilisateur ID:', userId);
    
    const token = localStorage.getItem('token');
    console.log('🔐 [API] Token utilisé pour la requête:', token ? `${token.substring(0, 10)}...` : 'AUCUN');
    
    if (!token) {
      throw new Error("Vous n'êtes pas connecté. Veuillez vous reconnecter.");
    }
    
    const response = await fetch(`${API_URL}/admin/users/${userId}/promote`, {
      method: "PUT",
      headers: { 
        "Authorization": `Bearer ${token}`
      },
    });
    
    if (!response.ok) {
      // Gérer spécifiquement les erreurs d'authentification
      if (response.status === 401 || response.status === 403) {
        // Effacer le token invalide
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        throw new Error("Votre session a expiré. Veuillez vous reconnecter.");
      }
      
      const errorData = await response.json();
      throw new Error(errorData.message || "Erreur lors de la promotion");
    }
    
    const data = await response.json();
    console.log('✅ [API] Promotion réussie:', data.message);
    return data;
  } catch (error) {
    console.error('❌ [API] Erreur promotion:', error);
    throw error;
  }
};

// Rétrograder un admin en client
export const demoteFromAdmin = async (userId: number): Promise<any> => {
  try {
    console.log('👤 [API] Rétrogradation admin ID:', userId);
    
    const token = localStorage.getItem('token');
    console.log('🔐 [API] Token utilisé pour la requête:', token ? `${token.substring(0, 10)}...` : 'AUCUN');
    
    if (!token) {
      throw new Error("Vous n'êtes pas connecté. Veuillez vous reconnecter.");
    }
    
    const response = await fetch(`${API_URL}/admin/users/${userId}/demote`, {
      method: "PUT",
      headers: { 
        "Authorization": `Bearer ${token}`
      },
    });
    
    if (!response.ok) {
      // Gérer spécifiquement les erreurs d'authentification
      if (response.status === 401 || response.status === 403) {
        // Effacer le token invalide
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        throw new Error("Votre session a expiré. Veuillez vous reconnecter.");
      }
      
      const errorData = await response.json();
      throw new Error(errorData.message || "Erreur lors de la rétrogradation");
    }
    
    const data = await response.json();
    console.log('✅ [API] Rétrogradation réussie:', data.message);
    return data;
  } catch (error) {
    console.error('❌ [API] Erreur rétrogradation:', error);
    throw error;
  }
};

// Supprimer un utilisateur (admin seulement)
export const deleteUser = async (userId: number): Promise<void> => {
  try {
    console.log('🗑️ [API] Suppression de l\'utilisateur ID:', userId);
    
    const token = localStorage.getItem('token');
    console.log('🔐 [API] Token utilisé pour la requête:', token ? `${token.substring(0, 10)}...` : 'AUCUN');
    
    if (!token) {
      throw new Error("Vous n'êtes pas connecté. Veuillez vous reconnecter.");
    }
    
    const response = await fetch(`${API_URL}/admin/users/${userId}`, {
      method: "DELETE",
      headers: { 
        "Authorization": `Bearer ${token}`
      },
    });
    
    if (!response.ok) {
      // Gérer spécifiquement les erreurs d'authentification
      if (response.status === 401 || response.status === 403) {
        // Effacer le token invalide
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        throw new Error("Votre session a expiré. Veuillez vous reconnecter.");
      }
      
      const errorData = await response.json();
      throw new Error(errorData.message || "Erreur lors de la suppression de l'utilisateur");
    }
    
    console.log('✅ [API] Utilisateur supprimé avec succès');
  } catch (error) {
    console.error('❌ [API] Erreur suppression utilisateur:', error);
    throw error;
  }
};

// === GESTION DES COMMANDES ADMIN ===

// Récupérer toutes les commandes (admin seulement)
export const getAllOrders = async (): Promise<any[]> => {
  try {
    console.log('📦 [API] Récupération de toutes les commandes...');
    
    const token = localStorage.getItem('token');
    console.log('🔐 [API] Token utilisé pour la requête:', token ? `${token.substring(0, 10)}...` : 'AUCUN');
    
    if (!token) {
      throw new Error("Vous n'êtes pas connecté. Veuillez vous reconnecter.");
    }
    
    const response = await fetch(`${API_URL}/admin/orders`, {
      method: "GET",
      headers: { 
        "Authorization": `Bearer ${token}`
      },
    });
    
    if (!response.ok) {
      // Gérer spécifiquement les erreurs d'authentification
      if (response.status === 401 || response.status === 403) {
        // Effacer le token invalide
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        throw new Error("Votre session a expiré. Veuillez vous reconnecter.");
      }
      
      const errorData = await response.json();
      throw new Error(errorData.message || "Erreur lors de la récupération des commandes");
    }
    
    const data = await response.json();
    console.log('✅ [API] Commandes récupérées:', data.total);
    return data.orders;
  } catch (error) {
    console.error('❌ [API] Erreur récupération commandes:', error);
    throw error;
  }
};

// Récupérer les statistiques des commandes (admin seulement)
export const getOrderStats = async (): Promise<any> => {
  try {
    console.log('📊 [API] Récupération des statistiques des commandes...');
    
    const token = localStorage.getItem('token');
    console.log('🔐 [API] Token utilisé pour la requête:', token ? `${token.substring(0, 10)}...` : 'AUCUN');
    
    if (!token) {
      throw new Error("Vous n'êtes pas connecté. Veuillez vous reconnecter.");
    }
    
    const response = await fetch(`${API_URL}/admin/orders/stats`, {
      method: "GET",
      headers: { 
        "Authorization": `Bearer ${token}`
      },
    });
    
    if (!response.ok) {
      // Gérer spécifiquement les erreurs d'authentification
      if (response.status === 401 || response.status === 403) {
        // Effacer le token invalide
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        throw new Error("Votre session a expiré. Veuillez vous reconnecter.");
      }
      
      const errorData = await response.json();
      throw new Error(errorData.message || "Erreur lors de la récupération des statistiques des commandes");
    }
    
    const data = await response.json();
    console.log('✅ [API] Statistiques commandes récupérées:', data);
    return data;
  } catch (error) {
    console.error('❌ [API] Erreur récupération statistiques commandes:', error);
    throw error;
  }
};

// === GESTION DES MESSAGES DE CONTACT ===

// Envoyer un message de contact (utilisateur authentifié)
export const sendContactMessageFromUser = async (subject: string, message: string): Promise<any> => {
  try {
    console.log('📧 [API] Envoi d\'un message de contact par un utilisateur...');
    
    const token = localStorage.getItem('token');
    console.log('🔐 [API] Token utilisé pour la requête:', token ? `${token.substring(0, 10)}...` : 'AUCUN');
    
    if (!token) {
      throw new Error("Vous n'êtes pas connecté. Veuillez vous reconnecter.");
    }
    
    const response = await fetch(`${API_URL}/contact/user`, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({ subject, message }),
    });
    
    if (!response.ok) {
      // Gérer spécifiquement les erreurs d'authentification
      if (response.status === 401 || response.status === 403) {
        // Effacer le token invalide
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        throw new Error("Votre session a expiré. Veuillez vous reconnecter.");
      }
      
      const errorData = await response.json();
      throw new Error(errorData.message || "Erreur lors de l'envoi du message");
    }
    
    const data = await response.json();
    console.log('✅ [API] Message envoyé avec succès:', data);
    return data;
  } catch (error) {
    console.error('❌ [API] Erreur envoi message:', error);
    throw error;
  }
};

// Répondre à un message (admin seulement)
export const replyToContactMessage = async (messageId: number, reply: string): Promise<any> => {
  try {
    console.log('📧 [API] Réponse à un message de contact...');
    
    const token = localStorage.getItem('token');
    console.log('🔐 [API] Token utilisé pour la requête:', token ? `${token.substring(0, 10)}...` : 'AUCUN');
    
    if (!token) {
      throw new Error("Vous n'êtes pas connecté. Veuillez vous reconnecter.");
    }
    
    const response = await fetch(`${API_URL}/contact/${messageId}/reply`, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({ reply }),
    });
    
    if (!response.ok) {
      // Gérer spécifiquement les erreurs d'authentification
      if (response.status === 401 || response.status === 403) {
        // Effacer le token invalide
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        throw new Error("Votre session a expiré. Veuillez vous reconnecter.");
      }
      
      const errorData = await response.json();
      throw new Error(errorData.message || "Erreur lors de l'envoi de la réponse");
    }
    
    const data = await response.json();
    console.log('✅ [API] Réponse envoyée avec succès:', data);
    return data;
  } catch (error) {
    console.error('❌ [API] Erreur envoi réponse:', error);
    throw error;
  }
};
