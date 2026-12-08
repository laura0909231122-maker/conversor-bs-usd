// Prueba de integración de la API REST de tasas de cambio (/api/rates)
import request from "supertest";
import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { createApp } from "../../src/app/create-app.ts";
import { createPool } from "../../src/shared/db.ts";

try {
  process.loadEnvFile(".env");
} catch {
  // En CI las variables vienen del entorno
}

const pool = createPool(process.env.TEST_DATABASE_URL!);
const app = createApp({ pool });

beforeEach(async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS currency_rates (
      id SERIAL PRIMARY KEY,
      source VARCHAR(50) NOT NULL,
      rate NUMERIC(12, 4) NOT NULL,
      rate_date TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);
  await pool.query("TRUNCATE currency_rates RESTART IDENTITY CASCADE");
});

afterAll(async () => {
  await pool.end();
});

describe("API /api/rates", () => {
  it("crea, consulta, actualiza y borra una tasa de cambio", async () => {
    const crearRes = await request(app)
      .post("/api/rates")
      .send({ source: "BCV", rate: 48.5 });
    expect(crearRes.status).toBe(201);
    expect(crearRes.body.source).toBe("BCV");

    const id = crearRes.body.id;

    const listarRes = await request(app).get("/api/rates");
    expect(listarRes.status).toBe(200);
    expect(listarRes.body.length).toBe(1);

    const verRes = await request(app).get(`/api/rates/${id}`);
    expect(verRes.status).toBe(200);
    expect(verRes.body.rate).toBe(48.5);

    const editarRes = await request(app)
      .patch(`/api/rates/${id}`)
      .send({ rate: 50.25 });
    expect(editarRes.status).toBe(200);
    expect(editarRes.body.rate).toBe(50.25);

    const borrarRes = await request(app).delete(`/api/rates/${id}`);
    expect(borrarRes.status).toBe(204);
  });
});
