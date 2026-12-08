import pg from "pg";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("Falta DATABASE_URL. Copia .env.example a .env.");
  process.exit(1);
}

// Cantidad total de registros de prueba exigidos en H10.3
const TOTAL = 10_000;
const client = new pg.Client({ connectionString: url });
await client.connect();

try {
  await client.query("BEGIN");
  await client.query("TRUNCATE currency_rates RESTART IDENTITY CASCADE");

  // Inserta 10.000 registros de tasas de prueba (BCV y Paralelo)
  await client.query(
    `INSERT INTO currency_rates (source, rate, rate_date, updated_at)
     SELECT
       CASE WHEN n % 2 = 0 THEN 'BCV' ELSE 'PARALELO' END,
       ROUND((45 + (n % 50) * 0.25)::numeric, 4),
       now() - (n || ' minutes')::interval,
       now() - (n || ' minutes')::interval
     FROM generate_series(1, $1::int) AS n`,
    [TOTAL]
  );

  await client.query("COMMIT");
  console.log(
    `Listo: ${TOTAL.toLocaleString("es-VE")} registros de prueba insertados en currency_rates.`
  );
} catch (error) {
  await client.query("ROLLBACK");
  console.error("No se pudieron cargar los datos:", (error as Error).message);
  process.exitCode = 1;
} finally {
  await client.end();
}
