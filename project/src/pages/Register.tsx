import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate, Link } from "react-router-dom";

interface FormErrors {
  nom?: string;
  prenom?: string;
  email?: string;
  motDePasse?: string;
  confirmPassword?: string;
}

const Register: React.FC = () => {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  // Validation en temps réel
  const validateField = (field: string, value: string): string | undefined => {
    switch (field) {
      case 'nom':
        if (!value.trim()) return 'Le nom est obligatoire';
        if (value.trim().length < 2) return 'Le nom doit contenir au moins 2 caractères';
        if (!/^[a-zA-ZÀ-ÿ\s'-]+$/.test(value)) return 'Le nom ne peut contenir que des lettres';
        break;
      case 'prenom':
        if (!value.trim()) return 'Le prénom est obligatoire';
        if (value.trim().length < 2) return 'Le prénom doit contenir au moins 2 caractères';
        if (!/^[a-zA-ZÀ-ÿ\s'-]+$/.test(value)) return 'Le prénom ne peut contenir que des lettres';
        break;
      case 'email':
        if (!value.trim()) return 'L\'email est obligatoire';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) return 'Format d\'email invalide';
        break;
      case 'motDePasse':
        if (!value) return 'Le mot de passe est obligatoire';
        if (value.length < 6) return 'Le mot de passe doit contenir au moins 6 caractères';
        if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(value)) {
          return 'Le mot de passe doit contenir au moins une minuscule, une majuscule et un chiffre';
        }
        break;
      case 'confirmPassword':
        if (!value) return 'Veuillez confirmer le mot de passe';
        if (value !== motDePasse) return 'Les mots de passe ne correspondent pas';
        break;
    }
    return undefined;
  };

  const handleFieldChange = (field: string, value: string) => {
    // Mettre à jour la valeur
    switch (field) {
      case 'nom': setNom(value); break;
      case 'prenom': setPrenom(value); break;
      case 'email': setEmail(value); break;
      case 'motDePasse': setMotDePasse(value); break;
      case 'confirmPassword': setConfirmPassword(value); break;
    }

    // Validation en temps réel
    const error = validateField(field, value);
    setErrors(prev => ({
      ...prev,
      [field]: error
    }));

    // Si c'est le mot de passe qui change, revalider la confirmation
    if (field === 'motDePasse' && confirmPassword) {
      const confirmError = validateField('confirmPassword', confirmPassword);
      setErrors(prev => ({
        ...prev,
        confirmPassword: confirmError
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    
    newErrors.nom = validateField('nom', nom);
    newErrors.prenom = validateField('prenom', prenom);
    newErrors.email = validateField('email', email);
    newErrors.motDePasse = validateField('motDePasse', motDePasse);
    newErrors.confirmPassword = validateField('confirmPassword', confirmPassword);
    
    setErrors(newErrors);
    return !Object.values(newErrors).some(error => error);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    if (!validateForm()) {
      setMessage("Veuillez corriger les erreurs dans le formulaire");
      return;
    }

    setIsLoading(true);
    console.log('🔍 Tentative d\'inscription avec:', { nom, prenom, email, motDePasse: '***' });

    try {
      const success = await register(nom.trim(), prenom.trim(), email.trim().toLowerCase(), motDePasse);
      
      if (success) {
        setMessage("🎉 Inscription et connexion réussies ! Redirection...");
        console.log('✅ Redirection vers la page d\'accueil');
        setTimeout(() => navigate('/'), 1500);
      } else {
        setMessage("❌ Erreur lors de l'inscription. Cet email pourrait déjà être utilisé.");
        console.log('❌ Échec de l\'inscription');
      }
    } catch (error) {
      console.error('❌ Erreur lors de l\'inscription:', error);
      setMessage("❌ Erreur de connexion. Vérifiez votre connexion internet.");
    }
    
    setIsLoading(false);
  };

  const getPasswordStrength = (password: string): { strength: number; label: string; color: string } => {
    if (!password) return { strength: 0, label: '', color: '' };
    
    let score = 0;
    if (password.length >= 6) score++;
    if (password.length >= 10) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^\w\s]/.test(password)) score++;
    
    if (score <= 2) return { strength: score, label: 'Faible', color: 'bg-red-500' };
    if (score <= 4) return { strength: score, label: 'Moyen', color: 'bg-yellow-500' };
    return { strength: score, label: 'Fort', color: 'bg-green-500' };
  };

  const passwordStrength = getPasswordStrength(motDePasse);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <form
        onSubmit={handleRegister}
        className="bg-white p-8 rounded-3xl shadow-2xl w-96 max-w-md mx-4 border border-gray-100"
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Créer un compte</h2>
          <p className="text-gray-600">Rejoignez notre communauté</p>
        </div>

        <div className="space-y-4">
          {/* Nom */}
          <div>
            <div className="relative">
              <input
                type="text"
                placeholder="Nom"
                value={nom}
                onChange={(e) => handleFieldChange('nom', e.target.value)}
                className={`w-full p-4 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                  errors.nom 
                    ? 'border-red-500 focus:ring-red-200 bg-red-50' 
                    : nom && !errors.nom 
                    ? 'border-green-500 focus:ring-green-200 bg-green-50'
                    : 'border-gray-300 focus:ring-blue-200'
                }`}
                required
                disabled={isLoading}
              />
              {nom && !errors.nom && (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-500">
                  ✓
                </div>
              )}
            </div>
            {errors.nom && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <span className="mr-1">⚠️</span> {errors.nom}
              </p>
            )}
          </div>

          {/* Prénom */}
          <div>
            <div className="relative">
              <input
                type="text"
                placeholder="Prénom"
                value={prenom}
                onChange={(e) => handleFieldChange('prenom', e.target.value)}
                className={`w-full p-4 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                  errors.prenom 
                    ? 'border-red-500 focus:ring-red-200 bg-red-50' 
                    : prenom && !errors.prenom 
                    ? 'border-green-500 focus:ring-green-200 bg-green-50'
                    : 'border-gray-300 focus:ring-blue-200'
                }`}
                required
                disabled={isLoading}
              />
              {prenom && !errors.prenom && (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-500">
                  ✓
                </div>
              )}
            </div>
            {errors.prenom && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <span className="mr-1">⚠️</span> {errors.prenom}
              </p>
            )}
          </div>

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
                    : 'border-gray-300 focus:ring-blue-200'
                }`}
                required
                disabled={isLoading}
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
                placeholder="Mot de passe (ex: Test123)"
                value={motDePasse}
                onChange={(e) => handleFieldChange('motDePasse', e.target.value)}
                className={`w-full p-4 border rounded-xl focus:outline-none focus:ring-2 transition-all pr-12 ${
                  errors.motDePasse 
                    ? 'border-red-500 focus:ring-red-200 bg-red-50' 
                    : motDePasse && !errors.motDePasse 
                    ? 'border-green-500 focus:ring-green-200 bg-green-50'
                    : 'border-gray-300 focus:ring-blue-200'
                }`}
                required
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                disabled={isLoading}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
            {motDePasse && (
              <div className="mt-2">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-gray-600">Force du mot de passe</span>
                  <span className={`text-xs font-medium ${
                    passwordStrength.label === 'Fort' ? 'text-green-600' :
                    passwordStrength.label === 'Moyen' ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {passwordStrength.label}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all ${passwordStrength.color}`}
                    style={{ width: `${(passwordStrength.strength / 6) * 100}%` }}
                  ></div>
                </div>
                <div className="mt-1 text-xs text-gray-500">
                  💡 Doit contenir: minuscule, majuscule et chiffre (ex: Test123)
                </div>
              </div>
            )}
            {errors.motDePasse && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <span className="mr-1">⚠️</span> {errors.motDePasse}
              </p>
            )}
          </div>

          {/* Confirmation mot de passe */}
          <div>
            <div className="relative">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="Confirmer le mot de passe"
                value={confirmPassword}
                onChange={(e) => handleFieldChange('confirmPassword', e.target.value)}
                className={`w-full p-4 border rounded-xl focus:outline-none focus:ring-2 transition-all pr-12 ${
                  errors.confirmPassword 
                    ? 'border-red-500 focus:ring-red-200 bg-red-50' 
                    : confirmPassword && !errors.confirmPassword 
                    ? 'border-green-500 focus:ring-green-200 bg-green-50'
                    : 'border-gray-300 focus:ring-blue-200'
                }`}
                required
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                disabled={isLoading}
              >
                {showConfirmPassword ? '🙈' : '👁️'}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <span className="mr-1">⚠️</span> {errors.confirmPassword}
              </p>
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading || Object.values(errors).some(error => error)}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 rounded-xl hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105 disabled:hover:scale-100 font-semibold shadow-lg mt-6"
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Inscription en cours...
            </div>
          ) : (
            <span className="flex items-center justify-center">
              <span className="mr-2">🚀</span> Créer mon compte
            </span>
          )}
        </button>

        {message && (
          <div className={`mt-4 p-3 rounded-lg text-center text-sm ${
            message.includes('réussies') ? 'bg-green-100 text-green-700 border border-green-300' : 'bg-red-100 text-red-700 border border-red-300'
          }`}>
            {message}
            {message.includes('déjà utilisé') && (
              <div className="mt-2">
                <Link 
                  to="/login" 
                  className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Aller à la connexion
                </Link>
              </div>
            )}
          </div>
        )}

        <div className="mt-6 text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="border-t border-gray-300 flex-1"></div>
            <span className="px-3 text-gray-500 text-sm">ou</span>
            <div className="border-t border-gray-300 flex-1"></div>
          </div>
          <p className="text-gray-600">
            Déjà un compte ?{' '}
            <Link 
              to="/login" 
              className="text-blue-600 hover:text-blue-800 font-semibold hover:underline transition-colors"
            >
              Se connecter
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Register;
