const { Client } = require('pg');
const fs = require('fs');
const path = require('path');

const connectionString = 'postgresql://postgres.ffmmqfmcckxybpawwpnk:1912Divyanshu@@aws-0-us-west-1.pooler.supabase.com:6543/postgres';

async function runMigration() {
  const client = new Client({
    connectionString: connectionString,
  });

  try {
    await client.connect();
    console.log("Connected to Supabase PostgreSQL.");

    const sqlPath = path.join(__dirname, 'supabase', 'migrations', '20240624000000_payment_links.sql');
    const sqlQuery = fs.readFileSync(sqlPath, 'utf8');

    await client.query(sqlQuery);
    console.log("Migration executed successfully!");
  } catch (error) {
    console.error("Error executing migration:", error);
    
    // Fallback connection string format
    console.log("Trying fallback connection string...");
    const fallbackClient = new Client({
        connectionString: 'postgresql://postgres:1912Divyanshu@@db.ffmmqfmcckxybpawwpnk.supabase.co:5432/postgres'
    });
    try {
        await fallbackClient.connect();
        const sqlPath = path.join(__dirname, 'supabase', 'migrations', '20240624000000_payment_links.sql');
        const sqlQuery = fs.readFileSync(sqlPath, 'utf8');
        await fallbackClient.query(sqlQuery);
        console.log("Migration executed successfully with fallback!");
        fallbackClient.end();
    } catch (e2) {
        console.error("Fallback also failed:", e2);
    }

  } finally {
    client.end();
  }
}

runMigration();
