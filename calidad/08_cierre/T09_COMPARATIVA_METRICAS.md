# T09 — Comparativa v2/v3 y cierre PSP/TSP

## Línea base y alcance
| Referencia | Uso |
|---|---|
| 64a15b5 (main) | V1 histórica: no usar como antes de Unidad II |
| d664f1d | V2 funcional oficial |
| [a080e45](https://github.com/Gersagua18/sistema-minimarket/commit/a080e4502325464b72571a1a46ea9dc3370a90df) | V2 instrumentada: entorno y suite; verificar equivalencia de negocio |
| [beae9a5](https://github.com/Gersagua18/sistema-minimarket/commit/beae9a5d41e71d7abb0809d23c3fcdafef8cf9c8) | V3 candidata: correcciones y colección Postman |

Comparar las mismas pruebas, fixtures, herramientas, versiones y módulos (backend/src y frontend/src/app por separado). Excluir documentacion/prototipo, dependencias, builds y tests del LOC de producto. La cobertura V8 configurada solo abarca backend/src/**/*.js; no presentarla como cobertura de toda la aplicación. Usar la colección de v3 también contra v2 instrumentada en una copia de laboratorio, sin alterar v2 funcional.

| Indicador | Fórmula/fuente | V2 | V3 | Estado |
|---|---|---|---|---|
| Pruebas unitarias diseñadas | Bloques it de suite backend | 6 (instrumentación) | 6 | Diseño, no ejecución |
| Integración diseñada | Bloques it backend (11 IDs; PI-03 separado en dos) | 12 (instrumentación) | 12 | Diseño, no ejecución |
| Solicitudes Postman diseñadas | items colección | Mismo catálogo a aplicar | 13 | Diseño |
| Casos ejecutados / aprobados | Reporte por ID; aprobados/ejecutados ×100 | N/D | N/D | Sin logs |
| Defectos confirmados / corregidos | IDs reproducidos y confirmados | N/D | N/D | Cuatro DEF declarados en commits, no equivale a cierre |
| Densidad de defectos | Confirmados/KLOC | N/D | N/D | Falta LOC/defectos |
| Cobertura líneas/ramas/funciones | V8 json-summary por mismo alcance | N/D | N/D | Sin resultados |
| Complejidad ciclomática | Por función; media/máximo, misma herramienta | N/D | N/D | ESLint complexity >10 solo alerta; exportar medición para media/máximo |
| Mantenibilidad | Hallazgos ESLint por regla, misma configuración; deuda con herramienta acordada si disponible | N/D | N/D | Sin salida; no afirmar índice SonarQube |
| RNF01 latencia | p95 de endpoint de productos/stock por escenario y códigos HTTP esperados | N/D | N/D | Método parcial del ejecutor requiere ajuste |
| DRE | Removidos/(removidos+escapes) ×100 | N/D | N/D | No hay observación producción |

## Protocolo de medición
1. Restaurar base sintética aislada por cada corrida y guardar SHA, versión Node/PostgreSQL, variables no secretas, fecha, fixture y comando. Instalar dependencias con npm ci en backend y frontend; compilar frontend con npm run build.
2. En backend: npm run test:unit; npm run test:integration; npm run test:coverage; npm run lint. Conservar salidas y código de salida, coverage/coverage-summary.json y HTML. En frontend, ejecutar npm test con modo no interactivo según configuración, conservar resultados por separado.
3. Desde raíz, node postman/run_collection_check.cjs tras reinicio del fixture; separar y documentar la medición RNF01. Repetir con idénticas condiciones en v2 instrumentada y v3. Si un caso falla, conservar fallo, no descartarlo del denominador.
4. Registrar cada defecto con caso, evidencia inicial, cambio, resultado de confirmación, regresión, responsable y revisor. La ausencia de log se reporta N/D, no cero.

## PSP/TSP
Las seis hojas originales permanecen en el paquete externo del equipo. Corte inicial del plan: PV=58 h, AC=0 h declarado, EV=0 h acreditado; SPI=0, CPI=N/D. No son cifras actuales. Regla 0/100: acreditar horas presupuestadas exclusivamente al terminar y revisar. PSP: tiempo neto y varianza (real−estimado)/estimado ×100; si estimado=0, N/D. Carga PM=19 h de elaboración propia + 3 h de revisión ajena=22 h; las 26 h de T02/T03/T09/T10 incluyen 7 h de revisiones de compañeros. No registrar tiempo de herramienta como tiempo humano. Revisar con Platero y consolidar solo registros reales.

Antecedente histórico Unidad I: 12 aprobados, 2 parciales, 1 no validado de 15; cumplimiento ponderado 86,67%. No comparar ese porcentaje como resultado de v2 de Unidad II. Estado T09: estructura completada; resultados y cuaderno actualizado pendientes de datos reales.
