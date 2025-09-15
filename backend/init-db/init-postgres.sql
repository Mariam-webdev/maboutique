-- Script d'initialisation PostgreSQL pour Ma Boutique
-- Création de la base de données et des tables

-- Extension pour UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Table des utilisateurs
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  prenom VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  mot_de_passe VARCHAR(255) NOT NULL,
  role VARCHAR(20) DEFAULT 'client' CHECK (role IN ('client', 'admin')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table des produits avec support JSON natif
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  nom VARCHAR(255) NOT NULL,
  prix DECIMAL(10,2) NOT NULL,
  description TEXT,
  image VARCHAR(6500),  -- Increased from 500 to 6500 to accommodate base64 images with margin
  colors JSONB DEFAULT '[]'::jsonb,  -- Support JSON natif
  sizes JSONB DEFAULT '[]'::jsonb,   -- Support JSON natif
  category VARCHAR(20) NOT NULL CHECK (category IN ('robes', 'voiles')),
  featured BOOLEAN DEFAULT FALSE,
  stock INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index pour optimiser les recherches
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_featured ON products(featured);
CREATE INDEX idx_products_colors ON products USING GIN(colors);
CREATE INDEX idx_products_sizes ON products USING GIN(sizes);

-- Table des commandes
CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  total DECIMAL(10,2) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'shipped', 'delivered', 'cancelled')),
  shipping_address TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index pour optimiser les recherches de commandes
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);

-- Table des détails de commande
CREATE TABLE order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  selected_color VARCHAR(50),
  selected_size VARCHAR(20)
);

-- Table des messages de contact
CREATE TABLE contact_messages (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  status VARCHAR(20) DEFAULT 'unread' CHECK (status IN ('unread', 'read')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index pour les messages de contact
CREATE INDEX idx_contact_status ON contact_messages(status);
CREATE INDEX idx_contact_created_at ON contact_messages(created_at);

-- Fonction pour mettre à jour updated_at automatiquement
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers pour mettre à jour updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON orders
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_contact_messages_updated_at BEFORE UPDATE ON contact_messages
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insertion de produits d'exemple avec JSON
INSERT INTO products (nom, prix, description, image, colors, sizes, category, featured, stock) VALUES
('Robe Fleurie', 45.00, 'Robe élégante avec motif floral.', '/images/robe1.jpg', 
 '["Rouge", "Bleu", "Noir"]'::jsonb, '["S", "M", "L"]'::jsonb, 'robes', TRUE, 10),

('Voile Satin', 25.00, 'Voile en satin de haute qualité.', '/images/voile1.jpg', 
 '["Blanc", "Beige", "Rose"]'::jsonb, '["Unique"]'::jsonb, 'voiles', FALSE, 15),

('Robe Soirée', 85.00, 'Robe de soirée sophistiquée.', '/images/robe2.jpg', 
 '["Noir", "Bordeaux", "Bleu Marine"]'::jsonb, '["S", "M", "L", "XL"]'::jsonb, 'robes', TRUE, 8),

('Voile Brodé', 35.00, 'Voile avec broderies délicates.', '/images/voile2.jpg', 
 '["Blanc", "Crème", "Rose Pâle"]'::jsonb, '["Unique"]'::jsonb, 'voiles', FALSE, 20),

('Robe Casual', 55.00, 'Robe décontractée pour tous les jours.', '/images/robe3.jpg', 
 '["Bleu", "Vert", "Violet"]'::jsonb, '["XS", "S", "M", "L"]'::jsonb, 'robes', TRUE, 12),

('Voile Premium', 45.00, 'Voile haut de gamme en soie.', '/images/voile3.jpg', 
 '["Or", "Argent", "Blanc Perlé"]'::jsonb, '["Unique"]'::jsonb, 'voiles', TRUE, 8);

-- Création d'un utilisateur admin par défaut
-- Mot de passe: admin123 (hashé avec bcrypt)
INSERT INTO users (nom, prenom, email, mot_de_passe, role) VALUES 
('Admin', 'System', 'admin@maboutique.com', '$2b$10$rGk5z7jRgvhYhw.M8q8NjuGpqL1n9JfXPm3fvEYYx9pGMhqAqA/mC', 'admin');

-- Statistiques initiales
CREATE VIEW product_stats AS
SELECT 
    category,
    COUNT(*) as total_products,
    AVG(prix) as avg_price,
    SUM(stock) as total_stock
FROM products 
GROUP BY category;