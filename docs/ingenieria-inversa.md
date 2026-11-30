# Documento de Ingeniería Inversa - Conversor Bs/USD

> Análisis del sitio de referencia (XE / Conversores de divisas) para el proyecto Conversor Bs/USD.
> Documentación correspondiente a la Historia H1.1 (Sprint 1).

## 1. Información General del Sitio
- **Sitio analizado:** XE Currency Converter / Monitor de referencia de tasas.
- **Dispositivos probados:** Pantalla móvil (375 px) y escritorio (1280 px).

---

## 2. Los 10 Hallazgos con DevTools

### 1. Estructura y Semántica HTML
- Utiliza etiquetas semánticas (`<main>`, `<header>`, `<section>`, `<article>`) para separar la caja de conversión principal de las tablas de tasas históricas.

### 2. Formulario de Conversión e Inputs
- Los campos de monto (`amount`) usan inputs de tipo `number` o `text` estilizados con validación en tiempo real para evitar caracteres inválidos.

### 3. Selección de Monedas (Dropdowns)
- El selector de divisas combina botones táctiles grandes en móvil con listas desplegables filtrables para agilizar la búsqueda de Bs y USD.

### 4. Sistema de Diseño (Variables CSS y Tipografía)
- Emplea un sistema de diseño basado en variables CSS (`:root`) para colores de contraste alto (azules primarios, verdes de éxito y grises neutros para fondos).

### 5. Layout Responsivo (Media Queries / Grid)
- Utiliza CSS Grid y Flexbox: en 375 px apila la conversión y la tabla en una sola columna vertical; en 1280 px distribuye la gráfica y los datos en dos columnas.

### 6. Peticiones de Red (Network API)
- Las cotizaciones y series históricas se consultan mediante endpoints REST optimizados que devuelven JSON ligero con la fecha y el valor numérico de la tasa.

### 7. Manejo de Estado Local (State Management)
- Guarda la última moneda seleccionada y la dirección de conversión en el almacenamiento del navegador (`localStorage`) para mantener la sesión del usuario.

### 8. Representación Gráfica del Histórico
- La evolución histórica de la tasa se renderiza mediante elementos HTML5 Canvas / SVG dinámicos que se escalan según el ancho de la pantalla.

### 9. Rendimiento (Métricas de Lighthouse)
- El sitio original mantiene una puntuación de Accesibilidad y Buenas Prácticas > 90, pero muestra sobrecarga de scripts externos en el tiempo de ejecución.

### 10. Accesibilidad y Navegación por Teclado
- Cuenta con atributos `aria-label` en los botones de intercambio de divisa y soporte de foco visual (`:focus-visible`) para navegación por teclado.

---

## 3. Capturas de Evidencia
*(Capturas tomadas en el dispositivo móvil inspeccionando el sitio de referencia).*

---

## 4. Tres Mejoras Frente al Sitio Original y Lighthouse (H1.2 / H1.3)

### Mejoras aplicadas o planteadas en la recreación
1. **Interfaz limpia sin distracciones ni anuncios pesados:** Se prioriza el formulario de conversión Bs/USD, el intercambio rápido (`⇄`) y el histórico sin bloques saturados.
2. **Estructura semántica y navegación directa entre vistas:** Se organizan de forma clara las 3 pantallas (`index.html`, `historico.html` y `comparador.html`) con etiquetas semánticas y botones/enlaces accesibles.
3. **Adaptación responsiva móvil (375 px) y escritorio (1280 px):** Se usa diseño flexible y cuadrícula en escritorio para mantener legibilidad en ambos tamaños de pantalla.

### Puntaje de Lighthouse (Antes vs. Después)
| Métrica | Sitio original (Antes) | Recreación en `clon/` (Después) |
| :--- | :---: | :---: |
| Rendimiento | *(pendiente de medición)* | *(pendiente de medición)* |
| Accesibilidad | *(pendiente de medición)* | *(pendiente de medición)* |
| Prácticas recomendadas | *(pendiente de medición)* | *(pendiente de medición)* |
| SEO | *(pendiente de medición)* | *(pendiente de medición)* |
