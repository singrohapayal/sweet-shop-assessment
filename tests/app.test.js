const request = require("supertest");
const app = require("../app");

describe("Sweet Shop API Tests", () => {

  test("User registration should return status 201", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({ email: "test@example.com" });

    expect(response.statusCode).toBe(201);
  });

  test("Get sweets should return a list", async () => {
    const response = await request(app).get("/api/sweets");

    expect(response.body.length).toBeGreaterThan(0);
  });

});
