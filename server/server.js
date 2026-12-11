import express from "express";
import cors from "cors";
import "dotenv/config";

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: "50mb" }));

// API Routes
app.get("/", (_req, res) => res.send("Server is running"));

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ message: error.message || "Internal Server Error!" });
});

const port = process.env.PORT || 3000;
app.listen(port, () =>
  console.log(`Server is running at http://localhost:${port}`),
);
