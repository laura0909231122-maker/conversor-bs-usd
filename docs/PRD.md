# Documento de Requisitos del Producto (PRD)

| Campo | Valor |
| --- | --- |
| Alumno | Laura Camacho |
| Proyecto n.º | Conversor Bs/USD con histórico |
| Sitio de referencia | XE Currency Converter |
| Compañero revisor | Pendiente |
# PRD — Conversor Bs/USD con histórico

> Documento de requisitos del producto (Product Requirements Document).
> Actualizado en el Sprint 1 (historia H0.3 / modelo de datos inicial) para revisión en Issue y Pull Request.
> Cada requisito funcional (RF) se convierte en un Issue con la plantilla "Historia de usuario".

| Campo | Valor |
| :--- | :--- |
| Alumno | Laura Camacho |
| Proyecto n.° | 02 |
| Sitio de referencia | XE / conversor histórico de divisas |
| Compañero revisor | Gerar212 |
| URL desplegada | (se completa en el Sprint 5) |

## 1. Problema

Los usuarios en Venezuela necesitan consultar de manera rápida y precisa la tasa de cambio entre Bolívares (Bs) y Dólares (USD), así como revisar su comportamiento histórico por fecha o rango. Muchas opciones existentes son lentas, tienen exceso de publicidad o no resultan cómodas desde el teléfono móvil.

## 2. Usuarios

- **Usuario principal:** Personas, comerciantes y profesionales que necesitan convertir montos entre Bs y USD rápidamente en su día a día desde el móvil o la web.
- **Usuario secundario:** Usuarios o estudiantes que desean consultar tasas históricas por fecha y observar su tendencia.

## 3. Objetivo y métrica de éxito

Un usuario consulta la tasa, convierte un monto entre Bs y USD y revisa el histórico en menos de 5 segundos desde su dispositivo, manteniendo `npm run check` en verde.
Convertir montos entre bolívares (Bs) y dólares estadounidenses (USD) consultando tasas históricas por fecha suele ser lento, confuso o poco claro cuando se revisan cambios en el tiempo o se necesitan cálculos repetidos. Esto afecta a personas, estudiantes, emprendedores y comercios que cotizan o registran montos en ambas monedas desde su teléfono o computadora y quieren ver tanto la conversión actual como el historial de tasas y cálculos sin perder trazabilidad.

## 2. Usuarios

- **Usuario principal:** Persona, estudiante o emprendedor que necesita convertir montos entre Bs y USD y consultar tasas o cálculos históricos de forma rápida desde su teléfono o computadora.
- **Usuario secundario:** Persona que revisa o compara registros de conversiones y variaciones históricas de tasa entre fechas para organizar presupuestos o notas.

## 3. Objetivo y métrica de éxito

Permitir que un usuario calcule una conversión entre Bs y USD y consulte el historial de tasas o registros en menos de 10 segundos, con interfaz clara y sin errores en consola.

## 4. Alcance del MVP

1. Conversión rápida de monto de Bs a USD y de USD a Bs usando una tasa de referencia.
2. Consulta de historial de tasas de cambio registradas por fecha.
3. Comparación o registro simple de variaciones entre dos fechas de referencia.
4. Interfaz responsiva probada en 375 px (móvil) y 1280 px (escritorio).

## 5. Requisitos funcionales

- **RF-01 (Conversión de moneda):** El sistema debe permitir ingresar un monto y calcular la conversión entre Bs y USD utilizando la tasa seleccionada.
- **RF-02 (Intercambio de sentido):** El usuario debe poder invertir el sentido de conversión (Bs a USD / USD a Bs) mediante un botón dedicado.
- **RF-03 (Consulta de histórico):** El sistema debe mostrar una lista o tabla de tasas históricas por fecha.
- **RF-04 (Comparador de tasas):** El usuario debe poder comparar la variación entre una tasa inicial y una posterior.
- **RF-05 (Visualización de tendencia):** El sistema debe mostrar la evolución de la tasa en una vista dedicada.
- **RF-06 (Persistencia local):** El sistema debe conservar las preferencias básicas o registros de sesión para consultas rápidas.

## 6. Historias de usuario

- **HU-01:** Como usuario, quiero ingresar un monto para obtener su conversión en la otra moneda.
- **HU-02:** Como usuario, quiero presionar un botón de intercambio para cambiar la dirección de conversión de forma inmediata.
- **HU-03:** Como usuario, quiero consultar el historial de cotizaciones para entender la variación del bolívar frente al dólar.

## 7. Requisitos no funcionales

- Responsivo, móvil primero (375 px y 1280 px).
- Lighthouse >= 90 en Accesibilidad y Buenas prácticas.
- 0 errores en la consola del navegador.
- Funciona con 10.000 registros sin congelar.

## 8. Modelo de datos

Diagrama entidad-relación y tablas PostgreSQL con tipos, claves y restricciones. GitHub dibuja diagramas Mermaid; aquí está el modelo adaptado al conversor Bs/USD con histórico:

### Modelo de datos inicial

Para dar soporte a los requisitos funcionales (RF-01 a RF-06), se ha diseñado un modelo de datos relacional inicial orientado a PostgreSQL.

### Entidades principales

| Entidad | Campos principales |
| :--- | :--- |
| **EXCHANGE_RATE** | `id` (PK), `rate_date` (date, UK), `rate_usd_ves` (numeric), `source` (text), `created_at` (timestamptz) |
| **CONVERSION_RECORD** | `id` (PK), `rate_id` (FK), `direction` (text), `amount_input` (numeric), `amount_output` (numeric), `target_date` (date), `created_at` (timestamptz) |

### Relaciones entre las entidades

1. **EXCHANGE_RATE 1:N CONVERSION_RECORD:** Una tasa de cambio de referencia puede ser utilizada en múltiples registros de conversión realizados por los usuarios.

### Diccionario de Claves

- **PK (Identificador de tasa o conversión):** Identifica de forma única cada cotización (`EXCHANGE_RATE.id`) o cada cálculo guardado (`CONVERSION_RECORD.id`).
- **FK (Referencia a la tasa aplicada):** Vincula cada cálculo de conversión (`CONVERSION_RECORD.rate_id`) con la cotización Bs/USD usada (`EXCHANGE_RATE.id`).
- **UK (Fecha única de cotización):** Evita duplicar la tasa de cambio `rate_usd_ves` para una misma fecha (`rate_date`).

### Diagrama Entidad-Relación (ER)

```mermaid
erDiagram
    EXCHANGE_RATE {
        int id PK
        date rate_date UK
        numeric rate_usd_ves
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
    EXCHANGE_RATE ||--o{ CONVERSION_RECORD : registra
```

## 4. Alcance del MVP y funcionalidades (`src/`)

1. **Conversión interactiva Bs/USD y USD/Bs:** Cálculo bidireccional de montos y visualización de tasa en la interfaz web (`src/app/web/` y `src/app/`).
2. **Consulta y ordenamiento de histórico por fecha:** Gestión de registros históricos y ordenamiento cronológico (`src/shared/algorithms/sort.ts` y `src/tasks/`).
3. **Búsqueda rápida de tasa histórica por fecha:** Búsqueda eficiente de tasas en series históricas (`src/shared/algorithms/search.ts`).
4. **Caché y estructuras de apoyo:** Almacenamiento en memoria y estructuras de datos para acceso rápido (`src/shared/structures/`).
5. **Gráfica histórica en HTML5 Canvas:** Representación visual de la evolución de la tasa en la vista web (`src/app/web/index.html`, `src/app/web/main.ts`, `src/app/web/styles.css`).
6. **API, configuración y registro de operaciones:** Endpoints, configuración y logs del servidor (`src/app/create-app.ts`, `src/app/server.ts`, `src/shared/config.ts`, `src/shared/logger.ts`, `src/shared/operation-log.ts`).
El reto técnico consiste en graficar series históricas de tasas (VES / USD) mediante HTML5 Canvas o SVG e implementar a mano búsqueda binaria sobre arreglos ordenados por fecha para consultar cotizaciones históricas en tiempo real sin congelar la interfaz. Se resolverá estructurando las tasas por fecha y verificando la precisión de los cálculos y la fluidez del renderizado.

## 5. Requisitos

- **Funcionales:**
  - Convertir montos de Bs a USD y de USD a Bs.
  - Consultar tasas históricas por fecha y visualizar su evolución.
  - Mantener el flujo de tareas/registros base del proyecto (`src/tasks/`).
- **No funcionales:**
  - Interfaz responsive utilizable desde teléfono móvil.
  - Código tipado en TypeScript que pase `npm run check` (`lint`, `typecheck` y `test`).
- Fallas o inconsistencias en la fuente de datos de tasas históricas.
- Dificultades o bloqueos al procesar o graficar series amplias de datos en la interfaz.
- Riesgo de errores de redondeo al calcular montos en bolívares y dólares con tipos flotantes.
- Definir cómo se manejará la consulta de tasas cuando la fecha seleccionada no tenga registro publicado.
- Determinar las validaciones requeridas para montos negativos, vacíos o no numéricos.

## Modelo Entidad-Relación (H10.1)

### Diagrama ER (Mermaid)

```mermaid
erDiagram
    users ||--o{ conversion_logs : "realiza"
    users ||--o{ user_favorite_rates : "guarda"
    currency_rates ||--o{ user_favorite_rates : "es guardada por"
    users ||--o{ favorite_pairs : "configura"

    users {
        uuid id PK
        string email UK
        string username
        timestamp created_at
    }

    currency_rates {
        uuid id PK
        string source
        decimal rate
        timestamp rate_date
        timestamp updated_at
    }

    conversion_logs {
        uuid id PK
        uuid user_id FK
        decimal amount_bs
        decimal amount_usd
        decimal rate_used
        timestamp created_at
    }

    favorite_pairs {
        uuid id PK
        uuid user_id FK
        string base_currency
        string target_currency
        boolean is_active
    }

    user_favorite_rates {
        uuid user_id FK, PK
        uuid rate_id FK, PK
        timestamp added_at
    }
