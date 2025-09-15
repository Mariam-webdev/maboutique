import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type User = {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  role: string;
  // Remove mot_de_passe from the type as it shouldn't be stored in frontend
};

type AuthContextType = {
  user: User | null;
  token: string | null;
  login: (email: string, mot_de_passe: string) => Promise<boolean>;
  register: (nom: string, prenom: string, email: string, mot_de_passe: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  isLoading: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const API_BASE = 'http://localhost:5000/api';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Charger l'utilisateur depuis localStorage au démarrage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");
    
    if (storedUser && storedToken) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        setToken(storedToken);
        console.log('🔄 [AUTH] Utilisateur chargé depuis localStorage:', parsedUser.email);
      } catch (error) {
        console.error('❌ [AUTH] Erreur lors du parsing des données utilisateur:', error);
        // Nettoyer les données invalides
        localStorage.removeItem("user");
        localStorage.removeItem("token");
      }
    }
    setIsLoading(false);
  }, []);

  // Fonction d'inscription
  const register = async (nom: string, prenom: string, email: string, mot_de_passe: string): Promise<boolean> => {
    try {
      console.log('🔄 [AUTH] Tentative d\'inscription pour:', email);
      
      const response = await fetch(`${API_BASE}/users/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nom, prenom, email, mot_de_passe }),
      });

      console.log('📡 [AUTH] Réponse du serveur:', response.status, response.statusText);
      
      let data;
      try {
        data = await response.json();
        console.log('📄 [AUTH] Données reçues:', data);
      } catch (jsonError) {
        console.error('❌ [AUTH] Erreur de parsing JSON:', jsonError);
        console.error('❌ [AUTH] Réponse brute:', await response.text());
        return false;
      }

      if (response.ok && data.success) {
        console.log('✅ [AUTH] Inscription réussie');
        // After successful registration, we should redirect to login page
        // instead of automatically logging in as this can cause token issues
        return true;
      } else {
        console.error('❌ [AUTH] Erreur d\'inscription:', data.message);
        console.error('❌ [AUTH] Code erreur:', data.code);
        return false;
      }
    } catch (error) {
      console.error('🌐 [AUTH] Erreur réseau lors de l\'inscription:', error);
      return false;
    }
  };

  // Fonction de connexion
  const login = async (email: string, mot_de_passe: string): Promise<boolean> => {
    try {
      console.log('🔐 [AUTH] Tentative de connexion pour:', email);
      
      const response = await fetch(`${API_BASE}/users/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, mot_de_passe }),
      });

      console.log('📡 [AUTH] Réponse de connexion:', response.status, response.statusText);
      
      // Check if response is OK before trying to parse JSON
      if (!response.ok) {
        console.error('❌ [AUTH] Erreur HTTP:', response.status, response.statusText);
        return false;
      }
      
      const data = await response.json();
      console.log('📄 [AUTH] Données de connexion reçues:', data);

      if (data.success && data.token && data.user) {
        console.log('✅ [AUTH] Connexion réussie pour:', data.user?.email, 'Rôle:', data.user?.role);
        setUser(data.user);
        setToken(data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("token", data.token);
        return true;
      } else {
        console.error('❌ [AUTH] Erreur de connexion:', data.message);
        return false;
      }
    } catch (error) {
      console.error('🌐 [AUTH] Erreur réseau lors de la connexion:', error);
      return false;
    }
  };

  // Fonction de déconnexion
  const logout = async () => {
    try {
      if (token) {
        // Try to logout on backend but don't wait for response
        fetch(`${API_BASE}/users/logout`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }).catch(error => {
          console.error('Erreur lors de la déconnexion backend:', error);
        });
      }
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
    }
    
    setUser(null);
    setToken(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    console.log('👋 [AUTH] Utilisateur déconnecté');
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      token, 
      login, 
      register, 
      logout, 
      isAuthenticated: !!user && !!token,
      isLoading 
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}