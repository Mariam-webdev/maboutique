// Index des images pour faciliter les imports et optimiser le bundling
// Toutes les images sont préchargées et optimisées par Vite

// Images de robes
export { default as R1 } from './R1.jpeg';
export { default as R2 } from './R2.jpeg';
export { default as Robe3 } from './Robe3.jpeg';
export { default as Robe4 } from './Robe4.jpeg';
export { default as Robe5 } from './Robe5.jpeg';
export { default as Robe6 } from './Robe6.jpeg';
export { default as Robe7 } from './Robe7.jpeg';
export { default as Robe8 } from './Robe8.jpeg';
export { default as Robe9 } from './Robe9.jpeg';
export { default as Robe10 } from './Robe10.jpeg';
export { default as Robe11 } from './Robe11.jpeg';
export { default as Robe12 } from './Robe12.jpeg';
export { default as Robe13 } from './Robe13.jpeg';
export { default as Robe14 } from './Robe14.jpeg';

// Images de voiles
export { default as Voile1 } from './Voile1.jpeg';
export { default as Voile2 } from './Voile2.jpeg';
export { default as Voile3 } from './Voile3.jpeg';
export { default as Voile4 } from './Voile4.jpeg';

// Images supplémentaires disponibles (WhatsApp)
// Ces images peuvent être utilisées pour de futurs produits
export { default as ExtraImage1 } from './WhatsApp Image 2025-08-23 at 12.32.30.jpeg';
export { default as ExtraImage2 } from './WhatsApp Image 2025-08-23 at 12.32.31.jpeg';
export { default as ExtraImage3 } from './WhatsApp Image 2025-08-23 at 12.32.32 (1).jpeg';
export { default as ExtraImage4 } from './WhatsApp Image 2025-08-23 at 12.32.32.jpeg';
export { default as ExtraImage5 } from './WhatsApp Image 2025-08-23 at 12.32.33 (1).jpeg';
export { default as ExtraImage6 } from './WhatsApp Image 2025-08-23 at 12.32.34 (1).jpeg';
export { default as ExtraImage7 } from './WhatsApp Image 2025-08-23 at 12.32.35 (1).jpeg';
export { default as ExtraImage8 } from './WhatsApp Image 2025-08-23 at 12.32.35 (2).jpeg';
export { default as ExtraImage9 } from './WhatsApp Image 2025-08-23 at 12.32.35.jpeg';
export { default as ExtraImage10 } from './WhatsApp Image 2025-08-23 at 12.32.36 (1).jpeg';
export { default as ExtraImage11 } from './WhatsApp Image 2025-08-23 at 12.32.36.jpeg';

// Imports pour utilisation dans les arrays
import R1 from './R1.jpeg';
import R2 from './R2.jpeg';
import Robe3 from './Robe3.jpeg';
import Robe4 from './Robe4.jpeg';
import Robe5 from './Robe5.jpeg';
import Robe6 from './Robe6.jpeg';
import Robe7 from './Robe7.jpeg';
import Robe8 from './Robe8.jpeg';
import Robe9 from './Robe9.jpeg';
import Robe10 from './Robe10.jpeg';
import Robe11 from './Robe11.jpeg';
import Robe12 from './Robe12.jpeg';
import Robe13 from './Robe13.jpeg';
import Robe14 from './Robe14.jpeg';
import Voile1 from './Voile1.jpeg';
import Voile2 from './Voile2.jpeg';
import Voile3 from './Voile3.jpeg';
import Voile4 from './Voile4.jpeg';
import ExtraImage1 from './WhatsApp Image 2025-08-23 at 12.32.30.jpeg';
import ExtraImage2 from './WhatsApp Image 2025-08-23 at 12.32.31.jpeg';
import ExtraImage3 from './WhatsApp Image 2025-08-23 at 12.32.32 (1).jpeg';
import ExtraImage4 from './WhatsApp Image 2025-08-23 at 12.32.32.jpeg';
import ExtraImage5 from './WhatsApp Image 2025-08-23 at 12.32.33 (1).jpeg';
import ExtraImage6 from './WhatsApp Image 2025-08-23 at 12.32.34 (1).jpeg';
import ExtraImage7 from './WhatsApp Image 2025-08-23 at 12.32.35 (1).jpeg';
import ExtraImage8 from './WhatsApp Image 2025-08-23 at 12.32.35 (2).jpeg';
import ExtraImage9 from './WhatsApp Image 2025-08-23 at 12.32.35.jpeg';
import ExtraImage10 from './WhatsApp Image 2025-08-23 at 12.32.36 (1).jpeg';
import ExtraImage11 from './WhatsApp Image 2025-08-23 at 12.32.36.jpeg';

// Array de toutes les images principales pour usage dynamique
export const allRobeImages = [R1, R2, Robe3, Robe4, Robe5, Robe6, Robe7, Robe8, Robe9, Robe10, Robe11, Robe12, Robe13, Robe14];
export const allVoileImages = [Voile1, Voile2, Voile3, Voile4];
export const allExtraImages = [ExtraImage1, ExtraImage2, ExtraImage3, ExtraImage4, ExtraImage5, ExtraImage6, ExtraImage7, ExtraImage8, ExtraImage9, ExtraImage10, ExtraImage11];

// Métadonnées des images
export const imageMetadata = {
  robes: {
    count: 14,
    averageSize: '70KB',
    formats: ['jpeg']
  },
  voiles: {
    count: 4,
    averageSize: '90KB', 
    formats: ['jpeg']
  },
  extras: {
    count: 11,
    averageSize: '75KB',
    formats: ['jpeg'],
    source: 'WhatsApp'
  }
};