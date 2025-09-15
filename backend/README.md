# 🛍️ Ma Boutique - Backend API

Backend Node.js/Express pour l'application e-commerce Ma Boutique avec **PostgreSQL** et **Redis** dans Docker.

## 🎆 Stack Technologique

- **🔵 Base de données** : PostgreSQL 15 (JSONB, triggers, vues)
- **🔴 Cache** : Redis 7 (sessions, paniers, cache produits)
- **🟢 Backend** : Node.js + Express
- **🐳 Infrastructure** : Docker + Docker Compose
- **🔐 Sécurité** : JWT + bcrypt

## 🚀 Démarrage rapide

### 1. Prérequis
- [Node.js](https://nodejs.org/) (version 16+)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)

### 2. Installation des dépendances
```bash
npm install
```

### 3. Démarrage avec Docker

**Windows:**
```cmd
start-docker.bat
```

**Linux/Mac:**
```bash
chmod +x start-docker.sh
./start-docker.sh
```

**Ou manuellement:**
```bash
docker-compose up -d
```

### 4. Démarrage du serveur Node.js
```bash
npm run dev  # Mode développement avec nodemon
# ou
npm start    # Mode production
```

## 🔗 Endpoints de l'API

### 🔐 Authentification
- `POST /api/users/register` - Inscription
- `POST /api/users/login` - Connexion
- `GET /api/users/profile` - Profil utilisateur (🔒 auth requise)

### 🛍️ Produits
- `GET /api/products` - Liste tous les produits
- `GET /api/products/:id` - Détail d'un produit
- `POST /api/products` - Créer un produit (🔒 admin)
- `PUT /api/products/:id` - Modifier un produit (🔒 admin)
- `DELETE /api/products/:id` - Supprimer un produit (🔒 admin)

### 📦 Commandes
- `POST /api/orders` - Créer une commande (🔒 auth requise)
- `GET /api/orders` - Mes commandes (🔒 auth requise)
- `GET /api/orders/:id` - Détail d'une commande (🔒 auth requise)

### 📧 Contact
- `POST /api/contact` - Envoyer un message de contact (public)
- `POST /api/contact/user` - Envoyer un message de contact (🔒 auth requise)
- `GET /api/contact` - Liste tous les messages (🔒 admin)
- `PUT /api/contact/:id/read` - Marquer un message comme lu (🔒 admin)
- `PUT /api/contact/:id/status` - Mettre à jour le statut d'un message (🔒 admin)
- `POST /api/contact/:id/reply` - Répondre à un message (🔒 admin)
- `DELETE /api/contact/:id` - Supprimer un message (🔒 admin)

## 🔧 Services Docker

### 📊 Base de données
- **MySQL 8.0** sur le port `3306`
- **phpMyAdmin** sur http://localhost:8080
  - Utilisateur: `root`
  - Mot de passe: `rootpassword`

### 🗄️ Structure de la base de données
- `users` - Utilisateurs et administrateurs
- `products` - Catalogue de produits
- `orders` - Commandes clients
- `order_items` - Détails des articles commandés
- `contact_messages` - Messages de contact

## 🔐 Authentification JWT

L'API utilise JWT pour l'authentification. Format des tokens:
```
Authorization: Bearer <token>
```

## 📝 Variables d'environnement

Le fichier `.env` contient:
```env
PORT=5000
DB_HOST=localhost
DB_USER=boutique_user
DB_PASSWORD=boutique_password
DB_NAME=maboutique
JWT_SECRET=maboutique_secret_key_2024_super_secure
CORS_ORIGIN=http://localhost:5173
```

## 🧪 Test de l'API

### Inscription
```bash
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"nom": "Test", "prenom": "User", "email": "test@test.com", "mot_de_passe": "123456"}'
```

### Connexion
```bash
curl -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email": "test@test.com", "mot_de_passe": "123456"}'
```

### Liste des produits
```bash
curl http://localhost:5000/api/products
```

### Envoyer un message de contact
```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name": "Test User", "email": "test@example.com", "subject": "Test", "message": "Ceci est un message de test"}'
```

## 🛠️ Scripts disponibles

- `npm start` - Démarrer en mode production
- `npm run dev` - Démarrer en mode développement avec nodemon
- `npm run update-contact-schema` - Mettre à jour le schéma de contact
- `npm run test-contact` - Tester la fonctionnalité de contact
- `docker-compose up -d` - Démarrer les services Docker
- `docker-compose down` - Arrêter les services Docker

## 📂 Structure du projet

```
backend/
├── config/
│   └── db.js                 # Configuration MySQL
├── controllers/
│   ├── userController.js     # Logique utilisateurs
│   ├── productController.js  # Logique produits
│   ├── orderController.js    # Logique commandes
│   └── contactController.js  # Logique contact
├── middleware/
│   └── auth.js              # Authentification JWT
├── routes/
│   ├── userRoutes.js        # Routes utilisateurs
│   ├── products.js          # Routes produits
│   ├── orderRoutes.js       # Routes commandes
│   └── contactRoutes.js     # Routes contact
├── init-db/
│   └── init.sql             # Script d'initialisation BDD
├── migrations/
│   ├── 01_alter_products_image_column.js  # Migration image
│   └── 02_update_contact_messages_table.js # Migration contact
├── docker-compose.yml       # Configuration Docker
├── server.js               # Point d'entrée
├── .env                    # Variables d'environnement
└── package.json           # Dépendances Node.js
```

## 🔍 Débogage

### Vérifier les logs Docker
```bash
docker-compose logs mysql
docker-compose logs phpmyadmin
```

### Accéder au conteneur MySQL
```bash
docker exec -it maboutique_mysql mysql -u root -p
```

### Redémarrer les services
```bash
docker-compose restart
```

## 🆘 Problèmes courants

**Port déjà utilisé :**
- Modifier le port dans `.env` et `docker-compose.yml`

**Erreur de connexion MySQL :**
- Vérifier que Docker est démarré
- Attendre quelques secondes après `docker-compose up`

**CORS Error :**
- Vérifier `CORS_ORIGIN` dans `.env`
- S'assurer que le frontend tourne sur le bon port

---

🎯 **Ready to go!** Votre backend est maintenant configuré avec Docker et prêt pour votre frontend React !