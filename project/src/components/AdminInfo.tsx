import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Shield, Plus, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminInfo: React.FC = () => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 rounded-lg p-4 mb-6">
      <div className="flex items-start">
        <div className="flex-shrink-0">
          {user?.role === 'admin' ? (
            <Shield className="h-6 w-6 text-purple-600" />
          ) : (
            <Eye className="h-6 w-6 text-blue-600" />
          )}
        </div>
        <div className="ml-3 flex-1">
          {user?.role === 'admin' ? (
            <div>
              <h3 className="text-sm font-medium text-purple-800">
                🛠️ Mode Administrateur Actif
              </h3>
              <div className="mt-2 text-sm text-purple-700">
                <p className="mb-2">
                  Vous êtes connecté(e) en tant qu'administrateur. Vous pouvez :
                </p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Ajouter de nouveaux produits avec photos</li>
                  <li>Modifier les produits existants</li>
                  <li>Supprimer des produits</li>
                  <li>Gérer l'affichage pour tous les utilisateurs</li>
                </ul>
                <div className="mt-3">
                  <Link
                    to="/admin/products"
                    className="inline-flex items-center space-x-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Gérer les produits</span>
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div>
              <h3 className="text-sm font-medium text-blue-800">
                👁️ Mode Visualisation
              </h3>
              <div className="mt-2 text-sm text-blue-700">
                <p>
                  Vous pouvez voir tous les produits ajoutés par l'administration. 
                  Seuls les administrateurs peuvent ajouter ou modifier des produits.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminInfo;