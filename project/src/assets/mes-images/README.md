# Images de Ma Boutique

## 📁 Structure des Images

Ce dossier contient toutes les images utilisées dans l'application Ma Boutique.

### 🖼️ Images Principales

#### Robes (14 images)
- `R1.jpeg` - `R2.jpeg` : Robes premium (129KB, 106KB)
- `Robe3.jpeg` - `Robe14.jpeg` : Collection complète (19KB - 115KB)

#### Voiles (4 images)  
- `Voile1.jpeg` - `Voile4.jpeg` : Gamme complète de voiles (70KB - 118KB)

### 📱 Images Supplémentaires
- 11 images WhatsApp disponibles pour de futurs produits
- Tailles variées : 32KB - 158KB
- Format : JPEG optimisé

## 🚀 Optimisation

### Performance
- ✅ Images optimisées pour le web
- ✅ Compression JPEG efficace
- ✅ Tailles contrôlées (< 160KB chacune)
- ✅ Lazy loading automatique par Vite

### Formats Supportés
- JPEG (tous les fichiers actuels)
- Support futur : WebP, AVIF

## 💼 Utilisation dans le Code

### Import Direct
```typescript
import RobeImage from '../assets/mes-images/R1.jpeg';
```

### Import via Index (Nouveau)
```typescript
import { R1, Voile1, allRobeImages } from '../assets/mes-images';
```

### Dynamique
```typescript
const images = allRobeImages; // Array de toutes les robes
const randomImage = images[Math.floor(Math.random() * images.length)];
```

## 📊 Statistiques

| Type | Quantité | Taille Moyenne | Utilisées |
|------|----------|---------------|-----------|
| Robes | 14 | ~70KB | ✅ 14/14 |
| Voiles | 4 | ~90KB | ✅ 4/4 |
| Extra | 11 | ~75KB | ⏳ Disponibles |

## 🔄 Ajout de Nouvelles Images

1. Placez les images dans ce dossier
2. Nommez selon la convention : `Robe15.jpeg`, `Voile5.jpeg`, etc.
3. Ajoutez l'import dans `products.ts`
4. Mettez à jour `index.ts` si nécessaire

## 🎯 Formats Recommandés

- **Format :** JPEG pour les photos
- **Taille :** < 150KB par image
- **Dimensions :** 800x800px recommandées
- **Qualité :** 80-85% pour équilibrer taille/qualité