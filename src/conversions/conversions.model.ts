import { z } from "zod";

export const monedaSchema = z.enum(["VES", "USD"]);

export const crearConversionSchema = z.object({
  fromCurrency: monedaSchema,
  toCurrency: monedaSchema,
  amountIn: z.number().positive("El monto debe ser mayor que cero"),
  rateUsed: z.number().positive("La tasa utilizada debe ser mayor que cero"),
});

export interface ConversionRecord {
  id: string;
  amountBs: number;
  amountUsd: number;
  rateUsed: number;
  createdAt: Date;
}

export interface RegistroConversion {
  id: string;
  fromCurrency: z.infer<typeof monedaSchema>;
  toCurrency: z.infer<typeof monedaSchema>;
  amountIn: number;
  amountOut: number;
  rateUsed: number;
  createdAt: string;
}

export type MonedaSoportada = z.infer<typeof monedaSchema>;
export type CrearConversionInput = z.infer<typeof crearConversionSchema>;
