import React from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, User, Settings } from "lucide-react"; // icône panier
import { useAuth } from "../contexts/AuthContext";
import { useCart } from "../contexts/CartContext";
// Importer l'image du logo
import logoImage from "../assets/mes-images/logo.png";

function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const { getItemCount } = useCart();
  const itemCount = getItemCount();
  const [badgeAnimation, setBadgeAnimation] = React.useState(false);
  const prevItemCount = React.useRef(itemCount);

  // Animation du badge quand le nombre d'articles change
  React.useEffect(() => {
    if (itemCount > prevItemCount.current) {
      setBadgeAnimation(true);
      const timer = setTimeout(() => setBadgeAnimation(false), 600);
      return () => clearTimeout(timer);
    }
    prevItemCount.current = itemCount;
  }, [itemCount]);

  const handleLogout = async () => {
    await logout();
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img 
            src={logoImage} 
            alt="MariaHijab Logo" 
            className="h-40 w-40 object-contain"
          />
        </Link>

        {/* Liens principaux */}
        <div className="flex space-x-6">
          <Link to="/" className="hover:text-pink-600 transition-colors">Accueil</Link>
          <Link to="/boutique" className="hover:text-pink-600 transition-colors">Boutique</Link>
          {/* Galerie pour utilisateurs connectés */}
          {isAuthenticated && (
            <Link to="/galerie" className="hover:text-pink-600 transition-colors">🖼️ Galerie</Link>
          )}
          <Link to="/contact" className="hover:text-pink-600 transition-colors">Contact</Link>
          {/* Lien Admin temporaire pour debug */}
          {user?.role === 'admin' && (
            <Link to="/admin" className="hover:text-purple-600 transition-colors font-bold">🛠️ Admin</Link>
          )}
        </div>

        {/* Section utilisateur + panier */}
        <div className="flex items-center space-x-4">
          {/* Debug Auth - Temporaire pour développement */}
          {import.meta.env.DEV && (
            <button 
              onClick={async () => {
                const email = `test${Date.now()}@example.com`;
                console.log('🧪 [DEBUG] Test inscription rapide:', email);
                try {
                  const response = await fetch('http://localhost:5000/api/users/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ nom: 'Test', prenom: 'User', email, mot_de_passe: 'Test123' })
                  });
                  const data = await response.json();
                  console.log('🧪 [DEBUG] Résultat:', { status: response.status, data });
                  alert(`Test: ${response.ok ? 'Réussi' : 'Echec'} - ${data.message}`);
                } catch (error) {
                  console.error('🧪 [DEBUG] Erreur:', error);
                  const errorMessage = error instanceof Error ? error.message : 'Erreur inconnue';
                  alert(`Erreur: ${errorMessage}`);
                }
              }}
              className="px-2 py-1 bg-yellow-500 text-white text-xs rounded"
              title="Test inscription API"
            >
              🧪
            </button>
          )}
          {/* Icône panier */}
          <Link to="/panier" className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors group">
            <ShoppingCart className="w-6 h-6 text-gray-700 group-hover:text-pink-600 transition-colors" />
            {/* Badge quantité */}
            {itemCount > 0 && (
              <span className={`absolute -top-1 -right-1 bg-pink-600 text-white text-xs px-1.5 py-0.5 rounded-full min-w-[18px] h-[18px] flex items-center justify-center font-medium shadow-md transition-all duration-300 ${
                badgeAnimation ? 'animate-pulse-scale bg-pink-500' : ''
              }`}>
                {itemCount > 99 ? '99+' : itemCount}
              </span>
            )}
          </Link>

          {/* Utilisateur */}
          {isAuthenticated && user ? (
            <div className="flex items-center space-x-3">
              {/* Admin Access */}
              {user.role === 'admin' && (
                <Link
                  to="/admin"
                  className="flex items-center space-x-1 p-2 hover:bg-gray-100 rounded-lg transition-colors group"
                  title="Accès Admin"
                >
                  <Settings className="w-5 h-5 text-gray-600 group-hover:text-purple-600" />
                </Link>
              )}
              
              <div className="flex items-center space-x-2 bg-gray-100 px-3 py-2 rounded-lg">
                <User className="w-4 h-4 text-gray-600" />
                <span className="font-medium text-gray-700">
                  {user.prenom} {user.nom}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                Déconnexion
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <Link
                to="/register"
                className="px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors"
              >
                Inscription
              </Link>
              <Link
                to="/login"
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-pink-50 hover:text-pink-600 hover:border-pink-300 transition-colors"
              >
                Connexion
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;