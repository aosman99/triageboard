import express from "express";
import { pool } from "./db";

export const app = express();

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/tickets", async (req, res) => {
  const result = await pool.query("SELECT * FROM tickets ORDER BY created_at DESC");
  res.json(result.rows);
});