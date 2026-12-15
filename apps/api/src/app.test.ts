import { describe, it, expect, afterAll } from "vitest";
import request from "supertest";
import { app } from "./app";
import { pool } from "./db";
import { array } from "node:stream/iter";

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

afterAll(async () => {
  await pool.end();
});