import { Product } from "../types";

// Import des images locales - corrigé pour correspondre aux fichiers réels
// import R1 from '../assets/mes-images/R1.jpeg';
import R2 from '../assets/mes-images/R2.jpeg';
import Robe3 from '../assets/mes-images/Robe3.jpeg';
// import Robe4 from '../assets/mes-images/Robe4.jpeg';
import robe4 from '../assets/mes-images/robe4.jpg'; // Extension .jpg et en minuscule
import Robe5 from '../assets/mes-images/Robe5.jpeg';
import Robe6 from '../assets/mes-images/Robe6.jpeg';
import Robe7 from '../assets/mes-images/Robe7.jpeg';
import Robe8 from '../assets/mes-images/Robe8.jpeg';
import Robe9 from '../assets/mes-images/Robe9.jpeg';
import Robe10 from '../assets/mes-images/Robe10.jpeg';
import Robe11 from '../assets/mes-images/Robe11.jpeg';
import Robe12 from '../assets/mes-images/Robe12.jpeg';
import Robe13 from '../assets/mes-images/Robe13.jpeg';
import Robe14 from '../assets/mes-images/Robe14.jpeg';
import Voile1 from '../assets/mes-images/Voile1.jpeg';
import Voile2 from '../assets/mes-images/Voile2.jpeg';
import Voile3 from '../assets/mes-images/Voile3.jpeg';
import Voile4 from '../assets/mes-images/Voile4.jpeg';

export const products: Product[] = [
  {
    id: 1,
    name: "Robe Fleurie Élégante",
    price: 45000, // Prix en GNF
    description: "Robe élégante avec motif floral, parfaite pour les occasions spéciales.",
    // image: R1,
    image: Robe3, // Utilisation d'une image disponible comme substitut
    category: "robes",
    colors: ["Rouge", "Bleu", "Noir"],
    sizes: ["S", "M", "L"],
    featured: true
  },
  {
    id: 2,
    name: "Voile Satin Premium",
    price: 25000, // Prix en GNF
    description: "Voile en satin de haute qualité, doux et confortable.",
    image: Voile1,
    category: "voiles",
    colors: ["Blanc", "Beige", "Rose"],
    sizes: ["Unique"],
    featured: false
  },
  {
    id: 3,
    name: "Robe de Soirée Sophistiquée",
    price: 85000,
    description: "Robe de soirée sophistiquée pour les grandes occasions et événements.",
    image: R2,
    category: "robes",
    colors: ["Noir", "Bordeaux", "Bleu Marine"],
    sizes: ["S", "M", "L", "XL"],
    featured: true
  },
  {
    id: 4,
    name: "Voile Brodé Délicat",
    price: 35000,
    description: "Voile avec broderies délicates et finitions de qualité artisanale.",
    image: Voile2,
    category: "voiles",
    colors: ["Blanc", "Crème", "Rose Pâle"],
    sizes: ["Unique"],
    featured: false
  },
  {
    id: 5,
    name: "Robe Casual Chic",
    price: 55000,
    description: "Robe décontractée parfaite pour le quotidien avec une touche d'élégance.",
    image: Robe3,
    category: "robes",
    colors: ["Bleu", "Vert", "Violet"],
    sizes: ["XS", "S", "M", "L"],
    featured: true
  },
  {
    id: 6,
    name: "Voile Premium Luxe",
    price: 45000,
    description: "Voile haut de gamme en soie naturelle, un luxe abordable.",
    image: Voile3,
    category: "voiles",
    colors: ["Or", "Argent", "Blanc Perlé"],
    sizes: ["Unique"],
    featured: true
  },
  {
    id: 7,
    name: "Robe Moderne Tendance",
    price: 65000,
    description: "Robe moderne aux lignes épurées, idéale pour un look contemporain.",
    image: robe4, // Utilisation de l'image avec extension .jpg
    category: "robes",
    colors: ["Gris", "Beige", "Blanc"],
    sizes: ["S", "M", "L"],
    featured: false
  },
  {
    id: 8,
    name: "Robe Traditionnelle Revisitée",
    price: 70000,
    description: "Robe traditionnelle avec une touche moderne, alliant heritage et style.",
    image: Robe5,
    category: "robes",
    colors: ["Marron", "Orange", "Rouge"],
    sizes: ["S", "M", "L", "XL"],
    featured: true
  },
  {
    id: 9,
    name: "Voile Coloré Vibrant",
    price: 30000,
    description: "Voile aux couleurs vives pour égayer votre garde-robe.",
    image: Voile4,
    category: "voiles",
    colors: ["Turquoise", "Corail", "Jaune"],
    sizes: ["Unique"],
    featured: false
  },
  {
    id: 10,
    name: "Robe Festive Élégante",
    price: 80000,
    description: "Robe parfaite pour les fêtes et célébrations importantes.",
    image: Robe6,
    category: "robes",
    colors: ["Or", "Argent", "Bronze"],
    sizes: ["XS", "S", "M", "L", "XL"],
    featured: true
  },
  {
    id: 11,
    name: "Robe Décontractée Confort",
    price: 50000,
    description: "Robe confortable pour tous les jours sans compromis sur le style.",
    image: Robe7,
    category: "robes",
    colors: ["Bleu Ciel", "Rose", "Vert Menthe"],
    sizes: ["S", "M", "L"],
    featured: false
  },
  {
    id: 12,
    name: "Robe Bohème Chic",
    price: 60000,
    description: "Robe au style bohème pour un look décontracté mais raffiné.",
    image: Robe8,
    category: "robes",
    colors: ["Terracotta", "Beige", "Blanc Cassé"],
    sizes: ["S", "M", "L", "XL"],
    featured: false
  },
  {
    id: 13,
    name: "Robe Classique Intemporelle",
    price: 75000,
    description: "Robe classique qui ne se démode jamais, un investissement sûr.",
    image: Robe9,
    category: "robes",
    colors: ["Noir", "Marine", "Gris Anthracite"],
    sizes: ["XS", "S", "M", "L"],
    featured: true
  },
  {
    id: 14,
    name: "Robe d'Été Fraîche",
    price: 48000,
    description: "Robe légère et fraîche, parfaite pour les journées ensoleillées.",
    image: Robe10,
    category: "robes",
    colors: ["Blanc", "Jaune Pastel", "Bleu Clair"],
    sizes: ["S", "M", "L"],
    featured: false
  }
];