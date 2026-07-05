import express from "express";
import uploadRouter from "./routes/upload.route";
import { errorHandler } from "./middlewares/error.middleware";

const app = express();

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.header("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

app.use(express.json());

app.use("/uploads", express.static("uploads"));

app.use("/api", uploadRouter);

// Error middleware
app.use(errorHandler);

app.use((req, res) => {
  res.status(404).json({
    success: false,

    message: "Route not found",
  });
});

export default app;
