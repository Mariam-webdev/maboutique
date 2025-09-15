import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { addProduct, getProducts } from '../data/api';
import { Upload, TestTube, CheckCircle, XCircle } from 'lucide-react';

const ProductTest: React.FC = () => {
  const { user } = useAuth();
  const [testResult, setTestResult] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setTestResult(prev => [...prev, `[${timestamp}] ${message}`]);
    console.log(`[PRODUCT TEST] ${message}`);
  };

  const testProductAdd = async () => {
    if (!user || user.role !== 'admin') {
      addLog('❌ Vous devez être administrateur pour tester l\'ajout de produits');
      return;
    }

    setLoading(true);
    addLog('🧪 Test d\'ajout de produit...');

    try {
      // Créer un produit de test
      const testProduct = {
        name: `Test Produit ${Date.now()}`,
        description: 'Produit de test ajouté automatiquement',
        price: 99000,
        category: 'robes',
        colors: ['Rouge', 'Bleu', 'Vert'],
        sizes: ['S', 'M', 'L'],
        featured: false,
        stock: 5,
        image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjMzOGJlIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIiBmaWxsPSJ3aGl0ZSI+UFJPRFVJVCBURVNUMTPPCYBJTUFJRICX'
      };

      addLog('📝 Envoi des données au backend...');
      addLog(`📊 Données: ${JSON.stringify(testProduct, null, 2)}`);

      const result = await addProduct(testProduct);
      
      addLog('✅ Produit ajouté avec succès !');
      addLog(`🆔 ID du produit: ${result.id}`);
      addLog(`📛 Nom: ${result.name}`);
      addLog(`💰 Prix: ${result.price} GNF`);
      
      // Vérifier que le produit apparaît dans la liste
      addLog('🔍 Vérification de la liste des produits...');
      const products = await getProducts();
      const foundProduct = products.find(p => p.id === result.id);
      
      if (foundProduct) {
        addLog('✅ Produit trouvé dans la liste !');
        addLog('🎯 L\'ajout de produits fonctionne correctement');
      } else {
        addLog('⚠️ Produit non trouvé dans la liste (possible problème de cache)');
      }

    } catch (error: any) {
      addLog(`❌ Erreur lors de l'ajout: ${error.message}`);
      addLog(`🔍 Détails: ${JSON.stringify(error, null, 2)}`);
    } finally {
      setLoading(false);
    }
  };

  const testConnection = async () => {
    addLog('🔗 Test de connexion au backend...');
    
    try {
      const response = await fetch('http://localhost:5000/api/products');
      addLog(`📡 Status HTTP: ${response.status}`);
      
      if (response.ok) {
        const data = await response.json();
        addLog(`✅ Connexion réussie - ${data.length} produits reçus`);
      } else {
        addLog(`❌ Erreur HTTP: ${response.statusText}`);
      }
    } catch (error: any) {
      addLog(`❌ Erreur de connexion: ${error.message}`);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">🧪 Test d'Ajout de Produits</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Panel de contrôle */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Tests</h2>
          
          {user?.role === 'admin' ? (
            <div className="space-y-3">
              <div className="bg-green-50 border border-green-200 p-3 rounded">
                <p className="text-green-800 font-medium">✅ Accès Admin Confirmé</p>
                <p className="text-green-600 text-sm">Vous pouvez tester l'ajout de produits</p>
              </div>
              
              <button
                onClick={testConnection}
                className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 flex items-center justify-center space-x-2"
              >
                <TestTube className="h-4 w-4" />
                <span>Test Connexion Backend</span>
              </button>
              
              <button
                onClick={testProductAdd}
                disabled={loading}
                className="w-full bg-purple-500 text-white py-2 rounded hover:bg-purple-600 disabled:opacity-50 flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Test en cours...</span>
                  </>
                ) : (
                  <>
                    <Upload className="h-4 w-4" />
                    <span>Test Ajout Produit</span>
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="bg-red-50 border border-red-200 p-3 rounded">
              <p className="text-red-800 font-medium">❌ Accès Refusé</p>
              <p className="text-red-600 text-sm">
                Vous devez être administrateur pour tester l'ajout de produits
              </p>
            </div>
          )}
          
          <button
            onClick={() => setTestResult([])}
            className="w-full mt-3 bg-gray-500 text-white py-2 rounded hover:bg-gray-600"
          >
            🗑️ Effacer logs
          </button>
        </div>

        {/* Statut utilisateur */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Statut</h2>
          
          {user ? (
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                {user.role === 'admin' ? (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-500" />
                )}
                <span className="font-medium">
                  {user.prenom} {user.nom}
                </span>
              </div>
              
              <div className={`p-2 rounded text-sm ${
                user.role === 'admin' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-gray-100 text-gray-800'
              }`}>
                Rôle: {user.role === 'admin' ? '👑 Administrateur' : '👤 Utilisateur'}
              </div>
              
              <div className="text-sm text-gray-600">
                Email: {user.email}
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-500">
              <p>Aucun utilisateur connecté</p>
            </div>
          )}
        </div>
      </div>

      {/* Logs */}
      <div className="mt-6 bg-gray-900 text-green-400 p-4 rounded-lg">
        <h3 className="text-lg font-semibold mb-3">📋 Logs de Test</h3>
        <div className="font-mono text-sm max-h-64 overflow-y-auto">
          {testResult.length === 0 ? (
            <p className="text-gray-500">Aucun test exécuté...</p>
          ) : (
            testResult.map((log, index) => (
              <div key={index} className="mb-1 whitespace-pre-wrap">{log}</div>
            ))
          )}
        </div>
      </div>

      <div className="mt-6 bg-blue-50 border border-blue-200 p-4 rounded-lg">
        <h3 className="text-lg font-semibold mb-2">💡 Instructions</h3>
        <ol className="list-decimal list-inside space-y-1 text-sm">
          <li>Connectez-vous en tant qu'admin (admin@maboutique.com / admin123)</li>
          <li>Testez d'abord la connexion au backend</li>
          <li>Testez l'ajout d'un produit</li>
          <li>Vérifiez les logs pour diagnostiquer les problèmes</li>
        </ol>
      </div>
    </div>
  );
};

export default ProductTest;