@echo off
echo 🔄 Migration vers PostgreSQL + Redis
echo ====================================

echo 🛑 Arrêt des anciens services MySQL...
docker-compose down

echo 🧹 Nettoyage des volumes Docker (optionnel)...
set /p cleanup="Voulez-vous supprimer les anciens volumes MySQL ? (y/n): "
if /i "%cleanup%"=="y" (
    docker volume prune -f
    echo ✅ Volumes nettoyés
)

echo 📦 Installation des nouvelles dépendances Node.js...
npm install

echo 🐳 Démarrage PostgreSQL + Redis...
docker-compose up -d

echo ⏳ Attente de PostgreSQL (15 secondes)...
timeout /t 15

echo 🗄️ Initialisation de la base PostgreSQL...
docker exec -i maboutique_postgres psql -U boutique_user -d maboutique < init-db/init-postgres.sql
if errorlevel 1 (
    echo ⚠️ Erreur lors de l'initialisation, tentative de création manuelle...
    docker exec -i maboutique_postgres createdb -U boutique_user maboutique 2>nul
    docker exec -i maboutique_postgres psql -U boutique_user -d maboutique < init-db/init-postgres.sql
)

echo 📊 Vérification des services...
docker-compose ps

echo 🔍 Test de connexion PostgreSQL...
docker exec maboutique_postgres psql -U boutique_user -d maboutique -c "SELECT COUNT(*) FROM products;"

echo 🔍 Test de connexion Redis...
docker exec maboutique_redis redis-cli ping

echo.
echo 🎉 Migration terminée avec succès !
echo.
echo 📋 Services disponibles :
echo   🐘 PostgreSQL: localhost:5432
echo   🔴 Redis: localhost:6379  
echo   📊 pgAdmin: http://localhost:8080 (admin@maboutique.com / admin123)
echo   🔴 Redis UI: http://localhost:8081
echo.
echo 📝 Pour démarrer le serveur Node.js :
echo   npm run dev
echo.
pause