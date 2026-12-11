import express from "express";
import cors from "cors";
import "dotenv/config";

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: "50mb" }));

// API Routes
app.get("/", (_req, res) => res.send("Server is running"));
