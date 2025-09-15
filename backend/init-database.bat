@echo off
echo 🚀 Initialisation de la base de données PostgreSQL...

REM Vérifier si Docker est en cours d'exécution
docker --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker n'est pas installé ou ne fonctionne pas
    echo 💡 Veuillez installer Docker Desktop et le démarrer
    pause
    exit /b 1
)

echo 📦 Démarrage des conteneurs PostgreSQL et Redis...
docker-compose up -d

echo ⏳ Attente du démarrage de PostgreSQL (10 secondes)...
timeout /t 10 /nobreak >nul

echo 🗄️ Initialisation du schéma de base de données...
docker-compose exec -T postgres psql -U postgres -d maboutique -f /docker-entrypoint-initdb.d/init-postgres.sql

if errorlevel 1 (
    echo ❌ Erreur lors de l'initialisation de la base de données
    echo 💡 Vérifiez que PostgreSQL est bien démarré
    pause
    exit /b 1
)

echo ✅ Base de données initialisée avec succès !
echo 🎯 Prêt à démarrer le serveur backend !

echo.
echo 📋 Commandes utiles :
echo    npm run dev    - Démarrer le serveur en mode développement
echo    npm run test-auth - Tester l'authentification
echo    docker-compose logs - Voir les logs des conteneurs

pause