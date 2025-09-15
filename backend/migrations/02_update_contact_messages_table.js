// Migration script to update contact_messages table
import db from '../config/db.js';

// Update the contact_messages table to include reply, reply_date, and phone columns
const updateContactMessagesTable = async () => {
  try {
    // Add phone column if it doesn't exist
    await db.query(`
      ALTER TABLE contact_messages 
      ADD COLUMN IF NOT EXISTS phone VARCHAR(20)
    `);
    
    // Add subject column if it doesn't exist
    await db.query(`
      ALTER TABLE contact_messages 
      ADD COLUMN IF NOT EXISTS subject VARCHAR(255)
    `);
    
    // Add reply column if it doesn't exist
    await db.query(`
      ALTER TABLE contact_messages 
      ADD COLUMN IF NOT EXISTS reply TEXT
    `);
    
    // Add reply_date column if it doesn't exist
    await db.query(`
      ALTER TABLE contact_messages 
      ADD COLUMN IF NOT EXISTS reply_date TIMESTAMP
    `);
    
    console.log('✅ Migration completed: contact_messages table updated successfully');
  } catch (error) {
    console.error('❌ Error during migration:', error);
  }
};

// Run the migration
updateContactMessagesTable();

// Export the function as default
export default updateContactMessagesTable;