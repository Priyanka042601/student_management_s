import request from "supertest";
import jwt from "jsonwebtoken";
import app from "../src/app.js";
import "dotenv/config";
import { describe, test, expect } from "@jest/globals";

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is missing from .env");
}

const studentToken = jwt.sign(
  {
    userId: "student123",
    role: "student"
  },
  JWT_SECRET,
  { expiresIn: "1h" }
);

describe("Student Management API", () => {
  test("GET / should return welcome message", async () => {
    const response = await request(app).get("/");

    expect(response.statusCode).toBe(200);
  });

  test("GET /api/students should reject requests without a token", async () => {
    const response = await request(app).get("/api/students");

    expect(response.statusCode).toBe(401);
  });

  test("POST /api/students should reject Student users", async () => {
    const response = await request(app)
      .post("/api/students")
      .set("Authorization", `Bearer ${studentToken}`)
      .send({
        name: "Test Student",
        email: "test@example.com",
        department: "CSE",
        age: 21
      });

    expect(response.statusCode).toBe(403);
    expect(response.body.message).toBe(
      "You are not authorized to perform this action"
    );
  });
});
