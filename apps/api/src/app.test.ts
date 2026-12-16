import { describe, it, expect, afterAll } from "vitest";
import request from "supertest";
import { app } from "./app";
import { pool } from "./db";


describe("GET /health", () => {
  it("returns 200 and status ok", async () => {
    const res = await request(app).get("/health");

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: "ok" });
  });
});


describe("GET /tickets", () => {
  it("returns 200 and an array", async () => {
    const res = await request(app).get("/tickets");

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});


describe("POST /tickets", () => {
  it("creates a ticket and returns 201", async () => {
    const res = await request(app)
      .post("/tickets")
      .send({ title: "Test ticket", description: "Made by a test" });

    expect(res.status).toBe(201);
    expect(res.body.title).toBe("Test ticket");
    expect(res.body.status).toBe("open");
  });

  it("returns 400 when title is missing", async () => {
    const res = await request(app)
      .post("/tickets")
      .send({ description: "no title" });

    expect(res.status).toBe(400);
  });
});


afterAll(async () => {
  await pool.end();
});