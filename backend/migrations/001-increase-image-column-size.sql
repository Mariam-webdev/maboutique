-- Migration script to increase image column size
-- This script should be run on existing databases to fix the image column size issue

ALTER TABLE products 
ALTER COLUMN image TYPE VARCHAR(6500);