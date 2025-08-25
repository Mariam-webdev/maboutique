import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Heart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { getItemCount } = useCart();
  const { user, logout } = useAuth();

  const isActive = (path: string) => location.pathname === path;

  const menuItems = [
    { name: 'Accueil', path: '/' },
    { name: 'Boutique', path: '/boutique' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Heart className="h-8 w-8 text-pink-300 fill-current" />
            <span className="text-2xl font-bold text-gray-800">Ma-Boutique</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-gray-700 hover:text-pink-300 px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive(item.path) ? 'text-pink-300 border-b-2 border-pink-300' : ''
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/panier"
              className="relative p-2 text-gray-700 hover:text-pink-300 transition-colors duration-200"
            >
              <ShoppingCart className="h-6 w-6" />
              {getItemCount() > 0 && (
                <span className="absolute -top-1 -right-1 bg-pink-300 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                  {getItemCount()}
                </span>
              )}
            </Link>

            {user ? (
              <div className="relative group">
                <button className="flex items-center space-x-2 text-gray-700 hover:text-pink-300 transition-colors duration-200">
                  <User className="h-6 w-6" />
                  <span className="text-sm font-medium">{user.firstName}</span>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-2 invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-200">
                  <button
                    onClick={logout}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                  >
                    Se déconnecter
                  </button>
                </div>
              </div>
            ) : (
              <Link
                to="/connexion"
                className="bg-pink-300 text-white px-4 py-2 rounded-lg hover:bg-pink-400 transition-colors duration-200 font-medium"
              >
                Connexion
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-pink-300 transition-colors duration-200"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`block px-3 py-2 text-base font-medium transition-colors duration-200 ${
                  isActive(item.path) ? 'text-pink-300 bg-pink-50' : 'text-gray-700 hover:text-pink-300'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Link
              to="/panier"
              className="flex items-center px-3 py-2 text-base font-medium text-gray-700 hover:text-pink-300 transition-colors duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              <ShoppingCart className="h-5 w-5 mr-2" />
              Panier ({getItemCount()})
            </Link>
            {user ? (
              <div className="px-3 py-2 border-t border-gray-200">
                <p className="text-sm text-gray-600">Bonjour, {user.firstName}</p>
                <button
                  onClick={() => {
                    logout();
                    setIsMenuOpen(false);
                  }}
                  className="text-sm text-red-500 hover:text-red-700 mt-1"
                >
                  Se déconnecter
                </button>
              </div>
            ) : (
              <Link
                to="/connexion"
                className="block px-3 py-2 text-base font-medium text-white bg-pink-300 hover:bg-pink-400 transition-colors duration-200 rounded-lg mx-3 text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Connexion
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;