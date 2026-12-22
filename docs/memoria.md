# Medición de memoria (H3.5)

## Medición antes y después de 10.000 registros

- **Estado inicial (antes):** 3.73 MB (`heapUsed`, Node/Termux)
- **Tras cargar 10.000 registros:** 4.77 MB (`heapUsed`, Node/Termux)
- **Tras liberar referencias / GC:** 4.77 MB (`heapUsed` sin GC forzado; pendiente ciclo de recolección o captura de DevTools -> Memoria)

## Capturas

- Captura de terminal en Termux con la medición de 10.000 registros (pendiente adjuntar captura de DevTools -> Memoria si se abre en navegador).

## Análisis

Al cargar 10.000 registros de tasas o conversiones en memoria, el consumo crece principalmente por los objetos del lote, sus cadenas/claves asociadas y las estructuras que los referencian (arreglos, mapas o historial temporal). Cuando esas referencias dejan de ser alcanzables —por ejemplo al limpiar el lote o salir del ámbito de la prueba—, el recolector de basura marca los nodos desconectados y recupera el espacio en los siguientes ciclos de limpieza, aunque el tamaño reservado por el proceso o el navegador puede tardar en bajar si persisten cachés o referencias vivas.
