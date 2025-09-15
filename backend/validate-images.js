// Script de validation des images
// Vérifie que toutes les images référencées dans products.ts existent et sont accessibles

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const imagesDir = path.join(__dirname, '../project/src/assets/mes-images');

// Liste des images requises par le code
const requiredImages = [
  'R1.jpeg',
  'R2.jpeg', 
  'Robe3.jpeg',
  'Robe4.jpeg',
  'Robe5.jpeg',
  'Robe6.jpeg',
  'Robe7.jpeg',
  'Robe8.jpeg',
  'Robe9.jpeg',
  'Robe10.jpeg',
  'Robe11.jpeg',
  'Robe12.jpeg',
  'Robe13.jpeg',
  'Robe14.jpeg',
  'Voile1.jpeg',
  'Voile2.jpeg',
  'Voile3.jpeg',
  'Voile4.jpeg'
];

console.log('🔍 Validation des images Ma Boutique');
console.log('=' .repeat(50));
console.log(`📁 Répertoire: ${imagesDir}`);
console.log();

let allValid = true;
let totalSize = 0;

// Vérifier chaque image requise
requiredImages.forEach((imageName, index) => {
  const imagePath = path.join(imagesDir, imageName);
  
  try {
    const stats = fs.statSync(imagePath);
    const sizeKB = Math.round(stats.size / 1024);
    totalSize += stats.size;
    
    console.log(`✅ ${imageName.padEnd(20)} - ${sizeKB.toString().padStart(3)}KB`);
  } catch (error) {
    console.log(`❌ ${imageName.padEnd(20)} - MANQUANTE`);
    allValid = false;
  }
});

console.log();
console.log('📊 Statistiques:');
console.log(`   Images requises: ${requiredImages.length}`);
console.log(`   Taille totale: ${Math.round(totalSize / 1024)}KB`);
console.log(`   Taille moyenne: ${Math.round(totalSize / requiredImages.length / 1024)}KB`);

// Vérifier les images supplémentaires
const allFiles = fs.readdirSync(imagesDir).filter(f => f.endsWith('.jpeg'));
const extraImages = allFiles.filter(f => !requiredImages.includes(f));

if (extraImages.length > 0) {
  console.log();
  console.log('🎁 Images supplémentaires disponibles:');
  extraImages.forEach(img => {
    try {
      const stats = fs.statSync(path.join(imagesDir, img));
      const sizeKB = Math.round(stats.size / 1024);
      console.log(`   📸 ${img} (${sizeKB}KB)`);
    } catch (error) {
      console.log(`   ❌ ${img} (erreur de lecture)`);
    }
  });
}

console.log();
if (allValid) {
  console.log('🎉 Validation réussie ! Toutes les images sont présentes.');
  console.log('✅ Le projet peut utiliser toutes les images sans erreur.');
} else {
  console.log('⚠️  Certaines images sont manquantes.');
  console.log('🔧 Vérifiez que tous les fichiers sont présents dans le dossier.');
}

console.log('=' .repeat(50));