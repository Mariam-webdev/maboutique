import db from "../config/db.js";

// 🔹 Créer une nouvelle commande
export const createOrder = (req, res) => {
  const userId = req.user.id;
  const { items, shipping_address } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ message: "Aucun article dans la commande" });
  }

  // Calculer le total
  let total = 0;
  const orderItems = [];

  // Vérifier les produits et calculer le total
  const productIds = items.map(item => item.product_id);
  
  db.query(
    "SELECT id, prix, stock FROM products WHERE id IN (?)",
    [productIds],
    (err, products) => {
      if (err) {
        console.error("Erreur lors de la vérification des produits:", err);
        return res.status(500).json({ error: "Erreur lors de la vérification des produits" });
      }

      // Vérifier stock et calculer total
      for (const item of items) {
        const product = products.find(p => p.id === item.product_id);
        
        if (!product) {
          return res.status(400).json({ message: `Produit avec l'ID ${item.product_id} non trouvé` });
        }
        
        if (product.stock < item.quantity) {
          return res.status(400).json({ message: `Stock insuffisant pour le produit ID ${item.product_id}` });
        }

        const itemTotal = product.prix * item.quantity;
        total += itemTotal;
        
        orderItems.push({
          product_id: item.product_id,
          quantity: item.quantity,
          price: product.prix,
          selected_color: item.selected_color || null,
          selected_size: item.selected_size || null
        });
      }

      // Créer la commande
      db.query(
        "INSERT INTO orders (user_id, total, shipping_address) VALUES (?, ?, ?)",
        [userId, total, shipping_address || ''],
        (err, orderResult) => {
          if (err) {
            console.error("Erreur lors de la création de la commande:", err);
            return res.status(500).json({ error: "Erreur lors de la création de la commande" });
          }

          const orderId = orderResult.insertId;

          // Insérer les articles de la commande
          const orderItemsQuery = "INSERT INTO order_items (order_id, product_id, quantity, price, selected_color, selected_size) VALUES ?";
          const orderItemsValues = orderItems.map(item => [
            orderId,
            item.product_id,
            item.quantity,
            item.price,
            item.selected_color,
            item.selected_size
          ]);

          db.query(orderItemsQuery, [orderItemsValues], (err) => {
            if (err) {
              console.error("Erreur lors de l'ajout des articles:", err);
              return res.status(500).json({ error: "Erreur lors de l'ajout des articles" });
            }

            // Mettre à jour le stock
            const stockUpdates = orderItems.map(item => {
              return new Promise((resolve, reject) => {
                db.query(
                  "UPDATE products SET stock = stock - ? WHERE id = ?",
                  [item.quantity, item.product_id],
                  (err) => {
                    if (err) reject(err);
                    else resolve();
                  }
                );
              });
            });

            Promise.all(stockUpdates)
              .then(() => {
                res.status(201).json({
                  message: "Commande créée avec succès",
                  order_id: orderId,
                  total: total
                });
              })
              .catch((err) => {
                console.error("Erreur lors de la mise à jour du stock:", err);
                res.status(500).json({ error: "Commande créée mais erreur de stock" });
              });
          });
        }
      );
    }
  );
};

// 🔹 Récupérer les commandes de l'utilisateur
export const getUserOrders = (req, res) => {
  const userId = req.user.id;

  const query = `
    SELECT o.*, 
           oi.product_id, oi.quantity, oi.price as item_price, 
           oi.selected_color, oi.selected_size,
           p.nom as product_name, p.image as product_image
    FROM orders o
    LEFT JOIN order_items oi ON o.id = oi.order_id
    LEFT JOIN products p ON oi.product_id = p.id
    WHERE o.user_id = ?
    ORDER BY o.created_at DESC
  `;

  db.query(query, [userId], (err, results) => {
    if (err) {
      console.error("Erreur lors de la récupération des commandes:", err);
      return res.status(500).json({ error: "Erreur lors de la récupération des commandes" });
    }

    // Grouper les résultats par commande
    const orders = {};
    
    results.forEach(row => {
      if (!orders[row.id]) {
        orders[row.id] = {
          id: row.id,
          total: row.total,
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
          price: row.item_price,
          selected_color: row.selected_color,
          selected_size: row.selected_size
        });
      }
    });

    res.json(Object.values(orders));
  });
};

// 🔹 Récupérer une commande par ID
export const getOrderById = (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  const query = `
    SELECT o.*, 
           oi.product_id, oi.quantity, oi.price as item_price, 
           oi.selected_color, oi.selected_size,
           p.nom as product_name, p.image as product_image
    FROM orders o
    LEFT JOIN order_items oi ON o.id = oi.order_id
    LEFT JOIN products p ON oi.product_id = p.id
    WHERE o.id = ? AND o.user_id = ?
  `;

  db.query(query, [id, userId], (err, results) => {
    if (err) {
      console.error("Erreur lors de la récupération de la commande:", err);
      return res.status(500).json({ error: "Erreur lors de la récupération de la commande" });
    }

    if (results.length === 0) {
      return res.status(404).json({ message: "Commande non trouvée" });
    }

    // Structurer la réponse
    const order = {
      id: results[0].id,
      total: results[0].total,
      status: results[0].status,
      shipping_address: results[0].shipping_address,
      created_at: results[0].created_at,
      updated_at: results[0].updated_at,
      items: []
    };

    results.forEach(row => {
      if (row.product_id) {
        order.items.push({
          product_id: row.product_id,
          product_name: row.product_name,
          product_image: row.product_image,
          quantity: row.quantity,
          price: row.item_price,
          selected_color: row.selected_color,
          selected_size: row.selected_size
        });
      }
    });

    res.json(order);
  });
};