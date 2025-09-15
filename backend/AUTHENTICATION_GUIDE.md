# 🔐 Guide d'Authentification - Ma Boutique

## Configuration et Démarrage

### 1. Installation des dépendances
```bash
cd backend
npm install
```

### 2. Configuration de l'environnement
Le fichier `.env` a été créé avec les configurations par défaut :
- PostgreSQL sur localhost:5432
- Redis sur localhost:6379
- JWT secret sécurisé

### 3. Démarrage de la base de données
```bash
# Démarrer PostgreSQL et Redis avec Docker
docker-compose up -d

# Ou utiliser le script d'initialisation
./init-database.bat
```

### 4. Vérification de la connexion
```bash
npm run check-db
```

### 5. Démarrage du serveur
```bash
# Mode développement
npm run dev

# Mode production
npm start
```

## API d'Authentification

### 📝 Inscription
**POST** `/api/users/register`

```json
{
  "nom": "Dupont",
  "prenom": "Jean",
  "email": "jean.dupont@example.com",
  "mot_de_passe": "motdepasse123"
}
```

**Réponse réussie (201):**
```json
{
  "message": "Inscription réussie ✅",
  "user": {
    "id": 1,
    "nom": "Dupont",
    "prenom": "Jean",
    "email": "jean.dupont@example.com",
    "role": "client"
  }
}
```

### 🔐 Connexion
**POST** `/api/users/login`

```json
{
  "email": "jean.dupont@example.com",
  "mot_de_passe": "motdepasse123"
}
```

**Réponse réussie (200):**
```json
{
  "message": "Connexion réussie ✅",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "nom": "Dupont",
    "prenom": "Jean",
    "email": "jean.dupont@example.com",
    "role": "client"
  }
}
```

### 👤 Profil Utilisateur
**GET** `/api/users/profile`

**Headers:**
```
Authorization: Bearer <votre_token>
```

**Réponse réussie (200):**
```json
{
  "id": 1,
  "nom": "Dupont",
  "prenom": "Jean",
  "email": "jean.dupont@example.com",
  "role": "client",
  "created_at": "2024-01-01T00:00:00.000Z"
}
```

### 🚪 Déconnexion
**POST** `/api/users/logout`

**Headers:**
```
Authorization: Bearer <votre_token>
```

**Réponse réussie (200):**
```json
{
  "message": "Déconnexion réussie ✅"
}
```

## Validation des Données

### Inscription
- **nom, prenom, email, mot_de_passe** : Requis
- **email** : Format valide (regex)
- **mot_de_passe** : Minimum 6 caractères
- **email** : Unique dans la base de données

### Connexion
- **email, mot_de_passe** : Requis
- **email** : Format valide
- Vérification du mot de passe hashé

## Sécurité

### 🔒 Hachage des mots de passe
- Utilisation de bcrypt avec salt rounds = 10
- Les mots de passe ne sont jamais stockés en clair

### 🎫 JWT (JSON Web Tokens)
- Expiration : 24h par défaut
- Contient : id, email, role
- Secret sécurisé dans .env

### 📊 Cache Redis
- Sessions utilisateur cachées (1h)
- Améliore les performances
- Invalidation lors de la déconnexion

## Tests

### Test automatique de l'authentification
```bash
npm run test-auth
```

Ce script teste :
- ✅ Inscription d'un nouvel utilisateur
- ✅ Connexion avec les bons identifiants
- ✅ Récupération du profil
- ✅ Gestion des erreurs (identifiants incorrects)

## Structure de la Base de Données

### Table `users`
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  prenom VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  mot_de_passe VARCHAR(255) NOT NULL,
  role VARCHAR(20) DEFAULT 'client' CHECK (role IN ('client', 'admin')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Utilisateur Admin par Défaut

Un compte administrateur est créé automatiquement :
- **Email:** admin@maboutique.com
- **Mot de passe:** admin123
- **Rôle:** admin

## Codes d'Erreur

| Code | Description |
|------|-------------|
| 400  | Données invalides ou manquantes |
| 401  | Non authentifié ou identifiants incorrects |
| 403  | Token invalide ou expiré |
| 404  | Utilisateur non trouvé |
| 500  | Erreur serveur |

## Commandes Utiles

```bash
# Vérifier la base de données
npm run check-db

# Tester l'authentification
npm run test-auth

# Voir les logs Docker
docker-compose logs

# Redémarrer les services
docker-compose restart

# Nettoyer et redémarrer
docker-compose down && docker-compose up -d
```

## Intégration Frontend

### Stockage du token
```javascript
// Après connexion réussie
localStorage.setItem('token', response.data.token);
localStorage.setItem('user', JSON.stringify(response.data.user));

// Pour les requêtes authentifiées
const token = localStorage.getItem('token');
const headers = {
  'Authorization': `Bearer ${token}`,
  'Content-Type': 'application/json'
};
```

### Vérification de l'authentification
```javascript
// Vérifier si l'utilisateur est connecté
const isAuthenticated = () => {
  const token = localStorage.getItem('token');
  return token !== null;
};

// Récupérer les données utilisateur
const getCurrentUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};
```

## 🚀 Votre système d'authentification est maintenant prêt !

Utilisez `npm run test-auth` pour vérifier que tout fonctionne correctement.