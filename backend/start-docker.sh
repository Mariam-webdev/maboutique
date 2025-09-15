#!/bin/bash
echo "🚀 Démarrage de Ma Boutique Backend avec Docker"

# Vérifier si Docker est installé
if ! command -v docker &> /dev/null; then
    echo "❌ Docker n'est pas installé. Veuillez l'installer d'abord."
    exit 1
fi

# Arrêter et supprimer les conteneurs existants
echo "🛑 Arrêt des conteneurs existants..."
docker-compose down

# Construire et démarrer les conteneurs
echo "🔨 Construction et démarrage des conteneurs..."
docker-compose up -d

# Attendre que MySQL soit prêt
echo "⏳ Attente de la base de données..."
sleep 10

# Afficher le statut
echo "📊 Statut des conteneurs:"
docker-compose ps

echo ""
echo "✅ Services démarrés avec succès!"
echo "📊 Base de données: http://localhost:8080 (phpMyAdmin)"
echo "🔗 API Backend: http://localhost:5000"
echo ""
echo "📝 Pour installer les dépendances Node.js:"
echo "   npm install"
echo ""
echo "📝 Pour démarrer le serveur Node.js:"
echo "   npm run dev"