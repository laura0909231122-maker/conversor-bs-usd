# PRD - Conversor Bs/USD con histórico

> Documento de requisitos del producto (Product Requirements Document).
> Actualizado en el Sprint 1 (historia H0.3 / modelo de datos inicial) para revisión en Issue y Pull Request.
> Cada requisito funcional (RF) se convierte en un Issue con la plantilla "Historia de usuario".

| Campo | Valor |
| --- | --- |
| Alumno | Laura Camacho |
| Proyecto n.º | Conversor Bs/USD con histórico |
| Sitio de referencia | XE / conversor histórico de divisas |
| Compañero revisor | Por asignar en GitHub |
| URL desplegada | (se completa en el Sprint 5) |

## 1. Problema

Convertir montos entre bolívares (Bs) y dólares estadounidenses (USD) consultando tasas históricas por fecha suele ser lento, confuso o poco claro cuando se revisan cambios en el tiempo o se necesitan cálculos repetidos. Esto afecta a personas, estudiantes, emprendedores y comercios que cotizan o registran montos en ambas monedas desde su teléfono o computadora y quieren ver tanto la conversión actual como el historial de tasas y cálculos sin perder trazabilidad.

## 2. Usuarios

- **Usuario principal:** Persona, estudiante o emprendedor que necesita convertir montos entre Bs y USD y consultar tasas o cálculos históricos de forma rápida desde su teléfono o computadora.
- **Usuario secundario:** Persona que revisa o compara registros de conversiones y variaciones históricas de tasa entre fechas para organizar presupuestos o notas.

## 3. Objetivo y métrica de éxito

Permitir que un usuario calcule una conversión entre Bs y USD y consulte el historial de tasas o registros en menos de 10 segundos, con interfaz clara y sin errores en consola.

## 4. Alcance del MVP

1. Conversión rápida de monto de Bs a USD y de USD a Bs usando una tasa de referencia.
2. Consulta de tasa y registros históricos filtrados o buscados por fecha.
3. Registro y listado del historial de conversiones realizadas por el usuario.
4. Visualización gráfica o resumen de la evolución histórica de la tasa.
5. Búsqueda y ordenamiento ágil sobre los registros históricos disponibles.

### Funcionalidades -> carpetas de `src/` (screaming architecture)

Cada funcionalidad del alcance será una carpeta en `src/`. Nómbralas en inglés y en plural.

| Funcionalidad | Carpeta |
| --- | --- |
| Conversión de monedas | `src/conversions` |
| Tasas históricas | `src/rates` |
| Historial de registros | `src/history` |
| Gráfica e historial visual | `src/charts` |

## 5. Fuera de alcance

Lo que NO vas a construir.

- Pasarela de pagos reales o cobros con tarjeta.
- Autenticación compleja con roles avanzados o recuperación de contraseñas.
- Scraper en tiempo real dependiente de servicios externos bloqueados o cuentas privadas.
- Aplicación nativa separada para iOS o Android (se trabaja como aplicación web responsiva).

## 6. Requisitos funcionales

| ID | Requisito | Prioridad (alta, media, baja) |
| --- | --- | --- |
| RF-01 | Convertir un monto numérico entre Bs y USD mostrando el resultado calculado y la tasa aplicada. | alta |
| RF-02 | Consultar o buscar tasas históricas por fecha y visualizar su evolución en el tiempo. | alta |
| RF-03 | Guardar y listar el historial de conversiones con fecha, monto origen, monto convertido y tasa. | media |
| RF-04 | Ordenar y filtrar los registros históricos de forma rápida sin congelar la interfaz. | media |

## 7. Requisitos no funcionales

- Responsive, móvil primero (375 px y 1280 px).
- Lighthouse >= 90 en Accesibilidad y Buenas prácticas.
- 0 errores en la consola del navegador.
- Funciona con 10.000 registros sin congelarse.

## 8. Modelo de datos

Diagrama entidad-relación y tablas PostgreSQL con tipos, claves y restricciones.

```mermaid
erDiagram
    EXCHANGE_RATE ||--o{ CONVERSION_RECORD : aplica_en
    EXCHANGE_RATE {
        int id PK
        date rate_date UK
        numeric rate_bs_per_usd
        text source
        timestamptz created_at
    }
    CONVERSION_RECORD {
        int id PK
        int rate_id FK
        text direction
        numeric amount_input
        numeric amount_output
        date target_date
        timestamptz created_at
    }

git status -s
