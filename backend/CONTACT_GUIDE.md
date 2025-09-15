# 📧 Guide d'utilisation de la fonctionnalité de contact

Ce guide explique comment utiliser la fonctionnalité de contact dans l'application Ma Boutique.

## 📋 Fonctionnalités

1. **Messages publics** - N'importe qui peut envoyer un message via le formulaire de contact
2. **Messages authentifiés** - Les utilisateurs connectés peuvent envoyer des messages directement depuis leur compte
3. **Gestion admin** - Les administrateurs peuvent lire, répondre et gérer tous les messages

## 🛠️ Endpoints API

### 🔓 Messages publics
```
POST /api/contact
```
**Body:**
```json
{
  "name": "Nom de l'expéditeur",
  "email": "email@example.com",
  "phone": "+33123456789", (optionnel)
  "subject": "Sujet du message",
  "message": "Contenu du message"
}
```

### 🔐 Messages authentifiés
```
POST /api/contact/user
Authorization: Bearer <token>
```
**Body:**
```json
{
  "subject": "Sujet du message",
  "message": "Contenu du message"
}
```

### 👨‍💼 Gestion admin
```
GET /api/contact                    # Récupérer tous les messages
PUT /api/contact/:id/read          # Marquer comme lu
PUT /api/contact/:id/status        # Mettre à jour le statut
POST /api/contact/:id/reply        # Répondre au message
DELETE /api/contact/:id            # Supprimer le message
```

## 🖥️ Interface utilisateur

### 🌐 Page de contact publique
Accessible à tous les visiteurs via `/contact`

### 👤 Page de contact utilisateur
Accessible aux utilisateurs connectés via `/user/contact`

### 👨‍💼 Page de gestion admin
Accessible aux administrateurs via `/admin/contact`

## 📊 Statuts des messages

- **new** - Nouveau message non lu
- **read** - Message lu
- **replied** - Message auquel on a répondu
- **archived** - Message archivé

## 🧪 Tests

Pour tester la fonctionnalité:
```bash
npm run test-contact        # Test basique
npm run test-contact-full   # Test complet
```

## 🛠️ Maintenance

Pour mettre à jour le schéma de base de données:
```bash
npm run update-contact-schema
```