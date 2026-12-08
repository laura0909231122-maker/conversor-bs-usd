import { Router } from "express";
import { actualizarTasaSchema, crearTasaSchema } from "./rates.model.js";
import type { RatesRepository } from "./rates.repository.js";

// Rutas REST para tasas de cambio: listar, ver, crear, editar y borrar
export function createRatesRouter(repo: RatesRepository) {
  const router = Router();

  router.get("/", async (_req, res, next) => {
    try {
      const tasas = await repo.listar();
      res.json(tasas);
    } catch (err) {
      next(err);
    }
  });

  router.get("/:id", async (req, res, next) => {
    try {
      const tasa = await repo.buscarPorId(req.params.id);
      if (!tasa) {
        res.status(404).json({ error: "Tasa no encontrada" });
        return;
      }
      res.json(tasa);
    } catch (err) {
      next(err);
    }
  });

  router.post("/", async (req, res, next) => {
    try {
      const parsed = crearTasaSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: "Datos invalidos", detalles: parsed.error.flatten() });
        return;
      }
      const creada = await repo.crear(parsed.data);
      res.status(201).json(creada);
    } catch (err) {
      next(err);
    }
  });

  router.patch("/:id", async (req, res, next) => {
    try {
      const parsed = actualizarTasaSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: "Datos invalidos", detalles: parsed.error.flatten() });
        return;
      }
      const actualizada = await repo.actualizar(req.params.id, parsed.data);
      if (!actualizada) {
        res.status(404).json({ error: "Tasa no encontrada" });
        return;
      }
      res.json(actualizada);
    } catch (err) {
      next(err);
    }
  });

  router.delete("/:id", async (req, res, next) => {
    try {
      const borrada = await repo.borrar(req.params.id);
      if (!borrada) {
        res.status(404).json({ error: "Tasa no encontrada" });
        return;
      }
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  });

  return router;
}
