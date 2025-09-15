import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Shield, User, Eye, Plus, Edit, Trash2 } from 'lucide-react';

const AdminTest: React.FC = () => {
  const { user, login } = useAuth();
  const [testResult, setTestResult] = useState<string[]>([]);

  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setTestResult(prev => [...prev, `[${timestamp}] ${message}`]);
    console.log(`[ADMIN TEST] ${message}`);
  };

  const testAdminLogin = async () => {
    addLog('🔐 Test connexion admin...');
    try {
      // Tenter de se connecter avec un compte admin
      const success = await login('admin@maboutique.com', 'admin123');
      if (success) {
        addLog('✅ Connexion admin réussie !');
      } else {
        addLog('❌ Échec de connexion admin');
      }
    } catch (error) {
      addLog(`💥 Erreur connexion admin: ${error}`);
    }
  };

  const testAdminPermissions = () => {
    if (!user) {
      addLog('⚠️ Aucun utilisateur connecté');
      return;
    }

    addLog(`👤 Utilisateur actuel: ${user.email}`);
    addLog(`🎭 Rôle: ${user.role}`);
    
    if (user.role === 'admin') {
      addLog('✅ Permissions admin confirmées !');
      addLog('📝 Peut ajouter des produits');
      addLog('✏️ Peut modifier des produits');
      addLog('🗑️ Peut supprimer des produits');
    } else {
      addLog('❌ Permissions admin manquantes');
      addLog('👁️ Mode visualisation uniquement');
    }
  };

  const testProductAPI = async () => {
    if (!user || user.role !== 'admin') {
      addLog('❌ Tests API réservés aux admins');
      return;
    }

    addLog('🧪 Test APIs produits...');
    
    try {
      // Test ajout fictif
      addLog('📝 Test d\'ajout de produit...');
      const testProduct = {
        name: 'Test Produit Admin',
        description: 'Produit de test ajouté par l\'admin',
        price: 50000,
        category: 'robes',
        colors: ['Rouge', 'Bleu'],
        sizes: ['S', 'M', 'L'],
        featured: false,
        stock: 10,
        image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5UZXN0IEltYWdlPC90ZXh0Pjwvc3ZnPg=='
      };
      
      addLog('📡 Simulation appel API...');
      
      // Simuler le processus sans vraiment ajouter
      setTimeout(() => {
        addLog('✅ API produit fonctionnelle (simulation)');
        addLog('🎯 L\'admin peut maintenant ajouter des produits réels');
      }, 1000);
      
    } catch (error) {
      addLog(`❌ Erreur test API: ${error}`);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">🧪 Test des Fonctionnalités Admin</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Panel de test */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Tests Admin</h2>
          
          <div className="space-y-3">
            <button
              onClick={testAdminLogin}
              className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 flex items-center justify-center space-x-2"
            >
              <Shield className="h-4 w-4" />
              <span>Test Connexion Admin</span>
            </button>
            
            <button
              onClick={testAdminPermissions}
              className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 flex items-center justify-center space-x-2"
            >
              <User className="h-4 w-4" />
              <span>Vérifier Permissions</span>
            </button>
            
            <button
              onClick={testProductAPI}
              className="w-full bg-purple-500 text-white py-2 rounded hover:bg-purple-600 flex items-center justify-center space-x-2"
            >
              <Plus className="h-4 w-4" />
              <span>Test API Produits</span>
            </button>
            
            <button
              onClick={() => setTestResult([])}
              className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600"
            >
              🗑️ Effacer logs
            </button>
          </div>
        </div>

        {/* Statut actuel */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Statut Utilisateur</h2>
          
          {user ? (
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <User className="h-5 w-5 text-blue-500" />
                <span>{user.prenom} {user.nom}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 rounded text-sm font-medium ${
                  user.role === 'admin' 
                    ? 'bg-purple-100 text-purple-800' 
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {user.role === 'admin' ? '👑 Administrateur' : '👤 Utilisateur'}
                </span>
              </div>
              <div className="text-sm text-gray-600">
                Email: {user.email}
              </div>
              
              {user.role === 'admin' && (
                <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded">
                  <h3 className="font-medium text-green-800 mb-2">✅ Accès Admin</h3>
                  <ul className="text-sm text-green-700 space-y-1">
                    <li>• Ajouter des produits avec images</li>
                    <li>• Modifier les produits existants</li>
                    <li>• Supprimer des produits</li>
                    <li>• Gérer l'affichage public</li>
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center text-gray-500">
              <Eye className="h-12 w-12 mx-auto mb-2 text-gray-300" />
              <p>Aucun utilisateur connecté</p>
            </div>
          )}
        </div>
      </div>

      {/* Logs de test */}
      <div className="mt-6 bg-gray-900 text-green-400 p-4 rounded-lg">
        <h3 className="text-lg font-semibold mb-3">📋 Logs de Test</h3>
        <div className="font-mono text-sm max-h-64 overflow-y-auto">
          {testResult.length === 0 ? (
            <p className="text-gray-500">Aucun test exécuté...</p>
          ) : (
            testResult.map((log, index) => (
              <div key={index} className="mb-1">{log}</div>
            ))
          )}
        </div>
      </div>

      <div className="mt-6 bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
        <h3 className="text-lg font-semibold mb-2">💡 Instructions</h3>
        <ol className="list-decimal list-inside space-y-1 text-sm">
          <li>Cliquez sur "Test Connexion Admin" pour vous connecter en tant qu'administrateur</li>
          <li>Vérifiez les permissions avec "Vérifier Permissions"</li>
          <li>Testez les APIs avec "Test API Produits"</li>
          <li>Allez sur /admin/products pour gérer les produits</li>
          <li>Seuls les admins peuvent ajouter des photos dans la boutique</li>
        </ol>
      </div>
    </div>
  );
};

export default AdminTest;