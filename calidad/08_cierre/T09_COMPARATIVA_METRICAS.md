# T09 — Comparativa v2/v3 y cierre PSP/TSP

Fuente: T06, T08, T04, catálogo y reportes del ZIP ([evidencias](EVIDENCIAS_ZIP.md)). V2 lógica d664f1d, instrumentada a080e45; v3 fixes 18b977d y colección beae9a5. Mismo dataset y suite Vitest según equipo; no se ejecutó una corrida nueva. Excluir React histórico, dependencias, builds y reportes del alcance de producto.

| Indicador | V2 | V3 | Variación |
|---|---:|---:|---:|
| Unitarias backend | 6/6 | 6/6 | 0 pp |
| Integración | 8/12 (66,67%) | 12/12 (100%) | +33,33 pp |
| Backend total | 14/18 (77,78%) | 18/18 (100%) | +22,22 pp |
| Frontend | 25/25 | 25/25 | 0 pp |
| Total Vitest | 39/43 (90,70%) | 43/43 (100%) | +9,30 pp |
| Defectos abiertos identificados (críticos/altos/medios) | 4 (2/1/1) | 0 | 4/4 cerrados |
| Postman aserciones | N/E | 23/23 | No comparable |
| Cobertura sentencias backend | 56,12% | 53,95% | −2,17 pp |
| Cobertura ramas backend | 31,13% | 32,05% | +0,92 pp |
| Cobertura funciones backend | 36,93% | 30,63% | −6,30 pp |
| Cobertura líneas backend | 57,88% | 55,61% | −2,27 pp |
| Ramas productosModel | 55,00% | 70,58% | +15,58 pp |
| ESLint errores/advertencias | 0/9 | 0/9 | 0 |
| Funciones McCabe >10 | 5 | 5 | 0 |
| ISO 25010 (índice académico T04) | 3,025/5 (60,50%) | 4,350/5 (87,00%) | +26,50 pp |
| RNF01 p95 agregado | N/E | 88,18 ms | No comparable |

Postman CLI: 13 peticiones, 23 aserciones, 0 fallidas, duración 1615 ms, respuesta promedio 38,15 ms (4–143 ms), reporte JSON cotejado. El ejecutor local reportó 589 ms; son corridas distintas. RNF01: p50 2,72 ms, p95 88,18 ms, max 93,04 ms, cero 5xx; separar escenarios para acreditación más rigurosa. Build Angular reportado exitoso 11,281 s, bundle inicial 922,84 kB con advertencia de presupuesto 500 kB.

Complejidad McCabe: anaquelesController:18=19; tiendasModel:58=18; ventasController:7=16; authService:139=14; usuariosTiendaController:51=11. 5 advertencias de complejidad y 4 de variables no usadas; no hay índice de mantenibilidad SonarQube. Densidad de defectos requiere KLOC con regla común: N/D. DRE y densidad residual producción: N/D, sin despliegue/seguimiento. No convertir cero defectos observados en pruebas en cero escapes de producción.

Cobertura global backend no alcanza 80%; módulos críticos no todos alcanzan el umbral de T04. La explicación del equipo para la baja global es el bloqueo temprano de accesos indebidos; razonable por diff, no se aisló causalidad cuantitativa. JSON v3 corrobora los cuatro porcentajes. No se recibió cobertura frontend ni JSON bruto v2. Índice ISO recalculado; ver observaciones en revisión T04.

## PSP/TSP
El ZIP contiene registro PSP vacío y cuaderno original con seis hojas y corte inicial PV=58 h, AC=0, EV=0; no son avance actual. Plan 60 h, PM 22 h. Registrar los cuatro defectos únicos detectados en integración y confirmados removidos antes de v3; fase de inyección no determinada. No calcular yields de inyección desconocida. Aplicar regla 0/100 solo con entregables terminados y revisados; AC, CoQ, CPI y varianza real requieren tiempos humanos. Mantener N/D donde no se pueda medir. No firmar por otros. T09 comparativa consolidada; cierre del cuaderno y revisión de Platero pendientes de registros reales.