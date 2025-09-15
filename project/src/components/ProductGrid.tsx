import React, { memo } from 'react';
import ProductCard from './ProductCard';
import { Product } from '../types';

interface ProductGridProps {
  products: Product[];
  loading?: boolean;
  error?: string;
  emptyMessage?: string;
  gridCols?: string;
}

const ProductGrid: React.FC<ProductGridProps> = memo(({ 
  products, 
  loading = false, 
  error = '', 
  emptyMessage = 'Aucun produit disponible',
  gridCols = 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
}) => {
  // Loading state
  if (loading) {
    return (
      <div className={`grid ${gridCols} gap-8`}>
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={`product-loading-${index}`} className="bg-white rounded-xl shadow-md overflow-hidden animate-pulse">
            <div className="h-64 bg-gray-200"></div>
            <div className="p-4">
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-3 bg-gray-200 rounded mb-4"></div>
              <div className="h-6 bg-gray-200 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="col-span-full text-center py-8">
        <div className="bg-white p-8 rounded-xl shadow-md max-w-md mx-auto">
          <h3 className="text-xl font-semibold text-red-600 mb-2">
            Erreur de chargement
          </h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-pink-300 text-white px-4 py-2 rounded-lg hover:bg-pink-400 transition-colors duration-200"
          >
            Réessayer
          </button>
        </div>
      </div>
    );
  }

  // Empty state
  if (!products || products.length === 0) {
    return (
      <div className="col-span-full text-center py-8">
        <div className="bg-white p-8 rounded-xl shadow-md max-w-md mx-auto">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            Aucun produit trouvé
          </h3>
          <p className="text-gray-600">{emptyMessage}</p>
        </div>
      </div>
    );
  }

  // Products grid
  return (
    <div className={`grid ${gridCols} gap-8`}>
      {products.map((product) => (
        <ProductCard 
          key={`product-grid-${product.id}-${product.name}`} 
          product={product} 
        />
      ))}
    </div>
  );
});

ProductGrid.displayName = 'ProductGrid';

export default ProductGrid;