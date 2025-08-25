import React from 'react';
import { Filter } from 'lucide-react';

interface FilterBarProps {
  selectedCategory: string;
  selectedColor: string;
  selectedSize: string;
  onCategoryChange: (category: string) => void;
  onColorChange: (color: string) => void;
  onSizeChange: (size: string) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({
  selectedCategory,
  selectedColor,
  selectedSize,
  onCategoryChange,
  onColorChange,
  onSizeChange,
}) => {
  const categories = ['tous', 'robes', 'voiles'];
  const colors = ['tous', 'Noir', 'Blanc', 'Rose poudré', 'Marine', 'Bordeaux', 'Gris', 'Bleu ciel', 'Vert sauge'];
  const sizes = ['tous', 'S', 'M', 'L', 'XL', 'XXL', 'Unique'];

  return (
    <div className="bg-white p-4 rounded-lg shadow-md mb-6">
      <div className="flex items-center mb-4">
        <Filter className="h-5 w-5 text-gray-600 mr-2" />
        <h3 className="text-lg font-semibold text-gray-800">Filtres</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Catégorie */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Catégorie
          </label>
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-300 focus:border-transparent"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category === 'tous' ? 'Toutes' : category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {/* Couleur */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Couleur
          </label>
          <select
            value={selectedColor}
            onChange={(e) => onColorChange(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-300 focus:border-transparent"
          >
            {colors.map((color) => (
              <option key={color} value={color}>
                {color === 'tous' ? 'Toutes' : color}
              </option>
            ))}
          </select>
        </div>

        {/* Taille */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Taille
          </label>
          <select
            value={selectedSize}
            onChange={(e) => onSizeChange(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-300 focus:border-transparent"
          >
            {sizes.map((size) => (
              <option key={size} value={size}>
                {size === 'tous' ? 'Toutes' : size}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;