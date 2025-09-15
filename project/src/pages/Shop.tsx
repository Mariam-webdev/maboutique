import React, { useState, useMemo, useEffect } from 'react';
import ProductGrid from '../components/ProductGrid';
import FilterBar from '../components/FilterBar';
import WelcomeMessage from '../components/WelcomeMessage';
import AdminInfo from '../components/AdminInfo';
import { getProducts } from '../data/api';
import { Product } from '../types';

const Shop: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('tous');
  const [selectedColor, setSelectedColor] = useState('tous');
  const [selectedSize, setSelectedSize] = useState('tous');

  useEffect(() => {
    let isMounted = true;
    
    const fetchProducts = async () => {
      try {
        console.log('🛍️ [SHOP] Début du chargement des produits...');
        const productsData = await getProducts();
        console.log('🛍️ [SHOP] Produits reçus:', productsData.length, 'produits');
        console.log('🛍️ [SHOP] Premier produit:', productsData[0]);
        if (isMounted) {
          setProducts(productsData);
        }
      } catch (err) {
        console.error('❌ [SHOP] Erreur lors du chargement des produits:', err);
        if (isMounted) {
          setError('Erreur lors du chargement des produits');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchProducts();
    
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory = selectedCategory === 'tous' || product.category === selectedCategory;
      const matchesColor = selectedColor === 'tous' || (product.colors && product.colors.includes(selectedColor));
      const matchesSize = selectedSize === 'tous' || (product.sizes && product.sizes.includes(selectedSize));
      
      return matchesCategory && matchesColor && matchesSize;
    });
  }, [products, selectedCategory, selectedColor, selectedSize]);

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

        {/* Message de bienvenue pour utilisateurs connectés */}
        <WelcomeMessage />

        {/* Informations d'administration */}
        <AdminInfo />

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
        <ProductGrid 
          products={filteredProducts}
          loading={loading}
          error={error}
          emptyMessage="Essayez de modifier vos critères de recherche"
          gridCols="grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        />
      </div>
    </div>
  );
};

export default Shop;