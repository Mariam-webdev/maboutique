-- Migration script to update contact_messages table
-- Add phone column if it doesn't exist
ALTER TABLE contact_messages 
ADD COLUMN IF NOT EXISTS phone VARCHAR(20);

-- Add subject column if it doesn't exist
ALTER TABLE contact_messages 
ADD COLUMN IF NOT EXISTS subject VARCHAR(255);

-- Add reply column if it doesn't exist
ALTER TABLE contact_messages 
ADD COLUMN IF NOT EXISTS reply TEXT;

-- Add reply_date column if it doesn't exist
ALTER TABLE contact_messages 
ADD COLUMN IF NOT EXISTS reply_date TIMESTAMP;