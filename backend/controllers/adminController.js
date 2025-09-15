import { query } from "../config/db.js";
import cacheService from "../services/cacheService.js";

// 🔹 Récupérer tous les utilisateurs (admin seulement)
export const getAllUsers = async (req, res) => {
  console.log('👥 [ADMIN] Récupération de tous les utilisateurs...');
  console.log('👥 [ADMIN] User from request:', req.user);
  
  try {
    // Récupérer directement depuis la DB (sans cache pour le moment)
    const result = await query(`
      SELECT 
        id, nom, prenom, email, role, 
        created_at, updated_at
      FROM users 
      ORDER BY created_at DESC
    `);
    
    const users = result.rows;

    console.log(`✅ [ADMIN] Retour de ${users.length} utilisateurs`);
    
    res.json({
      success: true,
      users: users,
      total: users.length
    });
  } catch (error) {
    console.error('❌ [ADMIN] Erreur lors de la récupération des utilisateurs:', error);
    res.status(500).json({ 
      success: false,
      error: "Erreur lors de la récupération des utilisateurs" 
    });
  }
};

// 🔹 Statistiques utilisateurs (admin seulement)
export const getUserStats = async (req, res) => {
  console.log('📊 [ADMIN] Récupération des statistiques utilisateurs...');
  
  try {
    // Nombre total d'utilisateurs
    const totalResult = await query("SELECT COUNT(*) as total FROM users");
    const totalUsers = parseInt(totalResult.rows[0].total);
    
    // Nombre d'admins
    const adminResult = await query("SELECT COUNT(*) as total FROM users WHERE role = 'admin'");
    const totalAdmins = parseInt(adminResult.rows[0].total);
    
    // Nombre de clients
    const clientResult = await query("SELECT COUNT(*) as total FROM users WHERE role = 'client'");
    const totalClients = parseInt(clientResult.rows[0].total);
    
    // Nouveaux utilisateurs ce mois
    const monthResult = await query(`
      SELECT COUNT(*) as total 
      FROM users 
      WHERE created_at >= date_trunc('month', CURRENT_DATE)
    `);
    const newThisMonth = parseInt(monthResult.rows[0].total);
    
    // Utilisateurs récents (derniers 7 jours)
    const recentResult = await query(`
      SELECT COUNT(*) as total 
      FROM users 
      WHERE created_at >= CURRENT_DATE - INTERVAL '7 days'
    `);
    const recentUsers = parseInt(recentResult.rows[0].total);

    const stats = {
      totalUsers,
      totalAdmins,
      totalClients,
      newThisMonth,
      recentUsers
    };

    console.log('✅ [ADMIN] Statistiques utilisateurs:', stats);
    
    res.json({
      success: true,
      stats
    });
  } catch (error) {
    console.error('❌ [ADMIN] Erreur lors des statistiques utilisateurs:', error);
    res.status(500).json({ 
      success: false,
      error: "Erreur lors du calcul des statistiques" 
    });
  }
};

// 🔹 Promouvoir un utilisateur en admin
export const promoteToAdmin = async (req, res) => {
  const { userId } = req.params;
  
  console.log(`👑 [ADMIN] Promotion de l'utilisateur ID: ${userId} en admin`);
  
  try {
    // Vérifier que l'utilisateur existe
    const userCheck = await query("SELECT * FROM users WHERE id = $1", [userId]);
    
    if (userCheck.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Utilisateur non trouvé"
      });
    }

    const user = userCheck.rows[0];
    
    if (user.role === 'admin') {
      return res.status(400).json({
        success: false,
        message: "L'utilisateur est déjà administrateur"
      });
    }

    // Promouvoir l'utilisateur
    const result = await query(
      "UPDATE users SET role = 'admin', updated_at = CURRENT_TIMESTAMP WHERE id = $1 RETURNING *",
      [userId]
    );

    // Invalider le cache des utilisateurs
    await cacheService.invalidateUsers();
    
    console.log(`✅ [ADMIN] Utilisateur ${user.email} promu en admin`);
    
    res.json({
      success: true,
      message: `${user.prenom} ${user.nom} est maintenant administrateur`,
      user: result.rows[0]
    });
  } catch (error) {
    console.error('❌ [ADMIN] Erreur lors de la promotion:', error);
    res.status(500).json({ 
      success: false,
      error: "Erreur lors de la promotion de l'utilisateur" 
    });
  }
};

// 🔹 Rétrograder un admin en client
export const demoteFromAdmin = async (req, res) => {
  const { userId } = req.params;
  
  console.log(`👤 [ADMIN] Rétrogradation de l'admin ID: ${userId} en client`);
  
  try {
    // Vérifier que l'utilisateur existe
    const userCheck = await query("SELECT * FROM users WHERE id = $1", [userId]);
    
    if (userCheck.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Utilisateur non trouvé"
      });
    }

    const user = userCheck.rows[0];
    
    if (user.role !== 'admin') {
      return res.status(400).json({
        success: false,
        message: "L'utilisateur n'est pas administrateur"
      });
    }

    // Empêcher la rétrogradation de soi-même
    if (user.id === req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Vous ne pouvez pas vous rétrograder vous-même"
      });
    }

    // Rétrograder l'utilisateur
    const result = await query(
      "UPDATE users SET role = 'client', updated_at = CURRENT_TIMESTAMP WHERE id = $1 RETURNING *",
      [userId]
    );

    // Invalider le cache des utilisateurs
    await cacheService.invalidateUsers();
    
    console.log(`✅ [ADMIN] Administrateur ${user.email} rétrogradé en client`);
    
    res.json({
      success: true,
      message: `${user.prenom} ${user.nom} est maintenant un client normal`,
      user: result.rows[0]
    });
  } catch (error) {
    console.error('❌ [ADMIN] Erreur lors de la rétrogradation:', error);
    res.status(500).json({ 
      success: false,
      error: "Erreur lors de la rétrogradation de l'utilisateur" 
    });
  }
};

// 🔹 Supprimer un utilisateur (admin seulement)
export const deleteUser = async (req, res) => {
  const { userId } = req.params;
  
  console.log(`🗑️ [ADMIN] Suppression de l'utilisateur ID: ${userId}`);
  
  try {
    // Vérifier que l'utilisateur existe
    const userCheck = await query("SELECT * FROM users WHERE id = $1", [userId]);
    
    if (userCheck.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Utilisateur non trouvé"
      });
    }

    const user = userCheck.rows[0];
    
    // Empêcher la suppression de soi-même
    if (user.id === req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Vous ne pouvez pas vous supprimer vous-même"
      });
    }

    // Supprimer l'utilisateur
    const result = await query(
      "DELETE FROM users WHERE id = $1 RETURNING *",
      [userId]
    );

    // Invalider le cache des utilisateurs
    await cacheService.invalidateUsers();
    
    console.log(`✅ [ADMIN] Utilisateur ${user.email} supprimé`);
    
    res.json({
      success: true,
      message: `Utilisateur ${user.prenom} ${user.nom} supprimé avec succès`
    });
  } catch (error) {
    console.error('❌ [ADMIN] Erreur lors de la suppression:', error);
    res.status(500).json({ 
      success: false,
      error: "Erreur lors de la suppression de l'utilisateur" 
    });
  }
};

// 🔹 Récupérer toutes les commandes (admin seulement)
export const getAllOrders = async (req, res) => {
  console.log('📦 [ADMIN] Récupération de toutes les commandes...');
  
  try {
    // Requête pour récupérer toutes les commandes avec les détails
    const queryText = `
      SELECT o.*, 
             u.nom as user_nom, u.prenom as user_prenom, u.email as user_email,
             oi.product_id, oi.quantity, oi.price as item_price, 
             oi.selected_color, oi.selected_size,
             p.nom as product_name, p.image as product_image
      FROM orders o
      LEFT JOIN users u ON o.user_id = u.id
      LEFT JOIN order_items oi ON o.id = oi.order_id
      LEFT JOIN products p ON oi.product_id = p.id
      ORDER BY o.created_at DESC
    `;
    
    const result = await query(queryText);
    
    // Grouper les résultats par commande
    const orders = {};
    
    result.rows.forEach(row => {
      if (!orders[row.id]) {
        orders[row.id] = {
          id: row.id,
          user_id: row.user_id,
          user_nom: row.user_nom,
          user_prenom: row.user_prenom,
          user_email: row.user_email,
          total: parseFloat(row.total),
          status: row.status,
          shipping_address: row.shipping_address,
          created_at: row.created_at,
          updated_at: row.updated_at,
          items: []
        };
      }
      
      if (row.product_id) {
        orders[row.id].items.push({
          product_id: row.product_id,
          product_name: row.product_name,
          product_image: row.product_image,
          quantity: row.quantity,
          price: parseFloat(row.item_price),
          selected_color: row.selected_color,
          selected_size: row.selected_size
        });
      }
    });

    const ordersList = Object.values(orders);
    
    console.log(`✅ [ADMIN] Retour de ${ordersList.length} commandes`);
    
    res.json({
      success: true,
      orders: ordersList,
      total: ordersList.length
    });
  } catch (error) {
    console.error('❌ [ADMIN] Erreur lors de la récupération des commandes:', error);
    res.status(500).json({ 
      success: false,
      error: "Erreur lors de la récupération des commandes" 
    });
  }
};

// 🔹 Récupérer les statistiques des commandes (admin seulement)
export const getOrderStats = async (req, res) => {
  console.log('📊 [ADMIN] Récupération des statistiques des commandes...');
  
  try {
    // Nombre total de commandes
    const totalResult = await query("SELECT COUNT(*) as total FROM orders");
    const totalOrders = parseInt(totalResult.rows[0].total);
    
    // Revenu total
    const revenueResult = await query("SELECT COALESCE(SUM(total), 0) as total_revenue FROM orders WHERE status != 'cancelled'");
    const totalRevenue = parseFloat(revenueResult.rows[0].total_revenue);
    
    // Commandes par statut
    const statusResult = await query(`
      SELECT status, COUNT(*) as count 
      FROM orders 
      GROUP BY status
    `);
    
    const ordersByStatus = {};
    statusResult.rows.forEach(row => {
      ordersByStatus[row.status] = parseInt(row.count);
    });
    
    // Commandes récentes (derniers 30 jours)
    const recentResult = await query(`
      SELECT COUNT(*) as total 
      FROM orders 
      WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'
    `);
    const recentOrders = parseInt(recentResult.rows[0].total);

    const stats = {
      totalOrders,
      totalRevenue,
      ordersByStatus,
      recentOrders
    };

    console.log('✅ [ADMIN] Statistiques commandes:', stats);
    
    res.json({
      success: true,
      stats
    });
  } catch (error) {
    console.error('❌ [ADMIN] Erreur lors des statistiques commandes:', error);
    res.status(500).json({ 
      success: false,
      error: "Erreur lors du calcul des statistiques des commandes" 
    });
  }
};
