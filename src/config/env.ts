import dotenv from "dotenv";

dotenv.config();

export const env = {
  PORT: Number(process.env.PORT ?? 3000),

  STORAGE_PATH: process.env.STORAGE_PATH ?? "./uploads",

  STORAGE_BASE_URL:
    process.env.STORAGE_BASE_URL ?? "http://localhost:3000/uploads",
  JWT_SECRET: process.env.JWT_SECRET || "supersecret",
};
