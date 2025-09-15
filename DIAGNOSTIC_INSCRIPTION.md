# 🔧 Diagnostic Problème Inscription/Connexion

## 🚨 Problème Identifié

Le problème avec l'inscription et la connexion est lié au fait que **le backend n'est pas démarré** ou que la **configuration CORS** ne correspond pas au port du frontend.

## ✅ Solution Rapide

### 1. **Démarrer le Backend**
```bash
# Méthode 1: Script automatique
start-backend.bat

# Méthode 2: Manuel
cd backend
node server.js
```

### 2. **Vérifier les URLs**
- **Frontend**: `http://localhost:5174` ✅ (actif)
- **Backend**: `http://localhost:5000` ❌ (à démarrer)

### 3. **Configuration CORS Corrigée**
Le CORS du backend accepte maintenant les deux ports :
- Port 5173 (par défaut Vite)
- Port 5174 (port actuel)

## 🧪 Test de Diagnostic

### **1. Test Backend**
```bash
# Démarrer le backend
cd backend
node server.js

# Vous devriez voir:
🚀 Serveur backend lancé sur le port 5000
📍 API disponible sur: http://localhost:5000
```

### **2. Test API**
Ouvrir dans le navigateur : `http://localhost:5000`
Résultat attendu :
```json
{
  "message": "🚀 API Ma Boutique est fonctionnelle!",
  "version": "1.0.0"
}
```

### **3. Test Inscription**
1. Démarrer le backend (étape 1)
2. Aller sur `http://localhost:5174/register`
3. Utiliser un **email unique** (pas déjà utilisé)
4. Remplir le formulaire et soumettre

## 🔍 Erreurs Possibles

### **Si inscription échoue encore :**

1. **Vérifier la console du navigateur** (F12)
   - Erreurs CORS → Backend pas démarré
   - Erreurs 409 → Email déjà utilisé
   - Erreurs 500 → Problème base de données

2. **Utiliser un email unique**
   ```
   ❌ PAS: mariamkorkadiallo@gmail.com (déjà utilisé)
   ✅ OUI: test123@example.com (nouveau)
   ```

3. **Vérifier la base de données**
   ```bash
   cd backend
   node check-db.js
   ```

## 🎯 Étapes de Résolution

### **Étape 1: Démarrer Backend**
```bash
cd backend
node server.js
```

### **Étape 2: Vérifier API**
Tester : `http://localhost:5000`

### **Étape 3: Tester Inscription**
- URL : `http://localhost:5174/register`
- Email : **NOUVEAU** (unique)
- Mot de passe : min 6 caractères avec maj/min/chiffre

### **Étape 4: Vérifier Console**
- F12 → Console
- Chercher erreurs réseau ou CORS

## 📱 Interface Actuelle

- ✅ **Frontend** : Fonctionne sur port 5174
- ✅ **Formulaires** : Code corrigé et moderne
- ✅ **Validation** : Temps réel avec messages
- ❌ **Backend** : Doit être démarré manuellement

## 🚀 Action Immédiate

**Lancez cette commande maintenant :**
```bash
cd backend && node server.js
```

Puis testez l'inscription avec un nouvel email !

## 🎉 Résultat Attendu

Une fois le backend démarré :
- ✅ Inscription fonctionne
- ✅ Connexion fonctionne  
- ✅ Toast de confirmation
- ✅ Redirection automatique

**Le problème n'est pas lié aux images, mais au backend non démarré !**