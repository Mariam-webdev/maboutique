import React from 'react';
import { products } from '../data/products';

const ImageTest: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          🖼️ Test d'Affichage des Images
        </h1>
        
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4 text-green-600">
            📊 Statistiques
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{products.length}</div>
              <div className="text-blue-800">Total Produits</div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                {products.filter(p => p.category === 'robes').length}
              </div>
              <div className="text-green-800">Robes</div>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">
                {products.filter(p => p.category === 'voiles').length}
              </div>
              <div className="text-purple-800">Voiles</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-48 bg-gray-200">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  onLoad={() => console.log(`✅ Image ${product.id} chargée: ${product.name}`)}
                  onError={(e) => {
                    console.error(`❌ Erreur image ${product.id}:`, product.name);
                    (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjIwMCIgaGVpZ2h0PSIyMDAiIGZpbGw9IiNkZGQiLz4KPHR0ZXh0IHg9IjEwMCIgeT0iMTAwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIwLjNlbSI+SW1hZ2UgTm9uIERpc3BvbmlibGU8L3RleHQ+Cjwvc3ZnPgo=';
                  }}
                />
                <div className="absolute top-2 left-2 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-xs">
                  ID: {product.id}
                </div>
                <div className="absolute top-2 right-2">
                  {product.featured && (
                    <div className="bg-yellow-400 text-yellow-900 px-2 py-1 rounded text-xs font-bold">
                      ⭐ Vedette
                    </div>
                  )}
                </div>
              </div>
              
              <div className="p-3">
                <h3 className="font-semibold text-sm mb-2 line-clamp-2 h-10">
                  {product.name}
                </h3>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-lg font-bold text-green-600">
                    {product.price.toLocaleString()} GNF
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    product.category === 'robes' 
                      ? 'bg-pink-100 text-pink-800' 
                      : 'bg-purple-100 text-purple-800'
                  }`}>
                    {product.category === 'robes' ? '👗 Robe' : '🧕 Voile'}
                  </span>
                </div>
                <div className="text-xs text-gray-600">
                  <div>Couleurs: {product.colors && product.colors.length > 0 ? product.colors.slice(0, 2).join(', ') : 'Non spécifié'}{product.colors && product.colors.length > 2 && '...'}</div>
                  <div>Tailles: {product.sizes && product.sizes.length > 0 ? product.sizes.join(', ') : 'Non spécifié'}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">
            🔧 Informations Techniques
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <h3 className="font-semibold mb-2">📁 Structure des Images:</h3>
              <ul className="space-y-1 text-gray-600">
                <li>• 14 robes (R1.jpeg, R2.jpeg, Robe3-14.jpeg)</li>
                <li>• 4 voiles (Voile1-4.jpeg)</li>
                <li>• 11 images supplémentaires disponibles</li>
                <li>• Taille moyenne: 78KB par image</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2">⚡ Optimisation:</h3>
              <ul className="space-y-1 text-gray-600">
                <li>• Lazy loading automatique</li>
                <li>• Images optimisées par Vite</li>
                <li>• Fallback en cas d'erreur</li>
                <li>• Logs de débogage dans la console</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-4 text-center text-gray-500 text-sm">
          Ouvrez la console du navigateur pour voir les logs de chargement des images
        </div>
      </div>
    </div>
  );
};

export default ImageTest;