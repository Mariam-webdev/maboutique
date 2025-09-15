# Script d'initialisation de la base de données
CREATE DATABASE IF NOT EXISTS maboutique;
USE maboutique;

-- Table des utilisateurs
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  prenom VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  mot_de_passe VARCHAR(255) NOT NULL,
  role ENUM('client', 'admin') DEFAULT 'client',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Table des produits
CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(255) NOT NULL,
  prix DECIMAL(10,2) NOT NULL,
  description TEXT,
  image VARCHAR(500),
  colors JSON,
  sizes JSON,
  category ENUM('robes', 'voiles') NOT NULL,
  featured BOOLEAN DEFAULT FALSE,
  stock INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Table des commandes
CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  total DECIMAL(10,2) NOT NULL,
  status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
  shipping_address TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Table des détails de commande
CREATE TABLE order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  selected_color VARCHAR(50),
  selected_size VARCHAR(20),
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Table des messages de contact
CREATE TABLE contact_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  subject VARCHAR(255),
  message TEXT NOT NULL,
  reply TEXT,
  reply_date TIMESTAMP,
  status ENUM('new', 'read', 'replied', 'archived') DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insertion de produits d'exemple
INSERT INTO products (nom, prix, description, image, colors, sizes, category, featured, stock) VALUES
('Robe Fleurie', 45.00, 'Robe élégante avec motif floral.', '/images/robe1.jpg', '["Rouge", "Bleu", "Noir"]', '["S", "M", "L"]', 'robes', TRUE, 10),
('Voile Satin', 25.00, 'Voile en satin de haute qualité.', '/images/voile1.jpg', '["Blanc", "Beige", "Rose"]', '["Unique"]', 'voiles', FALSE, 15),
('Robe Soirée', 85.00, 'Robe de soirée sophistiquée.', '/images/robe2.jpg', '["Noir", "Bordeaux", "Bleu Marine"]', '["S", "M", "L", "XL"]', 'robes', TRUE, 8),
('Voile Brodé', 35.00, 'Voile avec broderies délicates.', '/images/voile2.jpg', '["Blanc", "Crème", "Rose Pâle"]', '["Unique"]', 'voiles', FALSE, 20);

-- Création d'un utilisateur admin par défaut
INSERT INTO users (nom, prenom, email, mot_de_passe, role) VALUES 
('Admin', 'System', 'admin@maboutique.com', '$2b$10$rGk5z7jRgvhYhw.M8q8NjuGpqL1n9JfXPm3fvEYYx9pGMhqAqA/mC', 'admin');
-- Mot de passe: admin123