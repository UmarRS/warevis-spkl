import express from "express";
import dotenv from "dotenv";
import storeRoutes from "./routes/storeRoutes";
import cors from "cors";
import { testConnection } from "./database";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes

app.use("/api/stores", storeRoutes);

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Start server
app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);

  // Test database connection
  const connected = await testConnection();
  if (!connected) {
    console.error("Failed to connect to database");
    process.exit(1);
  }
});
