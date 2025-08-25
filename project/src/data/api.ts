// src/data/api.ts

export interface Product {
    id: number;
    nom: string;
    prix: number;
    description: string;
    image: string;
    colors?: string[];
    sizes?: string[];
  }
  
  const API_URL = "http://localhost:5000/api"; // ton backend Express
  
  // Récupérer tous les produits
  export const getProducts = async (): Promise<Product[]> => {
    const response = await fetch(`${API_URL}/products`);
    if (!response.ok) {
      throw new Error("Erreur lors de la récupération des produits");
    }
    return response.json();
  };
  
  // Récupérer un produit par ID
  export const getProductById = async (id: number): Promise<Product> => {
    const response = await fetch(`${API_URL}/products/${id}`);
    if (!response.ok) {
      throw new Error("Produit introuvable");
    }
    return response.json();
  };
  
  // Ajouter un produit (si tu veux un formulaire d’ajout plus tard)
  export const addProduct = async (product: Product): Promise<Product> => {
    const response = await fetch(`${API_URL}/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });
    if (!response.ok) {
      throw new Error("Erreur lors de l’ajout du produit");
    }
    return response.json();
  };
  