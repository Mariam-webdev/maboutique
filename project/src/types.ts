// src/types.ts
export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  category?: string;
  colors?: string[];   // ✅ Ajouté
  sizes?: string[];    // ✅ Optionnel pour les tailles
  featured?: boolean;  // ✅ Ajouté pour Home.tsx
  stock?: number;      // ✅ Ajouté pour la gestion des stocks
}
