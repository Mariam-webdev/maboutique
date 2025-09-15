import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Camera, Crown, Eye } from 'lucide-react';

const WelcomeMessage: React.FC = () => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <div className="bg-gradient-to-r from-green-50 to-blue-50 border-l-4 border-green-500 p-4 mb-6 rounded-lg shadow-sm">
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <Crown className="h-6 w-6 text-green-500" />
        </div>
        <div className="ml-3 flex-1">
          <h3 className="text-sm font-medium text-green-800">
            🎉 Bienvenue {user.prenom} !
          </h3>
          <div className="mt-2 text-sm text-green-700">
            <p className="mb-2">
              Vous êtes maintenant connecté(e) et avez accès à toutes nos fonctionnalités exclusives :
            </p>
            <ul className="list-disc list-inside space-y-1">
              <li className="flex items-center">
                <Camera className="h-4 w-4 mr-2" />
                <span>Accès complet à notre galerie de photos haute qualité</span>
              </li>
              <li className="flex items-center">
                <Eye className="h-4 w-4 mr-2" />
                <span>Visualisation détaillée de tous nos produits</span>
              </li>
              <li className="flex items-center">
                <Crown className="h-4 w-4 mr-2" />
                <span>Fonctionnalités premium réservées aux membres</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeMessage;