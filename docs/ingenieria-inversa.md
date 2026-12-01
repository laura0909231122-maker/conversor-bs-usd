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

## Ingeniería Inversa, Mejoras y Evidencias (Sprint 1)

### 1. Análisis de Ingeniería Inversa (Referencia vs. Recreación)
- **Flujo principal de conversión:** En calculadoras de divisas tipo XE, el usuario ingresa un monto, selecciona el par/dirección de conversión y obtiene el resultado inmediato junto con la tasa de referencia vigente. En `clon/` se replicó este flujo en `index.html` con `style.css` y `main.js` usando HTML, CSS y JavaScript puro.
- **Vistas complementarias:** Además de la pantalla principal de conversión, se estructuraron vistas dedicadas para consultar el comportamiento reciente (`historico.html`) y comparar fuentes de referencia (`comparador.html`), manteniendo una navegación consistente entre las tres pantallas.
- **Resiliencia ante datos externos:** Para evitar que la interfaz quede vacía o con valores obsoletos si falla la red o la API, se combinó la consulta dinámica con un respaldo local actualizado a diciembre de 2026.

### 2. Mejoras Implementadas en `clon/`
1. **Identidad visual y contraste:** Se aplicó la paleta morada y rosada con el logo de iniciales `CB / USD` y títulos en negro para mejorar la legibilidad y el contraste en pantalla.
2. **Búsqueda y filtrado de dirección/moneda:** Se incorporó un campo de filtro rápido vinculado al menú desplegable para localizar más fácil las opciones de conversión.
3. **Actualización de tasa y monto inicial:** Se conectó la consulta en vivo con respaldo de referencia actual y se ajustó el valor inicial del monto para facilitar las pruebas desde el primer segundo.

### 3. Evidencias Visuales (Vista Móvil)

| Vista | Captura de Evidencia |
| :--- | :--- |
| **Conversor** | ![Vista Conversor](evidencias/conversor-movil.jpg) |
| **Histórico** | ![Vista Histórico](evidencias/historico-movil.jpg) |
| **Comparador** | ![Vista Comparador](evidencias/comparador-movil.jpg) |

### Comparación Visual: Sitio de Referencia vs. Recreación (`clon/`)

| Vista | Sitio de Referencia | Recreación (`clon/`) |
| :--- | :--- | :--- |
| **Conversor** | ![Referencia Conversor](imagen-referencia/ref-conversor.jpg) | ![Recreación Conversor](evidencias/conversor-movil.jpg) |
| **Histórico** | ![Referencia Histórico](imagen-referencia/ref-historico.jpg) | ![Recreación Histórico](evidencias/historico-movil.jpg) |
| **Comparador** | ![Referencia Comparador](imagen-referencia/ref-comparador.jpg) | ![Recreación Comparador](evidencias/comparador-movil.jpg) |
