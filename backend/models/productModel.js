const db = require("../config/db");

const Product = {
  getAll: (callback) => {
    const sql = "SELECT * FROM products";
    db.query(sql, (err, results) => {
      if (err) return callback(err, null);

      const products = results.map((p) => ({
        ...p,
        colors: p.colors ? JSON.parse(p.colors) : [],
        sizes: p.sizes ? JSON.parse(p.sizes) : [],
      }));

      callback(null, products);
    });
  },
};

module.exports = Product;
