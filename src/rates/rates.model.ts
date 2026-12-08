// Tipos y validaciones en español para la funcionalidad de tasas de cambio (H5.1 / H2.4)
import { z } from "zod";

export const crearTasaSchema = z.object({
  source: z.string().trim().min(1, "La fuente es obligatoria").max(50),
  rate: z.number().positive("La tasa debe ser mayor que cero"),
});

export const actualizarTasaSchema = z.object({
  source: z.string().trim().min(1).max(50).optional(),
  rate: z.number().positive("La tasa debe ser mayor que cero").optional(),
});

export interface TasaCambio {
  id: string;
  source: string;
  rate: number;
  rate_date: string;
  updated_at: string;
}

export type CrearTasaInput = z.infer<typeof crearTasaSchema>;
export type ActualizarTasaInput = z.infer<typeof actualizarTasaSchema>;
export interface ExchangeRate {
  id: string;
  source: string;
  rate: number;
  updatedAt: Date;
}
