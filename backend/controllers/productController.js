const Product = require("../models/productModel");

exports.getProducts = (req, res) => {
  Product.getAll((err, products) => {
    if (err) {
      return res.status(500).json({ error: "Erreur lors de la récupération des produits" });
    }
    res.json(products);
  });
};
