import request from "supertest";
import app from "../src/app.js";

describe("App Routes", () => {
  it("default route should greet", async () => {
    const result = await request(app).get("/");
    expect(result.status).toBe(200);
    expect(result.text).toBe("<h1>Hello From express js</h1>");
  });

  it("users route should have list of users", async () => {
    const users = await request(app).get("/users");

    expect(users.status).toBe(200);
  });
});
