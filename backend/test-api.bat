@echo off
echo 🧪 Test de l'API Ma Boutique (PostgreSQL + Redis)
echo =================================================

set API_URL=http://localhost:5000

echo 📡 Test de connexion au serveur...
curl -s %API_URL% > nul
if errorlevel 1 (
    echo ❌ Serveur non accessible. Démarrez-le avec 'npm run dev'
    pause
    exit /b 1
)

echo ✅ Serveur accessible !
echo.

echo 🛍️ Test des produits...
echo GET /api/products
curl -s %API_URL%/api/products | jq .
echo.

echo 👤 Test d'inscription...
echo POST /api/users/register
curl -s -X POST %API_URL%/api/users/register ^
  -H "Content-Type: application/json" ^
  -d "{\"nom\":\"Test\",\"prenom\":\"User\",\"email\":\"test@test.com\",\"mot_de_passe\":\"123456\"}" | jq .
echo.

echo 🔐 Test de connexion...
echo POST /api/users/login
for /f "tokens=*" %%i in ('curl -s -X POST %API_URL%/api/users/login -H "Content-Type: application/json" -d "{\"email\":\"test@test.com\",\"mot_de_passe\":\"123456\"}" ^| jq -r .token') do set TOKEN=%%i
echo Token récupéré: %TOKEN%
echo.

echo 👨‍💼 Test du profil utilisateur...
echo GET /api/users/profile
curl -s %API_URL%/api/users/profile ^
  -H "Authorization: Bearer %TOKEN%" | jq .
echo.

echo 📧 Test du formulaire de contact...
echo POST /api/contact
curl -s -X POST %API_URL%/api/contact ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"Test Contact\",\"email\":\"contact@test.com\",\"message\":\"Message de test\"}" | jq .
echo.

echo 🔥 Test des produits populaires...
echo GET /api/products/popular
curl -s %API_URL%/api/products/popular | jq .
echo.

echo 📊 Test du cache Redis...
echo INFO Redis
docker exec maboutique_redis redis-cli info memory | findstr used_memory_human
echo.

echo 🎉 Tests terminés !
echo.
pause