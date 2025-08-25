import React, { useState, useMemo } from 'react';
import ProductCard from '../components/ProductCard';
import FilterBar from '../components/FilterBar';
import { products } from '../data/products';

const Shop: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('tous');
  const [selectedColor, setSelectedColor] = useState('tous');
  const [selectedSize, setSelectedSize] = useState('tous');

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory = selectedCategory === 'tous' || product.category === selectedCategory;
      const matchesColor = selectedColor === 'tous' || product.colors.includes(selectedColor);
      const matchesSize = selectedSize === 'tous' || product.sizes.includes(selectedSize);
      
      return matchesCategory && matchesColor && matchesSize;
    });
  }, [selectedCategory, selectedColor, selectedSize]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Notre Boutique
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Explorez notre collection complète de robes et voiles, 
            conçus avec amour pour sublimer votre élégance naturelle.
          </p>
        </div>

        {/* Filters */}
        <FilterBar
          selectedCategory={selectedCategory}
          selectedColor={selectedColor}
          selectedSize={selectedSize}
          onCategoryChange={setSelectedCategory}
          onColorChange={setSelectedColor}
          onSizeChange={setSelectedSize}
        />

        {/* Results count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-600">
            {filteredProducts.length} produit{filteredProducts.length > 1 ? 's' : ''} trouvé{filteredProducts.length > 1 ? 's' : ''}
          </p>
          
          <div className="flex space-x-2">
            <button
              onClick={() => {
                setSelectedCategory('tous');
                setSelectedColor('tous');
                setSelectedSize('tous');
              }}
              className="text-sm text-purple-600 hover:text-purple-700 underline"
            >
              Réinitialiser les filtres
            </button>
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="bg-white p-8 rounded-xl shadow-md max-w-md mx-auto">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Aucun produit trouvé
              </h3>
              <p className="text-gray-600 mb-4">
                Essayez de modifier vos critères de recherche
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('tous');
                  setSelectedColor('tous');
                  setSelectedSize('tous');
                }}
                className="bg-pink-300 text-white px-4 py-2 rounded-lg hover:bg-pink-400 transition-colors duration-200"
              >
                Voir tous les produits
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;