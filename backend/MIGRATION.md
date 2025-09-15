# 🚀 Migration vers PostgreSQL + Redis - Instructions

## 📋 Étapes de migration

### 1. **Exécuter la migration automatique**
```cmd
cd backend
migrate-to-postgres.bat
```

Cette commande va :
- ✅ Arrêter les anciens services MySQL
- ✅ Installer les nouvelles dépendances (pg, redis)
- ✅ Démarrer PostgreSQL + Redis avec Docker
- ✅ Initialiser la base avec les données d'exemple
- ✅ Vérifier que tout fonctionne

### 2. **Démarrer le serveur Node.js**
```cmd
npm run dev
```

### 3. **Tester l'API**
```cmd
test-api.bat
```

## 🔧 Services disponibles

| Service | URL | Credentials |
|---------|-----|-------------|
| **🐘 PostgreSQL** | `localhost:5432` | boutique_user / boutique_password |
| **🔴 Redis** | `localhost:6379` | (pas de mot de passe) |
| **📊 pgAdmin** | http://localhost:8080 | admin@maboutique.com / admin123 |
| **🔴 Redis UI** | http://localhost:8081 | (aucun) |
| **🌐 API Backend** | http://localhost:5000 | - |

## 🎯 Avantages de la nouvelle configuration

### **⚡ Performance**
- **Cache Redis** : Produits, sessions utilisateur, paniers
- **PostgreSQL JSONB** : Requêtes JSON natives ultra-rapides
- **Index optimisés** : Recherche par catégorie, couleur, etc.

### **🛡️ Sécurité**
- **Sessions en cache** : Vérification JWT optimisée
- **Transactions ACID** : Intégrité des commandes garantie
- **Variables d'environnement** : Configuration sécurisée

### **📊 Monitoring**
- **pgAdmin** : Interface graphique pour PostgreSQL
- **Redis UI** : Visualisation du cache en temps réel
- **Logs détaillés** : Suivi des performances

## 🔄 Commandes utiles

### **Docker**
```cmd
# Redémarrer tous les services
docker-compose restart

# Voir les logs
docker-compose logs postgres
docker-compose logs redis

# Accéder au conteneur PostgreSQL
docker exec -it maboutique_postgres psql -U boutique_user -d maboutique

# Accéder au conteneur Redis
docker exec -it maboutique_redis redis-cli
```

### **Base de données**
```sql
-- Voir les produits
SELECT nom, prix, colors, sizes FROM products;

-- Statistiques
SELECT * FROM product_stats;

-- Messages de contact
SELECT name, email, status FROM contact_messages;
```

### **Cache Redis**
```bash
# Voir les clés en cache
KEYS *

# Voir le cache des produits
GET products:all

# Statistiques mémoire
INFO memory
```

## 🚨 Dépannage

### **Erreur de connexion PostgreSQL**
```cmd
# Vérifier que le conteneur tourne
docker ps

# Redémarrer PostgreSQL
docker-compose restart postgres

# Attendre 10-15 secondes pour l'initialisation
```

### **Erreur de connexion Redis**
```cmd
# Vérifier Redis
docker exec maboutique_redis redis-cli ping

# Redémarrer Redis
docker-compose restart redis
```

### **Port déjà utilisé**
```cmd
# Changer les ports dans docker-compose.yml
# Exemple : "5433:5432" au lieu de "5432:5432"
```

## 📈 Prochaines étapes recommandées

1. **🧪 Tests unitaires** : Ajouter Jest + Supertest
2. **📊 Monitoring** : Prometheus + Grafana
3. **🔒 SSL** : Certificats HTTPS
4. **🚀 Production** : Docker Swarm ou Kubernetes
5. **📱 PWA** : Service Workers pour le frontend

---

🎉 **Félicitations !** Votre backend est maintenant modernisé avec PostgreSQL + Redis et prêt pour la production !