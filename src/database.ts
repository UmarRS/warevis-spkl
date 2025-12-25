import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

// Create a connection pool
const pool = new Pool({
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT || "5435"),
  user: process.env.DB_USER || "warehouse_user",
  password: process.env.DB_PASSWORD || "warehouse_pass",
  database: process.env.DB_NAME || "warehouse_viz",
  max: 20, // Maximum number of clients in the pool
  idleTimeoutMillis: 30000, // Close idle clients after 30 seconds
  connectionTimeoutMillis: 2000, // Return an error after 2 seconds if connection not available
});

// Test the connection and enable PostGIS
pool.on("connect", async (client) => {
  try {
    // Enable PostGIS extension if not already enabled
    await client.query("CREATE EXTENSION IF NOT EXISTS postgis;");
  } catch (err) {
    console.error("Error enabling PostGIS:", err);
  }
});

// Handle pool errors
pool.on("error", (err, client) => {
  console.error("Unexpected error on idle client", err);
  process.exit(-1);
});

// Function to test database connection
export const testConnection = async (): Promise<boolean> => {
  try {
    const client = await pool.connect();
    const result = await client.query(
      "SELECT NOW(), PostGIS_Version() as postgis_version"
    );
    console.log("✅ Database connected successfully");
    console.log("📍 PostGIS version:", result.rows[0].postgis_version);
    console.log("⏰ Server time:", result.rows[0].now);
    client.release();
    return true;
  } catch (err) {
    console.error("❌ Database connection failed:", err);
    return false;
  }
};

// Graceful shutdown
export const closePool = async (): Promise<void> => {
  await pool.end();
  console.log("Database pool has ended");
};

export default pool;
