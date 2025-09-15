import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { getProducts } from '../data/api';
import { Product } from '../types';
import { Eye, Heart, ShoppingCart } from 'lucide-react';

const Gallery: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<'tous' | 'robes' | 'voiles'>('tous');
  const [imageErrors, setImageErrors] = useState<Record<number, boolean>>({});
  const { user } = useAuth();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        console.log('🖼️ [Gallery] Chargement de toutes les images pour:', user?.email);
        const productsData = await getProducts();
        setProducts(productsData);
        console.log('✅ [Gallery] Images chargées:', productsData.length, 'produits');
      } catch (error) {
        console.error('❌ [Gallery] Erreur de chargement:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [user]);

  const handleImageError = (productId: number) => {
    console.warn('⚠️ [Gallery] Erreur image pour produit ID:', productId);
    setImageErrors(prev => ({ ...prev, [productId]: true }));
  };

  const filteredProducts = products.filter(product => 
    selectedCategory === 'tous' || product.category === selectedCategory
  );

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Accès Réservé aux Membres
          </h2>
          <p className="text-gray-600">
            Veuillez vous connecter pour accéder à notre galerie complète.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            🖼️ Galerie MariaHijab
          </h1>
          <p className="text-gray-600 text-lg">
            Bienvenue {user.prenom} ! Explorez toute notre collection d'images
          </p>
          <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-green-800">
              ✅ Statut: Connecté(e) - Accès complet à {products.length} photos
            </p>
          </div>
        </div>

        {/* Filtres de catégorie */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg p-1 shadow-md">
            {(['tous', 'robes', 'voiles'] as const).map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-md font-medium capitalize transition-all duration-200 ${
                  selectedCategory === category
                    ? 'bg-pink-300 text-white shadow-md'
                    : 'text-gray-600 hover:text-pink-300'
                }`}
              >
                {category === 'tous' ? 'Toutes' : category}
                <span className="ml-2 text-sm">
                  ({category === 'tous' 
                    ? products.length 
                    : products.filter(p => p.category === category).length})
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Statistiques des images */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg shadow-md text-center">
            <div className="text-2xl font-bold text-blue-600">{products.length}</div>
            <div className="text-gray-600">Photos totales</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md text-center">
            <div className="text-2xl font-bold text-green-600">
              {products.length - Object.keys(imageErrors).length}
            </div>
            <div className="text-gray-600">Images chargées</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md text-center">
            <div className="text-2xl font-bold text-red-600">{Object.keys(imageErrors).length}</div>
            <div className="text-gray-600">Erreurs</div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-300 mx-auto mb-4"></div>
            <p className="text-gray-600">Chargement des images...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden group hover:shadow-xl transition-all duration-300">
                <div className="relative overflow-hidden">
                  {!imageErrors[product.id] ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={() => handleImageError(product.id)}
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                      <div className="text-center text-gray-500">
                        <div className="text-2xl mb-2">❌</div>
                        <p className="text-xs">Erreur de chargement</p>
                      </div>
                    </div>
                  )}
                  
                  {/* Overlay avec informations */}
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="text-white text-center">
                      <Eye className="h-6 w-6 mx-auto mb-2" />
                      <p className="text-sm font-medium">{product.name}</p>
                      <p className="text-xs">{(product.price || 0).toLocaleString('fr-FR')} GNF</p>
                    </div>
                  </div>

                  {/* Badge catégorie */}
                  <div className="absolute top-2 left-2 bg-pink-300 text-white px-2 py-1 rounded text-xs font-semibold capitalize">
                    {product.category}
                  </div>

                  {/* Badge featured */}
                  {product.featured && (
                    <div className="absolute top-2 right-2 bg-yellow-400 text-white px-2 py-1 rounded text-xs font-semibold">
                      ⭐ Coup de cœur
                    </div>
                  )}
                </div>

                <div className="p-3">
                  <h3 className="font-semibold text-gray-800 text-sm mb-1 truncate">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-xs mb-2 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-purple-600 text-sm">
                      {(product.price || 0).toLocaleString('fr-FR')} GNF
                    </span>
                    <div className="flex space-x-1">
                      <button className="p-1 text-gray-400 hover:text-red-500 transition-colors">
                        <Heart className="h-4 w-4" />
                      </button>
                      <button className="p-1 text-gray-400 hover:text-purple-600 transition-colors">
                        <ShoppingCart className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredProducts.length === 0 && !loading && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📷</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Aucune image trouvée
            </h3>
            <p className="text-gray-600">
              Aucun produit ne correspond à cette catégorie.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;