import React, { useState } from 'react';
import { ShoppingCart, Heart, Eye } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../contexts/CartContext';
import Toast from './Toast';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || '');
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || '');
  const [isLiked, setIsLiked] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const { addToCart } = useCart();

  // Vérification de sécurité pour les données du produit
  if (!product || typeof product.price !== 'number') {
    return null; // ou un composant de chargement
  }

  const handleImageError = () => {
    console.warn('🖼️ Erreur de chargement d\'image pour:', product.name, product.image);
    setImageError(true);
  };

  // Log pour debugging des images
  React.useEffect(() => {
    console.log('🖼️ [ProductCard] Chargement image pour:', product.name, 'Source:', product.image);
  }, [product.name, product.image]);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, selectedColor, selectedSize);
    
    // Afficher le toast de confirmation
    setToastMessage(`${product.name} ajouté au panier !`);
    setShowToast(true);
    
    // Log pour debugging
    console.log('🛒 Produit ajouté au panier:', {
      nom: product.name,
      couleur: selectedColor,
      taille: selectedSize,
      prix: product.price
    });
  };

  return (
    <div 
      className="bg-white rounded-xl shadow-md overflow-hidden group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
      onMouseEnter={() => setShowOptions(true)}
      onMouseLeave={() => setShowOptions(false)}
    >
      <div className="relative overflow-hidden">
        {!imageError ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
            onError={handleImageError}
            loading="lazy"
          />
        ) : (
          <div className="w-full h-64 bg-gray-200 flex items-center justify-center">
            <div className="text-center text-gray-500">
              <div className="text-4xl mb-2">📷</div>
              <p className="text-sm">Image non disponible</p>
            </div>
          </div>
        )}
        
        {/* Overlay avec actions */}
        <div className={`absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center space-x-3 transition-opacity duration-300 ${showOptions ? 'opacity-100' : 'opacity-0'}`}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsLiked(!isLiked);
            }}
            className="bg-white p-2 rounded-full hover:bg-pink-50 transition-colors duration-200"
          >
            <Heart className={`h-5 w-5 ${isLiked ? 'text-red-500 fill-current' : 'text-gray-600'}`} />
          </button>
          
          {onQuickView && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onQuickView(product);
              }}
              className="bg-white p-2 rounded-full hover:bg-pink-50 transition-colors duration-200"
            >
              <Eye className="h-5 w-5 text-gray-600" />
            </button>
          )}
        </div>

        {/* Badge Featured */}
        {product.featured && (
          <div className="absolute top-3 left-3 bg-pink-300 text-white px-2 py-1 rounded-full text-xs font-semibold">
            Coup de cœur
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 group-hover:text-pink-300 transition-colors duration-200">
          {product.name}
        </h3>
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between mb-3">
          <span className="text-2xl font-bold text-purple-600">
            {(product.price || 0).toLocaleString('fr-FR')} GNF
          </span>
          <span className="text-sm text-gray-500 capitalize">
            {product.category}
          </span>
        </div>

        {/* Sélection couleurs */}
        {product.colors && product.colors.length > 0 && (
          <div className="mb-3">
            <p className="text-sm font-medium text-gray-700 mb-2">Couleur:</p>
            <div className="flex space-x-2">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`px-2 py-1 text-xs rounded-full border transition-colors duration-200 ${
                    selectedColor === color
                      ? 'bg-pink-300 text-white border-pink-300'
                      : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-pink-50'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Sélection tailles */}
        {product.sizes && product.sizes.length > 0 && (
          <div className="mb-4">
            <p className="text-sm font-medium text-gray-700 mb-2">Taille:</p>
            <div className="flex space-x-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-3 py-1 text-xs rounded border transition-colors duration-200 ${
                    selectedSize === size
                      ? 'bg-purple-600 text-white border-purple-600'
                      : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-purple-50'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        <button
          onClick={handleAddToCart}
          className="w-full bg-gradient-to-r from-pink-300 to-purple-600 text-white py-2 px-4 rounded-lg hover:from-pink-400 hover:to-purple-700 transition-all duration-200 flex items-center justify-center space-x-2 font-medium transform hover:scale-105 active:scale-95"
        >
          <ShoppingCart className="h-4 w-4" />
          <span>Ajouter au panier</span>
        </button>
      </div>

      {/* Toast de notification */}
      <Toast
        message={toastMessage}
        type="success"
        isVisible={showToast}
        onClose={() => setShowToast(false)}
        duration={2000}
      />
    </div>
  );
};

export default ProductCard;