import React from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ArrowLeft, ShoppingCart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

const Cart: React.FC = () => {
  const { items, total, updateQuantity, removeFromCart, clearCart, getItemCount } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md mx-auto text-center p-8">
          <ShoppingCart className="h-24 w-24 text-gray-300 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Votre panier est vide
          </h2>
          <p className="text-gray-600 mb-6">
            Découvrez notre belle collection de robes et voiles
          </p>
          <Link
            to="/boutique"
            className="bg-gradient-to-r from-pink-300 to-purple-600 text-white px-6 py-3 rounded-lg hover:from-pink-400 hover:to-purple-700 transition-all duration-200 inline-flex items-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Continuer les achats</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center mb-8">
          <Link
            to="/boutique"
            className="text-purple-600 hover:text-purple-700 flex items-center space-x-2 mr-4"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Retour à la boutique</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-gray-800">
                  Mon Panier ({getItemCount()} article{getItemCount() > 1 ? 's' : ''})
                </h1>
                <button
                  onClick={clearCart}
                  className="text-red-500 hover:text-red-700 text-sm underline"
                >
                  Vider le panier
                </button>
              </div>

              <div className="space-y-4">
                {items.map((item, index) => (
                  <div key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`} className="border-b border-gray-200 pb-4">
                    <div className="flex items-start space-x-4">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-gray-800 truncate">
                          {item.product.name}
                        </h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                          <span>Couleur: {item.selectedColor}</span>
                          <span>Taille: {item.selectedSize}</span>
                        </div>
                        <p className="text-purple-600 font-bold text-lg mt-2">
                          {item.product.price.toLocaleString('fr-FR')} GNF
                        </p>
                      </div>

                      <div className="flex items-center space-x-3">
                        {/* Quantity Controls */}
                        <div className="flex items-center border border-gray-300 rounded-lg">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.selectedColor, item.selectedSize, item.quantity - 1)}
                            className="p-2 hover:bg-gray-50 transition-colors duration-200"
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="h-4 w-4 text-gray-600" />
                          </button>
                          <span className="px-4 py-2 font-medium text-gray-800">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.selectedColor, item.selectedSize, item.quantity + 1)}
                            className="p-2 hover:bg-gray-50 transition-colors duration-200"
                          >
                            <Plus className="h-4 w-4 text-gray-600" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeFromCart(item.product.id, item.selectedColor, item.selectedSize)}
                          className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all duration-200"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-8">
              <h2 className="text-xl font-bold text-gray-800 mb-6">
                Récapitulatif
              </h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Sous-total ({getItemCount()} article{getItemCount() > 1 ? 's' : ''})</span>
                  <span>{total.toLocaleString('fr-FR')} GNF</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Livraison</span>
                  <span className="text-green-600 font-medium">Gratuite</span>
                </div>
                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between text-lg font-bold text-gray-800">
                    <span>Total</span>
                    <span>{total.toLocaleString('fr-FR')} GNF</span>
                  </div>
                </div>
              </div>

              <button className="w-full bg-gradient-to-r from-pink-300 to-purple-600 text-white py-3 px-6 rounded-lg hover:from-pink-400 hover:to-purple-700 transition-all duration-200 font-semibold mb-4">
                Procéder au paiement
              </button>

              <div className="text-center">
                <Link
                  to="/boutique"
                  className="text-purple-600 hover:text-purple-700 text-sm underline"
                >
                  Continuer mes achats
                </Link>
              </div>

              {/* Security Notice */}
              <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                <p className="text-sm text-green-800 text-center">
                  🔒 Paiement sécurisé avec Orange Money Guinée
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;