import { HashTable } from '../../src/shared/structures/hash-table.js';
// Pruebas pendientes de tus estructuras de datos (épica E3).
// Cuando implementes cada una, reemplaza `it.todo` por pruebas reales.
// Criterio de H8.1: al menos 20 pruebas unitarias en verde al final del semestre.
import { describe, it, expect } from 'vitest';

describe('DoublyLinkedList (H3.1)', () => {
  it.todo('append y prepend agregan al final y al inicio');
  it.todo('removeAt elimina por posición y reconecta los vecinos');
  it.todo('toArray recorre de inicio a fin');
});

describe('Queue (H3.3)', () => {
  it.todo('dequeue devuelve en el mismo orden en que entraron (FIFO)');
  it.todo('dequeue es O(1) con 100.000 elementos');
});

describe("HashTable (H3.4)", () => {
  it("set y get guardan y recuperan por clave", () => {
    const t = new HashTable<number>();
    t.set("USD", 50); t.set("EUR", 54);
    expect(t.get("USD")).toBe(50); expect(t.has("EUR")).toBe(true); expect(t.size).toBe(2);
    t.set("USD", 52); expect(t.get("USD")).toBe(52);
    expect(t.delete("EUR")).toBe(true); expect(t.size).toBe(1);
  });
  it("resuelve colisiones sin perder datos", () => {
    const t = new HashTable<string>(2);
    for (let i = 0; i < 20; i++) t.set(`k${i}`, `v${i}`);
    for (let i = 0; i < 20; i++) expect(t.get(`k${i}`)).toBe(`v${i}`);
  });
  it("crece (rehash) al superar el factor de carga", () => {
    const t = new HashTable<number>(4);
    for (let i = 0; i < 20; i++) t.set(`clave-${i}`, i);
    expect(t.size).toBe(20); expect(t.get("clave-19")).toBe(19);
  });
  it("busca en tiempo constante promedio con 10.000 claves", () => {
    const t = new HashTable<number>();
    for (let i = 0; i < 10_000; i++) t.set(`item_${i}`, i);
    const t0 = performance.now();
    for (let i = 0; i < 10_000; i++) if (t.get(`item_${i}`) !== i) throw new Error("Valor incorrecto");
    expect(performance.now() - t0).toBeLessThan(250);
  });
});
