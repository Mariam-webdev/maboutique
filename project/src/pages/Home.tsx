import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Shield, Truck, Heart } from 'lucide-react';
import ProductGrid from '../components/ProductGrid';
import { getProducts } from '../data/api';
import { Product } from '../types';
import Robe1 from '../assets/mes-images/R1.jpeg';
import voile2 from '../assets/mes-images/Voile2.jpeg';


const Home: React.FC = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true; // Pour éviter les mises à jour d'état après démontage
    
    const fetchProducts = async () => {
      try {
        console.log('🔄 Chargement des produits...');
        const products = await getProducts();
        console.log('✅ Produits chargés:', products);
        
        if (isMounted) {
          const featured = products.filter(product => product.featured);
          console.log('⭐ Produits mis en avant:', featured);
          setFeaturedProducts(featured);
        }
      } catch (err) {
        console.error('❌ Erreur lors du chargement des produits:', err);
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
    
    // Cleanup function
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-800 mb-6">
                Maria
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-purple-600">
                  {' '}HIJAB
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Découvrez notre collection exclusive de robes et voiles, 
                conçue pour sublimer votre beauté naturelle avec raffinement et respect.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/boutique"
                  className="bg-gradient-to-r from-pink-300 to-purple-600 text-white px-8 py-4 rounded-xl hover:from-pink-400 hover:to-purple-700 transition-all duration-200 flex items-center justify-center space-x-2 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <span>Découvrir la boutique</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  to="/contact"
                  className="border-2 border-purple-600 text-purple-600 px-8 py-4 rounded-xl hover:bg-purple-600 hover:text-white transition-all duration-200 flex items-center justify-center space-x-2 font-semibold text-lg"
                >
                  <Heart className="h-5 w-5" />
                  <span>Nous contacter</span>
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src={Robe1} 
                  alt="Robe élégante"
                  className="rounded-2xl shadow-lg"
                />
                <img src={voile2}
                 alt="Robe élégante" 
                className="rounded-2xl shadow-lg"
                />
                
              </div>
              <div className="absolute -top-4 -right-4 bg-white p-4 rounded-full shadow-lg">
                <Star className="h-8 w-8 text-yellow-400 fill-current" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Pourquoi choisir Ma-Boutique ?
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Nous nous engageons à vous offrir une expérience d'achat exceptionnelle
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-xl hover:bg-pink-50 transition-colors duration-200">
              <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-pink-300" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Qualité Premium</h3>
              <p className="text-gray-600">
                Matériaux soigneusement sélectionnés et finitions impeccables
              </p>
            </div>

            <div className="text-center p-6 rounded-xl hover:bg-purple-50 transition-colors duration-200">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Livraison Rapide</h3>
              <p className="text-gray-600">
                Livraison gratuite sous 48h partout à Conakry
              </p>
            </div>

            <div className="text-center p-6 rounded-xl hover:bg-green-50 transition-colors duration-200">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Service Client</h3>
              <p className="text-gray-600">
                Une équipe dédiée pour vous accompagner dans vos choix
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Nos Coups de Cœur
            </h2>
            <p className="text-gray-600 text-lg">
              Découvrez une sélection de nos plus beaux produits
            </p>
          </div>

          <ProductGrid 
            products={featuredProducts}
            loading={loading}
            error={error}
            emptyMessage="Aucun produit mis en avant pour le moment."
            gridCols="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          />

          <div className="text-center mt-8">
            <Link
              to="/boutique"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-pink-300 to-purple-600 text-white px-8 py-3 rounded-lg hover:from-pink-400 hover:to-purple-700 transition-all duration-200 font-semibold mr-4"
            >
              <span>Voir tous les produits</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
            
            {/* Lien vers la galerie pour les utilisateurs connectés */}
            <Link
              to="/galerie"
              className="inline-flex items-center space-x-2 border-2 border-purple-600 text-purple-600 px-8 py-3 rounded-lg hover:bg-purple-600 hover:text-white transition-all duration-200 font-semibold"
            >
              <span>🖼️ Galerie complète</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gradient-to-r from-pink-300 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Restez informée de nos nouveautés
          </h2>
          <p className="text-pink-100 text-lg mb-8">
            Inscrivez-vous à notre newsletter et recevez en exclusivité nos nouvelles collections
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Votre adresse email"
              className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-white focus:outline-none"
            />
            <button className="bg-white text-purple-600 px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors duration-200 font-semibold">
              S'inscrire
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;