import React from 'react';
import { Heart, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo et Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Heart className="h-8 w-8 text-pink-300 fill-current" />
              <span className="text-2xl font-bold">Maria Hijab</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Votre boutique de confiance pour des robes et voiles élégants, 
              conçus avec amour pour sublimer votre beauté naturelle.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-pink-300 transition-colors duration-200">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-pink-300 transition-colors duration-200">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-pink-300 transition-colors duration-200">
                <Twitter className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Liens Rapides */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-pink-300">Liens Rapides</h3>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-300 hover:text-white transition-colors duration-200">Accueil</a></li>
              <li><a href="/boutique" className="text-gray-300 hover:text-white transition-colors duration-200">Boutique</a></li>
              <li><a href="/contact" className="text-gray-300 hover:text-white transition-colors duration-200">Contact</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">À propos</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-pink-300">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Mail className="h-5 w-5 text-pink-300" />
                <span className="text-gray-300">contact@ma-boutique.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-5 w-5 text-pink-300" />
                <span className="text-gray-300">+224 628 36 43 07</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-5 w-5 text-pink-300" />
                <span className="text-gray-300">Conakry, Guinée</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © 2025 Maria Hijab. Tous droits réservés. Créé avec ❤️ pour nos clientes.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;