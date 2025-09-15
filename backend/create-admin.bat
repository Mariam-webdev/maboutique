@echo off
echo =================================
echo    Creation Utilisateur Admin
echo =================================
echo.

echo 🔄 Navigation vers le dossier backend...
cd /d "%~dp0"

echo 📦 Verification des dependances...
if not exist "node_modules" (
    echo ⚠️  Les modules Node.js ne sont pas installes
    echo 📥 Installation des dependances...
    npm install
    if errorlevel 1 (
        echo ❌ Erreur lors de l'installation des dependances
        pause
        exit /b 1
    )
)

echo.
echo 🚀 Creation de l'utilisateur admin...
echo.
node create-admin.js

echo.
echo ✅ Script termine !
echo.
echo 📧 Identifiants admin :
echo    Email: admin@maboutique.com
echo    Mot de passe: admin123
echo.
echo ⚠️  IMPORTANT: Changez ce mot de passe en production !
echo.
pause