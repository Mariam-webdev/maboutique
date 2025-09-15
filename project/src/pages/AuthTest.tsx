import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const AuthTest: React.FC = () => {
  const [testEmail, setTestEmail] = useState(`test${Date.now()}@example.com`);
  const [testPassword, setTestPassword] = useState('Test123');
  const [logs, setLogs] = useState<string[]>([]);
  const { register, login } = useAuth();

  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, `[${timestamp}] ${message}`]);
    console.log(`[AUTH TEST] ${message}`);
  };

  const testDirectAPI = async () => {
    addLog('🧪 Test direct de l\'API backend...');
    
    try {
      const response = await fetch('http://localhost:5000/api/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nom: 'Test',
          prenom: 'User',
          email: testEmail,
          mot_de_passe: testPassword
        })
      });
      
      const data = await response.json();
      addLog(`📡 Status: ${response.status}`);
      addLog(`📄 Réponse: ${JSON.stringify(data)}`);
      
      if (response.ok) {
        addLog('✅ API backend fonctionne !');
      } else {
        addLog(`❌ Erreur API: ${data.message}`);
      }
    } catch (error) {
      addLog(`💥 Erreur réseau: ${error}`);
    }
  };

  const testAuthContext = async () => {
    addLog('🔄 Test via AuthContext...');
    
    try {
      const success = await register('Test', 'User', testEmail, testPassword);
      if (success) {
        addLog('✅ AuthContext inscription réussie !');
      } else {
        addLog('❌ AuthContext inscription échouée');
      }
    } catch (error) {
      addLog(`💥 Erreur AuthContext: ${error}`);
    }
  };

  const testLogin = async () => {
    addLog('🔐 Test connexion...');
    
    try {
      const success = await login(testEmail, testPassword);
      if (success) {
        addLog('✅ Connexion réussie !');
      } else {
        addLog('❌ Connexion échouée');
      }
    } catch (error) {
      addLog(`💥 Erreur connexion: ${error}`);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">🧪 Test d'Authentification</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Paramètres de Test</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Email de test:</label>
              <input
                type="email"
                value={testEmail}
                onChange={(e) => setTestEmail(e.target.value)}
                className="w-full p-2 border rounded"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Mot de passe:</label>
              <input
                type="text"
                value={testPassword}
                onChange={(e) => setTestPassword(e.target.value)}
                className="w-full p-2 border rounded"
              />
            </div>
            
            <button
              onClick={() => setTestEmail(`test${Date.now()}@example.com`)}
              className="w-full bg-gray-500 text-white py-2 rounded hover:bg-gray-600"
            >
              Générer nouvel email
            </button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Tests</h2>
          
          <div className="space-y-3">
            <button
              onClick={testDirectAPI}
              className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
            >
              🧪 Test API Direct
            </button>
            
            <button
              onClick={testAuthContext}
              className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600"
            >
              🔄 Test AuthContext
            </button>
            
            <button
              onClick={testLogin}
              className="w-full bg-purple-500 text-white py-2 rounded hover:bg-purple-600"
            >
              🔐 Test Connexion
            </button>
            
            <button
              onClick={() => setLogs([])}
              className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600"
            >
              🗑️ Effacer logs
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-gray-900 text-green-400 p-4 rounded-lg">
        <h3 className="text-lg font-semibold mb-3">📋 Logs de Test</h3>
        <div className="font-mono text-sm max-h-64 overflow-y-auto">
          {logs.length === 0 ? (
            <p className="text-gray-500">Aucun log pour l'instant...</p>
          ) : (
            logs.map((log, index) => (
              <div key={index} className="mb-1">{log}</div>
            ))
          )}
        </div>
      </div>

      <div className="mt-6 bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
        <h3 className="text-lg font-semibold mb-2">💡 Instructions</h3>
        <ol className="list-decimal list-inside space-y-1 text-sm">
          <li>Ouvrez la console du navigateur (F12) pour voir tous les logs [AUTH DEBUG]</li>
          <li>Testez d'abord l'API directe pour confirmer que le backend fonctionne</li>
          <li>Testez ensuite l'AuthContext pour identifier où est le problème</li>
          <li>Utilisez un email unique à chaque test pour éviter les conflits</li>
          <li>Vérifiez que le mot de passe respecte les critères (majuscule + minuscule + chiffre)</li>
        </ol>
      </div>
    </div>
  );
};

export default AuthTest;