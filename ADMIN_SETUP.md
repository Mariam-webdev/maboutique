# Configuration de l'Utilisateur Admin

## 👤 Identifiants Admin Configurés

- **Email:** `mariamkorkadiallo999@gmail.com`
- **Mot de passe:** `622890839`
- **Rôle:** `admin` (accès complet aux fonctionnalités d'administration)

## 🚀 Comment configurer l'admin

### Méthode 1: Script automatique (Recommandé)
```bash
cd backend
setup-admin.bat
```

### Méthode 2: Commande manuelle
```bash
cd backend
node create-specific-admin.js
```

## 🔐 Comment se connecter en tant qu'admin

1. **Démarrer le backend:**
   ```bash
   cd backend
   npm start
   ```

2. **Démarrer le frontend:**
   ```bash
   cd project
   npm run dev
   ```

3. **Se connecter:**
   - Aller sur `/login`
   - Email: `mariamkorkadiallo999@gmail.com`
   - Mot de passe: `622890839`
   - Cliquer sur "Se connecter"

4. **Accéder à l'administration:**
   - Une fois connecté, vous aurez accès aux routes admin
   - Routes disponibles: `/admin/*`
   - Le système vérifie automatiquement que vous avez le rôle "admin"

## 🛡️ Sécurité

- ✅ Le mot de passe est hashé avec bcrypt (coût 12)
- ✅ Seuls les utilisateurs avec `role: "admin"` peuvent accéder aux pages admin
- ✅ Le composant `ProtectedRoute` vérifie automatiquement les permissions
- ✅ Aucune modification nécessaire dans `Login.tsx`

## 🔍 Vérification

Pour vérifier que l'admin a été créé correctement :
```bash
cd backend
node check-db.js
```

Cela listera tous les utilisateurs, vous devriez voir votre admin avec le rôle "admin".

## 📝 Notes importantes

- L'utilisateur admin est créé directement en base de données
- Le formulaire de login reste inchangé - il fonctionne pour tous les utilisateurs
- Le système de rôles est automatiquement géré par `AuthContext` et `ProtectedRoute`
- Si l'utilisateur existe déjà, il sera remplacé par la nouvelle configuration

Enjoy your admin access! 🎉