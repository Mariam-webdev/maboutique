import db, { query } from "../config/db.js";

// 🔹 Envoyer un message de contact
export const sendContactMessage = async (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: "Tous les champs sont obligatoires" });
  }

  // Validation basique de l'email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: "Adresse email invalide" });
  }

  try {
    const result = await query(
      "INSERT INTO contact_messages (name, email, phone, subject, message, status) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
      [name, email, phone || null, subject || 'Message de contact', message, 'new']
    );

    res.status(201).json({ 
      message: "Message envoyé avec succès ✅", 
      id: result.rows[0].id
    });
  } catch (error) {
    console.error("Erreur lors de l'enregistrement du message:", error);
    res.status(500).json({ error: "Erreur lors de l'envoi du message" });
  }
};

// 🔹 Envoyer un message de contact par un utilisateur authentifié
export const sendContactMessageFromUser = async (req, res) => {
  const userId = req.user.id;
  const { subject, message } = req.body;

  if (!message) {
    return res.status(400).json({ message: "Le message est obligatoire" });
  }

  try {
    // Récupérer les informations de l'utilisateur
    const userResult = await query(
      "SELECT nom, prenom, email FROM users WHERE id = $1",
      [userId]
    );

    if (userResult.rows.length === 0) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    const user = userResult.rows[0];
    const fullName = `${user.prenom} ${user.nom}`;

    const result = await query(
      "INSERT INTO contact_messages (name, email, subject, message, status) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [fullName, user.email, subject || 'Message de contact', message, 'new']
    );

    res.status(201).json({ 
      message: "Message envoyé avec succès ✅", 
      id: result.rows[0].id
    });
  } catch (error) {
    console.error("Erreur lors de l'enregistrement du message:", error);
    res.status(500).json({ error: "Erreur lors de l'envoi du message" });
  }
};

// 🔹 Récupérer tous les messages (admin seulement)
export const getContactMessages = async (req, res) => {
  try {
    const result = await query(
      "SELECT id, name, email, phone, subject, message, reply, reply_date, status, created_at, updated_at FROM contact_messages ORDER BY created_at DESC"
    );

    res.json(result.rows);
  } catch (error) {
    console.error("Erreur lors de la récupération des messages:", error);
    res.status(500).json({ error: "Erreur lors de la récupération des messages" });
  }
};

// 🔹 Marquer un message comme lu (admin seulement)
export const markMessageAsRead = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await query(
      "UPDATE contact_messages SET status = 'read', updated_at = CURRENT_TIMESTAMP WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Message non trouvé" });
    }

    res.json({ 
      message: "Message marqué comme lu",
      message: result.rows[0]
    });
  } catch (error) {
    console.error("Erreur lors de la mise à jour du message:", error);
    res.status(500).json({ error: "Erreur lors de la mise à jour" });
  }
};

// 🔹 Mettre à jour le statut d'un message (admin seulement)
export const updateMessageStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  // Validation du statut
  const validStatuses = ['new', 'read', 'replied', 'archived'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ message: "Statut invalide" });
  }

  try {
    const result = await query(
      "UPDATE contact_messages SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *",
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Message non trouvé" });
    }

    res.json({ 
      message: "Statut du message mis à jour",
      message: result.rows[0]
    });
  } catch (error) {
    console.error("Erreur lors de la mise à jour du message:", error);
    res.status(500).json({ error: "Erreur lors de la mise à jour" });
  }
};

// 🔹 Répondre à un message (admin seulement)
export const replyToMessage = async (req, res) => {
  const { id } = req.params;
  const { reply } = req.body;
  const adminId = req.user.id;

  if (!reply) {
    return res.status(400).json({ message: "La réponse est obligatoire" });
  }

  try {
    // Récupérer les informations de l'administrateur
    const adminResult = await query(
      "SELECT nom, prenom FROM users WHERE id = $1",
      [adminId]
    );

    if (adminResult.rows.length === 0) {
      return res.status(404).json({ message: "Administrateur non trouvé" });
    }

    const admin = adminResult.rows[0];
    const adminName = `${admin.prenom} ${admin.nom}`;

    // Mettre à jour le message avec la réponse
    const result = await query(
      "UPDATE contact_messages SET reply = $1, reply_date = CURRENT_TIMESTAMP, status = 'replied', updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *",
      [`${reply}\n\n--\nRépondu par: ${adminName}`, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Message non trouvé" });
    }

    res.json({ 
      message: "Réponse envoyée avec succès",
      message: result.rows[0]
    });
  } catch (error) {
    console.error("Erreur lors de l'envoi de la réponse:", error);
    res.status(500).json({ error: "Erreur lors de l'envoi de la réponse" });
  }
};

// 🔹 Supprimer un message (admin seulement)
export const deleteContactMessage = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await query("DELETE FROM contact_messages WHERE id = $1 RETURNING *", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Message non trouvé" });
    }

    res.json({ message: "Message supprimé avec succès" });
  } catch (error) {
    console.error("Erreur lors de la suppression du message:", error);
    res.status(500).json({ error: "Erreur lors de la suppression" });
  }
};