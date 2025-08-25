// src/types.ts
export interface Product {
    id: number;
    name: string;
    price: number;
    category: string;
    image: string;
    featured?: boolean; // optionnel : pour les produits vedettes
  }
  