import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate, Link } from "react-router-dom";

interface FormErrors {
  email?: string;
  motDePasse?: string;
}

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  // Validation en temps réel
  const validateField = (field: string, value: string): string | undefined => {
    switch (field) {
      case 'email':
        if (!value.trim()) return 'L\'email est obligatoire';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) return 'Format d\'email invalide';
        break;
      case 'motDePasse':
        if (!value) return 'Le mot de passe est obligatoire';
        if (value.length < 6) return 'Le mot de passe doit contenir au moins 6 caractères';
        break;
    }
    return undefined;
  };

  const handleFieldChange = (field: string, value: string) => {
    // Mettre à jour la valeur
    if (field === 'email') setEmail(value);
    if (field === 'motDePasse') setMotDePasse(value);

    // Validation en temps réel
    const error = validateField(field, value);
    setErrors(prev => ({
      ...prev,
      [field]: error
    }));

    // Effacer le message d'erreur général si l'utilisateur tape
    if (message && message.includes('incorrect')) {
      setMessage('');
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    
    newErrors.email = validateField('email', email);
    newErrors.motDePasse = validateField('motDePasse', motDePasse);
    
    setErrors(newErrors);
    return !Object.values(newErrors).some(error => error);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    if (!validateForm()) {
      setMessage("Veuillez corriger les erreurs dans le formulaire");
      return;
    }

    setIsLoading(true);
    console.log('🔍 Tentative de connexion avec:', { email, motDePasse: '***' });

    const success = await login(email.trim().toLowerCase(), motDePasse);
    
    if (success) {
      setMessage("🎉 Connexion réussie ! Redirection...");
      console.log('✅ Redirection vers la page d\'accueil');
      
      // Sauvegarder l'email si "Se souvenir de moi" est coché
      if (rememberMe) {
        localStorage.setItem('rememberedEmail', email.trim().toLowerCase());
      } else {
        localStorage.removeItem('rememberedEmail');
      }
      
      setTimeout(() => navigate('/'), 1500);
    } else {
      setMessage("❌ Email ou mot de passe incorrect");
      console.log('❌ Échec de la connexion');
    }
    
    setIsLoading(false);
  };

  // Charger l'email sauvegardé au démarrage
  React.useEffect(() => {
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail) {
      setEmail(rememberedEmail);
      setRememberMe(true);
    }
  }, []);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 py-8">
      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-3xl shadow-2xl w-96 max-w-md mx-4 border border-gray-100"
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Bienvenue !</h2>
          <p className="text-gray-600">Connectez-vous à votre compte</p>
        </div>

        <div className="space-y-4">
          {/* Email */}
          <div>
            <div className="relative">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                className={`w-full p-4 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                  errors.email 
                    ? 'border-red-500 focus:ring-red-200 bg-red-50' 
                    : email && !errors.email 
                    ? 'border-green-500 focus:ring-green-200 bg-green-50'
                    : 'border-gray-300 focus:ring-green-200'
                }`}
                required
                disabled={isLoading}
                autoComplete="email"
              />
              {email && !errors.email && (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-500">
                  ✓
                </div>
              )}
            </div>
            {errors.email && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <span className="mr-1">⚠️</span> {errors.email}
              </p>
            )}
          </div>

          {/* Mot de passe */}
          <div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Mot de passe"
                value={motDePasse}
                onChange={(e) => handleFieldChange('motDePasse', e.target.value)}
                className={`w-full p-4 border rounded-xl focus:outline-none focus:ring-2 transition-all pr-12 ${
                  errors.motDePasse 
                    ? 'border-red-500 focus:ring-red-200 bg-red-50' 
                    : motDePasse && !errors.motDePasse 
                    ? 'border-green-500 focus:ring-green-200 bg-green-50'
                    : 'border-gray-300 focus:ring-green-200'
                }`}
                required
                disabled={isLoading}
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                disabled={isLoading}
                tabIndex={-1}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
            {errors.motDePasse && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <span className="mr-1">⚠️</span> {errors.motDePasse}
              </p>
            )}
          </div>
        </div>

        {/* Options */}
        <div className="flex items-center justify-between mt-4 mb-6">
          <label className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="mr-2 w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
              disabled={isLoading}
            />
            <span className="text-sm text-gray-600">Se souvenir de moi</span>
          </label>
          <button
            type="button"
            className="text-sm text-green-600 hover:text-green-800 hover:underline focus:outline-none"
            onClick={() => alert('Fonctionnalité bientôt disponible !')}
            disabled={isLoading}
          >
            Mot de passe oublié ?
          </button>
        </div>

        <button
          type="submit"
          disabled={isLoading || Object.values(errors).some(error => error)}
          className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white p-4 rounded-xl hover:from-green-700 hover:to-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105 disabled:hover:scale-100 font-semibold shadow-lg"
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Connexion en cours...
            </div>
          ) : (
            <span className="flex items-center justify-center">
              <span className="mr-2">🔐</span> Se connecter
            </span>
          )}
        </button>

        {message && (
          <p className={`mt-4 text-center text-sm ${
            message.includes('réussie') ? 'text-green-600' : 'text-red-600'
          }`}>
            {message}
          </p>
        )}

        <div className="mt-6 text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="border-t border-gray-300 flex-1"></div>
            <span className="px-3 text-gray-500 text-sm">ou</span>
            <div className="border-t border-gray-300 flex-1"></div>
          </div>
          <p className="text-gray-600">
            Pas encore de compte ?{' '}
            <Link 
              to="/register" 
              className="text-green-600 hover:text-green-800 font-semibold hover:underline transition-colors"
            >
              S'inscrire gratuitement
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Login;
