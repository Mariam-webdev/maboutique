-- Migration pour augmenter la taille de la colonne image
-- Passage de VARCHAR(500) à TEXT pour supporter les images base64

ALTER TABLE products 
ALTER COLUMN image TYPE TEXT;