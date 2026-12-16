import express from "express";
import { pool } from "./db";

export const app = express();

app.use(express.json());


app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});


app.get("/tickets", async (req, res) => {
  const result = await pool.query("SELECT * FROM tickets ORDER BY created_at DESC");
  res.json(result.rows);
});


app.post("/tickets", async (req, res) => {
  const { title, description } = req.body;

  if (typeof title !== "string" || title.trim() === "") {
    res.status(400).json({ error: "title is required" });
    return;
  }

  const result = await pool.query(
    "INSERT INTO tickets (title, description) VALUES ($1, $2) RETURNING *",
    [title, description]
  );
  res.status(201).json(result.rows[0]);
});

