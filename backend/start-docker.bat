@echo off
echo 🚀 Démarrage de Ma Boutique Backend avec PostgreSQL + Redis

REM Vérifier si Docker est installé
docker --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker n'est pas installé. Veuillez l'installer d'abord.
    pause
    exit /b 1
)

REM Arrêter et supprimer les conteneurs existants
echo 🛑 Arrêt des conteneurs existants...
docker-compose down

REM Construire et démarrer les conteneurs
echo 🔨 Construction et démarrage des conteneurs...
docker-compose up -d

REM Attendre que PostgreSQL soit prêt
echo ⏳ Attente de PostgreSQL...
timeout /t 15

REM Initialiser la base avec le script PostgreSQL
echo 📊 Initialisation de la base PostgreSQL...
docker exec -i maboutique_postgres psql -U boutique_user -d maboutique < init-db/init-postgres.sql

REM Afficher le statut
echo 📊 Statut des conteneurs:
docker-compose ps

echo.
echo ✅ Services démarrés avec succès!
echo 📊 PostgreSQL: localhost:5432
echo 🔴 Redis: localhost:6379
echo 📊 pgAdmin: http://localhost:8080 (admin@maboutique.com / admin123)
echo 🔴 Redis UI: http://localhost:8081
echo 🔗 API Backend: http://localhost:5000
echo.
echo 📝 Pour installer les dépendances Node.js:
echo    npm install
echo.
echo 📝 Pour démarrer le serveur Node.js:
echo    npm run dev

pause