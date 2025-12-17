import express from "express";
import morgan from "morgan";
import productRoutes from "./src/routes/products.routes.js";
import { errorHandler } from "./src/middlewares/errorHandler.js";

const app = express();

app.use(express.json());
app.use(morgan("dev")); // ← untuk logging request otomatis

// ROUTES
app.use("/api/products", productRoutes);

// HEALTH CHECK (Langkah 6, nanti)
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

// GLOBAL ERROR HANDLER (selalu di paling bawah)
app.use(errorHandler);

app.listen(3000, () => console.log("🚀 Server running at http://localhost:3000"));
