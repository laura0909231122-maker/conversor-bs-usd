import type pg from "pg";
import type { ActualizarTasaInput, CrearTasaInput, TasaCambio } from "./rates.model.js";

// Repositorio con SQL escrito a mano y parametrizado ($1, $2...)
export function createRatesRepository(db: pg.Pool | pg.Client) {
  return {
    async listar(): Promise<TasaCambio[]> {
      const res = await db.query<TasaCambio>(
        `SELECT id, source, rate::float8 AS rate, rate_date, updated_at
         FROM currency_rates
         ORDER BY updated_at DESC`
      );
      return res.rows;
    },

    async buscarPorId(id: string): Promise<TasaCambio | null> {
      const res = await db.query<TasaCambio>(
        `SELECT id, source, rate::float8 AS rate, rate_date, updated_at
         FROM currency_rates
         WHERE id = $1`,
        [id]
      );
      return res.rows[0] ?? null;
    },

    async crear(datos: CrearTasaInput): Promise<TasaCambio> {
      const res = await db.query<TasaCambio>(
        `INSERT INTO currency_rates (source, rate)
         VALUES ($1, $2)
         RETURNING id, source, rate::float8 AS rate, rate_date, updated_at`,
        [datos.source, datos.rate]
      );
      return res.rows[0]!;
    },

    async actualizar(id: string, datos: ActualizarTasaInput): Promise<TasaCambio | null> {
      const actual = await this.buscarPorId(id);
      if (!actual) return null;

      const sourceFinal = datos.source ?? actual.source;
      const rateFinal = datos.rate ?? actual.rate;

      const res = await db.query<TasaCambio>(
        `UPDATE currency_rates
         SET source = $1, rate = $2, updated_at = CURRENT_TIMESTAMP
         WHERE id = $3
         RETURNING id, source, rate::float8 AS rate, rate_date, updated_at`,
        [sourceFinal, rateFinal, id]
      );
      return res.rows[0] ?? null;
    },

    async borrar(id: string): Promise<boolean> {
      const res = await db.query(
        `DELETE FROM currency_rates WHERE id = $1`,
        [id]
      );
      return (res.rowCount ?? 0) > 0;
    },
  };
}

export type RatesRepository = ReturnType<typeof createRatesRepository>;
