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


app.patch("/tickets/:id/status", async (req, res) => {
  const id = Number(req.params.id);
  const { status } = req.body;

  if (!["open", "in_progress", "done"].includes(status)) {
    res.status(400).json({ error: "invalid status" });
    return;
  }

  const result = await pool.query(
   "UPDATE tickets SET status = $1 WHERE id = $2 RETURNING *",
    [status, id]
  );

  if (result.rows.length === 0) {
    res.status(404).json({ error: "ticket not found" });
    return;
  }

  res.json(result.rows[0]);
});
