// Quick fix for the registration issue
// This script will help debug and fix the email conflict

import { query } from "./config/db.js";

async function fixEmailConflict() {
  const emailToCheck = "mariamkorkadiallo@gmail.com";
  
  console.log("🔍 Checking for existing user with email:", emailToCheck);
  
  try {
    // Check if user exists
    const result = await query("SELECT id, email, nom, prenom, created_at FROM users WHERE email = $1", [emailToCheck]);
    
    if (result.rows.length > 0) {
      console.log("✅ User found:");
      console.log(result.rows[0]);
      console.log("\n🔧 Options:");
      console.log("1. Delete this user to allow re-registration");
      console.log("2. Use the login form instead");
      console.log("3. Use a different email address");
      
      // Uncomment the line below if you want to delete the existing user
      // await query("DELETE FROM users WHERE email = $1", [emailToCheck]);
      // console.log("🗑️ User deleted, you can now register again");
    } else {
      console.log("❌ No user found with this email");
      console.log("The registration should work with this email");
    }
  } catch (error) {
    console.error("❌ Database error:", error);
  }
  
  process.exit(0);
}

fixEmailConflict();