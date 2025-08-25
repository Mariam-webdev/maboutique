import { Product } from '../types';

// 🔹 Imports des images locales
import Robe4 from '../assets/mes-images/Robe4.jpeg';
import Robe5 from '../assets/mes-images/Robe5.jpeg';
import Robe10 from '../assets/mes-images/Robe10.jpeg';
import Voile1 from '../assets/mes-images/Voile1.jpeg';
import Voile2 from '../assets/mes-images/Voile2.jpeg';
import Voile3 from '../assets/mes-images/Voile3.jpeg';
import Robe13 from '../assets/mes-images/Robe13.jpeg';
import Voile4 from '../assets/mes-images/Voile4.jpeg';


export const products: Product[] = [
  {
    id: 1,
    name: "Robe Élégance Moderne",
    price: 200000,
    image: Robe4, // ✅ ici on utilise la variable, pas une string
    category: "robes",
    colors: ["Noir", "Marine", "Bordeaux"],
    sizes: ["S", "M", "L", "XL"],
    description: "Une robe élégante et moderne, parfaite pour toutes occasions spéciales.",
    featured: true
  },
  {
    id: 2,
    name: "Voile Soie Premium",
    price: 70000,
    image: Voile1, // ✅ image locale
    category: "voiles",
    colors: ["Blanc", "Crème", "Rose poudré"],
    sizes: ["Unique"],
    description: "Voile en soie de haute qualité, doux et confortable.",
    featured: true
  },
  {
    id: 3,
    name: "Robe Confort Quotidien",
    price: 300000,
    image: Robe5,
    category: "robes",
    colors: ["Gris", "Bleu ciel", "Vert sauge"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Robe confortable pour le quotidien, coupe décontractée et moderne."
  },
  {
    id: 4,
    name: "Voile Coton Bio",
    price: 60000,
    image: Voile2,
    category: "voiles",
    colors: ["Blanc", "Noir", "Taupe"],
    sizes: ["Unique"],
    description: "Voile en coton biologique, respectueux de l'environnement."
  },
  {
    id: 5,
    name: "Robe Cérémonie",
    price: 400000,
    image: Robe10,
    category: "robes",
    colors: ["Noir", "Violet", "Emeraude"],
    sizes: ["S", "M", "L", "XL"],
    description: "Robe de cérémonie sophistiquée avec finitions délicates.",
    featured: true
  },
  {
    id: 4,
    name: "Voile Coton Bio",
    price: 60000,
    image: Voile3,
    category: "voiles",
    colors: ["Blanc", "Noir", "Taupe"],
    sizes: ["Unique"],
    description: "Voile en coton biologique, respectueux de l'environnement."
  },
  {
    id: 5,
    name: "Robe habaya",
    price: 400000,
    image: Robe13,
    category: "robes",
    colors: ["Noir", "Violet", "Emeraude"],
    sizes: ["S", "M", "L", "XL"],
    description: "Robe de cérémonie sophistiquée avec finitions délicates.",
    featured: true
  },
  {
    id: 2,
    name: "Voile Soie Premium",
    price: 70000,
    image: Voile4, // ✅ image locale
    category: "voiles",
    colors: ["Blanc", "Crème", "Rose poudré"],
    sizes: ["Unique"],
    description: "Voile en soie de haute qualité, doux et confortable.",
    featured: true
  },
  
];
